"use client";

import React, { useState } from "react";
import { SSEMessage } from "@/lib/sse";

interface ActivityFeedProps {
  events: SSEMessage[];
}

export function ActivityFeed({ events }: ActivityFeedProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getPhaseDot = (type: string) => {
    if (type.includes("observe")) return "bg-observe";
    if (type.includes("reason") || type.includes("decision")) return "bg-reason";
    if (type.includes("act") || type.includes("action")) return "bg-act";
    if (type.includes("verify")) return "bg-verify";
    return "bg-text-3";
  };

  const getSentence = (evt: SSEMessage) => {
    const p = evt.payload;
    if (evt.type === "rsvp.added") return `New RSVP confirmed: ${p.name || p.id} (${p.guests || 1} guest)`;
    if (evt.type === "state.updated") return `State modified: ${Object.keys(p).join(", ")}`;
    if (evt.type === "loop.started") return `Closed loop started: trigger "${p.trigger || "manual"}"`;
    if (evt.type === "loop.phase") return `Phase [${String(p.phase).toUpperCase()}] ${p.status} ${p.ms ? `(+${p.ms}ms)` : ""}`;
    if (evt.type === "decision.ready") return `Decision: ${p.summary || "Consistent plan proposed"}`;
    if (evt.type === "action.started") return `Action started: ${p.type}`;
    if (evt.type === "action.done") return `Action completed: ${p.type}`;
    if (evt.type === "action.failed") return `Action failed: ${p.type} (${p.error || "error"})`;
    if (evt.type === "verify.result") return `Read-back verification: ${p.verified ? "CONSISTENT ✓" : "NEEDS ATTENTION ✗"}`;
    if (evt.type === "loop.finished") {
      const summary = p.summary as { saved?: number } | undefined;
      return `Loop finished: saved ₹${summary?.saved ?? 0}`;
    }
    return `Event: ${evt.type}`;
  };

  return (
    <div className="p-6 rounded-card border border-line-2 bg-bg-2 flex flex-col h-[420px]">
      <div className="flex items-center justify-between border-b border-line-1 pb-3 mb-4">
        <div className="text-xs font-mono uppercase tracking-widest text-text-3">
          ACTIVITY FEED
        </div>
        <div className="text-xs font-mono text-text-4">
          Live Realtime (SSE)
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto space-y-2 pr-1"
        aria-live="polite"
        aria-label="Live activity events"
        role="log"
      >
        {events.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs font-mono text-text-4" aria-label="No events yet">
            Awaiting live telemetry events…
          </div>
        ) : (
          events.map((evt) => {
            const isExpanded = expandedId === evt.id;
            const timeStr = evt.ts ? evt.ts.split("T")[1]?.slice(0, 8) : "14:00:00";

            return (
              <div
                key={evt.id}
                className="p-2.5 rounded-sm bg-bg-1 border border-line-1 hover:border-line-2 transition-all cursor-pointer text-xs"
                onClick={() => setExpandedId(isExpanded ? null : evt.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setExpandedId(isExpanded ? null : evt.id);
                  }
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-text-4">{timeStr}</span>
                    <span className={`w-2 h-2 rounded-full ${getPhaseDot(evt.type)}`} aria-hidden="true" />
                    <span className="font-sans text-text-2">{getSentence(evt)}</span>
                  </div>
                  <span className="text-[10px] font-mono text-text-4">
                    {isExpanded ? "▲" : "▼"}
                  </span>
                </div>

                {isExpanded && (
                  <pre className="mt-2 p-2 rounded-sm bg-bg-4 text-[11px] font-mono text-text-3 overflow-x-auto">
                    {JSON.stringify(evt.payload, null, 2)}
                  </pre>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
