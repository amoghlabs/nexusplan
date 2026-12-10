"use client";

import React from "react";
import { PaperCard, Tag } from "@/components/kit";
import {
  ActPointerIcon,
  ObserveEyeIcon,
  ReasonSparkIcon,
  VerifyCheckIcon,
} from "@/components/kit/Icons";

export type PhaseType = "observe" | "reason" | "act" | "verify" | "idle";

interface LoopDialProps {
  currentPhase: PhaseType;
  phaseTimings: Record<string, number>;
  status: "idle" | "running" | "done" | "failed";
}

const PHASES = [
  { id: "observe", label: "OBSERVE", bg: "bg-step-observe", Icon: ObserveEyeIcon },
  { id: "reason", label: "REASON", bg: "bg-step-reason", Icon: ReasonSparkIcon },
  { id: "act", label: "ACT", bg: "bg-step-act", Icon: ActPointerIcon },
  { id: "verify", label: "VERIFY", bg: "bg-step-verify", Icon: VerifyCheckIcon },
] as const;

export function LoopDial({ currentPhase, phaseTimings, status }: LoopDialProps) {
  return (
    <PaperCard tint="paper" padding="md" className="cc-loop-panel flex flex-col items-center">
      <div className="w-full flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3 mb-5">
        <Tag variant="ink">AGENT CLOSED LOOP</Tag>
        <Tag variant={status === "done" ? "mint" : status === "failed" ? "tomato" : "sun"}>
          {status.toUpperCase()}
        </Tag>
      </div>

      {/* Hand-drawn Orbit Dial */}
      <div className="cc-orbit-visual relative w-72 h-72 flex items-center justify-center my-3">
        <svg viewBox="0 0 288 288" className="w-full h-full" aria-hidden="true">
          <circle
            cx="144"
            cy="144"
            r="118"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2.5"
            strokeDasharray="9 6"
          />
          <circle
            cx="144"
            cy="144"
            r="76"
            fill="none"
            stroke="var(--ink-2)"
            strokeWidth="2"
          />
        </svg>

        {/* Center Core */}
        <div className="cc-orbit-core absolute w-20 h-20 rounded-full bg-sun border-2 border-ink shadow-[3px_3px_0_var(--ink)] flex flex-col items-center justify-center text-center z-10">
          <span className="font-mono font-bold text-[0.875rem] leading-none text-ink">
            LOOP
          </span>
        </div>

        {/* 4 Step Planets (Mint / Sun / Pink / Sky) */}
        {PHASES.map((phase, idx) => {
          const isActive = currentPhase === phase.id;
          const timing = phaseTimings[phase.id];
          const Icon = phase.Icon;

          const positions = [
            "top-0 left-1/2 -translate-x-1/2",
            "top-1/2 right-0 -translate-y-1/2",
            "bottom-0 left-1/2 -translate-x-1/2",
            "top-1/2 left-0 -translate-y-1/2",
          ];

          return (
            <div
              key={phase.id}
              className={`cc-orbit-node cc-orbit-${phase.id} absolute ${positions[idx]} flex flex-col items-center gap-1 z-20`}
            >
              <div
                className={`w-11 h-11 rounded-full border-2 border-ink flex items-center justify-center transition-transform ${phase.bg} ${
                  isActive
                    ? "scale-125 ring-4 ring-violet shadow-[3px_3px_0_var(--ink)]"
                    : "shadow-[2px_2px_0_var(--ink)]"
                }`}
              >
                <Icon size={18} className="text-ink" />
              </div>
              <span className="cc-orbit-label bg-paper border border-ink px-1.5 py-0.5 rounded-sm font-mono font-bold text-[0.875rem] leading-none text-ink">
                {phase.label}
              </span>
              {timing !== undefined && (
                <span className="font-mono font-bold text-[0.875rem] text-ink-2 tabular-nums">
                  +{timing}ms
                </span>
              )}
            </div>
          );
        })}
      </div>

      <p className="font-sans text-[1rem] text-ink-2 text-center mt-2">
        Single-flight locked · Read-back verified · Hash-chained
      </p>
    </PaperCard>
  );
}
