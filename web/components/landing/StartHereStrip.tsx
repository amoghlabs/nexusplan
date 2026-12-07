import React from "react";
import Link from "next/link";
import { PaperCard, Tag } from "../kit";

const START_STEPS = [
  { num: "1", text: "Run the demo", href: "/app", tag: "mint" as const },
  { num: "2", text: "Watch the agent replan", href: "#demo", tag: "sun" as const },
  { num: "3", text: "Read the drafted emails", href: "/app", tag: "pink" as const },
] as const;

export function StartHereStrip() {
  return (
    <section aria-label="Quick start guide" className="bg-paper border-b-2 border-ink py-5">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-3">
        {/* Visible honest sandbox banner on landing per Phase 4 */}
        <PaperCard tint="butter" padding="sm">
          <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-[1rem] text-ink">
            <div className="flex flex-wrap items-center gap-2.5">
              <Tag variant="sun">SANDBOX DEMO</Tag>
              <strong>Sandbox demo: emails are drafted, never sent.</strong>
            </div>
            <Link
              href="/app"
              className="font-mono font-bold text-[0.9375rem] text-ink underline decoration-violet decoration-2 underline-offset-4 hover:bg-sun px-2 py-1 rounded-sm"
            >
              Launch /app →
            </Link>
          </div>
        </PaperCard>

        {/* 3-step Start Here guide */}
        <PaperCard tint="paper" padding="sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <Tag variant="ink" className="self-start lg:self-auto shrink-0">
              START HERE
            </Tag>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
              {START_STEPS.map((s) => (
                <Link
                  key={s.num}
                  href={s.href}
                  className="px-3.5 py-2.5 min-h-[44px] border-2 border-ink rounded-sm bg-paper hover:bg-tint-butter transition-colors flex items-center gap-2.5 font-sans font-bold text-[1rem] text-ink"
                >
                  <Tag variant={s.tag}>{s.num}</Tag>
                  <span>{s.text}</span>
                </Link>
              ))}
            </div>
          </div>
        </PaperCard>
      </div>
    </section>
  );
}
