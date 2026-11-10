import time
from collections import defaultdict
from typing import Dict, List
from fastapi import HTTPException, Header, Request, status
from app.config import settings

# In-memory IP rate limiter: ip -> list of timestamps
_rate_limits: Dict[str, List[float]] = defaultdict(list)


def verify_organizer_key(x_organizer_key: str = Header(default="", alias="X-Organizer-Key")):
    """Validates organizer key if configured in settings."""
    if settings.ORGANIZER_KEY and x_organizer_key != settings.ORGANIZER_KEY:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing X-Organizer-Key header",
        )


def check_rate_limit(request: Request, max_per_minute: int = 5):
    """Simple rate limit check per client IP."""
    client_ip = request.client.host if request.client else "unknown"
    now = time.time()
    
    # Prune timestamps older than 60s
    _rate_limits[client_ip] = [t for t in _rate_limits[client_ip] if now - t < 60]
    
    if len(_rate_limits[client_ip]) >= max_per_minute:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Rate limit exceeded. Please wait a minute before retrying.",
        )
    
    _rate_limits[client_ip].append(now)


def is_recipient_allowed(email: str) -> bool:
    """Verifies that an email is in the allowlist."""
    normalized = email.strip().lower()
    return normalized in settings.allowed_recipients_list

