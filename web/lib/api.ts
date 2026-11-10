/**
 * API client for NexusPlan FastAPI backend
 */

export interface HealthResponse {
  status: "ok" | "degraded";
  data_mode: "live" | "sandbox";
  mail_mode: "draft" | "send" | "sandbox";
  model: string;
  integrations: {
    sheets: "live" | "sandbox" | "degraded";
    gmail: "live" | "sandbox" | "degraded";
    places: "live" | "sandbox" | "degraded";
    groq: "live" | "fallback";
  };
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch(`${API_BASE}/health`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Health check failed with status ${res.status}`);
  }
  return res.json();
}

