import React from "react";
import { CheckIcon } from "../ui/Icons";

export function DifferentiationSection() {
  const rows = [
    {
      capability: "Understands live state",
      chatbot: "—",
      planner: "✓",
      nexusplan: true,
    },
    {
      capability: "Uses external tools",
      chatbot: "—",
      planner: "sometimes",
      nexusplan: true,
    },
    {
      capability: "Takes actions",
      chatbot: "—",
      planner: "manual",
      nexusplan: true,
    },
    {
      capability: "Replans after change",
      chatbot: "—",
      planner: "manual",
      nexusplan: true,
    },
    {
      capability: "Verifies outcome",
      chatbot: "—",
      planner: "—",
      nexusplan: true,
    },
    {
      capability: "Keeps an audit trail",
      chatbot: "—",
      planner: "limited",
      nexusplan: true,
    },
  ];

  return (
    <section id="differentiation" className="py-16 md:py-28 border-t border-line-1 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="text-xs font-mono font-bold text-observe uppercase tracking-[0.18em] mb-3">
            06 / DIFFERENTIATION
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-text-1 tracking-tight mb-4">
            Why this is more than an AI event planner.
          </h2>
          <p className="text-base sm:text-lg text-text-3 max-w-2xl font-sans">
            The pitch is not “we use an LLM.” The pitch is “we built a system that keeps acting after the first decision.”
          </p>
        </div>

        {/* Comparison Matrix Table */}
        <div className="w-full overflow-x-auto mb-12">
          <div className="min-w-[640px] rounded-card border border-line-2 bg-bg-2 overflow-hidden shadow-lg">
            {/* Header */}
            <div className="grid grid-cols-12 bg-bg-1 border-b border-line-1 text-xs font-mono font-bold tracking-wider uppercase py-4 px-6 text-text-3">
              <div className="col-span-5">CAPABILITY</div>
              <div className="col-span-2 text-center">CHATBOT</div>
              <div className="col-span-2 text-center">PLANNER</div>
              <div className="col-span-3 text-center text-observe font-extrabold">NEXUSPLAN</div>
            </div>

            {/* Rows */}
            {rows.map((row, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-12 items-center px-6 h-14 text-sm font-mono border-b border-line-1/50 transition-colors ${
                  idx % 2 === 0 ? "bg-bg-2" : "bg-bg-1/40"
                }`}
              >
                <div className="col-span-5 font-sans font-medium text-text-1">
                  {row.capability}
                </div>
                <div className="col-span-2 text-center text-text-4">
                  {row.chatbot}
                </div>
                <div className="col-span-2 text-center text-text-3">
                  {row.planner === "✓" ? (
                    <span className="text-text-3">✓</span>
                  ) : (
                    <span>{row.planner}</span>
                  )}
                </div>
                <div className="col-span-3 text-center bg-observe/5 -my-2 py-4 border-x border-observe/20 flex items-center justify-center">
                  <span className="w-6 h-6 rounded-full bg-verify/20 text-verify flex items-center justify-center border border-verify/40 font-bold">
                    <CheckIcon size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The One-Line Pitch Callout */}
        <div className="rounded-card border border-line-2 bg-bg-2 p-8 md:p-12 text-center shadow-lg relative">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-pill bg-observe-bg text-observe text-xs font-mono font-bold border border-observe/30">
              AGENTIC
            </span>
            <span className="px-3 py-1 rounded-pill bg-act-bg text-act text-xs font-mono font-bold border border-act/30">
              TOOL-USING
            </span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-text-1 leading-snug mb-4">
            “The event changed. Nexus Plan changed with it.”
          </h3>

          <p className="text-base sm:text-lg text-text-2 font-sans max-w-xl mx-auto">
            A planner generates a plan. <strong className="text-observe font-semibold">An agent owns the loop.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

