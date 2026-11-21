import React from "react";

export function AgentLoopSection() {
  const steps = [
    {
      num: "01",
      name: "OBSERVE",
      color: "text-observe",
      bg: "bg-observe-bg",
      border: "border-observe/40",
      description:
        "Read live RSVP rows, event budget, venue capacity and vendor commitments.",
    },
    {
      num: "02",
      name: "REASON",
      color: "text-reason",
      bg: "bg-reason-bg",
      border: "border-reason/40",
      description:
        "The model evaluates what changed, checks constraints and chooses the smallest safe adjustment.",
    },
    {
      num: "03",
      name: "ACT",
      color: "text-act",
      bg: "bg-act-bg",
      border: "border-act/40",
      description:
        "Write back to Sheets, update quantities, draft/send Gmail notifications, flag conflicts.",
    },
    {
      num: "04",
      name: "VERIFY",
      color: "text-verify",
      bg: "bg-verify-bg",
      border: "border-verify/40",
      description:
        "Re-read the state, record the action and only stop when the event is consistent again.",
    },
  ];

  return (
    <section id="loop" className="py-16 md:py-28 border-t border-line-1 bg-bg-1/40 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="text-xs font-mono font-bold text-observe uppercase tracking-[0.18em] mb-3">
            03 / THE AGENT LOOP
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-text-1 tracking-tight mb-4">
            Not a chatbot. A closed-loop operator.
          </h2>
          <p className="text-base sm:text-lg text-text-3 max-w-2xl font-sans">
            One event state, one reasoning loop, multiple real-world actions.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className={`rounded-card border ${step.border} ${step.bg} p-6 md:p-8 flex flex-col justify-between shadow-lg relative`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-2xl font-display font-extrabold ${step.color}`}>
                    {step.num}
                  </span>
                  <span className="text-[10px] font-mono text-text-4 uppercase tracking-widest">
                    STAGE
                  </span>
                </div>
                <h3 className={`text-lg font-display font-bold ${step.color} mb-3`}>
                  {step.name}
                </h3>
                <p className="text-text-2 text-sm font-sans leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* TRIGGER Bar */}
        <div className="rounded-card border border-line-2 bg-bg-2 p-5 md:p-6 shadow-md flex items-center">
          <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded bg-reason-bg text-reason font-bold border border-reason/30 shrink-0">
                TRIGGER
              </span>
              <span className="text-text-2">
                RSVP count changes → agent evaluates downstream effects → plan is rewritten → action is logged.
              </span>
            </div>
            <div className="text-text-4 shrink-0 text-right">
              Debounce: 2500ms · Single-flight lock
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

