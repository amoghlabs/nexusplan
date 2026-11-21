import React from "react";
import { HandCircled } from "../ui/HandDrawn";

export function ProblemSection() {
  const issues = [
    {
      area: "Catering",
      issue: "Over-ordering risk",
      impact: "₹10–15k avoidable",
      color: "text-observe",
    },
    {
      area: "Venue",
      issue: "Wrong room / capacity",
      impact: "Poor fit for turnout",
      color: "text-reason",
    },
    {
      area: "Vendors",
      issue: "Outdated instructions",
      impact: "Manual follow-up",
      color: "text-act",
    },
    {
      area: "Organizer",
      issue: "Decision fatigue",
      impact: "One more thing to manage",
      color: "text-danger",
    },
  ];

  return (
    <section id="problem" className="py-16 md:py-28 border-t border-line-1 bg-bg-1/40 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="text-xs font-mono font-bold text-observe uppercase tracking-[0.18em] mb-3">
            01 / THE PROBLEM
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-text-1 tracking-tight mb-4">
            A plan is static. An event is not.
          </h2>
          <p className="text-base sm:text-lg text-text-3 max-w-2xl font-sans">
            The moment reality changes; most event tools stop at “update the spreadsheet.”
          </p>
        </div>

        {/* The 2:00 PM Problem Card */}
        <div className="rounded-card border border-line-2 bg-bg-2 p-6 md:p-10 mb-12 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-line-1 mb-8">
            <span className="text-xs font-mono font-bold text-reason uppercase tracking-[0.18em]">
              THE 2:00 PM PROBLEM
            </span>
            <span className="px-3 py-1 rounded-pill bg-reason-bg text-reason text-xs font-mono border border-reason/30">
              Cutoff Reached
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
            <div className="lg:col-span-6">
              <div className="text-3xl sm:text-5xl font-display font-extrabold text-text-1 leading-tight mb-4">
                “150 guests planned.”
                <br />
                “<HandCircled className="text-reason">96</HandCircled> actually confirmed.”
              </div>
              <p className="text-text-2 text-base md:text-lg font-sans leading-relaxed">
                The event is now under-filled — but the plan still assumes the old world.
              </p>
            </div>

            {/* Impact Breakdown Table */}
            <div className="lg:col-span-6 w-full space-y-3">
              <div className="grid grid-cols-3 text-[11px] font-mono text-text-4 uppercase tracking-wider pb-2 border-b border-line-1">
                <span>Area</span>
                <span>Issue</span>
                <span className="text-right">Impact</span>
              </div>
              {issues.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-3 items-center py-2.5 px-3 rounded bg-bg-1/80 border border-line-1 text-xs font-mono"
                >
                  <span className={`font-semibold ${row.color}`}>{row.area}</span>
                  <span className="text-text-2">{row.issue}</span>
                  <span className="text-right text-text-1 font-semibold">{row.impact}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Flow of what typical software does */}
          <div className="pt-6 border-t border-line-1">
            <div className="text-[11px] font-mono text-danger uppercase tracking-[0.18em] mb-4 flex items-center gap-2">
              <span>WHAT TYPICAL SOFTWARE DOES</span>
              <span className="text-text-4 font-normal">(Fragmented, manual, fragile)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
              <div className="p-4 rounded-sm bg-bg-1 border border-line-1 text-xs font-mono">
                <div className="text-text-4 uppercase mb-1 text-[10px]">Step 01</div>
                <div className="text-text-1 font-semibold">RSVP sheet</div>
                <div className="text-text-3 mt-1">Data changes live</div>
              </div>

              <div className="p-4 rounded-sm bg-bg-1 border border-line-1 text-xs font-mono">
                <div className="text-text-4 uppercase mb-1 text-[10px]">Step 02</div>
                <div className="text-text-1 font-semibold">Planner</div>
                <div className="text-danger mt-1">Stays unchanged</div>
              </div>

              <div className="p-4 rounded-sm bg-bg-1 border border-line-1 text-xs font-mono">
                <div className="text-text-4 uppercase mb-1 text-[10px]">Step 03</div>
                <div className="text-text-1 font-semibold">Vendor</div>
                <div className="text-danger mt-1">Waits for a human</div>
              </div>

              <div className="p-4 rounded-sm bg-bg-1 border border-line-1 text-xs font-mono">
                <div className="text-text-4 uppercase mb-1 text-[10px]">Step 04</div>
                <div className="text-text-1 font-semibold">Organizer</div>
                <div className="text-reason mt-1">Connects the dots</div>
              </div>
            </div>
          </div>
        </div>

        {/* The Statement Callout */}
        <div className="text-center max-w-3xl mx-auto py-6">
          <p className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-observe leading-relaxed">
            The gap is not “better planning.”
            <br />
            It is continuous replanning.
          </p>
          <p className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-text-1 mt-2">
            That is where our agent lives.
          </p>
        </div>
      </div>
    </section>
  );
}

