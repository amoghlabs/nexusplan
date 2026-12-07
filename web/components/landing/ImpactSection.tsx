"use client";

import React, { useEffect, useState } from "react";
import { Doodle, Marker, Note, PaperCard, Tag } from "../kit";
import { useInViewOnce } from "./useInViewOnce";

const STAT_STICKIES = [
  {
    target: 1,
    label: "live event state",
    helper: "One Google Sheet is the source of truth.",
    tagVariant: "mint" as const,
    tapeColor: "yellow" as const,
    tilt: "left" as const,
    circled: false,
  },
  {
    target: 4,
    label: "closed-loop stages",
    helper: "Observe, reason, act, verify.",
    tagVariant: "sun" as const,
    tapeColor: "pink" as const,
    tilt: "right" as const,
    circled: false,
  },
  {
    target: 0,
    label: "manual edits needed",
    helper: "Edit a vendor row and watch the agent replan.",
    tagVariant: "pink" as const,
    tapeColor: "blue" as const,
    tilt: "left" as const,
    circled: true,
  },
  {
    target: 1,
    label: "core goal",
    helper: "Gmail drafts and Places act on real inputs.",
    tagVariant: "sky" as const,
    tapeColor: "yellow" as const,
    tilt: "right" as const,
    circled: false,
  },
];

export function ImpactSection() {
  const [sectionRef, inView] = useInViewOnce<HTMLDivElement>(0.25);
  const [counts, setCounts] = useState<number[]>(STAT_STICKIES.map((s) => s.target));

  useEffect(() => {
    if (!inView) return;
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCounts(STAT_STICKIES.map((s) => s.target));
      return;
    }

    let step = 0;
    const totalSteps = 10;
    const timer = window.setInterval(() => {
      step += 1;
      const progress = Math.min(step / totalSteps, 1);
      setCounts(STAT_STICKIES.map((s) => Math.round(s.target * progress)));
      if (step >= totalSteps) window.clearInterval(timer);
    }, 35);

    return () => window.clearInterval(timer);
  }, [inView]);

  return (
    <section id="impact" className="bg-pink border-b-2 border-ink py-16 md:py-24">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Solid Paper Header */}
        <PaperCard tint="paper" padding="md" className="mb-12">
          <Tag variant="ink" className="mb-3">
            06 / IMPACT
          </Tag>
          <h2 className="font-display text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
            Small team. <Marker color="sun">Real operational leverage.</Marker>
          </h2>
          <p className="text-[1.125rem] text-ink max-w-2xl font-sans mt-3 leading-relaxed">
            This MVP is intentionally focused: one organizer account, one event, four tools, one closed loop.
          </p>
        </PaperCard>

        {/* 4 Stat Paper Cards (1 / 4 / 0 / 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-3 mb-10">
          {STAT_STICKIES.map((card, idx) => (
            <PaperCard
              key={card.label}
              tint="paper"
              tilt={card.tilt}
              tapes={[{ position: "top-center", color: card.tapeColor }]}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="relative inline-block px-2 font-display text-5xl text-ink tabular-nums">
                    {counts[idx]}
                    {card.circled && (
                      <Doodle
                        name="circ_red_c"
                        className="absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)]"
                      />
                    )}
                  </span>
                  {card.circled && (
                    <Note tone="tomato" arrow="left" rotate={-2}>
                      zero!
                    </Note>
                  )}
                </div>

                <Tag variant={card.tagVariant} className="mb-2">
                  {card.label}
                </Tag>
              </div>

              <p className="font-sans text-[1.125rem] text-ink mt-4 pt-3 border-t-2 border-dashed border-ink-2/50 leading-relaxed">
                {card.helper}
              </p>
            </PaperCard>
          ))}
        </div>

        {/* Next Iteration + What We Are Proving */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <PaperCard tint="paper" padding="md" className="lg:col-span-8">
            <Tag variant="ink" className="mb-3">
              NEXT ITERATION (ROADMAP)
            </Tag>
            <p className="font-sans font-bold text-[1.125rem] text-ink leading-relaxed">
              Multi-event memory • approval rules • vendor response tracking • smarter cost optimization
            </p>
          </PaperCard>

          <PaperCard tint="butter" padding="md" className="lg:col-span-4 flex flex-col justify-center">
            <Tag variant="sun" className="mb-2 self-start">
              WHAT WE ARE PROVING
            </Tag>
            <p className="font-display text-2xl text-ink">
              An agent can move from recommendation → action.
            </p>
          </PaperCard>
        </div>
      </div>
    </section>
  );
}
