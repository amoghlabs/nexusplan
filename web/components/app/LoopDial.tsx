"use client";

import React from "react";

export type PhaseType = "observe" | "reason" | "act" | "verify" | "idle";

interface LoopDialProps {
  currentPhase: PhaseType;
  phaseTimings: Record<string, number>;
  status: "idle" | "running" | "done" | "failed";
}

const PHASES = [
  { id: "observe", label: "OBSERVE", color: "var(--observe)", ring: "var(--ring-observe)", bg: "var(--observe-bg)" },
  { id: "reason", label: "REASON", color: "var(--reason)", ring: "var(--ring-reason)", bg: "var(--reason-bg)" },
  { id: "act", label: "ACT", color: "var(--act)", ring: "var(--ring-act)", bg: "var(--act-bg)" },
  { id: "verify", label: "VERIFY", color: "var(--verify)", ring: "var(--ring-verify)", bg: "var(--verify-bg)" },
];

export function LoopDial({ currentPhase, phaseTimings, status }: LoopDialProps) {
  return (
    <div className="p-6 rounded-card border border-line-2 bg-bg-2 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="w-full flex items-center justify-between border-b border-line-1 pb-3 mb-6">
        <div className="text-xs font-mono uppercase tracking-widest text-text-3">
          AGENT CLOSED LOOP
        </div>
        <div className="text-xs font-mono flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              status === "running"
                ? "bg-observe animate-pulse"
                : status === "done"
                ? "bg-verify"
                : "bg-text-4"
            }`}
          />
          <span className="text-text-2 uppercase">{status}</span>
        </div>
      </div>

      {/* Orbit Visualization */}
      <div className="relative w-64 h-64 flex items-center justify-center my-4">
        {/* Concentric rings */}
        <div className="absolute inset-2 rounded-full border border-line-1 opacity-40" />
        <div className="absolute inset-8 rounded-full border border-line-2 opacity-50" />
        <div className="absolute inset-16 rounded-full border border-line-1 opacity-30" />

        {/* Center core */}
        <div className="w-16 h-16 rounded-full bg-bg-4 border border-line-3 flex flex-col items-center justify-center text-center shadow-card z-10">
          <span className="text-[10px] font-mono text-text-4 leading-none">NEXUS</span>
          <span className="text-xs font-display font-bold text-text-1">PLAN</span>
        </div>

        {/* 4 Phase nodes on the dial */}
        {PHASES.map((phase, idx) => {
          const isActive = currentPhase === phase.id;
          const timing = phaseTimings[phase.id];

          // Coordinates at 12, 3, 6, 9 o'clock
          const positions = [
            "top-2 left-1/2 -translate-x-1/2", // 12 o'clock - Observe
            "top-1/2 right-2 -translate-y-1/2", // 3 o'clock - Reason
            "bottom-2 left-1/2 -translate-x-1/2", // 6 o'clock - Act
            "top-1/2 left-2 -translate-y-1/2", // 9 o'clock - Verify
          ];

          return (
            <div
              key={phase.id}
              className={`absolute ${positions[idx]} flex flex-col items-center gap-1 z-20`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 ${
                  isActive
                    ? "scale-110 shadow-lg"
                    : "opacity-75 hover:opacity-100"
                }`}
                style={{
                  backgroundColor: phase.bg,
                  color: phase.color,
                  border: `1.5px solid ${phase.color}`,
                  boxShadow: isActive ? phase.ring : "none",
                }}
              >
                {idx + 1}
              </div>
              <span className="text-[11px] font-mono font-medium tracking-wider text-text-2 uppercase">
                {phase.label}
              </span>
              {timing !== undefined && (
                <span className="text-[10px] font-mono text-text-3">
                  +{timing}ms
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="text-xs font-mono text-text-4 text-center mt-2">
        Single-flight locked · Read-back verified · SHA-256 sealed
      </div>
    </div>
  );
}
