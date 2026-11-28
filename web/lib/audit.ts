/**
 * Client-side cryptographic hash-chain verification and export utilities.
 * Implements Web Crypto SHA-256 matching Python app.audit canonical JSON.
 * Reference: docs/SPEC.md §3, §8, §9
 */

import type { ActionLogItem } from "./api.ts";

export function canonicalJson(obj: Record<string, unknown>): string {
  const sortedKeys = Object.keys(obj).sort();
  const sortedObj: Record<string, unknown> = {};
  for (const k of sortedKeys) {
    sortedObj[k] = obj[k];
  }
  return JSON.stringify(sortedObj);
}

export async function sha256Hex(message: string): Promise<string> {
  const enc = new TextEncoder();
  const data = enc.encode(message);
  // Works in both browser (window.crypto) and Node.js 18+ (globalThis.crypto)
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function verifyAuditChainClientSide(
  entries: ActionLogItem[]
): Promise<{ isValid: boolean; brokenSeq?: number }> {
  let expectedPrev = "GENESIS";

  for (const entry of entries) {
    if (entry.prev_hash !== expectedPrev) {
      return { isValid: false, brokenSeq: entry.seq };
    }

    const entryDict: Record<string, unknown> = {
      action_type: entry.action_type,
      after: entry.after,
      before: entry.before,
      phase: entry.phase,
      run_id: entry.run_id,
      seq: entry.seq,
      status: entry.status,
      summary: entry.summary,
      ts: entry.ts,
      verified: entry.verified,
    };

    const cJson = canonicalJson(entryDict);
    const computedHash = await sha256Hex(expectedPrev + cJson);

    if (computedHash !== entry.hash) {
      return { isValid: false, brokenSeq: entry.seq };
    }

    expectedPrev = entry.hash;
  }

  return { isValid: true };
}

export function exportAuditAsJSON(entries: ActionLogItem[]): void {
  const blob = new Blob([JSON.stringify(entries, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `nexusplan-audit-chain-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportAuditAsCSV(entries: ActionLogItem[]): void {
  const headers = [
    "seq",
    "ts",
    "run_id",
    "phase",
    "action_type",
    "summary",
    "before",
    "after",
    "status",
    "verified",
    "prev_hash",
    "hash",
  ];

  const rows = entries.map((e) =>
    [
      e.seq,
      `"${e.ts}"`,
      `"${e.run_id}"`,
      `"${e.phase}"`,
      `"${e.action_type}"`,
      `"${(e.summary || "").replace(/"/g, '""')}"`,
      `"${e.before || ""}"`,
      `"${e.after || ""}"`,
      `"${e.status}"`,
      e.verified,
      `"${e.prev_hash}"`,
      `"${e.hash}"`,
    ].join(",")
  );

  const csvContent = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `nexusplan-audit-chain-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
