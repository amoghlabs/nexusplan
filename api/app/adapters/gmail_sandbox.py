import uuid
from datetime import datetime, timezone
from typing import Dict, List
from app.adapters.ports import GmailPort


class GmailSandboxAdapter(GmailPort):
    def __init__(self):
        self._outbox: List[Dict[str, str]] = []

    @property
    def outbox(self) -> List[Dict[str, str]]:
        return list(self._outbox)

    def create_draft(self, to: str, subject: str, body: str) -> str:
        draft_id = f"draft_{uuid.uuid4().hex[:8]}"
        self._outbox.append({
            "id": draft_id,
            "type": "draft",
            "to": to,
            "subject": subject,
            "body": body,
            "status": "captured_draft",
            "ts": datetime.now(timezone.utc).isoformat(),
        })
        return draft_id

    def send_draft(self, draft_id: str) -> str:
        message_id = f"msg_{uuid.uuid4().hex[:8]}"
        for item in self._outbox:
            if item["id"] == draft_id:
                item["status"] = "captured_sent"
                item["message_id"] = message_id
                return message_id
        return message_id

    def send(self, to: str, subject: str, body: str) -> str:
        message_id = f"msg_{uuid.uuid4().hex[:8]}"
        self._outbox.append({
            "id": message_id,
            "type": "sent",
            "to": to,
            "subject": subject,
            "body": body,
            "status": "captured_sent",
            "ts": datetime.now(timezone.utc).isoformat(),
        })
        return message_id

