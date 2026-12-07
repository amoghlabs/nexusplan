"use client";

import React, { useMemo, useState } from "react";
import { evaluatePolicy } from "../../lib/policy";
import { formatINR } from "../../lib/format";
import {
  ButtonLink,
  Doodle,
  HandRule,
  Marker,
  Note,
  PaperCard,
  Stamp,
  Tag,
} from "../kit";
import { AlertIcon } from "../kit/Icons";
import { WhatIfSlider } from "./WhatIfSlider";

export function DemoMomentSection() {
  const [confirmed, setConfirmed] = useState<number>(96);

  const evaluation = useMemo(() => {
    return evaluatePolicy({
      confirmed,
      current_qty: 150,
      window: "closed",
      capacity: 200,
      per_plate: 300,
      food_budget_ceiling: 45000,
      buffer_pct: 10,
      threshold: 5,
      min_order: 50,
    });
  }, [confirmed]);

  const pctDelta = Math.round(((confirmed - 150) / 150) * 100);
  const pctString =
    pctDelta === 0
      ? "0% from plan"
      : pctDelta < 0
      ? `−${Math.abs(pctDelta)}% from plan`
      : `+${pctDelta}% from plan`;

  const utilisationPct = Math.round(evaluation.utilisation * 100);
  const changed = evaluation.status === "changed";
  const conflict = evaluation.status === "conflict";

  return (
    <section id="demo" className="bg-ink text-paper border-b-2 border-ink py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Solid paper header card so text stays 15:1 contrast without sitting on raw navy/grid */}
        <PaperCard tint="paper" padding="md" className="mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <Tag variant="ink">03 / THE DEMO MOMENT</Tag>
                <Note tone="tomato" arrow="left" rotate={-1.5}>
                  drag the slider below!
                </Note>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
                Watch the plan change <Marker color="sun">without touching the plan.</Marker>
              </h2>
              <p className="text-[1.125rem] text-ink font-sans mt-3 leading-relaxed">
                This is the core demo. It uses the same rule engine as the live agent on sample data.
              </p>
            </div>
            <Tag variant="pink" className="shrink-0">
              Window: CLOSED · Cutoff 14:00 IST
            </Tag>
          </div>
        </PaperCard>

        {/* Chunky Interactive Slider Bar */}
        <PaperCard tint="paper" padding="md" className="mb-8">
          <WhatIfSlider
            value={confirmed}
            onChange={setConfirmed}
            onReset={() => setConfirmed(96)}
          />
        </PaperCard>

        {/* Interactive 3-Part Before / Trigger / After Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          {/* BEFORE */}
          <PaperCard tint="paper" padding="md" className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b-2 border-ink mb-4">
                <Tag variant="ink">BEFORE TRIGGER</Tag>
                <Stamp tone="sun" rotate={2} animate={false}>
                  STABLE
                </Stamp>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-mono font-bold text-[0.875rem] uppercase text-ink-2">
                    Planned
                  </span>
                  <span className="font-display text-xl text-ink tabular-nums">150 guests</span>
                </div>
                <HandRule className="my-1" />
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-mono font-bold text-[0.875rem] uppercase text-ink-2">
                    Catering
                  </span>
                  <span className="font-display text-xl text-ink tabular-nums">150 meals</span>
                </div>
                <HandRule className="my-1" />
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-mono font-bold text-[0.875rem] uppercase text-ink-2">
                    Venue
                  </span>
                  <span className="font-display text-xl text-ink">Hall A / 200 cap</span>
                </div>
                <HandRule className="my-1" />
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-mono font-bold text-[0.875rem] uppercase text-ink-2">
                    Food budget
                  </span>
                  <span className="font-display text-xl text-ink tabular-nums">₹45,000</span>
                </div>
              </div>
            </div>

            <p className="mt-5 pt-3 border-t-2 border-dashed border-ink-2 font-sans text-[1rem] text-ink-2">
              Baseline commitment at ₹300 per plate.
            </p>
          </PaperCard>

          {/* VIOLET TRIGGER CIRCLE */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center py-2">
            <div className="w-60 h-60 rounded-full bg-violet text-paper border-2 border-paper shadow-[4px_4px_0_var(--sun)] flex flex-col items-center justify-center text-center p-5">
              <Tag variant="sun" className="mb-2">
                TRIGGER
              </Tag>
              <div className="font-display text-5xl tabular-nums leading-none">{confirmed}</div>
              <div className="font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] mt-1">
                RSVPs confirmed
              </div>
              <div className="mt-2 px-3 py-1 rounded-pill bg-ink text-sun font-mono font-bold text-[0.875rem] tabular-nums">
                {pctString}
              </div>
              <p className="font-sans text-[0.9375rem] text-paper mt-2 leading-snug">
                {conflict
                  ? "Escalates to organizer"
                  : changed
                  ? "Outside band — agent replans"
                  : "Inside safe band — holds order"}
              </p>
            </div>
          </div>

          {/* AFTER / AGENT EXECUTED */}
          <PaperCard
            tint="paper"
            shadow="hero"
            tapes={[{ position: "top-right", color: "yellow", rotate: 6 }]}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-ink mb-4">
                <Tag variant="mint">
                  {conflict ? "ESCALATED TO ORGANIZER" : "AFTER / AGENT EXECUTED"}
                </Tag>
                <Stamp
                  key={`${evaluation.status}-${evaluation.target_qty}`}
                  tone={conflict ? "tomato" : changed ? "mint" : "sun"}
                  rotate={-2}
                >
                  {conflict ? "CONFLICT" : changed ? "DONE" : "NO CHANGE"}
                </Stamp>
              </div>

              {conflict ? (
                <div className="space-y-3">
                  <div className="p-3.5 border-2 border-ink rounded-card bg-tint-butter flex items-start gap-2.5">
                    <AlertIcon size={20} className="text-ink shrink-0 mt-0.5" />
                    <div className="font-sans text-[1rem] text-ink">
                      <div className="font-mono font-bold text-[0.875rem] uppercase">
                        Hard Constraint Hit
                      </div>
                      <div className="mt-1 font-bold">
                        {evaluation.conflict_reason || "Requires organizer approval."}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-2 border-ink rounded-sm bg-paper font-sans text-[1rem]">
                    <span className="font-bold text-ink">Flag conflict + alert organizer</span>
                    <Stamp tone="tomato" rotate={1.5}>
                      ESCALATED
                    </Stamp>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-2 border-ink rounded-sm bg-paper font-sans text-[1rem]">
                    <span className="font-bold text-ink">Auto-change blocked (C1–C9 guard)</span>
                    <Stamp tone="sun" rotate={-1}>
                      DONE
                    </Stamp>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {/* Catering Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-2 border-ink rounded-sm bg-tint-mint/45">
                    <div>
                      <span className="font-mono font-bold text-[0.875rem] uppercase text-ink-2 block">
                        Catering qty
                      </span>
                      <span className="font-sans text-[1.0625rem] font-bold text-ink tabular-nums">
                        {changed ? (
                          <>
                            <span className="line-through decoration-tomato decoration-[3px] text-ink mr-1.5">
                              150
                            </span>
                            <span>→ {evaluation.target_qty} meals</span>
                          </>
                        ) : (
                          <span>150 meals (unchanged)</span>
                        )}
                      </span>
                    </div>
                    <Stamp
                      key={`cat-${evaluation.target_qty}`}
                      tone={changed ? "tomato" : "sun"}
                      rotate={-2}
                    >
                      {changed ? "CHANGED" : "STABLE"}
                    </Stamp>
                  </div>

                  {/* Food Budget Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-2 border-ink rounded-sm bg-tint-mint/45">
                    <div>
                      <span className="font-mono font-bold text-[0.875rem] uppercase text-ink-2 block">
                        Food budget
                      </span>
                      <span className="font-sans text-[1.0625rem] font-bold text-ink tabular-nums">
                        {changed ? (
                          <>
                            <span className="line-through decoration-tomato decoration-[3px] text-ink mr-1.5">
                              ₹45,000
                            </span>
                            <span>→ {formatINR(evaluation.food_budget)}</span>
                          </>
                        ) : (
                          <span>{formatINR(evaluation.food_budget)}</span>
                        )}
                      </span>
                    </div>
                    <Stamp
                      key={`bud-${evaluation.food_budget}`}
                      tone={changed ? "tomato" : "sun"}
                      rotate={2}
                    >
                      {changed ? "CHANGED" : "STABLE"}
                    </Stamp>
                  </div>

                  {changed && (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-2 border-ink rounded-sm bg-paper font-sans text-[1rem]">
                        <span className="font-bold text-ink">Vendor update drafted (sandbox)</span>
                        <Stamp tone="mint" rotate={-1.5}>
                          DONE
                        </Stamp>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-2 border-ink rounded-sm bg-paper font-sans text-[1rem]">
                        <span className="font-bold text-ink">Plan sheet updated + hash-logged</span>
                        <Stamp tone="mint" rotate={1.5}>
                          DONE
                        </Stamp>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-2 border-ink rounded-sm bg-paper font-sans text-[1rem]">
                        <span className="font-bold text-ink">Organizer summary prepared</span>
                        <Stamp tone="mint" rotate={-1}>
                          DONE
                        </Stamp>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="mt-5 pt-3 border-t-2 border-ink flex flex-wrap items-center justify-between gap-2 font-sans text-[1rem] font-bold">
              <div>
                {evaluation.savings > 0 ? (
                  <Stamp key={`sav-${evaluation.savings}`} tone="sky" rotate={-2}>
                    SAVED {formatINR(evaluation.savings)}
                  </Stamp>
                ) : (
                  <span className="text-ink">Savings: ₹0</span>
                )}
              </div>
              <span className="font-mono text-[0.875rem] text-ink tabular-nums">
                Venue fit: {utilisationPct}% {utilisationPct < 55 ? "(Hall A oversized)" : ""}
              </span>
            </div>
          </PaperCard>
        </div>

        {/* Footer Strip + CTA */}
        <PaperCard tint="paper" padding="md">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-sans text-[1.125rem] text-ink text-center sm:text-left">
              <strong>No hard-coded story.</strong> The state changed; the agent responded.
            </p>
            <ButtonLink href="/app?judge=1" variant="primary" size="md" className="shrink-0">
              <span>Run it in command center</span>
              <Doodle name="arr_r_ink" className="w-5 h-3" />
            </ButtonLink>
          </div>
        </PaperCard>
      </div>
    </section>
  );
}
