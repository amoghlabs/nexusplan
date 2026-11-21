"""Sandbox adapter tests — SheetsPort, GmailPort, PlacesPort — NexusPlan P2."""

import os
import tempfile
import json
import pytest

from app.adapters.sheets_sandbox import SheetsSandboxAdapter
from app.adapters.gmail_sandbox import GmailSandboxAdapter
from app.adapters.places_sandbox import PlacesSandboxAdapter
from app.models import RSVP


# ---------------------------------------------------------------------------
# Sheets sandbox
# ---------------------------------------------------------------------------

def _fresh_sheets() -> SheetsSandboxAdapter:
    """Returns a SheetsSandboxAdapter backed by a temp file."""
    tmp = tempfile.mktemp(suffix=".json")
    return SheetsSandboxAdapter(data_path=tmp)


def test_sheets_read_all_returns_seed():
    adapter = _fresh_sheets()
    state = adapter.read_all()
    assert state["event"]["name"] == "Neural Nexus Meet-Up"
    assert len(state["rsvps"]) == 88  # baseline seed
    assert len(state["vendors"]) == 3
    assert len(state["budget"]) == 3


def test_sheets_append_rsvp():
    adapter = _fresh_sheets()
    rsvp = RSVP(
        id="rsvp_test001",
        ts="2026-11-10T15:00:00",
        name="Test Guest",
        email="test@example.org",
        guests=1,
        status="confirmed",
        source="web",
    )
    adapter.append_rsvp(rsvp)
    state = adapter.read_all()
    emails = [r["email"] for r in state["rsvps"]]
    assert "test@example.org" in emails


def test_sheets_update_event():
    adapter = _fresh_sheets()
    result = adapter.update_event(catering_qty=105, rsvp_window="closed")
    assert result.catering_qty == 105
    assert result.rsvp_window == "closed"
    # Persistence: re-read from state
    assert adapter.read_all()["event"]["catering_qty"] == 105


def test_sheets_update_vendor():
    adapter = _fresh_sheets()
    vendor = adapter.update_vendor("v1", price_per_plate=360)
    assert vendor is not None
    assert vendor.price_per_plate == 360


def test_sheets_update_vendor_missing_id_returns_none():
    adapter = _fresh_sheets()
    result = adapter.update_vendor("nonexistent", price_per_plate=400)
    assert result is None


def test_sheets_update_budget():
    adapter = _fresh_sheets()
    adapter.update_budget(31500)
    for b in adapter.read_all()["budget"]:
        if b["category"] == "Food":
            assert b["allocated"] == 31500
            break


def test_sheets_open_url_returns_string():
    adapter = _fresh_sheets()
    url = adapter.open_url()
    assert isinstance(url, str)
    assert url.startswith("https://")


# ---------------------------------------------------------------------------
# Gmail sandbox
# ---------------------------------------------------------------------------

def test_gmail_create_draft():
    adapter = GmailSandboxAdapter()
    draft_id = adapter.create_draft(
        to="vendor@example.org",
        subject="Catering Update",
        body="Please reduce from 150 to 105 meals.",
    )
    assert draft_id.startswith("draft_")
    assert len(adapter.outbox) == 1
    assert adapter.outbox[0]["status"] == "captured_draft"


def test_gmail_send_draft():
    adapter = GmailSandboxAdapter()
    draft_id = adapter.create_draft("vendor@example.org", "Subj", "Body")
    msg_id = adapter.send_draft(draft_id)
    assert msg_id.startswith("msg_")
    # Draft entry should now be marked sent
    assert adapter.outbox[0]["status"] == "captured_sent"


def test_gmail_send_direct():
    adapter = GmailSandboxAdapter()
    msg_id = adapter.send("vendor@example.org", "Subj", "Body")
    assert msg_id.startswith("msg_")
    assert adapter.outbox[0]["status"] == "captured_sent"


def test_gmail_outbox_accumulates():
    adapter = GmailSandboxAdapter()
    adapter.create_draft("vendor@example.org", "S1", "B1")
    adapter.create_draft("vendor@example.org", "S2", "B2")
    assert len(adapter.outbox) == 2


def test_gmail_sandbox_never_actually_sends():
    """All gmail sandbox items are captured — never sent for real."""
    adapter = GmailSandboxAdapter()
    adapter.send("vendor@example.org", "Test", "Body")
    for item in adapter.outbox:
        assert "captured" in item["status"]


# ---------------------------------------------------------------------------
# Places sandbox
# ---------------------------------------------------------------------------

def test_places_search_returns_list():
    adapter = PlacesSandboxAdapter()
    results = adapter.search("event hall", near="Bangalore")
    assert isinstance(results, list)
    assert len(results) > 0


def test_places_search_max_results():
    adapter = PlacesSandboxAdapter()
    results = adapter.search("hall", max_results=2)
    assert len(results) <= 2


def test_places_entries_have_required_keys():
    adapter = PlacesSandboxAdapter()
    for place in adapter.search("hall"):
        assert "id" in place
        assert "displayName" in place
        assert "formattedAddress" in place
        assert "googleMapsUri" in place
        assert place.get("source") == "sample"

