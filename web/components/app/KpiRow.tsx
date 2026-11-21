"use client";

import { ProvenanceTooltip } from "./ProvenanceTooltip";
import { formatINR } from "@/lib/format";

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
  const percentFromPlanned = Math.round(
    ((confirmedRsvps - plannedHeadcount) / plannedHeadcount) * 100
  );
  const diffSign = percentFromPlanned < 0 ? "−" : "+";
  const absPercent = Math.abs(percentFromPlanned);

  const savings = Math.max(0, foodBudgetCeiling - foodBudget);
  const utilisation = venueCapacity > 0 ? Math.round((confirmedRsvps / venueCapacity) * 100) : 0;

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Key Event Metrics">
      {/* KPI 1: RSVPs */}
      <div className="p-5 rounded-card border border-line-2 bg-bg-2 flex flex-col justify-between">
        <div className="text-xs text-text-3 uppercase font-mono tracking-wider">
          Confirmed RSVPs
        </div>
        <div className="mt-2">
          <ProvenanceTooltip fieldKey="confirmed_rsvps">
            <div className="text-3xl font-display font-bold text-text-1 tabular-nums">
              {confirmedRsvps}{" "}
              <span className="text-sm font-sans text-text-3 font-normal">
                / {plannedHeadcount} planned
              </span>
            </div>
          </ProvenanceTooltip>
          <div className="text-xs text-danger font-mono mt-1">
            {diffSign}{absPercent}% from planned
          </div>
        </div>
      </div>

      {/* KPI 2: Catering Quantity */}
      <div className="p-5 rounded-card border border-line-2 bg-bg-2 flex flex-col justify-between">
        <div className="text-xs text-text-3 uppercase font-mono tracking-wider">
          Catering Quantity
        </div>
        <div className="mt-2">
          <ProvenanceTooltip fieldKey="catering_qty">
            <div className="text-3xl font-display font-bold text-observe tabular-nums">
              {cateringQty}
            </div>
          </ProvenanceTooltip>
          <div className="text-xs text-text-3 font-mono mt-1">
            {cateringQty < plannedHeadcount
              ? `Revised from ${plannedHeadcount} meals`
              : `At planned capacity`}
          </div>
        </div>
      </div>

      {/* KPI 3: Food Budget & Savings */}
      <div className="p-5 rounded-card border border-line-2 bg-bg-2 flex flex-col justify-between">
        <div className="text-xs text-text-3 uppercase font-mono tracking-wider">
          Food Budget
        </div>
        <div className="mt-2">
          <ProvenanceTooltip fieldKey="food_budget">
            <div className="text-3xl font-display font-bold text-verify tabular-nums">
              {formatINR(foodBudget)}
            </div>
          </ProvenanceTooltip>
          <div className="text-xs text-verify font-mono mt-1 font-medium">
            Saved {formatINR(savings)}
          </div>
        </div>
      </div>

      {/* KPI 4: Venue Fit */}
      <div className="p-5 rounded-card border border-line-2 bg-bg-2 flex flex-col justify-between">
        <div className="text-xs text-text-3 uppercase font-mono tracking-wider">
          Venue Fit
        </div>
        <div className="mt-2">
          <ProvenanceTooltip fieldKey="venue_capacity">
            <div className="text-3xl font-display font-bold text-text-1 tabular-nums">
              {utilisation}%
            </div>
          </ProvenanceTooltip>
          <div className="text-xs text-reason font-mono mt-1">
            {venueName} (Cap: {venueCapacity})
          </div>
        </div>
      </div>
    </section>
  );
}
