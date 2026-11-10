"""Act stage of the agent loop."""

from typing import Any, Dict, List
from app.models import Action


def execute_actions(actions: List[Action], sheets_adapter, gmail_adapter) -> List[Dict[str, Any]]:
    results = []
    for action in actions:
        if action.type == "set_catering_qty":
            sheets_adapter.update_event(catering_qty=action.params["qty"])
            results.append({"type": action.type, "status": "done"})
        elif action.type == "set_food_budget":
            sheets_adapter.update_event(food_budget=action.params["amount"])
            sheets_adapter.update_budget(action.params["amount"])
            results.append({"type": action.type, "status": "done"})
        elif action.type == "draft_vendor_email":
            draft_id = gmail_adapter.create_draft(
                to=action.params["to"],
                subject=action.params["subject"],
                body=action.params["body"],
            )
            results.append({"type": action.type, "status": "done", "draft_id": draft_id})
        elif action.type == "notify_organizer":
            results.append({"type": action.type, "status": "done"})
        elif action.type == "flag_conflict":
            sheets_adapter.update_event(status="needs_attention")
            results.append({"type": action.type, "status": "done"})
    return results

