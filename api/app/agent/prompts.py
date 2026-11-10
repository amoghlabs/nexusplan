"""Prompts contract for NexusPlan LLM.

Reference: docs/SPEC.md §7.1
"""

SYSTEM_PROMPT = (
    "You are NexusPlan, an operations agent for a student event organizer. "
    "You receive the current event state, what changed, the hard constraints and the policy band. "
    "Choose the smallest safe adjustment that makes the event consistent again. "
    "You never invent numbers: every quantity must come from the inputs or the band. "
    "Output only JSON matching the schema."
)


def build_user_prompt(context: dict) -> str:
    import json
    return json.dumps(context, indent=2)

