"use client";

import React, { useState } from "react";
import { HealthResponse, OutboxItem } from "@/lib/api";
import { Button, PaperCard, Stamp, Tag } from "@/components/kit";

interface OutboxPanelProps {
  outbox: OutboxItem[];
  dataMode: HealthResponse["data_mode"];
  mailMode: HealthResponse["mail_mode"];
}

export function OutboxPanel({ outbox, dataMode, mailMode }: OutboxPanelProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const isSandbox = dataMode === "sandbox";

  const handleCopy = async (id: string, body: string) => {
    try {
      await navigator.clipboard.writeText(body);
      setCopyError(null);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopyError("Clipboard access is unavailable in this browser.");
    }
  };

  return (
    <PaperCard tint="paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-3 mb-4">
        <div>
          <Tag variant="pink" className="mb-1.5">
            DRAFTED EMAILS (OUTBOX)
          </Tag>
          <p className="font-sans text-[1rem] text-ink-2">
            {isSandbox
              ? "Sandbox mode: email drafts are captured here and never sent."
              : mailMode === "send"
                ? "Live email delivery is enabled for allowlisted recipients."
                : "Live event data; email messages remain drafts."}
          </p>
        </div>
        <Stamp tone={isSandbox ? "sun" : mailMode === "send" ? "tomato" : "sky"} rotate={-2} animate={false}>
          {isSandbox ? "SANDBOX · NEVER SENT" : mailMode === "send" ? "SEND ENABLED" : "DRAFT MODE"}
        </Stamp>
      </div>

      {copyError && (
        <p role="alert" className="mb-3 font-sans text-[1rem] font-bold text-tomato">
          {copyError}
        </p>
      )}

      <div className="space-y-4">
        {!isSandbox ? (
          <div className="p-6 rounded-sm bg-tint-butter/40 border-2 border-dashed border-ink text-center font-sans text-[1.125rem] text-ink">
            Live message contents are private to the organizer.
          </div>
        ) : outbox.length === 0 ? (
          <div className="p-6 rounded-sm bg-tint-butter/40 border-2 border-dashed border-ink text-center font-sans text-[1.125rem] text-ink">
            No email drafts yet. Click <strong>Run the demo</strong> to draft the caterer update.
          </div>
        ) : (
          outbox.map((msg) => (
            <PaperCard
              key={msg.id}
              tint="butter"
              padding="sm"
              tapes={[{ position: "top-left", color: "yellow", rotate: -6 }]}
              className="space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <div className="flex flex-wrap items-center gap-2 font-sans text-[1rem]">
                  <Tag variant="ink">TO: {msg.to}</Tag>
                  <span className="font-bold text-ink">{msg.subject}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stamp tone={msg.status.includes("sent") ? "tomato" : "mint"} rotate={1.5} animate={false}>
                    {msg.status.includes("sent") ? "CAPTURED · NEVER SENT" : "DRAFTED · NEVER SENT"}
                  </Stamp>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleCopy(msg.id, msg.body)}
                  >
                    {copiedId === msg.id ? "Copied" : "Copy"}
                  </Button>
                </div>
              </div>
              <pre className="p-3.5 rounded-sm bg-paper border-2 border-ink text-[0.9375rem] font-sans text-ink whitespace-pre-wrap leading-relaxed">
                {msg.body}
              </pre>
            </PaperCard>
          ))
        )}
      </div>
    </PaperCard>
  );
}

