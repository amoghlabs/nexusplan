"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ActionLogItem, fetchAudit } from "@/lib/api";
import {
  verifyAuditChainClientSide,
  exportAuditAsJSON,
  exportAuditAsCSV,
} from "@/lib/audit";
import recordedRunData from "@/content/recorded-run.json";

export default function AuditPage() {
  const [entries, setEntries] = useState<ActionLogItem[]>([]);
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [brokenSeq, setBrokenSeq] = useState<number | undefined>(undefined);
  const [phaseFilter, setPhaseFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSeq, setExpandedSeq] = useState<number | null>(null);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  useEffect(() => {
    async function loadAudit() {
      try {
        const res = await fetchAudit(true);
        if (res.entries && res.entries.length > 0) {
          setEntries(res.entries);
          const verification = await verifyAuditChainClientSide(res.entries);
          setIsValid(verification.isValid);
          setBrokenSeq(verification.brokenSeq);
          return;
        }
      } catch (err) {
        console.warn("API audit unreachable; loading recorded run audit trail", err);
      }

      // Fallback to recorded run
      const fallbackEntries = recordedRunData.audit_trail.entries as ActionLogItem[];
      setEntries(fallbackEntries);
      const verification = await verifyAuditChainClientSide(fallbackEntries);
      setIsValid(verification.isValid);
      setBrokenSeq(verification.brokenSeq);
    }

    loadAudit();
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(text);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const filteredEntries = entries.filter((e) => {
    const matchesPhase =
      phaseFilter === "ALL" || e.phase.toUpperCase() === phaseFilter.toUpperCase();
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      e.action_type.toLowerCase().includes(query) ||
      (e.summary || "").toLowerCase().includes(query) ||
      e.run_id.toLowerCase().includes(query) ||
      e.hash.toLowerCase().includes(query);
    return matchesPhase && matchesSearch;
  });

  const getPhaseChipStyle = (phase: string) => {
    switch (phase.toLowerCase()) {
      case "observe":
        return "bg-observe-bg text-observe border-observe/40";
      case "reason":
        return "bg-reason-bg text-reason border-reason/40";
      case "act":
        return "bg-act-bg text-act border-act/40";
      case "verify":
        return "bg-verify-bg text-verify border-verify/40";
      default:
        return "bg-bg-4 text-text-3 border-line-2";
    }
  };

  return (
    <div className="min-h-screen p-6 max-w-7xl mx-auto flex flex-col gap-6">
      {/* Header */}
      <header className="border-b border-line-1 pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-observe uppercase tracking-widest font-semibold">
            05 / CRYPTOGRAPHIC AUDIT LOG
          </div>
          <h1 className="text-2xl font-display font-bold text-text-1">
            Audit Trail &amp; Hash Chain
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {isValid === true ? (
            <div className="px-3.5 py-1.5 rounded-pill text-xs font-mono font-bold bg-verify-bg text-verify border border-verify/50 flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-verify" />
              <span>Chain valid ✓ (Web Crypto Verified)</span>
            </div>
          ) : isValid === false ? (
            <div className="px-3.5 py-1.5 rounded-pill text-xs font-mono font-bold bg-danger/20 text-danger border border-danger/50 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
              <span>Chain broken at seq {brokenSeq} ✗</span>
            </div>
          ) : (
            <div className="px-3.5 py-1.5 rounded-pill text-xs font-mono bg-bg-3 text-text-3 border border-line-2">
              Verifying hash chain…
            </div>
          )}

          <Link
            href="/app"
            className="px-3 py-1.5 rounded-pill text-xs font-mono bg-bg-3 hover:bg-bg-4 text-text-2 border border-line-2 transition-colors"
          >
            ← Command Center
          </Link>
        </div>
      </header>

      {/* Summary Stats Card */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-card border border-line-2 bg-bg-2">
          <div className="text-xs font-mono text-text-4 uppercase">Total Log Entries</div>
          <div className="text-2xl font-display font-bold text-text-1 mt-1 tabular-nums">
            {entries.length}
          </div>
        </div>
        <div className="p-4 rounded-card border border-line-2 bg-bg-2">
          <div className="text-xs font-mono text-text-4 uppercase">Chain Genesis</div>
          <div className="text-sm font-mono text-observe mt-2 font-bold">
            GENESIS
          </div>
        </div>
        <div className="p-4 rounded-card border border-line-2 bg-bg-2">
          <div className="text-xs font-mono text-text-4 uppercase">Latest Hash</div>
          <div className="text-xs font-mono text-text-2 mt-2 truncate">
            {entries.length > 0 ? entries[entries.length - 1].hash : "—"}
          </div>
        </div>
        <div className="p-4 rounded-card border border-line-2 bg-bg-2">
          <div className="text-xs font-mono text-text-4 uppercase">Verification Engine</div>
          <div className="text-xs font-mono text-verify mt-2 font-semibold">
            SubtleCrypto SHA-256
          </div>
        </div>
      </div>

      {/* Controls & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-card border border-line-2 bg-bg-2">
        <div className="flex flex-wrap items-center gap-2">
          {["ALL", "OBSERVE", "REASON", "ACT", "VERIFY"].map((phase) => (
            <button
              key={phase}
              onClick={() => setPhaseFilter(phase)}
              aria-pressed={phaseFilter === phase}
              aria-label={`Filter by ${phase} phase`}
              className={`px-3 py-1 rounded-sm text-xs font-mono transition-colors ${
                phaseFilter === phase
                  ? "bg-bg-4 text-text-1 border border-line-3 font-bold"
                  : "bg-bg-1 text-text-4 hover:text-text-2 border border-line-1"
              }`}
            >
              {phase}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <input
            type="search"
            placeholder="Search action or hash…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search audit entries by action type or hash"
            className="px-3 py-1.5 rounded-sm bg-bg-4 border border-line-2 text-xs font-mono text-text-1 focus:outline-none focus:border-observe flex-1 sm:w-60"
          />

          <button
            onClick={() => exportAuditAsJSON(entries)}
            aria-label="Export audit log as JSON"
            className="px-3 py-1.5 rounded-sm bg-bg-3 hover:bg-bg-4 text-xs font-mono text-text-2 border border-line-2 transition-colors"
          >
            JSON ↓
          </button>
          <button
            onClick={() => exportAuditAsCSV(entries)}
            aria-label="Export audit log as CSV"
            className="px-3 py-1.5 rounded-sm bg-bg-3 hover:bg-bg-4 text-xs font-mono text-text-2 border border-line-2 transition-colors"
          >
            CSV ↓
          </button>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="rounded-card border border-line-2 bg-bg-2 overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono" aria-label="Cryptographic audit log">
            <thead>
              <tr className="border-b border-line-1 text-text-4 uppercase tracking-wider bg-bg-1">
                <th scope="col" className="py-3 px-3">Seq</th>
                <th scope="col" className="py-3 px-3">Time</th>
                <th scope="col" className="py-3 px-3">Phase</th>
                <th scope="col" className="py-3 px-3">Action Type</th>
                <th scope="col" className="py-3 px-3">Summary</th>
                <th scope="col" className="py-3 px-3">Before → After</th>
                <th scope="col" className="py-3 px-3">Verified</th>
                <th scope="col" className="py-3 px-3 text-right">SHA-256 Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-1 text-text-2">
              {filteredEntries.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-text-4">
                    No matching audit entries found.
                  </td>
                </tr>
              ) : (
                filteredEntries.map((entry) => {
                  const isExpanded = expandedSeq === entry.seq;
                  const timeStr = entry.ts ? entry.ts.split("T")[1]?.slice(0, 8) : "14:00:00";

                  return (
                    <React.Fragment key={entry.seq}>
                      <tr
                        onClick={() => setExpandedSeq(isExpanded ? null : entry.seq)}
                        className="hover:bg-bg-1/70 transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-3 font-bold text-text-1">#{entry.seq}</td>
                        <td className="py-3 px-3 text-text-4">{timeStr}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase border ${getPhaseChipStyle(
                              entry.phase
                            )}`}
                          >
                            {entry.phase}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-semibold text-text-1">
                          {entry.action_type}
                        </td>
                        <td className="py-3 px-3 max-w-xs truncate text-text-2">
                          {entry.summary}
                        </td>
                        <td className="py-3 px-3 text-text-3">
                          {entry.before || entry.after ? (
                            <span>
                              {entry.before ? `${entry.before} → ` : ""}
                              <span className="text-text-1 font-bold">{entry.after || ""}</span>
                            </span>
                          ) : (
                            <span className="text-text-4">—</span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-1.5 py-0.5 rounded-sm text-[10px] ${
                              entry.verified
                                ? "bg-verify-bg text-verify font-bold"
                                : "bg-bg-4 text-text-4"
                            }`}
                          >
                            {entry.verified ? "VERIFIED ✓" : "PENDING"}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              copyToClipboard(entry.hash);
                            }}
                            className="font-mono text-observe hover:underline text-[11px]"
                            title="Click to copy full SHA-256 hash"
                          >
                            {copiedHash === entry.hash
                              ? "Copied!"
                              : `${entry.hash.slice(0, 10)}…`}
                          </button>
                        </td>
                      </tr>

                      {/* Expanded Details Row */}
                      {isExpanded && (
                        <tr className="bg-bg-4/80 border-t border-b border-line-2">
                          <td colSpan={8} className="p-4 space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                              <div>
                                <span className="text-text-4 uppercase block mb-1">
                                  Previous Hash (prev_hash)
                                </span>
                                <div className="p-2 rounded-sm bg-bg-2 border border-line-1 break-all text-text-3">
                                  {entry.prev_hash}
                                </div>
                              </div>
                              <div>
                                <span className="text-text-4 uppercase block mb-1">
                                  Sealed Block Hash (hash)
                                </span>
                                <div className="p-2 rounded-sm bg-bg-2 border border-line-1 break-all text-observe font-bold">
                                  {entry.hash}
                                </div>
                              </div>
                            </div>

                            <div>
                              <span className="text-text-4 uppercase block mb-1 text-xs font-mono">
                                Canonical Entry Payload
                              </span>
                              <pre className="p-3 rounded-sm bg-bg-2 border border-line-1 text-xs font-mono text-text-2 overflow-x-auto">
                                {JSON.stringify(
                                  {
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
                                  },
                                  null,
                                  2
                                )}
                              </pre>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
