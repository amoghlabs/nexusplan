from typing import List, Optional
from app.models import ConstraintCheck
from app.security import is_recipient_allowed


def check_c1(qty: int, confirmed: int) -> ConstraintCheck:
    passed = qty >= confirmed
    return ConstraintCheck(
        id="C1",
        passed=passed,
        detail=f"C1 Never under-feed: catering {qty} >= confirmed {confirmed}",
    )


def check_c2(qty: int, capacity: int) -> ConstraintCheck:
    passed = qty <= capacity
    return ConstraintCheck(
        id="C2",
        passed=passed,
        detail=f"C2 Within venue capacity: {qty} <= {capacity}",
    )


def check_c3(qty: int, per_plate: int, ceiling: int) -> ConstraintCheck:
    cost = qty * per_plate
    passed = cost <= ceiling
    return ConstraintCheck(
        id="C3",
        passed=passed,
        detail=f"C3 Food budget ceiling: ₹{cost:,} <= ₹{ceiling:,}",
    )


def check_c4(qty: int, band_high: int, window: str) -> ConstraintCheck:
    passed = window == "open" or qty <= band_high
    return ConstraintCheck(
        id="C4",
        passed=passed,
        detail=f"C4 Upper band limit: {qty} <= {band_high} (window {window})",
    )


def check_c5(qty: int, current_qty: int) -> ConstraintCheck:
    if qty < current_qty:
        cut = current_qty - qty
        passed = cut <= current_qty * 0.5
    else:
        passed = True
    return ConstraintCheck(
        id="C5",
        passed=passed,
        detail=f"C5 Max single-step cut 50%: current {current_qty} -> new {qty}",
    )


def check_c6(qty: int, min_order: int) -> ConstraintCheck:
    passed = qty >= min_order
    return ConstraintCheck(
        id="C6",
        passed=passed,
        detail=f"C6 Minimum vendor order: {qty} >= {min_order}",
    )


def check_c7(hours_to_event: int, cutoff_hours: int) -> ConstraintCheck:
    passed = hours_to_event >= cutoff_hours
    return ConstraintCheck(
        id="C7",
        passed=passed,
        detail=f"C7 Vendor change cutoff: {hours_to_event}h remaining >= {cutoff_hours}h cutoff",
    )


def check_c8(email: str) -> ConstraintCheck:
    passed = is_recipient_allowed(email)
    return ConstraintCheck(
        id="C8",
        passed=passed,
        detail=f"C8 Allowlisted recipient: {email}",
    )


def check_c9(proposed_qty: int, last_notified_qty: Optional[int]) -> ConstraintCheck:
    passed = proposed_qty != last_notified_qty
    return ConstraintCheck(
        id="C9",
        passed=passed,
        detail=f"C9 Idempotent vendor notification: last notified {last_notified_qty}, new {proposed_qty}",
    )

