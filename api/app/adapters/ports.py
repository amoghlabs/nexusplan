from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional
from app.models import ActionLogEntry, Decision, EventState, RSVP, Vendor


class SheetsPort(ABC):
    @abstractmethod
    def read_all(self) -> Dict[str, Any]:
        """Reads all tabs: Event, RSVPs, Budget, Vendors, ActionLog."""
        pass

    @abstractmethod
    def append_rsvp(self, rsvp: RSVP) -> None:
        """Appends an RSVP record."""
        pass

    @abstractmethod
    def update_event(self, **kv) -> EventState:
        """Updates event key-value fields."""
        pass

    @abstractmethod
    def update_vendor(self, vendor_id: str, **kv) -> Optional[Vendor]:
        """Updates vendor record."""
        pass

    @abstractmethod
    def update_budget(self, food_allocated: int) -> None:
        """Updates budget allocated for food."""
        pass

    @abstractmethod
    def append_log(self, entry: ActionLogEntry) -> None:
        """Appends an action log entry."""
        pass

    @abstractmethod
    def open_url(self) -> str:
        """Returns deep link to the spreadsheet."""
        pass


class GmailPort(ABC):
    @abstractmethod
    def create_draft(self, to: str, subject: str, body: str) -> str:
        """Creates an email draft and returns draft id."""
        pass

    @abstractmethod
    def send_draft(self, draft_id: str) -> str:
        """Sends an existing draft by id and returns message id."""
        pass

    @abstractmethod
    def send(self, to: str, subject: str, body: str) -> str:
        """Directly sends an email and returns message id."""
        pass


class PlacesPort(ABC):
    @abstractmethod
    def search(self, query: str, near: str = "", max_results: int = 5) -> List[Dict[str, Any]]:
        """Searches places and returns candidate list."""
        pass


class LLMPort(ABC):
    @abstractmethod
    async def reason(self, context: Dict[str, Any]) -> Decision:
        """Invokes LLM with context and returns Decision."""
        pass

    @abstractmethod
    def active_model(self) -> str:
        """Returns the active model identifier."""
        pass

