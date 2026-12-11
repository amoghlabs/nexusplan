import asyncio
from contextlib import asynccontextmanager
from typing import Any, Dict, Optional
import uuid
from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

import os
from app.adapters.gmail_live import GmailLiveAdapter
from app.adapters.gmail_sandbox import GmailSandboxAdapter
from app.adapters.llm_groq import GroqLLMAdapter
from app.adapters.places_live import PlacesLiveAdapter
from app.adapters.places_sandbox import PlacesSandboxAdapter
from app.adapters.sheets_live import SheetsLiveAdapter
from app.adapters.sheets_sandbox import SheetsSandboxAdapter
from app.agent.loop import AgentLoop
from app.audit import audit_trail
from app.config import settings
from app.events import event_bus
from app.models import RSVP
from app.security import (
    check_llm_rate_limit,
    check_rate_limit,
    redact_email_addresses,
    verify_organizer_key,
)

# Adapters initialization with graceful degradation (live Gmail requires explicit opt-in)
sheets_adapter = (
    SheetsLiveAdapter() if settings.DATA_MODE == "live" else SheetsSandboxAdapter()
)
gmail_adapter = (
    GmailLiveAdapter()
    if (
        settings.DATA_MODE == "live"
        and settings.SEND_MODE == "send"
        and settings.ENABLE_LIVE_GMAIL
    )
    else GmailSandboxAdapter()
)
places_adapter = (
    PlacesLiveAdapter() if settings.PLACES_API_KEY else PlacesSandboxAdapter()
)
llm_adapter = GroqLLMAdapter()

agent_loop = AgentLoop(
    sheets_adapter=sheets_adapter,
    gmail_adapter=gmail_adapter,
    places_adapter=places_adapter,
    llm_adapter=llm_adapter,
)


def public_event_snapshot(state: Dict[str, Any]) -> Dict[str, Any]:
    """Return only the event fields needed by the public dashboard."""
    return {
        "event": {
            key: redact_email_addresses(value) if isinstance(value, str) else value
            for key, value in state.get("event", {}).items()
        },
        "rsvps": [
            {
                "guests": rsvp.get("guests", 1),
                "status": rsvp.get("status", "confirmed"),
                "source": rsvp.get("source", "web"),
            }
            for rsvp in state.get("rsvps", [])
        ],
        "budget": [
            {key: item[key] for key in ("category", "allocated") if key in item}
            for item in state.get("budget", [])
        ],
        "vendors": [
            {
                key: redact_email_addresses(value) if isinstance(value, str) else value
                for key, value in vendor.items()
                if key != "email"
            }
            for vendor in state.get("vendors", [])
        ],
    }


def public_loop_result(result: Dict[str, Any]) -> Dict[str, Any]:
    """Keep private action parameters out of public simulation responses."""
    return {
        key: result[key]
        for key in ("run_id", "trigger", "status", "summary")
        if key in result
    }


def require_sandbox_simulation() -> None:
    if (
        settings.DATA_MODE.strip().lower() != "sandbox"
        or (settings.SEND_MODE == "send" and settings.ENABLE_LIVE_GMAIL)
    ):
        raise HTTPException(
            status_code=409,
            detail="Simulation controls are available only in sandbox mode.",
        )


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Discover Groq models on boot (non-blocking)
    if settings.GROQ_API_KEY:
        try:
            await asyncio.wait_for(llm_adapter.discover_model(), timeout=5.0)
        except Exception:
            pass
    yield


app = FastAPI(
    title="NexusPlan API",
    description="Backend orchestration service for NexusPlan closed-loop event operations agent.",
    version="0.1.0",
    lifespan=lifespan,
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def get_health() -> Dict[str, Any]:
    sheets_live_ready = bool(
        settings.DATA_MODE == "live"
        and os.path.exists(settings.GOOGLE_SERVICE_ACCOUNT_FILE)
        and settings.SHEET_ID
    )
    sheets_status = (
        "live"
        if sheets_live_ready
        else ("degraded" if settings.DATA_MODE == "live" else "sandbox")
    )

    mail_live_enabled = bool(
        settings.DATA_MODE == "live"
        and settings.SEND_MODE == "send"
        and settings.ENABLE_LIVE_GMAIL
    )
    mail_live_ready = bool(
        mail_live_enabled
        and os.path.exists(settings.GMAIL_TOKEN_FILE)
    )
    mail_status = (
        "live"
        if mail_live_ready
        else ("degraded" if mail_live_enabled else "sandbox")
    )

    places_status = "live" if settings.PLACES_API_KEY else "sandbox"
    groq_status = "live" if settings.GROQ_API_KEY else "fallback"

    overall_status = "ok"
    if sheets_status == "degraded" or mail_status == "degraded":
        overall_status = "degraded"

    return {
        "status": overall_status,
        "data_mode": settings.DATA_MODE,
        "mail_mode": "send" if mail_live_enabled else "draft",
        "model": llm_adapter.active_model(),
        "integrations": {
            "sheets": sheets_status,
            "gmail": mail_status,
            "places": places_status,
            "groq": groq_status,
        },
    }


@app.get("/event")
def get_event() -> Dict[str, Any]:
    return public_event_snapshot(sheets_adapter.read_all())


@app.get("/stream")
async def get_stream(last_event_id: Optional[str] = Query(default=None, alias="Last-Event-ID")):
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
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=254)
    guests: int = Field(default=1, ge=1, le=10)
    honeypot: str = ""


@app.post("/rsvp")
async def post_rsvp(
    payload: PublicRsvpRequest,
    _rate: None = Depends(check_rate_limit),
) -> Dict[str, Any]:
    # Honeypot spam check
    if payload.honeypot:
        return {"status": "ignored"}

    is_sandbox = settings.DATA_MODE.strip().lower() == "sandbox"
    rsvp = RSVP(
        id=f"rsvp_{uuid.uuid4().hex[:8]}",
        ts=uuid.uuid4().hex,
        # Public sandbox runs count attendance without retaining visitor contact details.
        name="Guest" if is_sandbox else payload.name,
        email="" if is_sandbox else payload.email,
        guests=payload.guests,
        status="confirmed",
        source="web",
    )
    sheets_adapter.append_rsvp(rsvp)
    event_bus.publish(
        "rsvp.added",
        {"guests": rsvp.guests, "status": rsvp.status, "source": rsvp.source},
    )
    
    # Trigger loop on RSVP change
    asyncio.create_task(agent_loop.run(trigger="rsvp_added"))
    return {"status": "ok", "rsvp_id": rsvp.id}


@app.post("/loop/run")
async def post_loop_run(
    _auth: None = Depends(verify_organizer_key),
    _rate: None = Depends(check_llm_rate_limit),
) -> Dict[str, Any]:
    result = await agent_loop.run(trigger="api_manual")
    return public_loop_result(result)


@app.post("/sim/replay")
async def post_sim_replay(
    _auth: None = Depends(verify_organizer_key),
    _rate: None = Depends(check_llm_rate_limit),
) -> Dict[str, Any]:
    """Replays the 2:00 PM problem end-to-end in sandbox: 88 -> 96 RSVPs, window closes."""
    require_sandbox_simulation()
    # Reset to baseline seed
    sheets_adapter.reset_to_seed()
    
    # Add 8 RSVPs (to reach 96 confirmed)
    for i in range(89, 97):
        sheets_adapter.append_rsvp(
            RSVP(
                id=f"rsvp_{i}",
                ts=f"2026-11-10T13:5{i-89}:00+05:30",
                name=f"Guest {i}",
                email=f"guest{i}@example.org",
                guests=1,
                status="confirmed",
                source="simulator",
            )
        )
    # Close window
    sheets_adapter.update_event(rsvp_window="closed")
    event_bus.publish("state.updated", {"rsvp_window": "closed"})

    # Run loop
    result = await agent_loop.run(trigger="sim_replay")
    return public_loop_result(result)


class SimScenarioRequest(BaseModel):
    confirmed_rsvps: int = Field(default=96, ge=88, le=150)


@app.post("/sim/scenario")
async def post_sim_scenario(
    payload: SimScenarioRequest,
    _auth: None = Depends(verify_organizer_key),
    _rate: None = Depends(check_llm_rate_limit),
) -> Dict[str, Any]:
    """Applies a chosen sample RSVP count from the known 88-person baseline."""
    require_sandbox_simulation()
    sheets_adapter.reset_to_seed()
    baseline_count = len(sheets_adapter.read_all()["rsvps"])
    for index in range(baseline_count + 1, payload.confirmed_rsvps + 1):
        sheets_adapter.append_rsvp(
            RSVP(
                id=f"rsvp_{index}",
                ts=uuid.uuid4().hex,
                name=f"Guest {index}",
                email=f"guest{index}@example.org",
                guests=1,
                status="confirmed",
                source="simulator",
            )
        )
    sheets_adapter.update_event(rsvp_window="closed")
    event_bus.publish("state.updated", {"rsvp_window": "closed"})
    result = await agent_loop.run(trigger="sim_scenario")
    return {
        "status": "ok",
        "confirmed_rsvps": payload.confirmed_rsvps,
        "loop_result": public_loop_result(result),
    }


class SimRsvpsRequest(BaseModel):
    count: int = Field(default=8, ge=1, le=50)
    interval_ms: Optional[int] = None


@app.post("/sim/rsvps")
async def post_sim_rsvps(
    payload: SimRsvpsRequest,
    _auth: None = Depends(verify_organizer_key),
    _rate: None = Depends(check_llm_rate_limit),
) -> Dict[str, Any]:
    require_sandbox_simulation()
    current_count = len(sheets_adapter.read_all()["rsvps"])
    for i in range(current_count + 1, current_count + payload.count + 1):
        sheets_adapter.append_rsvp(
            RSVP(
                id=f"rsvp_{i}",
                ts=uuid.uuid4().hex,
                name=f"Guest {i}",
                email=f"guest{i}@example.org",
                guests=1,
                status="confirmed",
                source="simulator",
            )
        )
    event_bus.publish("state.updated", {"rsvps_added": payload.count})
    result = await agent_loop.run(trigger="sim_rsvps")
    return {"status": "ok", "added": payload.count, "loop_result": public_loop_result(result)}


@app.post("/sim/close-window")
async def post_sim_close_window(
    _auth: None = Depends(verify_organizer_key),
    _rate: None = Depends(check_llm_rate_limit),
) -> Dict[str, Any]:
    require_sandbox_simulation()
    sheets_adapter.update_event(rsvp_window="closed")
    event_bus.publish("state.updated", {"rsvp_window": "closed"})
    result = await agent_loop.run(trigger="sim_close_window")
    return {"status": "ok", "window": "closed", "loop_result": public_loop_result(result)}


class SimLateRequest(BaseModel):
    count: int = Field(default=5, ge=1, le=20)


@app.post("/sim/late")
async def post_sim_late(
    payload: SimLateRequest,
    _auth: None = Depends(verify_organizer_key),
    _rate: None = Depends(check_llm_rate_limit),
) -> Dict[str, Any]:
    require_sandbox_simulation()
    current_count = len(sheets_adapter.read_all()["rsvps"])
    for i in range(current_count + 1, current_count + payload.count + 1):
        sheets_adapter.append_rsvp(
            RSVP(
                id=f"rsvp_{i}",
                ts=uuid.uuid4().hex,
                name=f"Late Guest {i}",
                email=f"late{i}@example.org",
                guests=1,
                status="confirmed",
                source="simulator",
            )
        )
    result = await agent_loop.run(trigger="sim_late")
    return {"status": "ok", "late_rsvps": payload.count, "loop_result": public_loop_result(result)}


class SimVendorPriceRequest(BaseModel):
    vendor_id: str = "v1"
    price: int = Field(ge=50, le=1000)


@app.post("/sim/vendor-price")
async def post_sim_vendor_price(
    payload: SimVendorPriceRequest,
    _auth: None = Depends(verify_organizer_key),
    _rate: None = Depends(check_llm_rate_limit),
) -> Dict[str, Any]:
    require_sandbox_simulation()
    sheets_adapter.update_vendor(payload.vendor_id, price_per_plate=payload.price)
    # Also update per_plate on event
    sheets_adapter.update_event(per_plate=payload.price)
    event_bus.publish("state.updated", {"vendor_id": payload.vendor_id, "price": payload.price})
    result = await agent_loop.run(trigger="sim_vendor_price")
    return {"status": "ok", "loop_result": public_loop_result(result)}


@app.post("/sim/reset")
def post_sim_reset(_auth: None = Depends(verify_organizer_key)) -> Dict[str, Any]:
    require_sandbox_simulation()
    sheets_adapter.reset_to_seed()
    event_bus.publish("state.updated", {"reset": True})
    return {"status": "ok"}


@app.get("/audit")
def get_audit(verify: bool = False) -> Dict[str, Any]:
    return {
        "entries": [e.model_dump() for e in audit_trail.entries],
        "is_valid": audit_trail.verify_chain() if verify else None,
    }


@app.get("/outbox")
def get_outbox() -> Dict[str, Any]:
    if (
        settings.DATA_MODE.strip().lower() != "sandbox"
        or settings.SEND_MODE == "send"
        and settings.ENABLE_LIVE_GMAIL
    ):
        return {"outbox": []}
    return {
        "outbox": [
            {
                **item,
                "to": "recipient hidden",
                "subject": redact_email_addresses(item.get("subject", "")),
                "body": redact_email_addresses(item.get("body", "")),
            }
            for item in gmail_adapter.outbox
        ],
    }

