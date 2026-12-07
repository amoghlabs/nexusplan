"use client";

import React from "react";
import { Doodle, HandRule, Marker, Note, PaperCard, Tag } from "../kit";
import { useInViewOnce } from "./useInViewOnce";

const ISSUES = [
  { area: "Catering", issue: "Over-ordering risk", impact: "₹10–15k avoidable", tagVariant: "mint" as const },
  { area: "Venue", issue: "Wrong room / capacity", impact: "Poor fit for turnout", tagVariant: "sun" as const },
  { area: "Vendors", issue: "Outdated instructions", impact: "Manual follow-up", tagVariant: "pink" as const },
  { area: "Organizer", issue: "Decision fatigue", impact: "One more thing to manage", tagVariant: "tomato" as const },
];

const CHAIN = [
  { step: "Step 01", title: "RSVP sheet", note: "Data changes live", tone: "bg-tint-mint" },
  { step: "Step 02", title: "Planner", note: "Stays unchanged", tone: "bg-paper" },
  { step: "Step 03", title: "Vendor", note: "Waits for a human", tone: "bg-paper" },
  { step: "Step 04", title: "Organizer", note: "Connects the dots", tone: "bg-tint-butter" },
];

export function ProblemSection() {
  const [cardRef, isDrawn] = useInViewOnce<HTMLDivElement>(0.2);

  return (
    <section id="problem" className="bg-paper border-b-2 border-ink py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <Tag variant="ink" className="mb-3">
              01 / THE PROBLEM
            </Tag>
            <h2 className="font-display text-3xl sm:text-5xl text-ink tracking-tight leading-[1.08]">
              A plan is static. An event is not.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[1.125rem] text-ink font-sans leading-relaxed">
              The moment reality changes, most event tools stop at “update the spreadsheet.”
            </p>
          </div>
        </div>

        {/* Main Split: Tilted Sticky 150 -> 96 + Ruled Cost Table */}
        <div ref={cardRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left 5 cols: Tilted Sticky Yellow Card */}
          <div className="lg:col-span-5">
            <PaperCard
              tint="butter"
              tilt="left"
              tapes={[{ position: "top-center", color: "pink", rotate: -3 }]}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <Tag variant="ink">THE 2:00 PM PROBLEM</Tag>
                <Tag variant="tomato">Cutoff Reached</Tag>
              </div>

              <div className="font-display text-3xl sm:text-4xl text-ink leading-tight mb-4 space-y-2">
                <div>
                  “
                  <span className="relative inline-block tabular-nums px-1 text-ink">
                    150
                    <svg
                      viewBox="0 0 92 26"
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 16 C28 9, 58 18, 89 10"
                        fill="none"
                        stroke="var(--tomato)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        style={{ "--stroke-len": 110 } as React.CSSProperties}
                        className={`svg-draw-line ${isDrawn ? "is-drawn" : ""}`}
                      />
                    </svg>
                  </span>{" "}
                  guests planned.”
                </div>

                <div>
                  “
                  <span className="relative inline-block px-2 tabular-nums text-ink">
                    96
                    <Doodle
                      name="circ_red_a"
                      className="absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)]"
                    />
                  </span>{" "}
                  actually confirmed.”
                </div>
              </div>

              <p className="text-ink text-[1.125rem] font-sans leading-relaxed mb-5">
                The event is now under-filled — but the old plan still assumes the full headcount.
              </p>

              <div className="flex justify-end">
                <Note tone="tomato" arrow="up-left" rotate={-1.5}>
                  the plan never moved
                </Note>
              </div>
            </PaperCard>
          </div>

          {/* Right 7 cols: Hand-Ruled Cost Impact Table */}
          <div className="lg:col-span-7">
            <PaperCard tint="paper" padding="md">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <Tag variant="ink">WHERE THE OLD PLAN BREAKS</Tag>
                <span className="font-mono font-bold text-[0.875rem] text-ink tabular-nums">
                  4 RISK AREAS
                </span>
              </div>

              <div className="grid grid-cols-12 font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink pb-1">
                <span className="col-span-4 sm:col-span-3">Area</span>
                <span className="col-span-4 sm:col-span-5">Issue</span>
                <span className="col-span-4 text-right">Impact</span>
              </div>
              <HandRule className="my-1" />

              <div className="divide-y divide-dashed divide-ink-2/35">
                {ISSUES.map((row) => (
                  <div
                    key={row.area}
                    className="grid grid-cols-12 items-center py-3.5 gap-2 font-sans"
                  >
                    <div className="col-span-4 sm:col-span-3">
                      <Tag variant={row.tagVariant}>{row.area}</Tag>
                    </div>
                    <div className="col-span-4 sm:col-span-5 font-bold text-[1.0625rem] text-ink">
                      {row.issue}
                    </div>
                    <div className="col-span-4 text-right font-sans font-bold text-[1rem] text-ink tabular-nums">
                      {row.impact}
                    </div>
                  </div>
                ))}
              </div>
            </PaperCard>
          </div>
        </div>

        {/* 4-Node Chain with Dashed Hand Arrows */}
        <PaperCard tint="paper" padding="md" className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <Tag variant="tomato">WHAT TYPICAL SOFTWARE DOES</Tag>
            <span className="font-sans font-bold text-[1rem] text-ink">
              Fragmented, manual, and fragile when headcount shifts
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {CHAIN.map((node, idx) => (
              <React.Fragment key={node.step}>
                <div
                  className={`flex-1 p-4 border-2 border-ink rounded-card shadow-[3px_3px_0_var(--ink)] ${node.tone}`}
                >
                  <div className="font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink">
                    {node.step}
                  </div>
                  <div className="font-display text-xl text-ink mt-1">{node.title}</div>
                  <div className="font-sans font-bold text-[1rem] text-ink-2 mt-1">
                    {node.note}
                  </div>
                </div>
                {idx < CHAIN.length - 1 && (
                  <div className="flex justify-center shrink-0" aria-hidden="true">
                    <Doodle name="arr_r_dash" className="w-10 h-5 hidden md:block" />
                    <Doodle name="arr_d_red" className="w-5 h-8 md:hidden" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </PaperCard>

        {/* Marker Highlighted Statement Callout */}
        <div className="max-w-3xl mx-auto text-center space-y-2 py-2">
          <p className="font-display text-2xl sm:text-4xl text-ink leading-snug">
            The gap is not “better planning.”
            <br />
            It is <Marker color="sun">continuous replanning.</Marker>
          </p>
          <p className="font-sans font-bold text-[1.125rem] text-ink">
            That is where our agent lives.
          </p>
        </div>
      </div>
    </section>
  );
}
