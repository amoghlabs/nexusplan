"""SSE event bus tests — NexusPlan P2."""

import asyncio
import json
import pytest
from app.events import EventBus


def test_publish_returns_envelope():
    bus = EventBus()
    env = bus.publish("rsvp.added", {"id": "rsvp_1"}, run_id="run_x")
    assert env.type == "rsvp.added"
    assert env.payload["id"] == "rsvp_1"
    assert env.run_id == "run_x"
    assert env.id == "1"


def test_publish_increments_seq():
    bus = EventBus()
    e1 = bus.publish("a", {})
    e2 = bus.publish("b", {})
    e3 = bus.publish("c", {})
    assert int(e1.id) < int(e2.id) < int(e3.id)


def test_buffer_bounded():
    bus = EventBus(max_buffer=3)
    for i in range(5):
        bus.publish(f"evt.{i}", {})
    # deque(maxlen=3) keeps last 3
    assert len(bus._buffer) == 3


def test_buffer_stores_envelopes():
    bus = EventBus()
    bus.publish("x", {"k": "v"})
    assert len(bus._buffer) == 1
    assert bus._buffer[0].type == "x"


def test_to_sse_str_format():
    bus = EventBus()
    env = bus.publish("state.updated", {"rsvp_window": "closed"})
    sse = env.to_sse_str()
    assert "event: state.updated" in sse
    assert "data: " in sse
    # SSE lines end with \n\n
    assert sse.endswith("\n\n")


def test_to_sse_str_data_is_valid_json():
    bus = EventBus()
    env = bus.publish("loop.started", {"trigger": "manual"})
    sse = env.to_sse_str()
    # Extract the data line
    for line in sse.splitlines():
        if line.startswith("data: "):
            parsed = json.loads(line[len("data: "):])
            assert parsed["type"] == "loop.started"
            assert parsed["payload"]["trigger"] == "manual"
            break


def test_publish_to_subscriber_queue():
    """publish() puts_nowait into all subscriber queues synchronously."""
    bus = EventBus()
    q: asyncio.Queue = asyncio.Queue()
    bus._subscribers.append(q)

    bus.publish("test.event", {"x": 1})

    assert not q.empty()
    env = q.get_nowait()
    assert env.type == "test.event"


def test_publish_to_full_queue_does_not_raise():
    """QueueFull is silently swallowed — no crash."""
    bus = EventBus()
    q: asyncio.Queue = asyncio.Queue(maxsize=1)
    q.put_nowait("existing")  # pre-fill so it's full
    bus._subscribers.append(q)
    # Should not raise
    bus.publish("overflow.event", {})


@pytest.mark.asyncio
async def test_subscribe_replays_buffered_events():
    """Events published before subscribing are replayed via last_event_id."""
    bus = EventBus()
    bus.publish("old.event", {"seq": 1})
    bus.publish("old.event", {"seq": 2})

    # Open generator with replay — it replays synchronously before entering
    # the blocking queue.get() loop
    gen = bus.subscribe(last_event_id="1")
    # The first item yielded comes from the replay path (no queue wait);
    # direct await without wait_for avoids Python 3.13 task-cancel edge cases
    chunk = await gen.__anext__()
    await gen.aclose()

    assert '"seq": 2' in chunk
