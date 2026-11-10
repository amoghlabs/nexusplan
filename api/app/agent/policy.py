"""Pure policy evaluation engine for NexusPlan.

Must match web/lib/policy.ts and pass shared/golden.json vectors.
Reference: docs/SPEC.md §4
"""

from typing import Any, Dict, Literal, Optional
from pydantic import BaseModel


class PolicyInputs(BaseModel):
    confirmed: int
    current_qty: int
    window: Literal["open", "closed"]
    capacity: int
    per_plate: int
    food_budget_ceiling: int
    buffer_pct: int = 10
    threshold: int = 5
    min_order: int = 50
    hours_to_event: int = 24
    change_cutoff_hours: int = 24


class PolicyEvaluation(BaseModel):
    status: Literal["consistent", "changed", "conflict"]
    target_qty: int
    food_budget: int
    savings: int
    utilisation: float
    needs_organizer: bool
    conflict_reason: Optional[str] = None


def evaluate_policy(inputs: PolicyInputs) -> PolicyEvaluation:
    confirmed = inputs.confirmed
    current_qty = inputs.current_qty
    window = inputs.window
    capacity = inputs.capacity
    per_plate = inputs.per_plate
    food_budget_ceiling = inputs.food_budget_ceiling
    buffer_pct = inputs.buffer_pct
    threshold = inputs.threshold
    min_order = inputs.min_order

    utilisation = round(confirmed / capacity, 2) if capacity > 0 else 0.0

    # C2: Confirmed cannot exceed venue capacity
    if confirmed > capacity:
        return PolicyEvaluation(
            status="conflict",
            target_qty=current_qty,
            food_budget=current_qty * per_plate,
            savings=0,
            utilisation=utilisation,
            needs_organizer=True,
            conflict_reason="C2: confirmed exceeds venue capacity",
        )

    # Integer arithmetic only: upper = floor(confirmed * (100 + buffer_pct) / 100)
    upper = (confirmed * (100 + buffer_pct)) // 100
    band_high = max(upper, min_order) if window == "closed" else capacity

    # Target calculation
    if window == "open":
        # While window is open, never shrink below current qty
        if current_qty < confirmed:
            target = min(capacity, upper)
        else:
            target = current_qty
    else:
        # Window is closed
        if current_qty < confirmed:
            target = min(capacity, upper)
        elif current_qty <= band_high + threshold:
            # Within threshold, keep current qty
            target = current_qty
        else:
            target = band_high

    # C3: Food budget ceiling check
    proposed_food_budget = target * per_plate
    if proposed_food_budget > food_budget_ceiling:
        return PolicyEvaluation(
            status="conflict",
            target_qty=current_qty,
            food_budget=current_qty * per_plate,
            savings=0,
            utilisation=utilisation,
            needs_organizer=True,
            conflict_reason="C3: food cost exceeds budget ceiling",
        )

    # C5: Single-step reduction cannot exceed 50% of current_qty
    if target < current_qty:
        cut = current_qty - target
        if cut > current_qty * 0.5:
            return PolicyEvaluation(
                status="conflict",
                target_qty=current_qty,
                food_budget=current_qty * per_plate,
                savings=0,
                utilisation=utilisation,
                needs_organizer=True,
                conflict_reason="C5: single-step cut > 50%",
            )

    initial_budget = current_qty * per_plate
    is_changed = target != current_qty or proposed_food_budget != initial_budget
    savings = max(0, initial_budget - proposed_food_budget)

    return PolicyEvaluation(
        status="changed" if is_changed else "consistent",
        target_qty=target,
        food_budget=proposed_food_budget,
        savings=savings,
        utilisation=utilisation,
        needs_organizer=False,
    )

