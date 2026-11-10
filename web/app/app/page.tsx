import Link from "next/link";

export default function CommandCenterPage() {
  return (
    <div className="min-h-screen p-6 max-w-7xl mx-auto flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line-1 pb-4">
        <div>
          <div className="text-xs font-mono text-observe uppercase tracking-widest">
            EVENT CONTROL
          </div>
          <h1 className="text-2xl font-display font-bold text-text-1">
            Neural Nexus Meet-Up
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-pill text-xs font-mono bg-verify-bg text-verify border border-line-2">
            DATA · SANDBOX
          </span>
          <span className="px-3 py-1 rounded-pill text-xs font-mono bg-reason-bg text-reason border border-line-2">
            MAIL · DRAFT
          </span>
          <Link
            href="/"
            className="text-xs text-text-3 hover:text-text-1 transition-colors ml-2"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-card border border-line-2 bg-bg-2">
          <div className="text-xs text-text-3 uppercase font-mono tracking-wider">Confirmed RSVPs</div>
          <div className="text-3xl font-display font-bold text-text-1 mt-2 tabular-nums">96 <span className="text-sm font-sans text-text-3 font-normal">/ 150</span></div>
          <div className="text-xs text-danger mt-1">−36% from planned</div>
        </div>
        <div className="p-5 rounded-card border border-line-2 bg-bg-2">
          <div className="text-xs text-text-3 uppercase font-mono tracking-wider">Catering Quantity</div>
          <div className="text-3xl font-display font-bold text-observe mt-2 tabular-nums">105</div>
          <div className="text-xs text-text-3 mt-1">Revised from 150 meals</div>
        </div>
        <div className="p-5 rounded-card border border-line-2 bg-bg-2">
          <div className="text-xs text-text-3 uppercase font-mono tracking-wider">Food Budget</div>
          <div className="text-3xl font-display font-bold text-verify mt-2 tabular-nums">₹31,500</div>
          <div className="text-xs text-verify mt-1">Saved ₹13,500</div>
        </div>
        <div className="p-5 rounded-card border border-line-2 bg-bg-2">
          <div className="text-xs text-text-3 uppercase font-mono tracking-wider">Venue Fit</div>
          <div className="text-3xl font-display font-bold text-text-1 mt-2 tabular-nums">48%</div>
          <div className="text-xs text-reason mt-1">Hall A (Cap: 200)</div>
        </div>
      </section>

      <div className="p-8 rounded-card border border-line-2 bg-bg-2 text-center text-text-3 text-sm">
        Command Center scaffold initialized. Ready for Phase P4 SSE & interactive docks.
      </div>
    </div>
  );
}

