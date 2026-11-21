/**
 * SSE client helper for /api/stream
 * Reference: docs/SPEC.md §8
 */

export interface SSEMessage {
  id: string;
  type: string;
  ts: string;
  run_id?: string;
  payload: Record<string, unknown>;
}

const EVENT_TYPES = [
  "rsvp.added",
  "state.updated",
  "loop.started",
  "loop.phase",
  "decision.ready",
  "action.started",
  "action.done",
  "action.failed",
  "verify.result",
  "loop.finished",
  "notification",
  "health",
];

export function subscribeToEventStream(
  onMessage: (event: SSEMessage) => void,
  onError?: (err: Event) => void
): () => void {
  const url = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/stream`;
  const eventSource = new EventSource(url);

  const handler = (e: MessageEvent) => {
    try {
      const data = JSON.parse(e.data) as SSEMessage;
      onMessage(data);
    } catch (err) {
      console.error("Failed to parse SSE payload", err);
    }
  };

  // Standard messages
  eventSource.onmessage = handler;

  // Named events sent with `event: <name>`
  EVENT_TYPES.forEach((type) => {
    eventSource.addEventListener(type, handler as EventListener);
  });

  if (onError) {
    eventSource.onerror = onError;
  }

  return () => {
    EVENT_TYPES.forEach((type) => {
      eventSource.removeEventListener(type, handler as EventListener);
    });
    eventSource.close();
  };
}
