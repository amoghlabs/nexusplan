"use client";

import React, { useState, useEffect } from "react";
import { ActionLogItem, fetchAudit } from "@/lib/api";
import {
  verifyAuditChainClientSide,
  exportAuditAsJSON,
  exportAuditAsCSV,
} from "@/lib/audit";
import recordedRunData from "@/content/recorded-run.json";
import { Button, ButtonLink, Chip, PaperCard, Stamp, Tag } from "@/components/kit";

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
      } catch {
        // Fallback handled below
      }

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

  const getPhaseTagVariant = (phase: string) => {
    switch (phase.toLowerCase()) {
      case "observe":
        return "mint" as const;
      case "reason":
        return "sun" as const;
      case "act":
        return "pink" as const;
      case "verify":
        return "sky" as const;
      default:
        return "paper" as const;
    }
  };

  return (
    <div className="min-h-screen bg-paper py-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-6">
      {/* Header */}
      <PaperCard tint="paper" padding="md">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Tag variant="sky" className="mb-2">
              05 / CRYPTOGRAPHIC AUDIT LOG
            </Tag>
            <h1 className="font-display text-3xl text-ink">Audit Trail &amp; Hash Chain</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isValid === true ? (
              <Stamp tone="mint" rotate={-2}>
                CHAIN VERIFIED (WEB CRYPTO)
              </Stamp>
            ) : isValid === false ? (
              <Stamp tone="tomato" rotate={2}>
                TAMPERED AT SEQ {brokenSeq}
              </Stamp>
            ) : (
              <Chip tone="reason">Verifying hash chain…</Chip>
            )}

            <ButtonLink href="/app" variant="secondary" size="sm">
              ← Command Center
            </ButtonLink>
          </div>
        </header>
      </PaperCard>

      {/* Summary Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <PaperCard tint="paper" padding="sm">
          <div className="font-mono font-bold text-[0.875rem] uppercase text-ink-2">
            Total Log Entries
          </div>
          <div className="font-display text-3xl text-ink mt-1 tabular-nums">{entries.length}</div>
        </PaperCard>
        <PaperCard tint="paper" padding="sm">
          <div className="font-mono font-bold text-[0.875rem] uppercase text-ink-2">
            Chain Genesis
          </div>
          <div className="font-mono font-bold text-[1.125rem] text-ink mt-2">GENESIS</div>
        </PaperCard>
        <PaperCard tint="paper" padding="sm">
          <div className="font-mono font-bold text-[0.875rem] uppercase text-ink-2">
            Latest Hash
          </div>
          <div className="font-mono font-bold text-[0.875rem] text-ink mt-2 truncate">
            {entries.length > 0 ? entries[entries.length - 1].hash : "—"}
          </div>
        </PaperCard>
        <PaperCard tint="paper" padding="sm">
          <div className="font-mono font-bold text-[0.875rem] uppercase text-ink-2">
            Verification Engine
          </div>
          <div className="font-sans font-bold text-[1rem] text-ink mt-2">SubtleCrypto SHA-256</div>
        </PaperCard>
      </div>

      {/* Controls & Filter Bar */}
      <PaperCard tint="butter" padding="sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(["ALL", "OBSERVE", "REASON", "ACT", "VERIFY"] as const).map((phase) => {
              const active = phaseFilter === phase;
              return (
                <button
                  key={phase}
                  type="button"
                  onClick={() => setPhaseFilter(phase)}
                  aria-pressed={active}
                  aria-label={`Filter by ${phase} phase`}
                  className={`px-3 py-2 min-h-[44px] border-2 border-ink rounded-sm font-mono font-bold text-[0.875rem] transition-colors ${
                    active
                      ? phase === "OBSERVE"
                        ? "bg-step-observe text-ink shadow-[2px_2px_0_var(--ink)]"
                        : phase === "REASON"
                        ? "bg-step-reason text-ink shadow-[2px_2px_0_var(--ink)]"
                        : phase === "ACT"
                        ? "bg-step-act text-ink shadow-[2px_2px_0_var(--ink)]"
                        : phase === "VERIFY"
                        ? "bg-step-verify text-ink shadow-[2px_2px_0_var(--ink)]"
                        : "bg-sun text-ink shadow-[2px_2px_0_var(--ink)]"
                      : "bg-paper text-ink hover:bg-tint-mint/40"
                  }`}
                >
                  {phase}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <label htmlFor="audit-search" className="sr-only">
              Search audit entries
            </label>
            <input
              id="audit-search"
              type="search"
              placeholder="Search action or hash…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-3 py-2 min-h-[44px] rounded-sm bg-paper border-2 border-ink font-sans text-[1rem] text-ink placeholder:text-ink-2 flex-1 sm:w-64"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={() => exportAuditAsJSON(entries)}
              aria-label="Export audit log as JSON"
            >
              JSON ↓
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => exportAuditAsCSV(entries)}
              aria-label="Export audit log as CSV"
            >
              CSV ↓
            </Button>
          </div>
        </div>
      </PaperCard>

      {/* Audit Log Ledger */}
      <PaperCard tint="paper" padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left" aria-label="Cryptographic audit log">
            <thead>
              <tr className="border-b-2 border-ink bg-tint-butter/40 font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink">
                <th scope="col" className="py-3.5 px-3">
                  Seq
                </th>
                <th scope="col" className="py-3.5 px-3">
                  Time
                </th>
                <th scope="col" className="py-3.5 px-3">
                  Phase
                </th>
                <th scope="col" className="py-3.5 px-3">
                  Action Type
                </th>
                <th scope="col" className="py-3.5 px-3">
                  Summary
                </th>
                <th scope="col" className="py-3.5 px-3">
                  Before → After
                </th>
                <th scope="col" className="py-3.5 px-3">
                  Verified
                </th>
                <th scope="col" className="py-3.5 px-3 text-right">
                  SHA-256 Hash
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-dashed divide-ink-2/35 font-sans text-[1rem] text-ink">
              {filteredEntries.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center font-sans text-[1.125rem] text-ink-2">
                    No matching audit entries found. Run the demo or clear your filters.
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
                        className="hover:bg-tint-butter/30 transition-colors cursor-pointer"
                      >
                        <td className="py-3.5 px-3 font-mono font-bold tabular-nums">
                          #{entry.seq}
                        </td>
                        <td className="py-3.5 px-3 font-mono text-[0.875rem] text-ink-2 tabular-nums">
                          {timeStr}
                        </td>
                        <td className="py-3.5 px-3">
                          <Tag variant={getPhaseTagVariant(entry.phase)}>{entry.phase}</Tag>
                        </td>
                        <td className="py-3.5 px-3 font-mono font-bold text-[0.875rem]">
                          {entry.action_type}
                        </td>
                        <td className="py-3.5 px-3 max-w-xs truncate font-sans text-[1rem]">
                          {entry.summary}
                        </td>
                        <td className="py-3.5 px-3 font-mono text-[0.875rem] tabular-nums">
                          {entry.before || entry.after ? (
                            <span>
                              {entry.before ? `${entry.before} → ` : ""}
                              <strong>{entry.after || ""}</strong>
                            </span>
                          ) : (
                            <span className="text-ink-2">—</span>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          <Tag variant={entry.verified ? "mint" : "paper"}>
                            {entry.verified ? "VERIFIED" : "PENDING"}
                          </Tag>
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              copyToClipboard(entry.hash);
                            }}
                            className="px-2.5 py-1.5 min-h-[44px] font-mono font-bold text-[0.875rem] text-violet hover:underline"
                            title="Click to copy full SHA-256 hash"
                          >
                            {copiedHash === entry.hash ? "Copied!" : `${entry.hash.slice(0, 10)}…`}
                          </button>
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr className="bg-tint-sky/30 border-t-2 border-b-2 border-ink">
                          <td colSpan={8} className="p-4 space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-[0.875rem]">
                              <div>
                                <span className="text-ink-2 uppercase font-bold block mb-1">
                                  Previous Hash (prev_hash)
                                </span>
                                <div className="p-2.5 rounded-sm bg-paper border-2 border-ink break-all text-ink">
                                  {entry.prev_hash}
                                </div>
                              </div>
                              <div>
                                <span className="text-ink-2 uppercase font-bold block mb-1">
                                  Sealed Block Hash (hash)
                                </span>
                                <div className="p-2.5 rounded-sm bg-paper border-2 border-ink break-all text-ink font-bold">
                                  {entry.hash}
                                </div>
                              </div>
                            </div>

                            <div>
                              <span className="text-ink-2 uppercase font-bold block mb-1 font-mono text-[0.875rem]">
                                Canonical Entry Payload
                              </span>
                              <pre className="p-3 rounded-sm bg-paper border-2 border-ink text-[0.875rem] font-mono text-ink overflow-x-auto">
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
      </PaperCard>
    </div>
  );
}
