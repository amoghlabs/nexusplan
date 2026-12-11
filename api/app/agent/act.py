"""Act stage of the agent loop.

Executes actions in strict, deterministic order with idempotency keys and audit logging.
Reference: docs/SPEC.md §5
"""

from datetime import datetime, timezone
import hashlib
import json
import logging
from typing import Any, Dict, List, Optional, Set
from app.audit import audit_trail
from app.config import settings
from app.events import event_bus
from app.models import Action

logger = logging.getLogger(__name__)

# Fixed execution order per SPEC §5
ORDER_WEIGHTS = {
    "set_catering_qty": 1,
    "set_food_budget": 2,
    "draft_vendor_email": 3,
    "send_vendor_email": 4,
    "suggest_venues": 5,
    "notify_organizer": 6,
    "flag_conflict": 7,
    "log_note": 8,
}


def _action_key(run_id: str, action_type: str, params: Dict[str, Any]) -> str:
    serialized = json.dumps(params, sort_keys=True, separators=(",", ":"))
    raw = f"{run_id}|{action_type}|{serialized}"
    return hashlib.sha1(raw.encode("utf-8")).hexdigest()


def execute_actions(
    actions: List[Action],
    sheets_adapter,
    gmail_adapter,
    places_adapter=None,
    run_id: str = "run_default",
    executed_keys: Optional[Set[str]] = None,
) -> List[Dict[str, Any]]:
    """Executes actions in deterministic order, enforcing idempotency and audit chaining."""
    if executed_keys is None:
        executed_keys = set()

    # Sort actions by fixed code order (never by the LLM)
    sorted_actions = sorted(actions, key=lambda a: ORDER_WEIGHTS.get(a.type, 99))
    results: List[Dict[str, Any]] = []

    last_draft_id: Optional[str] = None
    target_qty: Optional[int] = None

    for action in sorted_actions:
        key = _action_key(run_id, action.type, action.params)
        if key in executed_keys:
            logger.info(f"Skipping duplicate action with key {key} (idempotent)")
            continue
        executed_keys.add(key)

        event_bus.publish("action.started", {"type": action.type}, run_id=run_id)
        now_ts = datetime.now(timezone.utc).isoformat()
        seq = len(audit_trail.entries) + 1

        try:
            if action.type == "set_catering_qty":
                qty = int(action.params["qty"])
                prev_qty = action.params.get("prev_qty", "")
                target_qty = qty
                sheets_adapter.update_event(catering_qty=qty)
                audit_trail.append_entry(
                    seq=seq,
                    ts=now_ts,
                    run_id=run_id,
                    phase="act",
                    action_type=action.type,
                    summary=f"Catering quantity set to {qty}",
                    before=str(prev_qty) if prev_qty else None,
                    after=str(qty),
                    status="done",
                )
                results.append({"type": action.type, "status": "done", "qty": qty})

            elif action.type == "set_food_budget":
                amount = int(action.params["amount"])
                prev_amount = action.params.get("prev_amount", "")
                sheets_adapter.update_event(food_budget=amount)
                sheets_adapter.update_budget(amount)
                audit_trail.append_entry(
                    seq=seq,
                    ts=now_ts,
                    run_id=run_id,
                    phase="act",
                    action_type=action.type,
                    summary=f"Food budget updated to ₹{amount:,}",
                    before=str(prev_amount) if prev_amount else None,
                    after=str(amount),
                    status="done",
                )
                results.append({"type": action.type, "status": "done", "amount": amount})

            elif action.type == "draft_vendor_email":
                to = action.params.get("to", settings.DEMO_VENDOR_EMAIL)
                subject = action.params.get("subject", "Catering Update")
                body = action.params.get("body", "")
                draft_id = gmail_adapter.create_draft(to=to, subject=subject, body=body)
                last_draft_id = draft_id
                audit_trail.append_entry(
                    seq=seq,
                    ts=now_ts,
                    run_id=run_id,
                    phase="act",
                    action_type=action.type,
                    summary="Drafted vendor update email",
                    after=draft_id,
                    status="done",
                )
                results.append({"type": action.type, "status": "done", "draft_id": draft_id})

            elif action.type == "send_vendor_email":
                to = action.params.get("to", settings.DEMO_VENDOR_EMAIL)
                subject = action.params.get("subject", "Catering Update")
                body = action.params.get("body", "")

                # Only send if SEND_MODE=send; else stays draft
                if settings.SEND_MODE == "send":
                    if last_draft_id:
                        msg_id = gmail_adapter.send_draft(last_draft_id)
                    else:
                        msg_id = gmail_adapter.send(to=to, subject=subject, body=body)

                    # Update vendor's last_notified_qty
                    if target_qty is not None:
                        sheets_adapter.update_vendor("v1", last_notified_qty=target_qty)

                    audit_trail.append_entry(
                        seq=seq,
                        ts=now_ts,
                        run_id=run_id,
                        phase="act",
                        action_type=action.type,
                        summary="Sent vendor update email",
                        after=msg_id,
                        status="done",
                    )
                    results.append({"type": action.type, "status": "done", "message_id": msg_id})
                else:
                    audit_trail.append_entry(
                        seq=seq,
                        ts=now_ts,
                        run_id=run_id,
                        phase="act",
                        action_type="draft_vendor_email",
                        summary="Retained vendor email as draft (SEND_MODE != send)",
                        after=last_draft_id or "draft",
                        status="done",
                    )
                    results.append({"type": action.type, "status": "done", "mode": "draft_retained"})

            elif action.type == "suggest_venues":
                venues = []
                if places_adapter:
                    venues = places_adapter.search("auditorium", near="campus", max_results=3)
                audit_trail.append_entry(
                    seq=seq,
                    ts=now_ts,
                    run_id=run_id,
                    phase="act",
                    action_type=action.type,
                    summary=f"Searched alternative venues: found {len(venues)} options",
                    status="done",
                )
                results.append({"type": action.type, "status": "done", "venues": venues})

            elif action.type == "notify_organizer":
                summary_msg = action.params.get("summary") or action.params.get("message") or "Event state updated"
                audit_trail.append_entry(
                    seq=seq,
                    ts=now_ts,
                    run_id=run_id,
                    phase="act",
                    action_type=action.type,
                    summary="Recorded organizer notification request; no email was sent",
                    status="done",
                )
                results.append({"type": action.type, "status": "done", "message": summary_msg})

            elif action.type == "flag_conflict":
                reason = action.params.get("reason", "Constraint violation")
                sheets_adapter.update_event(status="needs_attention")
                audit_trail.append_entry(
                    seq=seq,
                    ts=now_ts,
                    run_id=run_id,
                    phase="act",
                    action_type=action.type,
                    summary="Flagged a planning conflict for organizer review",
                    status="done",
                )
                results.append({"type": action.type, "status": "done", "reason": reason})

            elif action.type == "log_note":
                note = action.params.get("note", "")
                audit_trail.append_entry(
                    seq=seq,
                    ts=now_ts,
                    run_id=run_id,
                    phase="act",
                    action_type=action.type,
                    summary="Recorded an agent note",
                    status="done",
                )
                results.append({"type": action.type, "status": "done", "note": note})

            event_bus.publish("action.done", {"type": action.type, "status": "done"}, run_id=run_id)

        except Exception as e:
            logger.error(f"Action {action.type} failed: {e}")
            audit_trail.append_entry(
                seq=seq,
                ts=now_ts,
                run_id=run_id,
                phase="act",
                action_type=action.type,
                summary=f"Failed action {action.type}",
                status="failed",
            )
            event_bus.publish("action.failed", {"type": action.type, "error": "Action failed"}, run_id=run_id)
            results.append({"type": action.type, "status": "failed", "error": str(e)})

    return results

