"""API simulation and loop endpoint tests — NexusPlan P3."""

import pytest
from fastapi.testclient import TestClient
from app.main import app, sheets_adapter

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


def test_api_sim_replay_endpoint():
    """POST /sim/replay executes the 2:00 PM scenario end-to-end."""
    res = client.post("/sim/replay")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"
    assert data["verification"]["actual_qty"] == 105
    assert data["summary"]["saved"] == 13500


def test_api_sim_reset_endpoint():
    res = client.post("/sim/reset")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"
    # State reset
    state = sheets_adapter.read_all()
    assert len(state["rsvps"]) == 88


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
