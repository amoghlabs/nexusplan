"""Verify stage of the agent loop."""

from typing import Any, Dict


def verify_state(sheets_adapter, expected_qty: int) -> Dict[str, Any]:
    state = sheets_adapter.read_all()
    actual_qty = state["event"]["catering_qty"]
    is_verified = actual_qty == expected_qty
    return {
        "verified": is_verified,
        "expected_qty": expected_qty,
        "actual_qty": actual_qty,
    }

