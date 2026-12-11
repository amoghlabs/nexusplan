"use client";

import { formatINR } from "@/lib/format";
import { PolicyEvaluation } from "@/lib/policy";
import { HandRule, Note, PaperCard, Stamp, Tag } from "@/components/kit";

interface PlanBoardProps {
  initialQty: number;
  currentQty: number;
  initialBudget: number;
  currentBudget: number;
  eventStatus: string;
  preview?: { confirmed: number; evaluation: PolicyEvaluation } | null;
  isOffline?: boolean;
}

export function PlanBoard({
  initialQty = 150,
  currentQty = 105,
  initialBudget = 45000,
  currentBudget = 31500,
  eventStatus = "stable",
  preview = null,
  isOffline = false,
}: PlanBoardProps) {
  const isChanged = currentQty !== initialQty;
  const savings = Math.max(0, initialBudget - currentBudget);

  return (
    <PaperCard
      tint="paper"
      tapes={[{ position: "top-right", color: "yellow", rotate: 5 }]}
      className="cc-planboard flex flex-col justify-between"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3 mb-4">
        <Tag variant="ink">PLAN BOARD</Tag>
        <Stamp tone={isChanged ? "tomato" : "mint"} rotate={-2}>
          {isChanged ? "CHANGED" : eventStatus.toUpperCase()}
        </Stamp>
      </div>

      {preview && (
        <div className="mb-4 rounded-sm border-2 border-dashed border-paper bg-violet p-3 text-paper" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Tag variant="sun">GHOST PREVIEW · SAMPLE DATA</Tag>
            {preview.evaluation.status === "conflict" && <Tag variant="tomato">ORGANIZER REVIEW</Tag>}
          </div>
          {preview.evaluation.status === "conflict" ? (
            <p className="mt-2 font-sans text-[1rem] font-bold text-paper">
              {preview.evaluation.conflict_reason}
            </p>
          ) : (
            <p className="mt-2 font-sans text-[1rem] font-bold text-paper">
              {preview.confirmed} confirmed → {preview.evaluation.target_qty} meals · {formatINR(preview.evaluation.food_budget)} food · {formatINR(preview.evaluation.savings)} projected savings
            </p>
          )}
          <p className="mt-1 font-mono text-[0.8125rem] text-paper">
            Calculated by the browser policy engine. The plan changes only after you let the agent act.
          </p>
        </div>
      )}

      <div className="space-y-4">
        {/* Row 1: Catering Quantity */}
        <div className="cc-plan-row cc-plan-food flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-sm bg-tint-butter/60 border-2 border-ink">
          <span className="font-mono font-bold text-[0.875rem] uppercase text-ink">
            Catering Order
          </span>
          <div className="flex items-center gap-2 font-mono font-bold text-[1.0625rem] tabular-nums text-ink">
            {isChanged ? (
              <>
                <span className="line-through decoration-tomato decoration-[3px] text-ink-2">
                  {initialQty}
                </span>
                <span>→</span>
                <span className="bg-sun px-2 py-0.5 border border-ink">{currentQty} meals</span>
              </>
            ) : (
              <span>{currentQty} meals</span>
            )}
          </div>
        </div>

        {/* Row 2: Food Budget */}
        <div className="cc-plan-row cc-plan-budget flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-sm bg-tint-sky/55 border-2 border-ink">
          <span className="font-mono font-bold text-[0.875rem] uppercase text-ink">
            Food Budget
          </span>
          <div className="flex items-center gap-2 font-mono font-bold text-[1.0625rem] tabular-nums text-ink">
            {isChanged ? (
              <>
                <span className="line-through decoration-tomato decoration-[3px] text-ink-2">
                  {formatINR(initialBudget)}
                </span>
                <span>→</span>
                <span className="bg-mint px-2 py-0.5 border border-ink">
                  {formatINR(currentBudget)}
                </span>
              </>
            ) : (
              <span>{formatINR(currentBudget)}</span>
            )}
          </div>
        </div>

        <HandRule className="my-1" />

        {/* Row 3: Computed Savings Slam Stamp */}
        <div className="cc-plan-savings flex flex-wrap items-center justify-between gap-3 p-4 rounded-sm bg-tint-mint border-2 border-ink">
          <div>
            <div className="font-mono font-bold text-[0.875rem] uppercase text-ink">
              Computed Savings
            </div>
            {savings > 0 && (
              <Note tone="tomato" rotate={-1} className="mt-1">
                avoided over-order!
              </Note>
            )}
          </div>
          <Stamp key={`savings-${savings}`} tone="mint" rotate={-2}>
            SAVED {formatINR(savings)}
          </Stamp>
        </div>
      </div>

      <p className="font-sans text-[1rem] text-ink-2 border-t-2 border-dashed border-ink-2/50 pt-3 mt-4">
        {isOffline
          ? "Recorded sandbox sample run; the backend is offline."
          : "Computed by the policy engine from the current RSVP and vendor state."}
      </p>
    </PaperCard>
  );
}

