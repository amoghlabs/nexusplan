"use client";

import { ProvenanceTooltip } from "./ProvenanceTooltip";
import { formatINR } from "@/lib/format";
import { PaperCard, Tag } from "@/components/kit";

interface KpiRowProps {
  confirmedRsvps: number;
  plannedHeadcount: number;
  cateringQty: number;
  foodBudget: number;
  foodBudgetCeiling: number;
  venueCapacity: number;
  venueName: string;
}

export function KpiRow({
  confirmedRsvps,
  plannedHeadcount,
  cateringQty,
  foodBudget,
  foodBudgetCeiling,
  venueCapacity,
  venueName,
}: KpiRowProps) {
  const percentFromPlanned =
    plannedHeadcount > 0
      ? Math.round(((confirmedRsvps - plannedHeadcount) / plannedHeadcount) * 100)
      : 0;
  const diffSign = percentFromPlanned < 0 ? "−" : "+";
  const absPercent = Math.abs(percentFromPlanned);

  const savings = Math.max(0, foodBudgetCeiling - foodBudget);
  const utilisation = venueCapacity > 0 ? Math.round((confirmedRsvps / venueCapacity) * 100) : 0;
  const qtyRevised = cateringQty !== plannedHeadcount;
  const budgetRevised = foodBudget !== foodBudgetCeiling;

  return (
    <section
      className="cc-kpis grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 pt-2"
      aria-label="Key Event Metrics"
    >
      {/* Ticket 1: Observe (Mint) */}
      <PaperCard
        tint="paper"
        tapes={[{ position: "top-center", color: "yellow" }]}
        className="cc-kpi cc-kpi-observe flex flex-col justify-between"
      >
        <div className="mb-3">
          <Tag variant="mint">01 · Confirmed RSVPs</Tag>
        </div>
        <div>
          <ProvenanceTooltip fieldKey="confirmed_rsvps">
            <div className="cc-kpi-value font-display text-4xl text-ink tabular-nums">
              {confirmedRsvps}{" "}
              <span className="font-sans text-[1rem] text-ink-2 font-bold">
                / {plannedHeadcount} planned
              </span>
            </div>
          </ProvenanceTooltip>
          <p className="font-mono font-bold text-[0.875rem] text-ink mt-2 tabular-nums">
            {diffSign}
            {absPercent}% from planned
          </p>
        </div>
      </PaperCard>

      {/* Ticket 2: Reason (Sun) */}
      <PaperCard
        tint="paper"
        tapes={[{ position: "top-center", color: "pink" }]}
        className="cc-kpi cc-kpi-reason flex flex-col justify-between"
      >
        <div className="mb-3">
          <Tag variant="sun">02 · Catering Qty</Tag>
        </div>
        <div>
          <ProvenanceTooltip fieldKey="catering_qty">
            <div className="cc-kpi-value font-display text-4xl text-ink tabular-nums flex items-baseline gap-2">
              {qtyRevised && (
                <span className="text-2xl line-through decoration-tomato decoration-[3px] text-ink-2">
                  {plannedHeadcount}
                </span>
              )}
              <span>{cateringQty} meals</span>
            </div>
          </ProvenanceTooltip>
          <p className="font-sans font-bold text-[1rem] text-ink-2 mt-2">
            {qtyRevised
              ? `Revised from ${plannedHeadcount} planned`
              : "At planned capacity"}
          </p>
        </div>
      </PaperCard>

      {/* Ticket 3: Act (Pink) */}
      <PaperCard
        tint="paper"
        tapes={[{ position: "top-center", color: "blue" }]}
        className="cc-kpi cc-kpi-act flex flex-col justify-between"
      >
        <div className="mb-3">
          <Tag variant="pink">03 · Food Budget</Tag>
        </div>
        <div>
          <ProvenanceTooltip fieldKey="food_budget">
            <div className="cc-kpi-value font-display text-3xl sm:text-4xl text-ink tabular-nums flex flex-wrap items-baseline gap-2">
              {budgetRevised && (
                <span className="text-xl line-through decoration-tomato decoration-[3px] text-ink-2">
                  {formatINR(foodBudgetCeiling)}
                </span>
              )}
              <span>{formatINR(foodBudget)}</span>
            </div>
          </ProvenanceTooltip>
          <p className="font-mono font-bold text-[0.875rem] text-ink mt-2 tabular-nums">
            Saved {formatINR(savings)}
          </p>
        </div>
      </PaperCard>

      {/* Ticket 4: Verify (Sky) */}
      <PaperCard
        tint="paper"
        tapes={[{ position: "top-center", color: "yellow" }]}
        className="cc-kpi cc-kpi-verify flex flex-col justify-between"
      >
        <div className="mb-3">
          <Tag variant="sky">04 · Venue Fit</Tag>
        </div>
        <div>
          <ProvenanceTooltip fieldKey="venue_capacity">
            <div className="cc-kpi-value font-display text-4xl text-ink tabular-nums">{utilisation}%</div>
          </ProvenanceTooltip>
          <p className="font-sans font-bold text-[1rem] text-ink-2 mt-2">
            {venueName} (Cap: {venueCapacity})
          </p>
        </div>
      </PaperCard>
    </section>
  );
}
