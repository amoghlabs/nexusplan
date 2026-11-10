"""NexusPlan Closed Agent Loop.

Reference: docs/SPEC.md §5
"""

import asyncio
import uuid
from typing import Any, Dict
from app.agent.act import execute_actions
from app.agent.observe import observe_state
from app.agent.policy import PolicyInputs
from app.agent.reason import reason_decision
from app.agent.verify import verify_state
from app.events import event_bus


class AgentLoop:
    def __init__(self, sheets_adapter, gmail_adapter, places_adapter, llm_adapter):
        self.sheets = sheets_adapter
        self.gmail = gmail_adapter
        self.places = places_adapter
        self.llm = llm_adapter
        self._lock = asyncio.Lock()

    async def run(self, trigger: str = "manual") -> Dict[str, Any]:
        async with self._lock:
            run_id = f"run_{uuid.uuid4().hex[:8]}"
            event_bus.publish("loop.started", {"trigger": trigger, "run_id": run_id}, run_id=run_id)

            # 1. OBSERVE
            raw_state = observe_state(self.sheets)
            event_info = raw_state["event"]
            rsvps = raw_state["rsvps"]
            confirmed_count = sum(r["guests"] for r in rsvps if r.get("status") == "confirmed")

            policy_inputs = PolicyInputs(
                confirmed=confirmed_count,
                current_qty=event_info["catering_qty"],
                window=event_info["rsvp_window"],
                capacity=event_info["venue_capacity"],
                per_plate=event_info["per_plate"],
                food_budget_ceiling=event_info["food_budget_ceiling"],
                buffer_pct=event_info.get("buffer_pct", 10),
                threshold=event_info.get("replan_threshold_meals", 5),
                min_order=50,
            )

            # 2. REASON
            decision = await reason_decision(
                context=raw_state,
                llm_adapter=self.llm,
                inputs=policy_inputs,
                organizer_name="Neural Nexus Team",
                caterer_email="vendor@example.org",
            )
            event_bus.publish("decision.ready", decision.model_dump(), run_id=run_id)

            # 3. ACT
            act_results = execute_actions(decision.actions, self.sheets, self.gmail)

            # 4. VERIFY
            target_qty = policy_inputs.current_qty
            for a in decision.actions:
                if a.type == "set_catering_qty":
                    target_qty = a.params["qty"]

            verification = verify_state(self.sheets, target_qty)
            event_bus.publish("verify.result", verification, run_id=run_id)

            return {
                "run_id": run_id,
                "trigger": trigger,
                "decision": decision.model_dump(),
                "actions": act_results,
                "verification": verification,
            }

