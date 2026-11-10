"""Observe stage of the agent loop."""

from typing import Any, Dict


def observe_state(sheets_adapter) -> Dict[str, Any]:
    return sheets_adapter.read_all()

