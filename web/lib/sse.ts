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

export function subscribeToEventStream(
  onMessage: (event: SSEMessage) => void,
  onError?: (err: Event) => void
): () => void {
  const url = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/stream`;
  const eventSource = new EventSource(url);

  eventSource.onmessage = (e) => {
    try {
      const data = JSON.parse(e.data) as SSEMessage;
      onMessage(data);
    } catch (err) {
      console.error("Failed to parse SSE payload", err);
    }
  };

  if (onError) {
    eventSource.onerror = onError;
  }

  return () => {
    eventSource.close();
  };
}

