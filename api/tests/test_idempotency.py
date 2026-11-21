"""Idempotency and LLM-down fallback tests — NexusPlan P3.

Acceptance criteria from docs/SPEC.md §12:
- Idempotency test: two consecutive runs produce only one vendor email.
- LLM-down test: uses rules fallback and still passes with golden outcome.
"""

import tempfile
import pytest
from app.adapters.gmail_sandbox import GmailSandboxAdapter
from app.adapters.llm_groq import GroqLLMAdapter
from app.adapters.places_sandbox import PlacesSandboxAdapter
from app.adapters.sheets_sandbox import SheetsSandboxAdapter
from app.agent.loop import AgentLoop
from app.models import RSVP


@pytest.mark.asyncio
async def test_idempotency_two_runs_one_vendor_email():
    """Two consecutive runs after 2:00 PM cutoff must not double-send or duplicate vendor email."""
    tmp = tempfile.mktemp(suffix=".json")
    sheets = SheetsSandboxAdapter(data_path=tmp)
    gmail = GmailSandboxAdapter()
    places = PlacesSandboxAdapter()
    llm = GroqLLMAdapter(api_key="")  # deterministic fallback
    loop = AgentLoop(sheets_adapter=sheets, gmail_adapter=gmail, places_adapter=places, llm_adapter=llm)

    # Bring to 96 confirmed RSVPs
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
    sheets.update_event(rsvp_window="closed")

    # Run 1
    res1 = await loop.run(trigger="run_1")
    assert res1["status"] == "ok"
    initial_drafts_count = len(gmail.outbox)
    assert initial_drafts_count >= 1

    # Run 2 immediately after without state change
    res2 = await loop.run(trigger="run_2")
    # State is now consistent, so no second draft should be sent
    assert res2["status"] == "consistent_no_action"
    assert len(gmail.outbox) == initial_drafts_count


@pytest.mark.asyncio
async def test_llm_down_fallback_achieves_golden_outcome():
    """When LLM is down (no key or connection failure), rules fallback achieves the deck's golden outcome."""
    tmp = tempfile.mktemp(suffix=".json")
    sheets = SheetsSandboxAdapter(data_path=tmp)
    gmail = GmailSandboxAdapter()
    places = PlacesSandboxAdapter()
    # LLM adapter with empty key simulates completely offline / unavailable LLM
    llm = GroqLLMAdapter(api_key="")
    loop = AgentLoop(sheets_adapter=sheets, gmail_adapter=gmail, places_adapter=places, llm_adapter=llm)

    # 88 -> 96 confirmed RSVPs, window closed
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
    sheets.update_event(rsvp_window="closed")

    result = await loop.run(trigger="llm_down_test")

    assert result["status"] == "ok"
    assert result["summary"]["reasoner"] == "rules_fallback"
    assert result["summary"]["before"] == 150
    assert result["summary"]["after"] == 105
    assert result["summary"]["saved"] == 13500
    assert result["verification"]["verified"] is True
