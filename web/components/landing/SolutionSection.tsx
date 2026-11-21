import React from "react";
import { WhatIfSlider } from "./WhatIfSlider";
import { CheckIcon } from "../ui/Icons";

export function SolutionSection() {
  const whatItCanChange = [
    "Catering quantity",
    "Vendor messages",
    "Budget allocation",
    "Venue choice / capacity",
    "Timeline + reminders",
  ];

  const whyItFeelsAgentic = [
    "Has persistent state",
    "Uses external tools",
    "Makes a decision",
    "Executes the action",
    "Checks the result",
  ];

  return (
    <section id="solution" className="py-16 md:py-28 border-t border-line-1 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="text-xs font-mono font-bold text-observe uppercase tracking-[0.18em] mb-3">
            02 / THE SOLUTION
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-text-1 tracking-tight mb-4">
            Meet NexusPlan.
          </h2>
          <p className="text-base sm:text-lg text-text-3 max-w-2xl font-sans">
            An event planning agent that treats the event as a live system — not a one-time checklist.
          </p>
        </div>

        {/* Orbit Loop Visual (Slide 3 layout) */}
        <div className="rounded-card border border-line-2 bg-bg-2 p-6 md:p-12 mb-16 shadow-lg relative overflow-hidden">
          <div className="text-xs font-mono text-text-4 uppercase tracking-widest text-center mb-8">
            THE REPLANNING CYCLE (DECK SLIDE 3)
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Center Disc & Ring */}
            <div className="lg:col-span-6 flex justify-center py-6">
              <div className="relative w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] flex items-center justify-center">
                {/* Outer Dashed Orbit Circle */}
                <div className="absolute inset-0 rounded-full border border-line-3 border-dashed animate-[spin_60s_linear_infinite]" />
                
                {/* Inner Glow Circle */}
                <div className="absolute inset-12 rounded-full border border-observe/20 bg-observe/5 backdrop-blur-sm" />

                {/* Center Disc: NEXUS PLAN */}
                <div className="z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-bg-0 border border-observe shadow-[0_0_30px_rgba(53,224,209,0.2)] flex flex-col items-center justify-center text-center p-3">
                  <span className="text-[10px] font-mono text-observe font-bold tracking-widest">
                    SYSTEM CORE
                  </span>
                  <span className="text-sm sm:text-base font-display font-extrabold text-text-1 tracking-wider mt-0.5">
                    NEXUS PLAN
                  </span>
                </div>

                {/* Node 1: OBSERVE (Top) */}
                <div className="absolute top-0 transform -translate-y-1/2 px-3 py-1.5 rounded-card bg-bg-2 border border-observe text-observe text-xs font-mono font-bold shadow-sm">
                  01 OBSERVE
                </div>

                {/* Node 2: REASON (Right) */}
                <div className="absolute right-0 transform translate-x-1/2 px-3 py-1.5 rounded-card bg-bg-2 border border-reason text-reason text-xs font-mono font-bold shadow-sm">
                  02 REASON
                </div>

                {/* Node 3: ACT (Bottom) */}
                <div className="absolute bottom-0 transform translate-y-1/2 px-3 py-1.5 rounded-card bg-bg-2 border border-act text-act text-xs font-mono font-bold shadow-sm">
                  03 ACT
                </div>

                {/* Node 4: VERIFY (Left) */}
                <div className="absolute left-0 transform -translate-x-1/2 px-3 py-1.5 rounded-card bg-bg-2 border border-verify text-verify text-xs font-mono font-bold shadow-sm">
                  04 VERIFY
                </div>
              </div>
            </div>

            {/* Explanatory Node Details */}
            <div className="lg:col-span-6 space-y-4 font-mono text-xs">
              <div className="p-4 rounded-sm bg-bg-1 border border-observe/30">
                <div className="text-observe font-bold uppercase mb-1">
                  OBSERVE — RSVPs + event state
                </div>
                <div className="text-text-2 font-sans text-sm">
                  Continuously inspects live RSVP counts, budget boundaries, and vendor change cutoffs.
                </div>
              </div>

              <div className="p-4 rounded-sm bg-bg-1 border border-reason/30">
                <div className="text-reason font-bold uppercase mb-1">
                  REASON — LLM + rules
                </div>
                <div className="text-text-2 font-sans text-sm">
                  Evaluates policy constraints C1–C9 and selects the smallest safe adjustment.
                </div>
              </div>

              <div className="p-4 rounded-sm bg-bg-1 border border-act/30">
                <div className="text-act font-bold uppercase mb-1">
                  ACT — Sheets + Gmail
                </div>
                <div className="text-text-2 font-sans text-sm">
                  Rewrites catering cells, updates budgets, and drafts operational emails.
                </div>
              </div>

              <div className="p-4 rounded-sm bg-bg-1 border border-verify/30">
                <div className="text-verify font-bold uppercase mb-1">
                  VERIFY — Read back + log
                </div>
                <div className="text-text-2 font-sans text-sm">
                  Re-reads sheet state, validates cryptographic hash chains, and locks consistency.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Card 1: What it can change */}
          <div className="rounded-card border border-line-2 bg-bg-2 p-6 md:p-8">
            <h3 className="text-xs font-mono font-bold text-text-3 uppercase tracking-[0.18em] mb-6">
              WHAT IT CAN CHANGE
            </h3>
            <ul className="space-y-3 font-mono text-sm">
              {whatItCanChange.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-text-2">
                  <span className="w-5 h-5 rounded-full bg-observe/10 text-observe flex items-center justify-center shrink-0 border border-observe/30">
                    <CheckIcon size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Why it feels agentic */}
          <div className="rounded-card border border-line-2 bg-bg-2 p-6 md:p-8">
            <h3 className="text-xs font-mono font-bold text-text-3 uppercase tracking-[0.18em] mb-6">
              WHY IT FEELS AGENTIC
            </h3>
            <ul className="space-y-3 font-mono text-sm">
              {whyItFeelsAgentic.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-text-2">
                  <span className="w-5 h-5 rounded-full bg-act/10 text-act flex items-center justify-center shrink-0 border border-act/30">
                    <CheckIcon size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* What-If Simulation Slider */}
        <WhatIfSlider />
      </div>
    </section>
  );
}

