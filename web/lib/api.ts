/**
 * API client for NexusPlan FastAPI backend
 * Reference: docs/SPEC.md §8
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

export interface EventStateData {
  name: string;
  event_start: string;
  venue_name: string;
  venue_capacity: number;
  planned_headcount: number;
  rsvp_cutoff: string;
  rsvp_window: "open" | "closed";
  per_plate: number;
  buffer_pct: number;
  replan_threshold_meals: number;
  food_budget_ceiling: number;
  total_budget: number;
  catering_qty: number;
  food_budget: number;
  status: "stable" | "replanning" | "consistent" | "needs_attention";
  last_run_id: string | null;
  updated_at: string;
}

export interface RSVPItem {
  guests: number;
  status: "confirmed" | "declined";
  source: "web" | "form" | "simulator";
}

export interface VendorItem {
  id: string;
  name: string;
  category: "catering" | "venue" | "av" | "other";
  price_per_plate: number | null;
  min_order: number | null;
  change_cutoff_hours: number | null;
  last_notified_qty: number | null;
  status: "active" | "unavailable";
}

export interface BudgetItem {
  category: string;
  allocated: number;
  note?: string;
}

export interface EventSnapshot {
  event: EventStateData;
  rsvps: RSVPItem[];
  budget: BudgetItem[];
  vendors: VendorItem[];
  action_log?: unknown[];
}

export interface ActionLogItem {
  seq: number;
  ts: string;
  run_id: string;
  phase: "observe" | "reason" | "act" | "verify";
  action_type: string;
  summary: string;
  before: string | null;
  after: string | null;
  status: "done" | "failed";
  verified: boolean;
  prev_hash: string;
  hash: string;
}

export interface AuditResponse {
  entries: ActionLogItem[];
  is_valid: boolean | null;
}

export interface OutboxItem {
  id: string;
  type: string;
  to: string;
  subject: string;
  body: string;
  status: string;
  ts: string;
  message_id?: string;
}

import recordedRunData from "@/content/recorded-run.json";
import { getApiBaseUrl } from "@/lib/env";

export async function fetchHealth(): Promise<HealthResponse & { isOffline?: boolean }> {
  const apiBase = getApiBaseUrl();
  if (!apiBase) {
    return { ...(recordedRunData.health as HealthResponse), isOffline: true };
  }
  try {
    const res = await fetch(`${apiBase}/health`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Health check failed with status ${res.status}`);
    return await res.json();
  } catch {
    return { ...(recordedRunData.health as HealthResponse), isOffline: true };
  }
}

export async function fetchEvent(): Promise<EventSnapshot> {
  const apiBase = getApiBaseUrl();
  if (!apiBase) {
    return recordedRunData.snapshot as unknown as EventSnapshot;
  }
  try {
    const res = await fetch(`${apiBase}/event`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Fetch event failed with status ${res.status}`);
    return await res.json();
  } catch {
    return recordedRunData.snapshot as unknown as EventSnapshot;
  }
}

export async function fetchAudit(verify = true): Promise<AuditResponse> {
  const apiBase = getApiBaseUrl();
  if (!apiBase) {
    return recordedRunData.audit_trail as unknown as AuditResponse;
  }
  try {
    const res = await fetch(`${apiBase}/audit?verify=${verify}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Fetch audit failed with status ${res.status}`);
    return await res.json();
  } catch {
    return recordedRunData.audit_trail as unknown as AuditResponse;
  }
}

export async function fetchOutbox(): Promise<{ outbox: OutboxItem[] }> {
  const apiBase = getApiBaseUrl();
  if (!apiBase) {
    return { outbox: recordedRunData.outbox as OutboxItem[] };
  }
  try {
    const res = await fetch(`${apiBase}/outbox`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Fetch outbox failed with status ${res.status}`);
    return await res.json();
  } catch {
    return { outbox: recordedRunData.outbox as OutboxItem[] };
  }
}

export async function runManualLoop(): Promise<unknown> {
  const apiBase = getApiBaseUrl();
  const res = await fetch(`${apiBase}/loop/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`Manual loop failed with status ${res.status}`);
  return res.json();
}

export async function simReplay2pm(): Promise<unknown> {
  const apiBase = getApiBaseUrl();
  const res = await fetch(`${apiBase}/sim/replay`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`Sim replay failed with status ${res.status}`);
  return res.json();
}

export async function simSetConfirmedRsvps(confirmedRsvps: number): Promise<unknown> {
  const apiBase = getApiBaseUrl();
  const res = await fetch(`${apiBase}/sim/scenario`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ confirmed_rsvps: confirmedRsvps }),
  });
  if (!res.ok) throw new Error(`Scenario simulation failed with status ${res.status}`);
  return res.json();
}

export async function simAddRsvps(count = 8): Promise<unknown> {
  const apiBase = getApiBaseUrl();
  const res = await fetch(`${apiBase}/sim/rsvps`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ count }),
  });
  if (!res.ok) throw new Error(`Sim RSVPs failed with status ${res.status}`);
  return res.json();
}

export async function simCloseWindow(): Promise<unknown> {
  const apiBase = getApiBaseUrl();
  const res = await fetch(`${apiBase}/sim/close-window`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`Sim close-window failed with status ${res.status}`);
  return res.json();
}

export async function simAddLate(count = 5): Promise<unknown> {
  const apiBase = getApiBaseUrl();
  const res = await fetch(`${apiBase}/sim/late`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ count }),
  });
  if (!res.ok) throw new Error(`Sim late failed with status ${res.status}`);
  return res.json();
}

export async function simUpdateVendorPrice(vendorId: string, price: number): Promise<unknown> {
  const apiBase = getApiBaseUrl();
  const res = await fetch(`${apiBase}/sim/vendor-price`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ vendor_id: vendorId, price }),
  });
  if (!res.ok) throw new Error(`Sim vendor-price failed with status ${res.status}`);
  return res.json();
}

export async function simReset(): Promise<unknown> {
  const apiBase = getApiBaseUrl();
  const res = await fetch(`${apiBase}/sim/reset`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`Sim reset failed with status ${res.status}`);
  return res.json();
}

