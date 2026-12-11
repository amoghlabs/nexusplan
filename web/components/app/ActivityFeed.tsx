"use client";

import React, { useState } from "react";
import { SSEMessage } from "@/lib/sse";
import { PaperCard, Tag } from "@/components/kit";

interface ActivityFeedProps {
  events: SSEMessage[];
}

export function ActivityFeed({ events }: ActivityFeedProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getPhaseDot = (type: string) => {
    if (type.includes("observe")) return "bg-step-observe";
    if (type.includes("reason") || type.includes("decision")) return "bg-step-reason";
    if (type.includes("act") || type.includes("action")) return "bg-step-act";
    if (type.includes("verify")) return "bg-step-verify";
    return "bg-ink-2";
  };

  const getSentence = (evt: SSEMessage) => {
    const p = evt.payload;
    if (evt.type === "rsvp.added") {
      const guests = Number(p.guests || 1);
      return `New RSVP confirmed: ${guests} ${guests === 1 ? "guest" : "guests"}`;
    }
    if (evt.type === "state.updated")
      return `State modified: ${Object.keys(p).join(", ")}`;
    if (evt.type === "loop.started")
      return `Closed loop started: trigger "${p.trigger || "manual"}"`;
    if (evt.type === "loop.phase")
      return `Phase [${String(p.phase).toUpperCase()}] ${p.status} ${p.ms ? `(+${p.ms}ms)` : ""}`;
    if (evt.type === "decision.ready")
      return `Decision: ${p.summary || "Consistent plan proposed"}`;
    if (evt.type === "action.started") return `Action started: ${p.type}`;
    if (evt.type === "action.done") return `Action completed: ${p.type}`;
    if (evt.type === "action.failed")
      return `Action failed: ${p.type} (${p.error || "error"})`;
    if (evt.type === "verify.result")
      return `Read-back check: ${p.verified ? "CONSISTENT" : "NEEDS ATTENTION"}`;
    if (evt.type === "loop.finished") {
      const summary = p.summary as { saved?: number } | undefined;
      return `Loop finished: saved ₹${summary?.saved ?? 0}`;
    }
    return `Event: ${evt.type}`;
  };

  return (
    <PaperCard tint="paper" className="cc-activity-feed flex flex-col h-[420px]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3 mb-4">
        <Tag variant="ink">ACTIVITY FEED</Tag>
        <span className="font-mono font-bold text-[0.875rem] text-ink-2">
          Live Realtime (SSE)
        </span>
      </div>

      <div
        className="flex-1 overflow-y-auto space-y-2.5 pr-1"
        aria-live="polite"
        aria-label="Live activity events"
        role="log"
      >
        {events.length === 0 ? (
          <div
            className="h-full flex items-center justify-center text-center px-4 font-sans text-[1.0625rem] text-ink-2"
            aria-label="No events yet"
          >
            Watching the event. Nothing to change yet — click “Run the demo” to replay the 2:00 PM cutoff.
          </div>
        ) : (
          events.map((evt) => {
            const isExpanded = expandedId === evt.id;
            const timeStr = evt.ts ? evt.ts.split("T")[1]?.slice(0, 8) : "14:00:00";

            return (
              <div
                key={evt.id}
                className="cc-feed-row p-3 rounded-sm bg-paper border-2 border-ink shadow-[2px_2px_0_var(--ink)] hover:bg-tint-butter/40 transition-colors cursor-pointer"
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
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono font-bold text-[0.875rem] text-ink-2 shrink-0 tabular-nums">
                      {timeStr}
                    </span>
                    <span
                      className={`w-3 h-3 rounded-full border-2 border-ink shrink-0 ${getPhaseDot(evt.type)}`}
                      aria-hidden="true"
                    />
                    <span className="font-sans font-bold text-[1rem] text-ink truncate">
                      {getSentence(evt)}
                    </span>
                  </div>
                  <span className="text-[0.875rem] font-mono font-bold text-ink-2 shrink-0">
                    {isExpanded ? "Hide" : "JSON"}
                  </span>
                </div>

                {isExpanded && (
                  <pre className="mt-2.5 p-3 rounded-sm bg-tint-sky/40 border border-ink text-[0.875rem] font-mono text-ink overflow-x-auto">
                    {JSON.stringify(evt.payload, null, 2)}
                  </pre>
                )}
              </div>
            );
          })
        )}
      </div>
    </PaperCard>
  );
}

