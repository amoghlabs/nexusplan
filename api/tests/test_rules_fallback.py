"""Rules fallback tests — NexusPlan P2."""

from app.agent.policy import PolicyInputs
from app.agent.rules_fallback import fallback_reason


BASE = dict(
    capacity=200,
    per_plate=300,
    food_budget_ceiling=45000,
    buffer_pct=10,
    threshold=5,
    min_order=50,
    hours_to_event=24,
    change_cutoff_hours=24,
)

ORGANIZER = "Campus Events Team"
CATERER = "vendor@example.org"


def _inputs(**overrides) -> PolicyInputs:
    return PolicyInputs(**{**BASE, **overrides})


def test_fallback_changed_produces_actions():
    """96 confirmed, window closed → catering must drop from 150 → 105."""
    inputs = _inputs(confirmed=96, current_qty=150, window="closed")
    decision = fallback_reason(inputs, ORGANIZER, CATERER)

    action_types = [a.type for a in decision.actions]
    assert "set_catering_qty" in action_types
    assert "set_food_budget" in action_types
    assert "draft_vendor_email" in action_types
    assert "notify_organizer" in action_types

    # The catering quantity should be 105
    qty_action = next(a for a in decision.actions if a.type == "set_catering_qty")
    assert qty_action.params["qty"] == 105

    assert decision.needs_organizer is False


def test_fallback_no_change_produces_no_qty_actions():
    """136 confirmed, window closed → within threshold, no catering change."""
    inputs = _inputs(confirmed=136, current_qty=150, window="closed")
    decision = fallback_reason(inputs, ORGANIZER, CATERER)

    action_types = [a.type for a in decision.actions]
    assert "set_catering_qty" not in action_types
    assert "set_food_budget" not in action_types
    assert decision.needs_organizer is False


def test_fallback_conflict_produces_organizer_actions():
    """30 confirmed from 150 current → C5 violation → needs_organizer."""
    inputs = _inputs(confirmed=30, current_qty=150, window="closed")
    decision = fallback_reason(inputs, ORGANIZER, CATERER)

    assert decision.needs_organizer is True
    action_types = [a.type for a in decision.actions]
    assert "flag_conflict" in action_types
    assert "notify_organizer" in action_types
    # Must NOT auto-change catering
    assert "set_catering_qty" not in action_types


def test_fallback_vendor_email_body_contains_required_fields():
    """Vendor email must contain event name, old→new qty, rationale, sign-off."""
    inputs = _inputs(confirmed=96, current_qty=150, window="closed")
    decision = fallback_reason(inputs, ORGANIZER, CATERER)

    email_action = next(
        (a for a in decision.actions if a.type == "draft_vendor_email"), None
    )
    assert email_action is not None
    body = email_action.params["body"]
    assert "150" in body          # old qty
    assert "105" in body          # new qty
    assert "NexusPlan" in body    # sign-off
    assert ORGANIZER in body      # on behalf of


def test_fallback_decision_confidence_is_one():
    """Rules fallback always returns confidence=1.0."""
    inputs = _inputs(confirmed=96, current_qty=150, window="closed")
    decision = fallback_reason(inputs, ORGANIZER, CATERER)
    assert decision.confidence == 1.0

