import React from "react";

export function ImpactSection() {
  const cards = [
    {
      num: "1",
      title: "1 live event state",
      helper: "One Google Sheet is the source of truth.",
      color: "text-observe",
      border: "border-observe/30",
    },
    {
      num: "2",
      title: "2 core tools",
      helper: "Gmail and Places act on the world.",
      color: "text-act",
      border: "border-act/30",
    },
    {
      num: "3",
      title: "3 manual vendor edits for demo replan",
      helper: "Edit a vendor row and watch the agent replan.",
      color: "text-reason",
      border: "border-reason/30",
    },
    {
      num: "4",
      title: "4 closed-loop agent",
      helper: "Observe, reason, act, verify.",
      color: "text-verify",
      border: "border-verify/30",
    },
  ];

  return (
    <section id="impact" className="py-16 md:py-28 border-t border-line-1 bg-bg-1/40 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="text-xs font-mono font-bold text-observe uppercase tracking-[0.18em] mb-3">
            07 / IMPACT
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-text-1 tracking-tight mb-4">
            Small team. Real operational leverage.
          </h2>
          <p className="text-base sm:text-lg text-text-3 max-w-2xl font-sans">
            The first MVP is intentionally narrow: one organizer account, one event, four tools, one agent loop.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`rounded-card border ${card.border} bg-bg-2 p-6 md:p-8 flex flex-col justify-between shadow-lg`}
            >
              <div>
                <span className={`text-3xl font-display font-extrabold ${card.color} block mb-2`}>
                  {card.num}
                </span>
                <h3 className="text-base font-display font-bold text-text-1 mb-2">
                  {card.title}
                </h3>
              </div>
              <p className="text-xs font-mono text-text-3 mt-4 pt-4 border-t border-line-1">
                “{card.helper}”
              </p>
            </div>
          ))}
        </div>

        {/* Next Iteration & What We Are Proving */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-card border border-line-2 bg-bg-2 p-6 md:p-8">
            <div className="text-xs font-mono font-bold text-text-4 uppercase tracking-[0.18em] mb-3">
              NEXT ITERATION (ROADMAP)
            </div>
            <p className="text-sm md:text-base font-mono text-text-2">
              Multi-event memory • approval rules • vendor response tracking • smarter cost optimization
            </p>
          </div>

          <div className="lg:col-span-4 rounded-card border border-observe/40 bg-observe-bg/30 p-6 md:p-8 flex flex-col justify-center">
            <div className="text-xs font-mono font-bold text-observe uppercase tracking-[0.18em] mb-2">
              WHAT WE ARE PROVING
            </div>
            <p className="text-lg font-display font-bold text-text-1">
              AI can move from recommendation → action.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

