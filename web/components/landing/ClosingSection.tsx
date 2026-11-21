import React from "react";
import Link from "next/link";
import { ArrowRightIcon, PlayIcon } from "../ui/Icons";

export function ClosingSection() {
  return (
    <section className="py-20 md:py-32 border-t border-line-1 relative overflow-hidden text-center bg-bg-0">
      {/* Concentric rings background visual */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div className="relative w-[600px] h-[600px] flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-observe animate-[spin_80s_linear_infinite]" />
          <div className="absolute inset-16 rounded-full border border-reason animate-[spin_60s_linear_infinite_reverse]" />
          <div className="absolute inset-32 rounded-full border border-act animate-[spin_40s_linear_infinite]" />
          <div className="absolute inset-48 rounded-full border border-verify animate-[spin_20s_linear_infinite_reverse]" />
          <div className="w-8 h-8 rounded-full bg-white shadow-[0_0_20px_white]" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 relative z-10">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill border border-line-2 bg-bg-2 text-xs font-mono uppercase tracking-[0.18em] mb-8">
          <span className="text-text-3 font-semibold">ASCENDANT AGENTS</span>
          <span className="text-line-3">/</span>
          <span className="text-observe font-bold">TRACK 06</span>
        </div>

        {/* Big Display Tagline */}
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-display font-extrabold text-text-1 tracking-tight uppercase leading-[0.95] mb-8">
          THE PLAN IS NOT
          <br />
          THE PRODUCT.
          <br />
          <span className="text-act">THE ADAPTATION IS.</span>
        </h2>

        {/* Subcopy */}
        <p className="text-base sm:text-lg md:text-xl text-text-2 font-sans max-w-2xl mx-auto mb-8">
          <strong className="text-text-1 font-bold">NexusPlan by Neural Nexus</strong> · Observe. Reason. Act. Verify.
          <br />
          <span className="text-text-3 text-base">Built for the moment reality changes.</span>
        </p>

        {/* Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10 font-mono text-xs">
          <span className="px-3.5 py-1.5 rounded-pill bg-verify-bg text-verify border border-verify/30 font-bold">
            WORKING AGENT
          </span>
          <span className="px-3.5 py-1.5 rounded-pill bg-reason-bg text-reason border border-reason/30 font-bold">
            LIVE DEMO
          </span>
          <span className="px-3.5 py-1.5 rounded-pill bg-bg-2 text-text-3 border border-line-2">
            Neural Nexus • Track 06 • Event Planning Agent
          </span>
        </div>

        {/* Bottom CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/app"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-pill bg-text-1 text-bg-0 font-medium hover:bg-white transition-all shadow-xl active:scale-[0.98]"
          >
            <span>Open the Command Center</span>
            <ArrowRightIcon size={16} />
          </Link>
          <Link
            href="/app?judge=1"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-pill border border-line-2 bg-bg-2 text-text-1 font-medium hover:bg-bg-3 transition-colors active:scale-[0.98]"
          >
            <PlayIcon size={12} className="text-reason" />
            <span>Run the 90-second demo</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

