"""Integration tests for the Closed Agent Loop — NexusPlan P3."""

import tempfile
import pytest
from app.adapters.gmail_sandbox import GmailSandboxAdapter
from app.adapters.llm_groq import GroqLLMAdapter
from app.adapters.places_sandbox import PlacesSandboxAdapter
from app.adapters.sheets_sandbox import SheetsSandboxAdapter
from app.agent.loop import AgentLoop
from app.audit import audit_trail
from app.models import RSVP


def _setup_test_loop():
    tmp = tempfile.mktemp(suffix=".json")
    sheets = SheetsSandboxAdapter(data_path=tmp)
    gmail = GmailSandboxAdapter()
    places = PlacesSandboxAdapter()
    llm = GroqLLMAdapter(api_key="")  # uses rules fallback
    loop = AgentLoop(
        sheets_adapter=sheets,
        gmail_adapter=gmail,
        places_adapter=places,
        llm_adapter=llm,
    )
    return loop, sheets, gmail, places, llm


@pytest.mark.asyncio
async def test_loop_executes_observe_reason_act_verify():
    loop, sheets, gmail, places, llm = _setup_test_loop()

    # Simulate 8 new RSVPs arriving (total 96 confirmed)
    for i in range(89, 97):
        sheets.append_rsvp(
            RSVP(
                id=f"rsvp_{i}",
                ts="2026-11-10T13:55:00",
                name=f"Guest {i}",
                email=f"guest{i}@example.org",
                guests=1,
                status="confirmed",
                source="simulator",
            )
        )
    # Close window
    sheets.update_event(rsvp_window="closed")

    # Run loop
    result = await loop.run(trigger="test_run")

    assert result["status"] == "ok"
    assert result["verification"]["verified"] is True
    assert result["verification"]["actual_qty"] == 105
    assert result["summary"]["before"] == 150
    assert result["summary"]["after"] == 105
    assert result["summary"]["saved"] == 13500

    # Read back sheet
    state = sheets.read_all()
    assert state["event"]["catering_qty"] == 105
    assert state["event"]["food_budget"] == 31500
    assert state["event"]["status"] == "consistent"

    # Outbox should have the drafted vendor email
    assert len(gmail.outbox) >= 1
    draft = gmail.outbox[0]
    assert "105" in draft["body"]

    # Audit chain should be verified
    assert audit_trail.verify_chain() is True


@pytest.mark.asyncio
async def test_loop_no_action_when_already_consistent():
    loop, sheets, gmail, places, llm = _setup_test_loop()

    # Initial state with open window and 88 confirmed RSVPs with qty=150 is consistent
    result = await loop.run(trigger="test_consistent")
    assert result["status"] == "consistent_no_action"
    assert result["summary"]["saved"] == 0
    # No new drafts created
    assert len(gmail.outbox) == 0


@pytest.mark.asyncio
async def test_loop_escalates_on_hard_conflict():
    loop, sheets, gmail, places, llm = _setup_test_loop()

    # 210 confirmed RSVPs exceeds venue capacity (200)
    for i in range(89, 211):
        sheets.append_rsvp(
            RSVP(
                id=f"rsvp_{i}",
                ts="2026-11-10T13:55:00",
                name=f"Guest {i}",
                email=f"guest{i}@example.org",
                guests=1,
                status="confirmed",
                source="simulator",
            )
        )
    sheets.update_event(rsvp_window="closed")

    result = await loop.run(trigger="test_capacity_conflict")
    state = sheets.read_all()
    assert state["event"]["status"] == "needs_attention"
