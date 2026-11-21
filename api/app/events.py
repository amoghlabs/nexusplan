import asyncio
import json
import time
from collections import deque
from datetime import datetime, timezone
from typing import Any, AsyncGenerator, Dict, List, Optional
from pydantic import BaseModel, Field


class SSEEnvelope(BaseModel):
    id: str
    type: str
    ts: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    run_id: Optional[str] = None
    payload: Dict[str, Any] = Field(default_factory=dict)

    def to_sse_str(self) -> str:
        data = json.dumps(self.model_dump())
        return f"id: {self.id}\nevent: {self.type}\ndata: {data}\n\n"


class EventBus:
    def __init__(self, max_buffer: int = 500):
        self._buffer: deque[SSEEnvelope] = deque(maxlen=max_buffer)
        self._subscribers: List[asyncio.Queue[SSEEnvelope]] = []
        self._seq = 0

    def publish(self, event_type: str, payload: Dict[str, Any], run_id: Optional[str] = None) -> SSEEnvelope:
        self._seq += 1
        envelope = SSEEnvelope(
            id=str(self._seq),
            type=event_type,
            run_id=run_id,
            payload=payload,
        )
        self._buffer.append(envelope)
        for queue in list(self._subscribers):
            try:
                queue.put_nowait(envelope)
            except asyncio.QueueFull:
                pass
        return envelope

    async def subscribe(self, last_event_id: Optional[str] = None) -> AsyncGenerator[str, None]:
        queue: asyncio.Queue[SSEEnvelope] = asyncio.Queue(maxsize=100)
        self._subscribers.append(queue)

        try:
            # Replay buffer if last_event_id provided
            if last_event_id:
                try:
                    last_id = int(last_event_id)
                    for env in self._buffer:
                        if int(env.id) > last_id:
                            yield env.to_sse_str()
                except ValueError:
                    pass

            while True:
                try:
                    envelope = await asyncio.wait_for(queue.get(), timeout=15.0)
                    yield envelope.to_sse_str()
                except asyncio.TimeoutError:
                    # 15s heartbeat
                    yield ": heartbeat\n\n"
        finally:
            if queue in self._subscribers:
                self._subscribers.remove(queue)


event_bus = EventBus()

