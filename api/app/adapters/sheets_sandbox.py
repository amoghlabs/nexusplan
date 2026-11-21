import json
import os
from typing import Any, Dict, List, Optional
from app.adapters.ports import SheetsPort
from app.models import ActionLogEntry, EventState, RSVP, Vendor


class SheetsSandboxAdapter(SheetsPort):
    def __init__(self, data_path: str = ".data/sandbox.json"):
        self.data_path = data_path
        self._state: Dict[str, Any] = self._load_or_init()

    def _load_or_init(self) -> Dict[str, Any]:
        if os.path.exists(self.data_path):
            try:
                with open(self.data_path, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception:
                pass

        initial = self._initial_seed()
        self._save(initial)
        return initial

    def reset_to_seed(self) -> Dict[str, Any]:
        initial = self._initial_seed()
        self._state = initial
        self._save(initial)
        return initial

    def _initial_seed(self) -> Dict[str, Any]:
        # Default initial seed data per CONTENT.md
        return {
            "event": {
                "name": "Neural Nexus Meet-Up",
                "event_start": "2026-11-17T10:00:00+05:30",
                "venue_name": "Hall A",
                "venue_capacity": 200,
                "planned_headcount": 150,
                "rsvp_cutoff": "14:00",
                "rsvp_window": "open",
                "per_plate": 300,
                "buffer_pct": 10,
                "replan_threshold_meals": 5,
                "food_budget_ceiling": 45000,
                "total_budget": 84000,
                "catering_qty": 150,
                "food_budget": 45000,
                "status": "stable",
                "last_run_id": None,
                "updated_at": "2026-11-10T14:00:00+05:30",
            },
            "rsvps": [
                {
                    "id": f"rsvp_{i}",
                    "ts": "2026-11-10T13:00:00+05:30",
                    "name": f"Guest {i}",
                    "email": f"guest{i}@example.org",
                    "guests": 1,
                    "status": "confirmed",
                    "source": "simulator",
                }
                for i in range(1, 89)  # 88 baseline confirmed RSVPs
            ],
            "budget": [
                {"category": "Venue", "allocated": 24000, "note": "Hall A campus booking"},
                {"category": "Food", "allocated": 45000, "note": "Catering allocation"},
                {"category": "Vendor/AV", "allocated": 15000, "note": "LightWorks AV"},
            ],
            "vendors": [
                {
                    "id": "v1",
                    "name": "Annapurna Caterers",
                    "category": "catering",
                    "email": "vendor@example.org",
                    "price_per_plate": 300,
                    "min_order": 50,
                    "change_cutoff_hours": 24,
                    "last_notified_qty": 150,
                    "status": "active",
                },
                {
                    "id": "v2",
                    "name": "Campus Events Office",
                    "category": "venue",
                    "email": "vendor@example.org",
                    "price_per_plate": None,
                    "min_order": None,
                    "change_cutoff_hours": 48,
                    "last_notified_qty": None,
                    "status": "active",
                },
                {
                    "id": "v3",
                    "name": "LightWorks AV",
                    "category": "av",
                    "email": "vendor@example.org",
                    "price_per_plate": None,
                    "min_order": None,
                    "change_cutoff_hours": 24,
                    "last_notified_qty": None,
                    "status": "active",
                },
            ],
            "action_log": [],
        }

    def _save(self, state: Dict[str, Any]) -> None:
        try:
            os.makedirs(os.path.dirname(self.data_path), exist_ok=True)
            with open(self.data_path, "w", encoding="utf-8") as f:
                json.dump(state, f, indent=2)
        except Exception:
            pass

    def read_all(self) -> Dict[str, Any]:
        return self._state

    def append_rsvp(self, rsvp: RSVP) -> None:
        self._state["rsvps"].append(rsvp.model_dump())
        self._save(self._state)

    def update_event(self, **kv) -> EventState:
        self._state["event"].update(kv)
        self._save(self._state)
        return EventState(**self._state["event"])

    def update_vendor(self, vendor_id: str, **kv) -> Optional[Vendor]:
        for v in self._state["vendors"]:
            if v["id"] == vendor_id:
                v.update(kv)
                self._save(self._state)
                return Vendor(**v)
        return None

    def update_budget(self, food_allocated: int) -> None:
        for b in self._state["budget"]:
            if b["category"] == "Food":
                b["allocated"] = food_allocated
        self._save(self._state)

    def append_log(self, entry: ActionLogEntry) -> None:
        self._state["action_log"].append(entry.model_dump())
        self._save(self._state)

    def open_url(self) -> str:
        return "https://docs.google.com/spreadsheets/d/sandbox-demo-sheet/edit#gid=0"

