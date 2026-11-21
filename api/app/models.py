from datetime import datetime, timezone
from typing import Any, Dict, List, Literal, Optional
from pydantic import BaseModel, Field


class EventState(BaseModel):
    name: str = "Neural Nexus Meet-Up"
    event_start: str = ""
    venue_name: str = "Hall A"
    venue_capacity: int = 200
    planned_headcount: int = 150
    rsvp_cutoff: str = "14:00"
    rsvp_window: Literal["open", "closed"] = "open"
    per_plate: int = 300
    buffer_pct: int = 10
    replan_threshold_meals: int = 5
    food_budget_ceiling: int = 45000
    total_budget: int = 84000
    catering_qty: int = 150
    food_budget: int = 45000
    status: Literal["stable", "replanning", "consistent", "needs_attention"] = "stable"
    last_run_id: Optional[str] = None
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class RSVP(BaseModel):
    id: str
    ts: str
    name: str
    email: str
    guests: int = 1
    status: Literal["confirmed", "declined"] = "confirmed"
    source: Literal["web", "form", "simulator"] = "web"


class Vendor(BaseModel):
    id: str
    name: str
    category: Literal["catering", "venue", "av", "other"]
    email: str
    price_per_plate: Optional[int] = None
    min_order: Optional[int] = None
    change_cutoff_hours: Optional[int] = None
    last_notified_qty: Optional[int] = None
    status: Literal["active", "unavailable"] = "active"


class BudgetCategory(BaseModel):
    category: str
    allocated: int
    note: str = ""


class ActionLogEntry(BaseModel):
    seq: int
    ts: str
    run_id: str
    phase: Literal["observe", "reason", "act", "verify"]
    action_type: str
    summary: str
    before: Optional[str] = None
    after: Optional[str] = None
    status: Literal["pending", "done", "failed"] = "done"
    verified: bool = False
    prev_hash: str
    hash: str


class Action(BaseModel):
    type: Literal[
        "set_catering_qty",
        "set_food_budget",
        "draft_vendor_email",
        "send_vendor_email",
        "notify_organizer",
        "flag_conflict",
        "suggest_venues",
        "log_note",
    ]
    params: Dict[str, Any] = Field(default_factory=dict)
    rationale: str = ""


class ConstraintCheck(BaseModel):
    id: str
    passed: bool
    detail: str


class Decision(BaseModel):
    summary: str = Field(max_length=240)
    severity: Literal["none", "minor", "major"] = "none"
    drivers: List[str] = Field(default_factory=list)
    actions: List[Action] = Field(default_factory=list)
    constraints_checked: List[ConstraintCheck] = Field(default_factory=list)
    confidence: float = Field(ge=0.0, le=1.0, default=1.0)
    needs_organizer: bool = False

