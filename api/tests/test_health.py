from app.main import get_health, get_event, get_audit, get_outbox


def test_health_endpoint():
    data = get_health()
    assert data["status"] == "ok"
    assert "data_mode" in data
    assert "mail_mode" in data
    assert "model" in data
    assert "integrations" in data
    assert "sheets" in data["integrations"]
    assert "gmail" in data["integrations"]
    assert "places" in data["integrations"]
    assert "groq" in data["integrations"]


def test_event_endpoint():
    data = get_event()
    assert "event" in data
    assert "rsvps" in data
    assert "budget" in data
    assert "vendors" in data
    assert data["event"]["name"] == "Neural Nexus Meet-Up"


def test_audit_endpoint():
    data = get_audit(verify=True)
    assert "entries" in data
    assert "is_valid" in data


def test_outbox_endpoint():
    data = get_outbox()
    assert "outbox" in data
    assert isinstance(data["outbox"], list)
