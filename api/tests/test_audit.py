"""Audit chain tests for NexusPlan — P2 acceptance criterion.

Covers:
- append_entry produces correct prev_hash / hash linkage.
- verify_chain() returns True on a clean chain.
- Tampering a middle entry breaks verify_chain() → False.
- Tampering the first entry (after GENESIS) also breaks the chain.
"""

from app.audit import AuditTrail


def _make_trail(n: int = 3) -> AuditTrail:
    """Return an AuditTrail with *n* entries."""
    trail = AuditTrail()
    for i in range(n):
        trail.append_entry(
            seq=i + 1,
            ts=f"2026-11-10T14:0{i}:00",
            run_id="run_test",
            phase="act",
            action_type="set_catering_qty",
            summary=f"Entry {i + 1}",
            before=str(150),
            after=str(105),
            status="done",
            verified=False,
        )
    return trail


def test_genesis_first_prev_hash():
    trail = AuditTrail()
    entry = trail.append_entry(
        seq=1,
        ts="2026-11-10T14:00:00",
        run_id="run_test",
        phase="act",
        action_type="log_note",
        summary="First entry",
    )
    assert entry.prev_hash == "GENESIS"


def test_chain_links_correctly():
    trail = _make_trail(3)
    entries = trail.entries
    assert entries[1].prev_hash == entries[0].hash
    assert entries[2].prev_hash == entries[1].hash


def test_verify_clean_chain():
    trail = _make_trail(3)
    assert trail.verify_chain() is True


def test_verify_empty_chain():
    trail = AuditTrail()
    assert trail.verify_chain() is True


def test_tamper_middle_entry_breaks_chain():
    """Mutating an entry's summary must invalidate the chain."""
    trail = _make_trail(3)
    # Directly tamper with the internal list (simulates DB-level corruption)
    entries = trail._entries
    # Mutate the middle entry — hash no longer matches
    entries[1] = entries[1].model_copy(update={"summary": "TAMPERED"})
    assert trail.verify_chain() is False


def test_tamper_first_entry_breaks_chain():
    trail = _make_trail(2)
    entries = trail._entries
    entries[0] = entries[0].model_copy(update={"summary": "TAMPERED"})
    assert trail.verify_chain() is False


def test_tamper_prev_hash_breaks_chain():
    """Changing a prev_hash pointer directly also breaks the chain."""
    trail = _make_trail(2)
    entries = trail._entries
    entries[1] = entries[1].model_copy(update={"prev_hash": "deadbeef" * 8})
    assert trail.verify_chain() is False


def test_hash_deterministic():
    """Same inputs must always produce the same hash."""
    t1 = AuditTrail()
    t2 = AuditTrail()
    kw = dict(
        seq=1,
        ts="2026-11-10T14:00:00",
        run_id="run_x",
        phase="act",
        action_type="log_note",
        summary="Determinism test",
    )
    e1 = t1.append_entry(**kw)
    e2 = t2.append_entry(**kw)
    assert e1.hash == e2.hash

