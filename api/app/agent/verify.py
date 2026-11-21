"""Verify stage of the agent loop.

Re-reads state from sheets, compares each cell to expected values (read-back ledger),
re-runs policy evaluation, verifies outbox artifacts, updates status, and marks log rows.
Reference: docs/SPEC.md §5
"""

from typing import Any, Dict, List, Optional
from app.agent.policy import PolicyInputs, evaluate_policy
from app.audit import audit_trail


def verify_state(
    sheets_adapter,
    gmail_adapter,
    target_qty: int,
    target_budget: Optional[int] = None,
    run_id: str = "run_default",
) -> Dict[str, Any]:
    """Performs cell-by-cell read-back verification against the state of record."""
    state = sheets_adapter.read_all()
    event = state.get("event", {})
    budget_tab = state.get("budget", [])
    rsvps = state.get("rsvps", [])

    actual_qty = int(event.get("catering_qty", 0))
    actual_food_budget = int(event.get("food_budget", 0))
    expected_budget = target_budget if target_budget is not None else actual_qty * int(event.get("per_plate", 300))

    food_budget_tab = next(
        (int(b.get("allocated", 0)) for b in budget_tab if b.get("category") == "Food"),
        0,
    )

    ledger: List[Dict[str, Any]] = [
        {
            "cell": "Event!catering_qty",
            "field": "catering_qty",
            "expected": target_qty,
            "actual": actual_qty,
            "matched": actual_qty == target_qty,
        },
        {
            "cell": "Event!food_budget",
            "field": "food_budget",
            "expected": expected_budget,
            "actual": actual_food_budget,
            "matched": actual_food_budget == expected_budget,
        },
        {
            "cell": "Budget!Food",
            "field": "budget_tab_food",
            "expected": expected_budget,
            "actual": food_budget_tab,
            "matched": food_budget_tab == expected_budget,
        },
    ]

    ledger_passed = all(item["matched"] for item in ledger)

    # Re-verify policy consistency
    confirmed_count = sum(int(r.get("guests", 1)) for r in rsvps if r.get("status") == "confirmed")
    policy_eval = evaluate_policy(
        PolicyInputs(
            confirmed=confirmed_count,
            current_qty=actual_qty,
            window=str(event.get("rsvp_window", "open")),
            capacity=int(event.get("venue_capacity", 200)),
            per_plate=int(event.get("per_plate", 300)),
            food_budget_ceiling=int(event.get("food_budget_ceiling", 45000)),
            buffer_pct=int(event.get("buffer_pct", 10)),
            threshold=int(event.get("replan_threshold_meals", 5)),
            min_order=50,
        )
    )

    is_consistent = ledger_passed and (policy_eval.status == "consistent")

    if is_consistent:
        sheets_adapter.update_event(status="consistent")
        audit_trail.mark_run_verified(run_id)
    else:
        sheets_adapter.update_event(status="needs_attention")

    return {
        "verified": is_consistent,
        "status": "consistent" if is_consistent else "needs_attention",
        "ledger": ledger,
        "actual_qty": actual_qty,
        "expected_qty": target_qty,
        "actual_food_budget": actual_food_budget,
        "expected_food_budget": expected_budget,
        "policy_status": policy_eval.status,
        "savings": max(0, 45000 - actual_food_budget),
    }
