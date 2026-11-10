import Link from "next/link";

export default function MarketingLandingPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-24 max-w-5xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill border border-line-2 bg-bg-2 text-observe text-xs font-mono uppercase tracking-[0.18em] mb-6">
        <span>TRACK 06</span>
        <span className="text-line-3">/</span>
        <span>EVENT PLANNING AGENT</span>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-text-1 mb-6">
        Plan the event.<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-observe via-reason to-act">
          Then let the plan change.
        </span>
      </h1>
      
      <p className="text-lg md:text-xl text-text-2 max-w-2xl mx-auto mb-10 font-sans leading-relaxed">
        A closed-loop AI agent that watches live RSVPs, reasons over the event state, and takes the next operational action.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/app"
          className="px-6 py-3 rounded-pill bg-text-1 text-bg-0 font-medium hover:bg-white transition-colors"
        >
          Open the Command Center
        </Link>
        <Link
          href="/app?judge=1"
          className="px-6 py-3 rounded-pill border border-line-2 bg-bg-2 text-text-1 font-medium hover:bg-bg-3 transition-colors"
        >
          Run the 90-second demo
        </Link>
      </div>
    </div>
  );
}

