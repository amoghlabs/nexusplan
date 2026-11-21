import React from "react";
import Link from "next/link";
import { SquiggleUnderline } from "../ui/HandDrawn";
import { ArrowRightIcon, PlayIcon } from "../ui/Icons";

export function HeroSection() {
  return (
    <section className="relative pt-12 md:pt-20 pb-16 md:pb-28 overflow-hidden">
      {/* Background teal arc and dot grid */}
      <div className="teal-arc-bg" />
      <div className="absolute inset-0 bg-dot-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Kicker & Track Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill border border-line-2 bg-bg-2 text-xs font-mono uppercase tracking-[0.18em] mb-6">
              <span className="text-text-3 font-semibold">ASCENDANT AGENTS</span>
              <span className="text-line-3">/</span>
              <span className="text-observe font-bold">TRACK 06</span>
            </div>

            {/* Title */}
            <div className="text-xs font-mono text-text-4 tracking-[0.25em] uppercase mb-2">
              NEXUSPLAN
            </div>

            {/* Tagline (2 lines) */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-text-1 leading-[1.02] mb-6">
              Plan the event.
              <br />
              Then let the plan{" "}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-text-1 via-act to-observe">
                change.
                <SquiggleUnderline className="absolute left-0 -bottom-3 w-full h-3" />
              </span>
            </h1>

            {/* Sub */}
            <p className="text-base sm:text-lg md:text-xl text-text-2 max-w-xl font-sans leading-relaxed mb-8">
              A closed-loop AI agent that watches live RSVPs, reasons over the
              event state, and takes the next operational action.
            </p>

            {/* Phase Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <span className="px-3 py-1 rounded-pill text-xs font-mono font-semibold bg-observe-bg text-observe border border-observe/30">
                01 OBSERVE
              </span>
              <span className="px-3 py-1 rounded-pill text-xs font-mono font-semibold bg-reason-bg text-reason border border-reason/30">
                02 REASON
              </span>
              <span className="px-3 py-1 rounded-pill text-xs font-mono font-semibold bg-act-bg text-act border border-act/30">
                03 ACT
              </span>
              <span className="px-3 py-1 rounded-pill text-xs font-mono font-semibold bg-verify-bg text-verify border border-verify/30">
                04 VERIFY
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-pill bg-text-1 text-bg-0 font-medium hover:bg-white transition-all shadow-md active:scale-[0.98]"
              >
                <span>Open the Command Center</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link
                href="/app?judge=1"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-pill border border-line-2 bg-bg-2 text-text-1 font-medium hover:bg-bg-3 transition-colors active:scale-[0.98]"
              >
                <PlayIcon size={12} className="text-reason" />
                <span>Run the 90-second demo</span>
              </Link>
            </div>

            {/* Sign-off */}
            <div className="text-xs font-mono text-text-3">
              <strong className="text-text-1 font-semibold">Neural Nexus</strong> — Real tools. Real state. Real replanning.
            </div>
          </div>

          {/* Right Column: EventControlCard Preview */}
          <div className="lg:col-span-5 w-full">
            <div className="w-full rounded-card border border-line-2 bg-bg-2 p-6 md:p-7 shadow-2xl relative">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-line-1 mb-5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-observe font-bold tracking-[0.18em] uppercase">
                    EVENT CONTROL
                  </span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold bg-bg-4 text-text-4 border border-line-1">
                    PREVIEW
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-verify animate-pulse" />
                  <span className="text-xs font-mono text-verify">LIVE SYSTEM</span>
                </div>
              </div>

              {/* Event Title */}
              <div className="mb-6">
                <h3 className="text-2xl font-display font-extrabold text-text-1 mb-1">
                  Neural Nexus Meet-Up
                </h3>
                <div className="text-xs font-mono text-text-4">
                  Venue: Hall A (Cap: 200) · Cutoff: 14:00 IST
                </div>
              </div>

              {/* Top Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-sm bg-bg-1 border border-line-1">
                  <div className="text-[11px] font-mono text-text-3 uppercase tracking-wider">
                    RSVP
                  </div>
                  <div className="text-2xl font-display font-bold text-text-1 mt-1 tabular-nums">
                    96 <span className="text-xs font-sans text-text-3 font-normal">/ 150 planned</span>
                  </div>
                  <div className="text-[11px] font-mono text-reason mt-0.5">
                    −36% under plan
                  </div>
                </div>

                <div className="p-3.5 rounded-sm bg-bg-1 border border-line-1">
                  <div className="text-[11px] font-mono text-text-3 uppercase tracking-wider">
                    BUDGET
                  </div>
                  <div className="text-2xl font-display font-bold text-reason mt-1 tabular-nums">
                    ₹84k
                  </div>
                  <div className="text-[11px] font-mono text-text-4 mt-0.5">
                    venue + food + vendor
                  </div>
                </div>
              </div>

              {/* Agent Activity Feed Preview */}
              <div>
                <div className="text-[11px] font-mono text-text-4 uppercase tracking-wider mb-3">
                  AGENT ACTIVITY
                </div>
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="flex items-start gap-2.5 p-2 rounded bg-bg-1/70 border border-line-1/50">
                    <span className="text-text-4 shrink-0">14:03</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-observe mt-1.5 shrink-0" />
                    <span className="text-text-2">96 RSVPs detected</span>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded bg-bg-1/70 border border-line-1/50">
                    <span className="text-text-4 shrink-0">14:03</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-reason mt-1.5 shrink-0" />
                    <span className="text-text-2">
                      Catering qty revised: <span className="line-through text-text-4">150</span> → <span className="text-observe font-bold">105</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded bg-bg-1/70 border border-line-1/50">
                    <span className="text-text-4 shrink-0">14:04</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-act mt-1.5 shrink-0" />
                    <span className="text-text-2">Vendor update drafted</span>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded bg-bg-1/70 border border-line-1/50">
                    <span className="text-text-4 shrink-0">14:04</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-verify mt-1.5 shrink-0" />
                    <span className="text-text-2">Organizer notified</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-line-1 flex items-center justify-between text-[11px] font-mono text-text-4">
                <span>Ambient replay</span>
                <Link href="/app" className="text-observe hover:underline flex items-center gap-1">
                  Open live in /app →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

