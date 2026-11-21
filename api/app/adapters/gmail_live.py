import base64
from email.mime.text import MIMEText
import json
import logging
import os
from typing import Optional
import httpx

from app.adapters.ports import GmailPort
from app.adapters.gmail_sandbox import GmailSandboxAdapter
from app.config import settings
from app.security import is_recipient_allowed

logger = logging.getLogger(__name__)


class GmailLiveAdapter(GmailPort):
    """Live Gmail adapter using OAuth 2.0 user token and Gmail REST API.
    
    Reference: docs/SPEC.md §6
    """

    def __init__(self, token_file: str = "token.json"):
        self.token_file = token_file or settings.GMAIL_TOKEN_FILE
        self._fallback_adapter = GmailSandboxAdapter()

    def _get_access_token(self) -> Optional[str]:
        if not os.path.exists(self.token_file):
            return None
        try:
            with open(self.token_file, "r", encoding="utf-8") as f:
                data = json.load(f)
                return data.get("access_token") or data.get("token")
        except Exception as e:
            logger.warning(f"Failed to read Gmail token file {self.token_file}: {e}")
            return None

    def _build_raw_message(self, to: str, subject: str, body: str) -> str:
        message = MIMEText(body)
        message["to"] = to
        message["subject"] = subject
        raw = base64.urlsafe_b64encode(message.as_bytes()).decode("utf-8")
        return raw

    def create_draft(self, to: str, subject: str, body: str) -> str:
        if not is_recipient_allowed(to):
            raise ValueError(f"Recipient {to} is not in ALLOWED_RECIPIENTS")

        token = self._get_access_token()
        if not token:
            logger.warning("No Gmail OAuth token found; degrading draft creation to sandbox.")
            return self._fallback_adapter.create_draft(to, subject, body)

        url = "https://gmail.googleapis.com/gmail/v1/users/me/drafts"
        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        }
        payload = {
            "message": {
                "raw": self._build_raw_message(to, subject, body),
            }
        }

        try:
            with httpx.Client(timeout=10.0) as client:
                res = client.post(url, headers=headers, json=payload)
                if res.status_code in (200, 201):
                    data = res.json()
                    draft_id = data.get("id", f"live_draft_{res.status_code}")
                    # Also log in sandbox outbox for transparent UI inspector display
                    self._fallback_adapter.create_draft(to, subject, body)
                    return draft_id
                else:
                    logger.warning(f"Gmail create_draft returned {res.status_code}: {res.text}")
        except Exception as e:
            logger.warning(f"Gmail create_draft failed: {e}")

        return self._fallback_adapter.create_draft(to, subject, body)

    def send_draft(self, draft_id: str) -> str:
        token = self._get_access_token()
        if not token:
            return self._fallback_adapter.send_draft(draft_id)

        url = "https://gmail.googleapis.com/gmail/v1/users/me/drafts/send"
        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        }
        payload = {"id": draft_id}

        try:
            with httpx.Client(timeout=10.0) as client:
                res = client.post(url, headers=headers, json=payload)
                if res.status_code in (200, 201):
                    data = res.json()
                    return data.get("id", f"live_msg_{res.status_code}")
                else:
                    logger.warning(f"Gmail send_draft returned {res.status_code}: {res.text}")
        except Exception as e:
            logger.warning(f"Gmail send_draft failed: {e}")

        return self._fallback_adapter.send_draft(draft_id)

    def send(self, to: str, subject: str, body: str) -> str:
        if not is_recipient_allowed(to):
            raise ValueError(f"Recipient {to} is not in ALLOWED_RECIPIENTS")

        token = self._get_access_token()
        if not token:
            logger.warning("No Gmail OAuth token found; degrading send to sandbox outbox.")
            return self._fallback_adapter.send(to, subject, body)

        url = "https://gmail.googleapis.com/gmail/v1/users/me/messages/send"
        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        }
        payload = {
            "raw": self._build_raw_message(to, subject, body),
        }

        try:
            with httpx.Client(timeout=10.0) as client:
                res = client.post(url, headers=headers, json=payload)
                if res.status_code in (200, 201):
                    data = res.json()
                    msg_id = data.get("id", f"live_msg_{res.status_code}")
                    self._fallback_adapter.send(to, subject, body)
                    return msg_id
                else:
                    logger.warning(f"Gmail send returned {res.status_code}: {res.text}")
        except Exception as e:
            logger.warning(f"Gmail send failed: {e}")

        return self._fallback_adapter.send(to, subject, body)
