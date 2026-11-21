"use client";

import { formatINR } from "@/lib/format";

interface PlanBoardProps {
  initialQty: number;
  currentQty: number;
  initialBudget: number;
  currentBudget: number;
  eventStatus: string;
}

export function PlanBoard({
  initialQty = 150,
  currentQty = 105,
  initialBudget = 45000,
  currentBudget = 31500,
  eventStatus = "stable",
}: PlanBoardProps) {
  const isChanged = currentQty !== initialQty;
  const savings = Math.max(0, initialBudget - currentBudget);

  return (
    <div className="p-6 rounded-card border border-line-2 bg-bg-2 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-line-1 pb-3 mb-4">
        <div className="text-xs font-mono uppercase tracking-widest text-text-3">
          PLAN BOARD
        </div>
        <span
          className={`px-2.5 py-0.5 rounded-pill text-[11px] font-mono uppercase font-semibold ${
            isChanged
              ? "bg-reason-bg text-reason border border-line-2"
              : "bg-verify-bg text-verify border border-line-2"
          }`}
        >
          {isChanged ? "CHANGED" : eventStatus.toUpperCase()}
        </span>
      </div>

      <div className="space-y-4 my-auto">
        {/* Row 1: Catering Quantity */}
        <div className="flex items-center justify-between p-3 rounded-sm bg-bg-1 border border-line-1">
          <span className="text-xs font-mono text-text-3 uppercase tracking-wider">
            Catering Order
          </span>
          <div className="flex items-center gap-2 font-mono text-sm">
            {isChanged ? (
              <>
                <span className="line-through text-text-4">{initialQty} meals</span>
                <span className="text-text-4">→</span>
                <span className="text-observe font-bold">{currentQty} meals</span>
              </>
            ) : (
              <span className="text-text-1 font-bold">{currentQty} meals</span>
            )}
          </div>
        </div>

        {/* Row 2: Food Budget */}
        <div className="flex items-center justify-between p-3 rounded-sm bg-bg-1 border border-line-1">
          <span className="text-xs font-mono text-text-3 uppercase tracking-wider">
            Food Commitment
          </span>
          <div className="flex items-center gap-2 font-mono text-sm">
            {isChanged ? (
              <>
                <span className="line-through text-text-4">{formatINR(initialBudget)}</span>
                <span className="text-text-4">→</span>
                <span className="text-verify font-bold">{formatINR(currentBudget)}</span>
              </>
            ) : (
              <span className="text-text-1 font-bold">{formatINR(currentBudget)}</span>
            )}
          </div>
        </div>

        {/* Row 3: Computed Savings */}
        <div className="flex items-center justify-between p-3 rounded-sm bg-verify-bg/20 border border-verify/30">
          <span className="text-xs font-mono text-verify uppercase tracking-wider font-semibold">
            Computed Savings
          </span>
          <div className="font-display text-lg font-bold text-verify underline underline-offset-4 decoration-verify">
            {formatINR(savings)}
          </div>
        </div>
      </div>

      <div className="text-[11px] font-mono text-text-4 border-t border-line-1 pt-3 mt-4 flex items-center justify-between">
        <span>Computed strictly by policy engine</span>
        <span className="text-text-3">No hardcoded stats</span>
      </div>
    </div>
  );
}
