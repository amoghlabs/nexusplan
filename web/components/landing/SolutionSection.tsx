"use client";

import React from "react";
import { Chip, Doodle, HandRule, Marker, Note, PaperCard, Tag } from "../kit";
import {
  ActPointerIcon,
  ObserveEyeIcon,
  ReasonSparkIcon,
  VerifyCheckIcon,
} from "../kit/Icons";
import { useInViewOnce } from "./useInViewOnce";

const STEP_CARDS = [
  {
    num: "01",
    name: "OBSERVE",
    caption: "RSVPs + event state",
    detail: "Reads live RSVP rows, event budget, venue capacity, and vendor commitments.",
    tagVariant: "mint" as const,
    tapeColor: "yellow" as const,
    tilt: "left" as const,
    Icon: ObserveEyeIcon,
  },
  {
    num: "02",
    name: "REASON",
    caption: "LLM + hard rules",
    detail: "Evaluates what changed, checks constraints C1–C9, and picks the smallest safe fix.",
    tagVariant: "sun" as const,
    tapeColor: "pink" as const,
    tilt: "right" as const,
    Icon: ReasonSparkIcon,
  },
  {
    num: "03",
    name: "ACT",
    caption: "Sheets + Gmail drafts",
    detail: "Writes updated catering and budget cells, then drafts vendor and organizer emails.",
    tagVariant: "pink" as const,
    tapeColor: "blue" as const,
    tilt: "left" as const,
    Icon: ActPointerIcon,
  },
  {
    num: "04",
    name: "VERIFY",
    caption: "Read back + audit log",
    detail: "Re-reads written cells, seals the SHA-256 log, and stops only when consistent.",
    tagVariant: "sky" as const,
    tapeColor: "yellow" as const,
    tilt: "right" as const,
    Icon: VerifyCheckIcon,
  },
];

const WHAT_IT_CAN_CHANGE = [
  "Catering quantity",
  "Vendor messages",
  "Budget allocation",
  "Venue choice / capacity",
  "Timeline + reminders",
];

const WHY_AGENTIC = [
  "Has persistent state",
  "Uses external tools",
  "Makes a decision",
  "Executes the action",
  "Checks the result",
];

export function SolutionSection() {
  const [loopRef, loopVisible] = useInViewOnce<HTMLDivElement>(0.2);

  return (
    <section id="solution" className="bg-mint border-b-2 border-ink py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header sits inside a solid paper banner card so body text is never on saturated colour */}
        <PaperCard tint="paper" padding="md" className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <Tag variant="ink" className="mb-3">
                02 / THE SOLUTION &amp; LOOP
              </Tag>
              <h2 className="font-display text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
                Meet NexusPlan. <Marker color="sun">Not a chatbot.</Marker>
              </h2>
              <p className="text-[1.125rem] text-ink max-w-2xl font-sans mt-3 leading-relaxed">
                An event planning agent that treats the event as a live system — not a one-time checklist. One event state, one reasoning loop, multiple actions.
              </p>
            </div>
            <Note tone="tomato" arrow="left" rotate={-1.5} className="shrink-0">
              always closes the loop
            </Note>
          </div>
        </PaperCard>

        {/* 4 Paper Step Cards — clean vertical stack prevents Tag/Label collision */}
        <div id="loop" ref={loopRef} className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-3">
            {STEP_CARDS.map((card) => {
              const Icon = card.Icon;
              return (
                <PaperCard
                  key={card.num}
                  tint="paper"
                  tilt={card.tilt}
                  tapes={[{ position: "top-center", color: card.tapeColor }]}
                  className="flex flex-col"
                >
                  <div className="mb-2.5">
                    <Tag variant={card.tagVariant}>
                      <Icon size={15} />
                      <span>
                        {card.num} {card.name}
                      </span>
                    </Tag>
                  </div>
                  <h3 className="font-display text-xl text-ink leading-snug">
                    {card.caption}
                  </h3>
                  <HandRule className="my-2.5" />
                  <p className="font-sans text-[1.125rem] text-ink leading-relaxed">
                    {card.detail}
                  </p>
                </PaperCard>
              );
            })}
          </div>

          {/* Loop-back U-arrow */}
          <div className="mt-5 flex flex-col items-center">
            <svg
              viewBox="0 0 640 62"
              aria-hidden="true"
              className="w-full max-w-2xl h-14 overflow-visible"
            >
              <path
                d="M560 8 C560 48, 80 48, 80 12"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="3.5"
                strokeDasharray="10 7"
                strokeLinecap="round"
                style={{ "--stroke-len": 600 } as React.CSSProperties}
                className={`svg-draw-line ${loopVisible ? "is-drawn" : ""}`}
              />
              <path
                d="M68 24 L80 10 L93 23"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <Tag variant="paper" className="-mt-1">
              Verify reads state back before stopping
            </Tag>
          </div>
        </div>

        {/* Two Chip Rows on solid paper cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <PaperCard tint="paper" padding="md">
            <h3 className="font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink mb-3">
              WHAT IT CAN CHANGE
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {WHAT_IT_CAN_CHANGE.map((item) => (
                <Chip key={item} tone="observe">
                  <span>{item}</span>
                </Chip>
              ))}
            </div>
          </PaperCard>

          <PaperCard tint="paper" padding="md">
            <h3 className="font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink mb-3">
              WHY IT FEELS AGENTIC
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {WHY_AGENTIC.map((item) => (
                <Chip key={item} tone="act">
                  <span>{item}</span>
                </Chip>
              ))}
            </div>
          </PaperCard>
        </div>

        {/* Trigger Strip */}
        <PaperCard tint="paper" padding="sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 font-sans text-[1rem] font-bold text-ink">
              <Tag variant="sun">TRIGGER</Tag>
              <span>RSVP count changes</span>
              <Doodle name="arr_r_ink" className="w-5 h-3 inline-block" />
              <span>Agent checks rules</span>
              <Doodle name="arr_r_ink" className="w-5 h-3 inline-block" />
              <span>Plan is rewritten</span>
              <Doodle name="arr_r_ink" className="w-5 h-3 inline-block" />
              <span>Action is logged</span>
            </div>
            <Tag variant="paper" className="shrink-0">
              2500ms debounce · Single-flight lock
            </Tag>
          </div>
        </PaperCard>
      </div>
    </section>
  );
}
