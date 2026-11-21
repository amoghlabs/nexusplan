"use client";

import React, { useState, useMemo } from "react";
import { evaluatePolicy } from "../../lib/policy";
import { formatINR } from "../../lib/format";

export function WhatIfSlider() {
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

  const utilisationPct = Math.round((confirmed / 200) * 100);

  return (
    <div className="w-full rounded-card border border-line-2 bg-bg-2 p-6 md:p-8 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="text-xs font-mono text-observe uppercase tracking-widest mb-1">
            INTERACTIVE SIMULATION
          </div>
          <h3 className="text-xl md:text-2xl font-display font-bold text-text-1">
            Try the rules
          </h3>
        </div>
        <div className="px-3 py-1 rounded-pill bg-bg-1 border border-line-2 text-xs font-mono text-text-3">
          Window: CLOSED · Baseline: 150 Planned
        </div>
      </div>

      <div className="mb-8">
        <div className="flex justify-between items-baseline mb-2">
          <label
            htmlFor="rsvp-slider"
            className="text-sm font-mono text-text-2 uppercase tracking-wider"
          >
            Confirmed RSVPs:
          </label>
          <span className="text-3xl font-display font-bold text-text-1 tabular-nums">
            {confirmed} <span className="text-sm font-sans text-text-3 font-normal">/ 200 cap</span>
          </span>
        </div>
        <input
          id="rsvp-slider"
          type="range"
          min="0"
          max="200"
          value={confirmed}
          onChange={(e) => setConfirmed(Number(e.target.value))}
          className="w-full h-2 bg-bg-4 rounded-lg appearance-none cursor-pointer accent-observe"
        />
        <div className="flex justify-between text-xs font-mono text-text-4 mt-2">
          <span>0</span>
          <span className="text-reason font-medium">96 (The 2:00 PM problem)</span>
          <span>150 (Planned)</span>
          <span>200 (Capacity)</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        {/* Output 1: Catering Qty */}
        <div className="p-4 rounded-sm bg-bg-1 border border-line-1">
          <div className="text-xs font-mono text-text-3 uppercase tracking-wider">
            Catering qty
          </div>
          <div className="text-2xl md:text-3xl font-display font-bold text-observe mt-2 tabular-nums">
            {evaluation.status === "conflict" ? "—" : evaluation.target_qty}
          </div>
          <div className="text-[11px] text-text-4 font-mono mt-1">
            {evaluation.status === "conflict"
              ? "Needs organizer"
              : evaluation.target_qty === 150
              ? "Within safe band"
              : `150 → ${evaluation.target_qty} meals`}
          </div>
        </div>

        {/* Output 2: Food budget */}
        <div className="p-4 rounded-sm bg-bg-1 border border-line-1">
          <div className="text-xs font-mono text-text-3 uppercase tracking-wider">
            Food budget
          </div>
          <div className="text-2xl md:text-3xl font-display font-bold text-text-1 mt-2 tabular-nums">
            {formatINR(evaluation.food_budget)}
          </div>
          <div className="text-[11px] text-text-4 font-mono mt-1">
            @ ₹300 per plate
          </div>
        </div>

        {/* Output 3: You save */}
        <div className="p-4 rounded-sm bg-bg-1 border border-line-1">
          <div className="text-xs font-mono text-text-3 uppercase tracking-wider">
            You save
          </div>
          <div
            className={`text-2xl md:text-3xl font-display font-bold mt-2 tabular-nums ${
              evaluation.savings > 0 ? "text-verify" : "text-text-3"
            }`}
          >
            {formatINR(evaluation.savings)}
          </div>
          <div className="text-[11px] text-text-4 font-mono mt-1">
            {evaluation.savings > 0 ? "Avoidable over-order" : "No excess"}
          </div>
        </div>

        {/* Output 4: Venue fit */}
        <div className="p-4 rounded-sm bg-bg-1 border border-line-1">
          <div className="text-xs font-mono text-text-3 uppercase tracking-wider">
            Venue fit
          </div>
          <div className="text-2xl md:text-3xl font-display font-bold text-text-1 mt-2 tabular-nums">
            {utilisationPct}%
          </div>
          <div className="text-[11px] text-text-4 font-mono mt-1">
            {utilisationPct < 55
              ? "Hall A may be oversized"
              : "Good capacity fit"}
          </div>
        </div>
      </div>

      {evaluation.status === "conflict" && (
        <div className="p-3 mb-4 rounded-sm bg-danger/10 border border-danger/30 text-danger text-xs font-mono flex items-center gap-2">
          <span>⚠ ESCALATION TRIGGERED:</span>
          <span>{evaluation.conflict_reason || "Requires organizer decision."}</span>
        </div>
      )}

      <div className="text-xs font-mono text-text-4 text-center mt-4">
        Same rule engine as the live agent. Sample data.
      </div>
    </div>
  );
}

