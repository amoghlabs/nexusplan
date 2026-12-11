"""NexusPlan Closed Agent Loop.

Reference: docs/SPEC.md §5
"""

import asyncio
import time
import uuid
from typing import Any, Dict, Optional, Set
from app.agent.act import execute_actions
from app.agent.observe import observe_state
from app.agent.reason import reason_decision
from app.agent.verify import verify_state
from app.config import settings
from app.events import event_bus
from app.models import Decision
from app.security import redact_email_addresses


def public_decision_snapshot(decision: Decision) -> Dict[str, Any]:
    """Expose decision reasoning without routing details or message contents."""
    return {
        "summary": redact_email_addresses(decision.summary),
        "severity": decision.severity,
        "drivers": [redact_email_addresses(driver) for driver in decision.drivers],
        "actions": [
            {"type": action.type, "rationale": redact_email_addresses(action.rationale)}
            for action in decision.actions
        ],
        "constraints_checked": [
            {
                **check.model_dump(),
                "detail": redact_email_addresses(check.detail),
            }
            for check in decision.constraints_checked
        ],
        "confidence": decision.confidence,
        "needs_organizer": decision.needs_organizer,
    }


class AgentLoop:
    """Orchestrates Observe -> Reason -> Act -> Verify with single-flight execution and SSE telemetry."""

    def __init__(self, sheets_adapter, gmail_adapter, places_adapter, llm_adapter):
        self.sheets = sheets_adapter
        self.gmail = gmail_adapter
        self.places = places_adapter
        self.llm = llm_adapter
        self._lock = asyncio.Lock()
        self._rerun_pending = False

    async def run(self, trigger: str = "manual") -> Dict[str, Any]:
        """Runs the closed loop with single-flight locking; queues one rerun if state changes mid-run."""
        if self._lock.locked():
            self._rerun_pending = True
            return {"status": "queued", "message": "Loop is already running; rerun scheduled."}

        async with self._lock:
            result = await self._execute_loop(trigger)
            if self._rerun_pending:
                self._rerun_pending = False
                result = await self._execute_loop(trigger=f"{trigger}_rerun")
            return result

    async def _execute_loop(self, trigger: str) -> Dict[str, Any]:
        loop_start = time.time()
        run_id = f"run_{uuid.uuid4().hex[:8]}"
        executed_keys: Set[str] = set()

        event_bus.publish(
            "loop.started",
            {"trigger": trigger, "run_id": run_id, "start_time": loop_start},
            run_id=run_id,
        )

        initial_qty = 150
        reasoner_used = "rules_fallback"
        model_used = self.llm.active_model()

        for iteration in range(1, 4):  # max 3 iterations per SPEC §5
            # --- 1. OBSERVE ---
            obs_start = time.time()
            event_bus.publish("loop.phase", {"phase": "observe", "status": "started", "iteration": iteration}, run_id=run_id)
            
            obs = observe_state(self.sheets)
            initial_qty = obs["current_qty"]
            obs_ms = max(1, int((time.time() - obs_start) * 1000))
            event_bus.publish("loop.phase", {"phase": "observe", "status": "done", "ms": obs_ms, "iteration": iteration}, run_id=run_id)

            # If state is already consistent and has no conflicts, no action needed
            if obs["consistent"] and not obs["conflicts"]:
                total_ms = max(1, int((time.time() - loop_start) * 1000))
                summary = {
                    "before": initial_qty,
                    "after": initial_qty,
                    "saved": 0,
                    "duration_ms": total_ms,
                    "reasoner": "none",
                    "model": self.llm.active_model(),
                }
                event_bus.publish("loop.finished", {"summary": summary, "status": "consistent_no_action"}, run_id=run_id)
                return {
                    "run_id": run_id,
                    "trigger": trigger,
                    "status": "consistent_no_action",
                    "summary": summary,
                }

            # --- 2. REASON ---
            reason_start = time.time()
            event_bus.publish("loop.phase", {"phase": "reason", "status": "started", "iteration": iteration}, run_id=run_id)

            decision, reasoner_used, model_used, reason_ms = await reason_decision(
                context=obs,
                llm_adapter=self.llm,
                inputs=obs["policy_inputs"],
                organizer_name=settings.ORGANIZER_NAME,
                caterer_email=obs["caterer_email"],
                last_notified_qty=obs["last_notified_qty"],
            )

            event_bus.publish("loop.phase", {"phase": "reason", "status": "done", "ms": reason_ms, "iteration": iteration}, run_id=run_id)
            event_bus.publish("decision.ready", public_decision_snapshot(decision), run_id=run_id)

            # --- 3. ACT ---
            act_start = time.time()
            event_bus.publish("loop.phase", {"phase": "act", "status": "started", "iteration": iteration}, run_id=run_id)

            act_results = execute_actions(
                actions=decision.actions,
                sheets_adapter=self.sheets,
                gmail_adapter=self.gmail,
                places_adapter=self.places,
                run_id=run_id,
                executed_keys=executed_keys,
            )

            act_ms = max(1, int((time.time() - act_start) * 1000))
            event_bus.publish("loop.phase", {"phase": "act", "status": "done", "ms": act_ms, "iteration": iteration}, run_id=run_id)

            # --- 4. VERIFY ---
            verify_start = time.time()
            event_bus.publish("loop.phase", {"phase": "verify", "status": "started", "iteration": iteration}, run_id=run_id)

            # Target quantity and budget from decision
            target_qty = obs["current_qty"]
            target_budget = None
            for action in decision.actions:
                if action.type == "set_catering_qty":
                    target_qty = int(action.params["qty"])
                elif action.type == "set_food_budget":
                    target_budget = int(action.params["amount"])

            verification = verify_state(
                sheets_adapter=self.sheets,
                gmail_adapter=self.gmail,
                target_qty=target_qty,
                target_budget=target_budget,
                run_id=run_id,
            )

            verify_ms = max(1, int((time.time() - verify_start) * 1000))
            event_bus.publish("loop.phase", {"phase": "verify", "status": "done", "ms": verify_ms, "iteration": iteration}, run_id=run_id)
            event_bus.publish("verify.result", verification, run_id=run_id)

            if verification["verified"]:
                total_ms = max(1, int((time.time() - loop_start) * 1000))
                summary = {
                    "before": initial_qty,
                    "after": verification["actual_qty"],
                    "saved": verification["savings"],
                    "duration_ms": total_ms,
                    "reasoner": reasoner_used,
                    "model": model_used,
                }
                event_bus.publish("loop.finished", {"summary": summary, "status": "ok"}, run_id=run_id)
                return {
                    "run_id": run_id,
                    "trigger": trigger,
                    "status": "ok",
                    "decision": decision.model_dump(),
                    "actions": act_results,
                    "verification": verification,
                    "summary": summary,
                }

        # Escalation after 3 iterations failed to reach consistency
        self.sheets.update_event(status="needs_attention")
        total_ms = max(1, int((time.time() - loop_start) * 1000))
        summary = {
            "before": initial_qty,
            "after": initial_qty,
            "saved": 0,
            "duration_ms": total_ms,
            "reasoner": reasoner_used,
            "model": model_used,
        }
        event_bus.publish("loop.finished", {"summary": summary, "status": "needs_attention"}, run_id=run_id)
        return {
            "run_id": run_id,
            "trigger": trigger,
            "status": "needs_attention",
            "summary": summary,
        }

