from typing import Any, Dict, Optional
from app.adapters.ports import SheetsPort
from app.models import ActionLogEntry, EventState, RSVP, Vendor


class SheetsLiveAdapter(SheetsPort):
    """Live Google Sheets adapter using gspread and service account credentials."""
    def __init__(self, service_account_file: str = "", sheet_id: str = ""):
        self.service_account_file = service_account_file
        self.sheet_id = sheet_id

    def read_all(self) -> Dict[str, Any]:
        raise NotImplementedError("Live Sheets adapter requires Phase P5 credentials.")

    def append_rsvp(self, rsvp: RSVP) -> None:
        raise NotImplementedError("Live Sheets adapter requires Phase P5 credentials.")

    def update_event(self, **kv) -> EventState:
        raise NotImplementedError("Live Sheets adapter requires Phase P5 credentials.")

    def update_vendor(self, vendor_id: str, **kv) -> Optional[Vendor]:
        raise NotImplementedError("Live Sheets adapter requires Phase P5 credentials.")

    def update_budget(self, food_allocated: int) -> None:
        raise NotImplementedError("Live Sheets adapter requires Phase P5 credentials.")

    def append_log(self, entry: ActionLogEntry) -> None:
        raise NotImplementedError("Live Sheets adapter requires Phase P5 credentials.")

    def open_url(self) -> str:
        if self.sheet_id:
            return f"https://docs.google.com/spreadsheets/d/{self.sheet_id}/edit#gid=0"
        return "https://docs.google.com/spreadsheets"

