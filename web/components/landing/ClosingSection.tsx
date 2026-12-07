"use client";

import React, { useEffect, useState } from "react";
import { ButtonLink, Chip, Doodle, Note, Tag } from "../kit";

const ORBIT_PHASES = [
  { label: "01 OBSERVE", color: "var(--mint)" },
  { label: "02 REASON", color: "var(--sun)" },
  { label: "03 ACT", color: "var(--pink)" },
  { label: "04 VERIFY", color: "var(--sky)" },
] as const;

export function ClosingSection() {
  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActivePhase((prev) => (prev + 1) % ORBIT_PHASES.length);
    }, 1400);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="closing" className="bg-ink text-paper py-20 md:py-28 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 7 cols */}
          <div className="lg:col-span-7 text-left">
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <Tag variant="sun">Track 06 — AI Event Planning Agent</Tag>
              <Tag variant="pink">Theme: Open Innovation</Tag>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.02] uppercase mb-6 text-paper">
              THE PLAN IS NOT
              <br />
              THE PRODUCT.
              <br />
              <span className="text-sun">THE ADAPTATION IS.</span>
            </h2>

            <p className="font-sans text-[1.125rem] text-paper max-w-xl mb-6 leading-relaxed">
              <strong>NexusPlan</strong> · Amogh Mani Tripathi · Arnav Mukharji
              <br />
              Observe. Reason. Act. Verify. Built for the moment reality changes.
            </p>

            {/* Sequential Phase Highlight Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mb-8">
              {ORBIT_PHASES.map((phase, idx) => (
                <Chip
                  key={phase.label}
                  tone={
                    idx === 0
                      ? "observe"
                      : idx === 1
                      ? "reason"
                      : idx === 2
                      ? "act"
                      : "verify"
                  }
                  className={
                    activePhase === idx
                      ? "ring-2 ring-paper ring-offset-2 ring-offset-ink scale-105 transition-transform"
                      : "opacity-90 transition-transform"
                  }
                >
                  {phase.label}
                </Chip>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <ButtonLink href="/app" variant="primary" size="lg">
                <span>Open the command center</span>
                <Doodle name="arr_r_ink" className="w-6 h-3.5" />
              </ButtonLink>
              <ButtonLink href="/app?judge=1" variant="secondary" size="lg">
                <span>Watch the 90-second run</span>
              </ButtonLink>
            </div>
          </div>

          {/* Right 5 cols: Hand-drawn Orbit Sketch */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] flex items-center justify-center">
              <svg
                viewBox="0 0 360 360"
                className="w-full h-full overflow-visible"
                aria-label="Concentric agent loop orbit diagram"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="148"
                  fill="none"
                  stroke="var(--paper)"
                  strokeWidth="2.4"
                  strokeOpacity="0.88"
                  strokeDasharray="10 6"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="105"
                  fill="none"
                  stroke="var(--paper)"
                  strokeWidth="2.4"
                  strokeOpacity="0.88"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="64"
                  fill="none"
                  stroke="var(--paper)"
                  strokeWidth="2.4"
                  strokeOpacity="0.88"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="28"
                  fill="var(--sun)"
                  stroke="var(--paper)"
                  strokeWidth="2.5"
                />
                <text
                  x="180"
                  y="185"
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="var(--font-courier-prime), monospace"
                >
                  LOOP
                </text>
              </svg>

              <div className="orbit-slow absolute inset-0 pointer-events-none">
                <div
                  className={`absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 border-paper bg-step-observe transition-transform ${
                    activePhase === 0 ? "scale-125" : ""
                  }`}
                />
                <div
                  className={`absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-paper bg-step-reason transition-transform ${
                    activePhase === 1 ? "scale-125" : ""
                  }`}
                />
                <div
                  className={`absolute bottom-14 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 border-paper bg-step-act transition-transform ${
                    activePhase === 2 ? "scale-125" : ""
                  }`}
                />
                <div
                  className={`absolute left-16 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-paper bg-step-verify transition-transform ${
                    activePhase === 3 ? "scale-125" : ""
                  }`}
                />
              </div>
            </div>

            <Note tone="sun" arrow="white" rotate={-1.5} className="mt-2">
              {ORBIT_PHASES[activePhase].label} active
            </Note>
          </div>
        </div>
      </div>
    </section>
  );
}
