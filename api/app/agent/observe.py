"""Observe stage of the agent loop.

Reads state from Sheets adapter, computes headcount, policy band, utilisation,
and consistency status.
Reference: docs/SPEC.md §5
"""

from typing import Any, Dict
from app.agent.policy import PolicyInputs, evaluate_policy


def observe_state(sheets_adapter) -> Dict[str, Any]:
    """Reads complete state, computes derived quantities, band, and consistency."""
    raw = sheets_adapter.read_all()
    event = raw.get("event", {})
    rsvps = raw.get("rsvps", [])
    vendors = raw.get("vendors", [])
    budget = raw.get("budget", [])

    # Confirmed headcount
    confirmed = sum(int(r.get("guests", 1)) for r in rsvps if r.get("status") == "confirmed")
    current_qty = int(event.get("catering_qty", 150))
    capacity = int(event.get("venue_capacity", 200))
    window = str(event.get("rsvp_window", "open"))
    per_plate = int(event.get("per_plate", 300))
    food_budget_ceiling = int(event.get("food_budget_ceiling", 45000))
    buffer_pct = int(event.get("buffer_pct", 10))
    threshold = int(event.get("replan_threshold_meals", 5))

    # Find catering vendor
    caterer = next((v for v in vendors if v.get("category") == "catering"), {})
    min_order = int(caterer.get("min_order", 50))
    last_notified_qty = caterer.get("last_notified_qty", 150)
    caterer_email = caterer.get("email", "vendor@example.org")

    # Policy band
    upper = (confirmed * (100 + buffer_pct)) // 100
    band_high = max(upper, min_order) if window == "closed" else capacity
    band_low = confirmed

    utilisation = round(confirmed / capacity, 2) if capacity > 0 else 0.0

    # PolicyInputs
    inputs = PolicyInputs(
        confirmed=confirmed,
        current_qty=current_qty,
        window=window,
        capacity=capacity,
        per_plate=per_plate,
        food_budget_ceiling=food_budget_ceiling,
        buffer_pct=buffer_pct,
        threshold=threshold,
        min_order=min_order,
    )

    eval_result = evaluate_policy(inputs)
    is_consistent = eval_result.status == "consistent"
    has_conflicts = eval_result.status == "conflict" or eval_result.needs_organizer

    return {
        "event": event,
        "rsvps": rsvps,
        "vendors": vendors,
        "budget": budget,
        "confirmed": confirmed,
        "current_qty": current_qty,
        "utilisation": utilisation,
        "band_low": band_low,
        "band_high": band_high,
        "buffer_pct": buffer_pct,
        "threshold": threshold,
        "min_order": min_order,
        "caterer_email": caterer_email,
        "last_notified_qty": last_notified_qty,
        "consistent": is_consistent,
        "conflicts": has_conflicts,
        "policy_inputs": inputs,
        "evaluation": eval_result,
    }
