"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ButtonLink, Chip, Doodle, Note, PaperCard, Tag } from "../kit";
import {
  ActPointerIcon,
  ObserveEyeIcon,
  ReasonSparkIcon,
  VerifyCheckIcon,
} from "../kit/Icons";

interface ActivityPreviewLine {
  ts: string;
  dotClass: string;
  text: string;
  strikeOld?: string;
  highlightNew?: string;
}

const PREVIEW_LINES: readonly ActivityPreviewLine[] = [
  { ts: "14:03", dotClass: "bg-step-observe", text: "96 RSVPs detected" },
  {
    ts: "14:03",
    dotClass: "bg-step-reason",
    text: "Catering qty revised: ",
    strikeOld: "150",
    highlightNew: "105",
  },
  { ts: "14:04", dotClass: "bg-step-act", text: "Vendor update drafted" },
  { ts: "14:04", dotClass: "bg-step-verify", text: "Organizer notified" },
];

export function HeroSection() {
  const [visibleLines, setVisibleLines] = useState<number>(4);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let step = 1;
    const firstFrame = window.requestAnimationFrame(() => setVisibleLines(1));
    const id = window.setInterval(() => {
      step = step >= PREVIEW_LINES.length + 1 ? 1 : step + 1;
      setVisibleLines(Math.min(step, PREVIEW_LINES.length));
    }, 1150);

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.clearInterval(id);
    };
  }, []);

  return (
    <section
      id="hero"
      className="bg-sun border-b-2 border-ink py-10 md:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <Tag variant="paper">Theme: Open Innovation</Tag>
              <Tag variant="pink">Track 06 — AI Event Planning Agent</Tag>
            </div>

            {/* Huge NexusPlan lockup */}
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="font-display text-4xl sm:text-5xl text-ink tracking-tight">
                Nexus
              </span>
              <span className="font-display text-4xl sm:text-5xl bg-violet text-paper px-3.5 py-1 border-2 border-ink shadow-card -rotate-1">
                Plan
              </span>
            </div>

            {/* Two-line Display Tagline */}
            <h1 className="font-display text-4xl sm:text-6xl md:text-[4rem] text-ink leading-[1.05] tracking-tight mb-6">
              Plan the event.
              <br />
              Then let the plan{" "}
              <span className="relative inline-block">
                <span className="relative z-10 px-1">change.</span>
                <Doodle
                  name="sq_red_300"
                  className="absolute left-0 -bottom-2 w-full h-3.5"
                />
              </span>
            </h1>

            {/* Solid paper callout so body copy never sits directly on grid/tint */}
            <PaperCard tint="paper" padding="sm" className="mb-7 max-w-xl">
              <p className="text-[1.125rem] text-ink font-sans leading-relaxed">
                A closed-loop event agent that watches live RSVPs, reasons over your constraints, updates the budget, and drafts vendor emails automatically.
              </p>
            </PaperCard>

            {/* Step Pills with Hand Arrows */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <Chip tone="observe">
                <ObserveEyeIcon size={15} />
                <span>OBSERVE</span>
              </Chip>
              <Doodle name="arr_r_ink" className="w-6 h-3.5 hidden sm:block" />
              <Chip tone="reason">
                <ReasonSparkIcon size={15} />
                <span>REASON</span>
              </Chip>
              <Doodle name="arr_r_ink" className="w-6 h-3.5 hidden sm:block" />
              <Chip tone="act">
                <ActPointerIcon size={15} />
                <span>ACT</span>
              </Chip>
              <Doodle name="arr_r_ink" className="w-6 h-3.5 hidden sm:block" />
              <Chip tone="verify">
                <VerifyCheckIcon size={15} />
                <span>VERIFY</span>
              </Chip>
            </div>

            {/* Single clear primary CTA in Hero (no duplicate Watch 90s button clutter) */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <ButtonLink href="/app" variant="violet" size="lg">
                <span>Open the command center</span>
                <Doodle name="arr_r_white" className="w-6 h-3.5" />
              </ButtonLink>
              <ButtonLink href="#demo" variant="secondary" size="lg">
                <span>Try the 2:00 PM slider</span>
              </ButtonLink>
            </div>

            {/* Credit Sign-off (16px secondary sans inside readable tag/pill) */}
            <p className="bg-paper border-2 border-ink rounded-sm px-3.5 py-2 shadow-[2px_2px_0_var(--ink)] font-sans text-[1rem] text-ink">
              <strong>Amogh Mani Tripathi · Arnav Mukharji</strong> — Sandbox demo: the agent drafts, it does not send.
            </p>
          </div>

          {/* Right Column: Live Ambient Event Control Card */}
          <div className="lg:col-span-5 w-full pt-3 lg:pt-0">
            <PaperCard
              tint="paper"
              shadow="hero"
              padding="md"
              tapes={[
                { position: "top-left", color: "yellow", rotate: -8 },
                { position: "top-right", color: "blue", rotate: 7 },
              ]}
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-ink mb-4">
                <div className="flex items-center gap-2">
                  <Tag variant="ink">EVENT CONTROL</Tag>
                  <Tag variant="paper">PREVIEW</Tag>
                </div>
                <Chip tone="observe">SANDBOX DEMO</Chip>
              </div>

              {/* Event Title */}
              <div className="mb-5">
                <h2 className="font-display text-2xl text-ink">Campus Meet-Up</h2>
                <p className="font-sans text-[1rem] text-ink-2 mt-0.5">
                  Hall A (Cap: 200) · Cutoff: 14:00 IST
                </p>
              </div>

              {/* Top Stats */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="p-3.5 border-2 border-ink rounded-card bg-tint-butter">
                  <div className="font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink">
                    RSVP
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="relative inline-block px-1.5 font-display text-3xl text-ink tabular-nums">
                      96
                      <Doodle
                        name="circ_red_b"
                        className="absolute -inset-x-1.5 -inset-y-1 w-[calc(100%+12px)] h-[calc(100%+8px)]"
                      />
                    </span>
                    <span className="font-sans text-[1rem] text-ink">/ 150 planned</span>
                  </div>
                  <div className="font-mono font-bold text-[0.875rem] text-ink mt-1">
                    −36% under plan
                  </div>
                </div>

                <div className="p-3.5 border-2 border-ink rounded-card bg-tint-sky">
                  <div className="font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink">
                    BUDGET
                  </div>
                  <div className="font-display text-3xl text-ink mt-1 tabular-nums">₹84k</div>
                  <div className="font-sans text-[0.9375rem] text-ink mt-1">
                    venue + food + vendor
                  </div>
                </div>
              </div>

              {/* Self-typing Agent Activity Preview */}
              <div>
                <div className="flex items-center justify-between mb-2.5 gap-2">
                  <span className="font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink">
                    AGENT ACTIVITY
                  </span>
                  <Note tone="tomato" rotate={-1}>
                    auto-loop!
                  </Note>
                </div>

                <div className="space-y-2 font-sans text-[1rem] min-h-[188px]">
                  {PREVIEW_LINES.slice(0, visibleLines).map((line, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 px-3 py-2 border-2 border-ink rounded-sm bg-paper shadow-[2px_2px_0_var(--ink)]"
                    >
                      <span className="font-mono text-[0.875rem] text-ink font-bold shrink-0 tabular-nums">
                        {line.ts}
                      </span>
                      <span
                        className={`w-3 h-3 rounded-full border-2 border-ink shrink-0 ${line.dotClass}`}
                        aria-hidden="true"
                      />
                      <span className="text-ink font-bold">
                        {line.text}
                        {line.strikeOld && (
                          <>
                            <span className="line-through decoration-tomato decoration-[3px] text-ink mx-1">
                              {line.strikeOld}
                            </span>
                            <span>→</span>{" "}
                            <span className="bg-sun px-1.5 border border-ink font-mono">
                              {line.highlightNew}
                            </span>
                          </>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t-2 border-dashed border-ink-2 flex flex-wrap items-center justify-between gap-2 text-[0.9375rem] font-sans font-bold">
                <span className="text-ink-2">Ambient preview</span>
                <Link href="/app" className="text-violet hover:underline">
                  Open live in /app →
                </Link>
              </div>
            </PaperCard>
          </div>
        </div>
      </div>
    </section>
  );
}
