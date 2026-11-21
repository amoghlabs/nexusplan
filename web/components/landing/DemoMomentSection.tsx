import React from "react";
import Link from "next/link";
import { HandJudgesNote } from "../ui/HandDrawn";
import { ArrowRightIcon } from "../ui/Icons";

export function DemoMomentSection() {
  return (
    <section id="demo" className="py-16 md:py-28 border-t border-line-1 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-xs font-mono font-bold text-observe uppercase tracking-[0.18em]">
              04 / THE DEMO MOMENT
            </span>
            <HandJudgesNote />
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-text-1 tracking-tight mb-4">
            Watch the plan change without touching the plan.
          </h2>
          <p className="text-base sm:text-lg text-text-3 max-w-2xl font-sans">
            This is the part we want judges to remember.
          </p>
        </div>

        {/* 3-Part Transformation Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          {/* Part 1: BEFORE */}
          <div className="lg:col-span-4 rounded-card border border-line-2 bg-bg-2 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-line-1 mb-5">
                <span className="text-xs font-mono font-bold text-text-3 uppercase tracking-wider">
                  BEFORE TRIGGER
                </span>
                <span className="px-2.5 py-0.5 rounded-pill bg-verify-bg text-verify text-xs font-mono border border-verify/30">
                  STABLE
                </span>
              </div>

              <div className="space-y-4 font-mono text-sm">
                <div>
                  <div className="text-[11px] text-text-4 uppercase">Planned Headcount</div>
                  <div className="text-xl font-display font-bold text-text-1">150 planned</div>
                </div>
                <div>
                  <div className="text-[11px] text-text-4 uppercase">Catering Commitment</div>
                  <div className="text-xl font-display font-bold text-text-1">150 meals</div>
                </div>
                <div>
                  <div className="text-[11px] text-text-4 uppercase">Venue Booking</div>
                  <div className="text-xl font-display font-bold text-text-1">Hall A / 200 cap</div>
                </div>
                <div>
                  <div className="text-[11px] text-text-4 uppercase">Food Budget</div>
                  <div className="text-xl font-display font-bold text-text-1">₹45,000</div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-line-1 text-xs font-mono text-text-4">
              Baseline configuration
            </div>
          </div>

          {/* Part 2: TRIGGER */}
          <div className="lg:col-span-3 rounded-card border border-reason/40 bg-reason-bg/40 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-reason/20 mb-5">
                <span className="text-xs font-mono font-bold text-reason uppercase tracking-wider">
                  THE TRIGGER
                </span>
                <span className="px-2.5 py-0.5 rounded-pill bg-reason-bg text-reason text-xs font-mono border border-reason/30">
                  14:00 CUTOFF
                </span>
              </div>

              <div className="mb-6">
                <div className="text-4xl font-display font-extrabold text-reason tabular-nums">
                  96 RSVPs
                </div>
                <div className="text-sm font-mono text-danger font-semibold mt-1">
                  −36% from plan
                </div>
              </div>

              <div className="p-3 rounded bg-bg-0/60 border border-line-1 text-xs font-mono text-text-2 space-y-2">
                <div className="text-text-4 uppercase text-[10px]">State delta detected:</div>
                <p>RSVP window closes at 14:00.</p>
                <p className="text-reason">The model checks constraints C1–C9.</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-reason/20 text-xs font-mono text-reason flex items-center justify-between">
              <span>Single-flight active</span>
              <span>→ REPLAN</span>
            </div>
          </div>

          {/* Part 3: AFTER / AGENT EXECUTED */}
          <div className="lg:col-span-5 rounded-card border border-observe/40 bg-observe-bg/20 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-line-1 mb-5">
                <span className="text-xs font-mono font-bold text-observe uppercase tracking-wider">
                  AFTER / AGENT EXECUTED
                </span>
                <span className="px-2.5 py-0.5 rounded-pill bg-observe-bg text-observe text-xs font-mono border border-observe/30">
                  AUTOMATED
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {/* Row 1: Catering */}
                <div className="flex items-center justify-between p-2.5 rounded bg-bg-2 border border-line-1">
                  <div>
                    <span className="text-text-4 text-[10px] block uppercase">Catering Quantity</span>
                    <span className="text-sm font-bold text-text-1">
                      150 → <span className="text-observe font-extrabold">105</span>
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-reason-bg text-reason border border-reason/30 font-bold">
                    CHANGED
                  </span>
                </div>

                {/* Row 2: Budget */}
                <div className="flex items-center justify-between p-2.5 rounded bg-bg-2 border border-line-1">
                  <div>
                    <span className="text-text-4 text-[10px] block uppercase">Food Budget</span>
                    <span className="text-sm font-bold text-text-1">
                      ₹45k → <span className="text-verify font-extrabold">₹31.5k</span>
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-reason-bg text-reason border border-reason/30 font-bold">
                    CHANGED
                  </span>
                </div>

                {/* Row 3: Vendor Email */}
                <div className="flex items-center justify-between p-2.5 rounded bg-bg-2 border border-line-1">
                  <span className="text-text-2">Vendor email drafted + sent</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-act-bg text-act border border-act/30 font-bold">
                    DONE
                  </span>
                </div>

                {/* Row 4: Event Sheet */}
                <div className="flex items-center justify-between p-2.5 rounded bg-bg-2 border border-line-1">
                  <span className="text-text-2">Event sheet updated + logged</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-verify-bg text-verify border border-verify/30 font-bold">
                    DONE
                  </span>
                </div>

                {/* Row 5: Organizer Notified */}
                <div className="flex items-center justify-between p-2.5 rounded bg-bg-2 border border-line-1">
                  <span className="text-text-2">Organizer notified of impact</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-verify-bg text-verify border border-verify/30 font-bold">
                    DONE
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-line-1 text-xs font-mono text-verify flex items-center justify-between">
              <span>Saved ₹13,500</span>
              <span>Ledger Verified ✓</span>
            </div>
          </div>
        </div>

        {/* Footer Banner & CTA */}
        <div className="p-6 rounded-card border border-line-2 bg-bg-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm font-sans text-text-2 text-center sm:text-left">
            <strong className="text-text-1">No hard-coded story.</strong> The state changed; the agent responded.
          </div>
          <Link
            href="/app?judge=1"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-pill bg-text-1 text-bg-0 text-xs font-medium hover:bg-white transition-all shadow-sm shrink-0"
          >
            <span>Run it live</span>
            <ArrowRightIcon size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

