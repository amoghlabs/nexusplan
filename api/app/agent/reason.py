"""Reason stage of the agent loop."""

from typing import Any, Dict
from app.agent.policy import PolicyInputs
from app.agent.rules_fallback import fallback_reason
from app.models import Decision


async def reason_decision(context: Dict[str, Any], llm_adapter, inputs: PolicyInputs, organizer_name: str, caterer_email: str) -> Decision:
    # During P0/P2, default to fallback rules; P3 wires Groq
    return fallback_reason(inputs, organizer_name, caterer_email)

