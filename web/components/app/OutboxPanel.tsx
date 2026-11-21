"use client";

import React from "react";
import { OutboxItem } from "@/lib/api";

interface OutboxPanelProps {
  outbox: OutboxItem[];
}

export function OutboxPanel({ outbox }: OutboxPanelProps) {
  return (
    <div className="p-6 rounded-card border border-line-2 bg-bg-2">
      <div className="flex items-center justify-between border-b border-line-1 pb-3 mb-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-text-3">
            COMMUNICATION OUTBOX
          </div>
          <div className="text-xs text-text-4 font-sans mt-0.5">
            Vendor communications generated during closed-loop execution
          </div>
        </div>
        <span className="px-2.5 py-0.5 rounded-pill text-[10px] font-mono uppercase bg-reason-bg text-reason border border-line-2">
          CAPTURED (SANDBOX)
        </span>
      </div>

      <div className="space-y-3">
        {outbox.length === 0 ? (
          <div className="p-6 rounded-sm bg-bg-1 border border-line-1 text-center text-xs font-mono text-text-4">
            Outbox is empty. Replaying the 2:00 PM problem will generate a drafted vendor notification.
          </div>
        ) : (
          outbox.map((msg) => (
            <div
              key={msg.id}
              className="p-4 rounded-sm bg-bg-1 border border-line-1 text-xs font-mono space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-act font-semibold">TO: {msg.to}</span>
                  <span className="text-text-4">·</span>
                  <span className="text-text-2 font-bold">{msg.subject}</span>
                </div>
                <span className="px-2 py-0.5 rounded-pill text-[10px] font-mono bg-bg-4 border border-line-2 text-text-3">
                  {msg.status}
                </span>
              </div>
              <pre className="p-3 rounded-sm bg-bg-4 text-[11px] font-mono text-text-3 whitespace-pre-wrap">
                {msg.body}
              </pre>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
