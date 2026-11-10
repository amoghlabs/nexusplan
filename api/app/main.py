import uuid
from typing import Any, Dict, Optional
from fastapi import BackgroundTasks, Depends, FastAPI, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from app.adapters.gmail_sandbox import GmailSandboxAdapter
from app.adapters.llm_groq import GroqLLMAdapter
from app.adapters.places_sandbox import PlacesSandboxAdapter
from app.adapters.sheets_sandbox import SheetsSandboxAdapter
from app.agent.loop import AgentLoop
from app.audit import audit_trail
from app.config import settings
from app.events import event_bus
from app.models import RSVP
from app.security import check_rate_limit, verify_organizer_key

app = FastAPI(
    title="NexusPlan API",
    description="Backend orchestration service for NexusPlan closed-loop event operations agent.",
    version="0.1.0",
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Adapters initialization
sheets_adapter = SheetsSandboxAdapter()
gmail_adapter = GmailSandboxAdapter()
places_adapter = PlacesSandboxAdapter()
llm_adapter = GroqLLMAdapter()

agent_loop = AgentLoop(
    sheets_adapter=sheets_adapter,
    gmail_adapter=gmail_adapter,
    places_adapter=places_adapter,
    llm_adapter=llm_adapter,
)


@app.get("/health")
def get_health() -> Dict[str, Any]:
    return {
        "status": "ok",
        "data_mode": settings.DATA_MODE,
        "mail_mode": settings.SEND_MODE,
        "model": llm_adapter.active_model(),
        "integrations": {
            "sheets": "sandbox" if settings.DATA_MODE == "sandbox" else "live",
            "gmail": "sandbox" if settings.SEND_MODE == "sandbox" else "live",
            "places": "sandbox" if not settings.PLACES_API_KEY else "live",
            "groq": "live" if settings.GROQ_API_KEY else "fallback",
        },
    }


@app.get("/event")
def get_event() -> Dict[str, Any]:
    state = sheets_adapter.read_all()
    return state


@app.get("/stream")
async def get_stream(request: Request, last_event_id: Optional[str] = Query(default=None, alias="Last-Event-ID")):
    return StreamingResponse(
        event_bus.subscribe(last_event_id),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


class PublicRsvpRequest(BaseModel):
    name: str
    email: str
    guests: int = Field(default=1, ge=1, le=10)
    honeypot: str = ""


@app.post("/rsvp")
def post_rsvp(
    payload: PublicRsvpRequest,
    request: Request,
    _rate: None = Depends(check_rate_limit),
) -> Dict[str, Any]:
    # Honeypot spam check
    if payload.honeypot:
        return {"status": "ignored"}

    rsvp = RSVP(
        id=f"rsvp_{uuid.uuid4().hex[:8]}",
        ts=uuid.uuid4().hex,
        name=payload.name,
        email=payload.email,
        guests=payload.guests,
        status="confirmed",
        source="web",
    )
    sheets_adapter.append_rsvp(rsvp)
    event_bus.publish("rsvp.added", rsvp.model_dump())
    return {"status": "ok", "rsvp_id": rsvp.id}


@app.post("/loop/run")
async def post_loop_run(_auth: None = Depends(verify_organizer_key)) -> Dict[str, Any]:
    result = await agent_loop.run(trigger="api_manual")
    return result


@app.post("/sim/replay")
async def post_sim_replay(_auth: None = Depends(verify_organizer_key)) -> Dict[str, Any]:
    """Replays the 2:00 PM problem end-to-end in sandbox."""
    sheets_adapter.update_event(rsvp_window="closed")
    result = await agent_loop.run(trigger="sim_replay")
    return result


@app.post("/sim/close-window")
async def post_sim_close_window(_auth: None = Depends(verify_organizer_key)) -> Dict[str, Any]:
    sheets_adapter.update_event(rsvp_window="closed")
    event_bus.publish("state.updated", {"rsvp_window": "closed"})
    return {"status": "ok", "window": "closed"}


@app.post("/sim/reset")
def post_sim_reset(_auth: None = Depends(verify_organizer_key)) -> Dict[str, Any]:
    sheets_adapter._state = sheets_adapter._load_or_init()
    return {"status": "ok"}


@app.get("/audit")
def get_audit(verify: bool = False) -> Dict[str, Any]:
    return {
        "entries": audit_trail.entries,
        "is_valid": audit_trail.verify_chain() if verify else None,
    }


@app.get("/outbox")
def get_outbox() -> Dict[str, Any]:
    return {
        "outbox": gmail_adapter.outbox,
    }

