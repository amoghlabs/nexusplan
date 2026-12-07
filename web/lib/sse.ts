/**
 * SSE client helper for /stream
 * Reference: docs/SPEC.md §8
 */
import { getApiBaseUrl } from "@/lib/env";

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
  const apiBase = getApiBaseUrl();
  if (!apiBase) {
    return () => {};
  }

  const url = `${apiBase}/stream`;
  const eventSource = new EventSource(url);

  const handler = (e: MessageEvent) => {
    try {
      const data = JSON.parse(e.data) as SSEMessage;
      onMessage(data);
    } catch {
      // Ignore malformed SSE chunks cleanly
    }
  };

  eventSource.onmessage = handler;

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
