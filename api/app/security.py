import time
import re
from collections import defaultdict
from typing import Dict, List
from fastapi import HTTPException, Header, Request, status
from app.config import settings

# In-memory IP rate limiter: ip -> list of timestamps
_rate_limits: Dict[str, List[float]] = defaultdict(list)
_EMAIL_PATTERN = re.compile(r"[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}", re.IGNORECASE)


def redact_email_addresses(value: str) -> str:
    """Hide email addresses before user-facing event and draft data is published."""
    return _EMAIL_PATTERN.sub("[email hidden]", value)


def verify_organizer_key(x_organizer_key: str = Header(default="", alias="X-Organizer-Key")):
    """Fail closed for live operations and validate any configured organizer key."""
    live_operations = (
        settings.DATA_MODE.strip().lower() == "live"
        or (settings.SEND_MODE == "send" and settings.ENABLE_LIVE_GMAIL)
    )
    if live_operations and not settings.ORGANIZER_KEY:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Set ORGANIZER_KEY before enabling live operations.",
        )
    if settings.ORGANIZER_KEY and x_organizer_key != settings.ORGANIZER_KEY:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing X-Organizer-Key header",
        )


def check_rate_limit(request: Request, max_per_minute: int = 5):
    """Simple rate limit check per client IP for public RSVP writes."""
    client_ip = request.client.host if request.client else "unknown"
    key = f"rsvp:{client_ip}"
    now = time.time()

    _rate_limits[key] = [t for t in _rate_limits[key] if now - t < 60]

    if len(_rate_limits[key]) >= max_per_minute:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Rate limit exceeded. Please wait a minute before retrying.",
        )

    _rate_limits[key].append(now)


def check_llm_rate_limit(request: Request, max_per_minute: int = 30):
    """Rate limit check per client IP on LLM-backed loop/simulation endpoints."""
    client_ip = request.client.host if request.client else "unknown"
    key = f"llm:{client_ip}"
    now = time.time()

    _rate_limits[key] = [t for t in _rate_limits[key] if now - t < 60]

    if len(_rate_limits[key]) >= max_per_minute:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Agent loop rate limit exceeded. Please wait a minute before retrying.",
        )

    _rate_limits[key].append(now)


def is_recipient_allowed(email: str) -> bool:
    """Verifies that an email is in the allowlist."""
    normalized = email.strip().lower()
    return normalized in settings.allowed_recipients_list


