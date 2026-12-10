"""Prompts contract for NexusPlan LLM.

Reference: docs/SPEC.md §7.1, §7.3
"""

import json
from typing import Any, Dict, List

SYSTEM_PROMPT = (
    "You are NexusPlan, an operations agent for a student event organizer. "
    "You receive the current event state, what changed, the hard constraints and the policy band. "
    "Choose the smallest safe adjustment that makes the event consistent again. "
    "You never invent numbers: every quantity must come from the inputs or the band. "
    "Output only JSON matching the schema."
)

DECISION_JSON_SCHEMA = {
    "type": "object",
    "properties": {
        "summary": {"type": "string", "maxLength": 240},
        "severity": {"type": "string", "enum": ["none", "minor", "major"]},
        "drivers": {"type": "array", "items": {"type": "string"}},
        "actions": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "type": {
                        "type": "string",
                        "enum": [
                            "set_catering_qty",
                            "set_food_budget",
                            "draft_vendor_email",
                            "send_vendor_email",
                            "notify_organizer",
                            "flag_conflict",
                            "suggest_venues",
                            "log_note",
                        ],
                    },
                    "params": {"type": "object"},
                    "rationale": {"type": "string"},
                },
                "required": ["type", "params"],
            },
        },
        "constraints_checked": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "id": {"type": "string"},
                    "passed": {"type": "boolean"},
                    "detail": {"type": "string"},
                },
                "required": ["id", "passed", "detail"],
            },
        },
        "confidence": {"type": "number", "minimum": 0.0, "maximum": 1.0},
        "needs_organizer": {"type": "boolean"},
    },
    "required": ["summary", "severity", "drivers", "actions", "confidence", "needs_organizer"],
}


def build_user_prompt(context: Dict[str, Any]) -> str:
    """Builds a structured prompt for the LLM. Sanitizes user input."""
    # Ensure sheet / RSVP names are treated as untrusted data
    sanitized_context = {
        "state": {
            "event_name": str(context.get("event", {}).get("name", "")).strip(),
            "event_start": str(context.get("event", {}).get("event_start", "")).strip(),
            "venue_name": str(context.get("event", {}).get("venue_name", "")).strip(),
            "venue_capacity": int(context.get("event", {}).get("venue_capacity", 0)),
            "planned_headcount": int(context.get("event", {}).get("planned_headcount", 0)),
            "confirmed_rsvps": int(context.get("confirmed", 0)),
            "catering_qty": int(context.get("event", {}).get("catering_qty", 0)),
            "per_plate": int(context.get("event", {}).get("per_plate", 0)),
            "food_budget": int(context.get("event", {}).get("food_budget", 0)),
            "food_budget_ceiling": int(context.get("event", {}).get("food_budget_ceiling", 0)),
            "rsvp_window": str(context.get("event", {}).get("rsvp_window", "open")),
        },
        "diff": context.get("diff", "Headcount or cutoff changed"),
        "policy": {
            "band_low": context.get("band_low"),
            "band_high": context.get("band_high"),
            "threshold": context.get("threshold", 5),
            "buffer_pct": context.get("buffer_pct", 10),
        },
        "constraints": [
            "C1: never under-feed: qty >= confirmed",
            "C2: within venue capacity: qty <= venue capacity",
            "C3: within food budget ceiling: qty * per_plate <= food_budget_ceiling and committed total <= total_budget",
            "C4: (window closed) qty <= band_high",
            "C5: single-step change <= 50% of current qty, else escalate (needs_organizer)",
            "C6: qty >= vendor min_order",
            "C7: now <= event_start - change_cutoff_hours, else escalate (late change)",
            "C8: recipient in ALLOWED_RECIPIENTS",
            "C9: idempotent: no vendor email if last_notified_qty == qty",
        ],
        "allowed_actions": [
            "set_catering_qty",
            "set_food_budget",
            "draft_vendor_email",
            "send_vendor_email",
            "notify_organizer",
            "flag_conflict",
            "suggest_venues",
            "log_note",
        ],
        "organizer": {
            "name": str(context.get("organizer_name", "Campus Events Team")),
            "email": str(context.get("organizer_email", "organizer@example.org")),
        },
        "caterer": {
            "email": str(context.get("caterer_email", "vendor@example.org")),
            "min_order": int(context.get("min_order", 50)),
            "price_per_plate": int(context.get("per_plate", 300)),
        },
    }

    return (
        "Evaluate the following event context and propose the required actions to restore consistency.\n"
        "Return ONLY a JSON object matching the Decision schema.\n\n"
        f"{json.dumps(sanitized_context, indent=2)}"
    )


def build_retry_prompt(violations: List[str], previous_decision: Dict[str, Any]) -> str:
    """Builds a re-prompt when constraint validation fails."""
    return (
        "Your previously proposed decision violated hard constraints:\n"
        + "\n".join(f"- {v}" for v in violations)
        + "\n\nPlease adjust your decision to strictly satisfy all constraints C1–C9. "
        "If a constraint cannot be satisfied, set needs_organizer=true and flag_conflict instead of making an illegal change.\n"
        "Output ONLY the corrected JSON matching the Decision schema."
    )
