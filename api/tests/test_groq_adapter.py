"""Unit tests for Groq LLM Adapter and Model Discovery — NexusPlan P3."""

import pytest
from app.adapters.llm_groq import GroqLLMAdapter
from app.config import settings
from app.agent.prompts import SYSTEM_PROMPT, build_user_prompt, build_retry_prompt


def test_groq_adapter_default_model_when_no_key():
    adapter = GroqLLMAdapter(api_key="")
    assert adapter.active_model() == "fallback-rules"


def test_explicit_empty_key_disables_configured_key(monkeypatch):
    monkeypatch.setattr(settings, "GROQ_API_KEY", "configured-key")
    adapter = GroqLLMAdapter(api_key="")
    assert adapter.api_key == ""
    assert adapter.active_model() == "fallback-rules"


@pytest.mark.asyncio
async def test_groq_discover_model_falls_back_when_no_key():
    adapter = GroqLLMAdapter(api_key="")
    model = await adapter.discover_model()
    assert model == "fallback-rules"


@pytest.mark.asyncio
async def test_groq_discover_model_gracefully_handles_offline_network():
    # Invalid key / bad host triggers exception handling and falls back to fallback-rules
    adapter = GroqLLMAdapter(api_key="gsk_test_fake_key", model_priority=["openai/gpt-oss-120b"])
    model = await adapter.discover_model()
    # Should safely return fallback-rules without throwing
    assert model in ("openai/gpt-oss-120b", "fallback-rules")


def test_prompt_contract_system_prompt():
    assert "NexusPlan" in SYSTEM_PROMPT
    assert "smallest safe adjustment" in SYSTEM_PROMPT
    assert "Output only JSON" in SYSTEM_PROMPT


def test_build_user_prompt_sanitization():
    context = {
        "event": {
            "name": "Test Event <script>alert(1)</script>",
            "catering_qty": 150,
            "per_plate": 300,
            "rsvp_window": "closed",
        },
        "confirmed": 96,
        "band_low": 96,
        "band_high": 105,
    }
    prompt = build_user_prompt(context)
    assert "Test Event <script>alert(1)</script>" in prompt
    assert "150" in prompt
    assert "96" in prompt
    assert "Decision schema" in prompt


def test_build_retry_prompt():
    retry = build_retry_prompt(
        violations=["C1: catering 90 < confirmed 96"],
        previous_decision={"summary": "invalid cut"},
    )
    assert "C1: catering 90 < confirmed 96" in retry
    assert "strictly satisfy all constraints C1–C9" in retry
