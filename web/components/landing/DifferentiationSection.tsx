"use client";

import React from "react";
import { Chip, HandRule, Marker, PaperCard, Tag } from "../kit";
import { useInViewOnce } from "./useInViewOnce";

const ROWS = [
  { capability: "Understands live state", chatbot: "—", planner: "Yes", nexusplan: true },
  { capability: "Uses external tools", chatbot: "—", planner: "Sometimes", nexusplan: true },
  { capability: "Takes actions", chatbot: "—", planner: "Manual", nexusplan: true },
  { capability: "Replans after change", chatbot: "—", planner: "Manual", nexusplan: true },
  { capability: "Verifies outcome", chatbot: "—", planner: "—", nexusplan: true },
  { capability: "Keeps an audit trail", chatbot: "—", planner: "Limited", nexusplan: true },
];

export function DifferentiationSection() {
  const [tableRef, checksDrawn] = useInViewOnce<HTMLDivElement>(0.2);

  return (
    <section id="differentiation" className="bg-paper border-b-2 border-ink py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-12">
          <Tag variant="ink" className="mb-3">
            05 / DIFFERENTIATION
          </Tag>
          <h2 className="font-display text-3xl sm:text-5xl text-ink tracking-tight leading-tight max-w-3xl">
            Why this is more than an <Marker color="sun">AI event planner.</Marker>
          </h2>
          <p className="text-[1.125rem] text-ink max-w-2xl font-sans mt-3 leading-relaxed">
            The pitch is not “we use an LLM.” The pitch is “we built a system that keeps acting after the first decision.”
          </p>
        </div>

        {/* Hand-Ruled Comparison Table */}
        <div ref={tableRef} className="w-full overflow-x-auto mb-10">
          <PaperCard tint="paper" padding="none" className="min-w-[640px] overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 items-center font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink bg-paper">
              <div className="col-span-5 py-4 px-5">CAPABILITY</div>
              <div className="col-span-2 py-4 px-3 text-center">CHATBOT</div>
              <div className="col-span-2 py-4 px-3 text-center">PLANNER</div>
              <div className="col-span-3 py-4 px-3 text-center bg-sun border-l-2 border-ink font-extrabold">
                NEXUSPLAN
              </div>
            </div>

            <HandRule className="my-0 px-3" />

            {/* Table Rows */}
            <div>
              {ROWS.map((row, idx) => (
                <div key={row.capability}>
                  <div className="grid grid-cols-12 items-center font-sans text-[1.125rem]">
                    <div className="col-span-5 py-3.5 px-5 font-bold text-ink">
                      {row.capability}
                    </div>
                    <div className="col-span-2 py-3.5 px-3 text-center text-[1rem] text-ink-2">
                      {row.chatbot}
                    </div>
                    <div className="col-span-2 py-3.5 px-3 text-center text-[1rem] text-ink-2">
                      {row.planner}
                    </div>
                    <div className="col-span-3 py-3.5 px-3 text-center bg-sun border-l-2 border-ink flex items-center justify-center">
                      <svg
                        viewBox="0 0 36 32"
                        width={26}
                        height={24}
                        aria-label="Included in NexusPlan"
                      >
                        <path
                          d="M5 17 Q11 23 15 26 Q21 14 31 6"
                          fill="none"
                          stroke="var(--ink)"
                          strokeWidth="4.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={
                            {
                              "--stroke-len": 60,
                              animationDelay: `${idx * 70}ms`,
                            } as React.CSSProperties
                          }
                          className={`svg-draw-line ${checksDrawn ? "is-drawn" : ""}`}
                        />
                      </svg>
                    </div>
                  </div>
                  {idx < ROWS.length - 1 && <HandRule variant="dashed" className="my-0 px-3" />}
                </div>
              ))}
            </div>
          </PaperCard>
        </div>

        {/* Violet Pitch Card */}
        <div className="border-2 border-ink rounded-card bg-violet text-paper shadow-card p-8 md:p-10 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-5">
            <Chip tone="reason">AGENTIC</Chip>
            <Chip tone="observe">TOOL-USING</Chip>
          </div>
          <h3 className="font-display text-2xl sm:text-4xl leading-snug mb-3">
            “The event changed. Nexus Plan changed with it.”
          </h3>
          <p className="font-sans text-[1.125rem] text-paper max-w-xl mx-auto leading-relaxed">
            A planner generates a plan. <strong>An agent owns the loop.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
