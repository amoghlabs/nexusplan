"""API simulation and loop endpoint tests — NexusPlan P3."""

import pytest
from fastapi import HTTPException
from fastapi.testclient import TestClient
from app.agent.loop import public_decision_snapshot
from app.config import settings
from app.main import app, public_event_snapshot, require_sandbox_simulation, sheets_adapter
from app.models import Action, Decision
from app.security import redact_email_addresses

client = TestClient(app)


def test_api_health_endpoint():
    res = client.get("/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"
    assert "data_mode" in data
    assert "model" in data


def test_api_event_endpoint():
    res = client.get("/event")
    assert res.status_code == 200
    data = res.json()
    assert "event" in data
    assert "rsvps" in data
    assert "vendors" in data
    assert "budget" in data
    assert all("email" not in rsvp and "name" not in rsvp for rsvp in data["rsvps"])
    assert all("email" not in vendor for vendor in data["vendors"])


def test_public_event_snapshot_redacts_contact_details():
    state = {
        "event": {"name": "Sample private@example.org"},
        "rsvps": [{"name": "Private name", "email": "private@example.org", "guests": 2, "status": "confirmed"}],
        "budget": [{"category": "Food", "allocated": 10, "note": "private note"}],
        "vendors": [{"id": "v1", "name": "Vendor", "email": "vendor@example.org", "status": "active"}],
        "action_log": [{"summary": "private@example.org"}],
    }

    public_state = public_event_snapshot(state)

    assert public_state["rsvps"] == [{"guests": 2, "status": "confirmed", "source": "web"}]
    assert public_state["event"]["name"] == "Sample [email hidden]"
    assert public_state["vendors"] == [{"id": "v1", "name": "Vendor", "status": "active"}]
    assert "action_log" not in public_state
    assert public_state["budget"] == [{"category": "Food", "allocated": 10}]


def test_public_decision_snapshot_omits_email_and_body_parameters():
    decision = Decision(
        summary="Reduce the meal order for private@example.org",
        actions=[
            Action(
                type="draft_vendor_email",
                params={"to": "private@example.org", "body": "private content"},
                rationale="The order follows the confirmed count for private@example.org.",
            )
        ],
    )

    public_decision = public_decision_snapshot(decision)

    assert "params" not in public_decision["actions"][0]
    assert "private@example.org" not in str(public_decision)
    assert "private content" not in str(public_decision)


def test_email_redaction_handles_common_addresses():
    assert redact_email_addresses("Send to person+event@example.org") == "Send to [email hidden]"


def test_api_sim_replay_endpoint():
    """POST /sim/replay executes the 2:00 PM scenario end-to-end."""
    res = client.post("/sim/replay")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"
    assert data["summary"]["saved"] == 13500
    assert "decision" not in data and "actions" not in data and "verification" not in data
    event = client.get("/event").json()
    assert event["event"]["catering_qty"] == 105
    assert event["event"]["food_budget"] == 31500


def test_api_sim_scenario_runs_the_previewed_count():
    res = client.post("/sim/scenario", json={"confirmed_rsvps": 96})
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"
    assert data["confirmed_rsvps"] == 96
    assert data["loop_result"]["summary"]["saved"] == 13500
    assert "decision" not in data["loop_result"]
    event = client.get("/event").json()
    assert len(event["rsvps"]) == 96
    assert event["event"]["catering_qty"] == 105


def test_api_sim_reset_endpoint():
    res = client.post("/sim/reset")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"
    # State reset
    state = sheets_adapter.read_all()
    assert len(state["rsvps"]) == 88


def test_simulation_controls_are_rejected_outside_sandbox(monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setattr(settings, "DATA_MODE", "live")
    with pytest.raises(HTTPException) as error:
        require_sandbox_simulation()
    assert error.value.status_code == 409
    res = client.post("/sim/reset")
    assert res.status_code == 503


def test_api_sim_close_window():
    res = client.post("/sim/close-window")
    assert res.status_code == 200
    assert res.json()["window"] == "closed"


def test_api_sim_vendor_price():
    res = client.post("/sim/vendor-price", json={"vendor_id": "v1", "price": 320})
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"


def test_api_audit_and_outbox():
    audit_res = client.get("/audit?verify=true")
    assert audit_res.status_code == 200
    audit_data = audit_res.json()
    assert "entries" in audit_data
    assert audit_data["is_valid"] is True

    outbox_res = client.get("/outbox")
    assert outbox_res.status_code == 200
    assert "outbox" in outbox_res.json()
    assert all("@" not in item["to"] for item in outbox_res.json()["outbox"])

