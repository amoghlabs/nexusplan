"""Reason stage of the agent loop with C1–C9 guardrails, retry, and fallback.

Reference: docs/SPEC.md §5, §7.1, §7.3
"""

import json
import logging
import time
from typing import Any, Dict, List, Optional, Tuple
from app.agent.constraints import (
    check_c1,
    check_c2,
    check_c3,
    check_c4,
    check_c5,
    check_c6,
    check_c7,
    check_c8,
    check_c9,
)
from app.agent.policy import PolicyInputs
from app.agent.prompts import build_retry_prompt
from app.agent.rules_fallback import fallback_reason
from app.models import ConstraintCheck, Decision

logger = logging.getLogger(__name__)


def validate_decision_constraints(
    decision: Decision,
    inputs: PolicyInputs,
    caterer_email: str,
    last_notified_qty: Optional[int] = None,
) -> List[ConstraintCheck]:
    """Evaluates all applicable C1–C9 constraints against the proposed decision."""
    checks: List[ConstraintCheck] = []

    # Identify proposed catering quantity if modified
    proposed_qty = inputs.current_qty
    for action in decision.actions:
        if action.type == "set_catering_qty":
            proposed_qty = int(action.params.get("qty", inputs.current_qty))
            break

    # C1: never under-feed: qty >= confirmed
    checks.append(check_c1(proposed_qty, inputs.confirmed))

    # C2: within venue capacity: qty <= capacity
    checks.append(check_c2(proposed_qty, inputs.capacity))

    # C3: within food budget ceiling: qty * per_plate <= food_budget_ceiling
    checks.append(check_c3(proposed_qty, inputs.per_plate, inputs.food_budget_ceiling))

    # C4: upper band limit when closed
    upper = (inputs.confirmed * (100 + inputs.buffer_pct)) // 100
    band_high = max(upper, inputs.min_order) if inputs.window == "closed" else inputs.capacity
    checks.append(check_c4(proposed_qty, band_high, inputs.window))

    # C5: single-step cut <= 50%
    checks.append(check_c5(proposed_qty, inputs.current_qty))

    # C6: vendor minimum order
    checks.append(check_c6(proposed_qty, inputs.min_order))

    # C7: vendor change cutoff
    checks.append(check_c7(inputs.hours_to_event, inputs.change_cutoff_hours))

    # C8 & C9: only relevant if an email is drafted or sent
    has_email_action = any(
        a.type in ("draft_vendor_email", "send_vendor_email") for a in decision.actions
    )
    if has_email_action:
        checks.append(check_c8(caterer_email))
        checks.append(check_c9(proposed_qty, last_notified_qty))

    return checks


async def reason_decision(
    context: Dict[str, Any],
    llm_adapter,
    inputs: PolicyInputs,
    organizer_name: str = "Campus Events Team",
    caterer_email: str = "vendor@example.org",
    last_notified_qty: Optional[int] = 150,
) -> Tuple[Decision, str, str, int]:
    """Runs reasoning with LLM, validates constraints with up to 2 retries, or falls back to rules.
    
    Returns: (decision, reasoner, model, latency_ms)
    """
    start_time = time.time()
    reasoner = "rules_fallback"
    model = llm_adapter.active_model()

    # 1. Attempt LLM reasoning if configured
    if getattr(llm_adapter, "api_key", None):
        conversation_history: List[Dict[str, str]] = []
        for attempt in range(3):  # initial try + up to 2 retries
            try:
                decision = await llm_adapter.reason(context, conversation_history)
                checks = validate_decision_constraints(
                    decision=decision,
                    inputs=inputs,
                    caterer_email=caterer_email,
                    last_notified_qty=last_notified_qty,
                )
                decision.constraints_checked = checks

                violations = [c.detail for c in checks if not c.passed]
                # If needs_organizer is flagged on purpose because of conflict, that's valid!
                if not violations or decision.needs_organizer:
                    latency_ms = max(1, int((time.time() - start_time) * 1000))
                    return decision, "llm", llm_adapter.active_model(), latency_ms

                # Constraints violated: append assistant message and retry prompt
                logger.info(f"LLM attempt {attempt + 1} violated constraints: {violations}. Retrying...")
                conversation_history.append({"role": "assistant", "content": decision.model_dump_json()})
                conversation_history.append({"role": "user", "content": build_retry_prompt(violations, decision.model_dump())})
            except Exception as e:
                logger.warning(f"LLM reasoning attempt {attempt + 1} failed: {e}")
                break

    # 2. Fallback to deterministic rules
    fallback = fallback_reason(inputs, organizer_name, caterer_email)
    checks = validate_decision_constraints(
        decision=fallback,
        inputs=inputs,
        caterer_email=caterer_email,
        last_notified_qty=last_notified_qty,
    )
    fallback.constraints_checked = checks
    latency_ms = max(1, int((time.time() - start_time) * 1000))

    return fallback, reasoner, model, latency_ms
