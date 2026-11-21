"""Unit tests for all C1–C9 constraint checkers — NexusPlan P2."""

import pytest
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


# ---------------------------------------------------------------------------
# C1 — Never under-feed: qty >= confirmed
# ---------------------------------------------------------------------------

def test_c1_pass():
    result = check_c1(qty=105, confirmed=96)
    assert result.id == "C1"
    assert result.passed is True


def test_c1_exact():
    assert check_c1(qty=96, confirmed=96).passed is True


def test_c1_fail():
    assert check_c1(qty=90, confirmed=96).passed is False


# ---------------------------------------------------------------------------
# C2 — Within venue capacity: qty <= capacity
# ---------------------------------------------------------------------------

def test_c2_pass():
    assert check_c2(qty=105, capacity=200).passed is True


def test_c2_exact():
    assert check_c2(qty=200, capacity=200).passed is True


def test_c2_fail():
    assert check_c2(qty=201, capacity=200).passed is False


# ---------------------------------------------------------------------------
# C3 — Food budget ceiling: qty * per_plate <= ceiling
# ---------------------------------------------------------------------------

def test_c3_pass():
    assert check_c3(qty=105, per_plate=300, ceiling=45000).passed is True  # 31500 <= 45000


def test_c3_exact():
    assert check_c3(qty=150, per_plate=300, ceiling=45000).passed is True  # 45000 == 45000


def test_c3_fail():
    assert check_c3(qty=151, per_plate=300, ceiling=45000).passed is False  # 45300 > 45000


# ---------------------------------------------------------------------------
# C4 — Upper-band limit when window is closed: qty <= band_high
# ---------------------------------------------------------------------------

def test_c4_window_open_always_passes():
    # Window open → no upper limit enforced
    assert check_c4(qty=999, band_high=100, window="open").passed is True


def test_c4_closed_pass():
    assert check_c4(qty=105, band_high=105, window="closed").passed is True


def test_c4_closed_fail():
    assert check_c4(qty=106, band_high=105, window="closed").passed is False


# ---------------------------------------------------------------------------
# C5 — Single-step change <= 50% of current_qty
# ---------------------------------------------------------------------------

def test_c5_no_cut_always_passes():
    assert check_c5(qty=200, current_qty=150).passed is True


def test_c5_small_cut_passes():
    # 150 → 105: cut = 45, 50% of 150 = 75. 45 <= 75
    assert check_c5(qty=105, current_qty=150).passed is True


def test_c5_exact_50pct_passes():
    # 150 → 75: cut = 75 == 50% of 150
    assert check_c5(qty=75, current_qty=150).passed is True


def test_c5_too_large_cut_fails():
    # 150 → 33: cut = 117, 50% of 150 = 75. 117 > 75
    assert check_c5(qty=33, current_qty=150).passed is False


# ---------------------------------------------------------------------------
# C6 — Quantity >= minimum vendor order
# ---------------------------------------------------------------------------

def test_c6_pass():
    assert check_c6(qty=105, min_order=50).passed is True


def test_c6_exact():
    assert check_c6(qty=50, min_order=50).passed is True


def test_c6_fail():
    assert check_c6(qty=49, min_order=50).passed is False


# ---------------------------------------------------------------------------
# C7 — Hours remaining >= change cutoff
# ---------------------------------------------------------------------------

def test_c7_pass():
    assert check_c7(hours_to_event=48, cutoff_hours=24).passed is True


def test_c7_exact():
    assert check_c7(hours_to_event=24, cutoff_hours=24).passed is True


def test_c7_fail():
    assert check_c7(hours_to_event=12, cutoff_hours=24).passed is False


# ---------------------------------------------------------------------------
# C8 — Recipient in ALLOWED_RECIPIENTS
# ---------------------------------------------------------------------------

def test_c8_allowed():
    # Default settings allow vendor@example.org and organizer@example.org
    assert check_c8("vendor@example.org").passed is True


def test_c8_not_allowed():
    assert check_c8("stranger@evil.com").passed is False


def test_c8_case_insensitive():
    assert check_c8("VENDOR@example.org").passed is True


# ---------------------------------------------------------------------------
# C9 — Idempotent: no email if last_notified_qty == proposed_qty
# ---------------------------------------------------------------------------

def test_c9_new_qty_passes():
    # Different qty → safe to email
    assert check_c9(proposed_qty=105, last_notified_qty=150).passed is True


def test_c9_same_qty_fails():
    # Same qty → would be a duplicate send
    assert check_c9(proposed_qty=105, last_notified_qty=105).passed is False


def test_c9_no_prior_notification_passes():
    # Never notified before → safe to email
    assert check_c9(proposed_qty=105, last_notified_qty=None).passed is True

