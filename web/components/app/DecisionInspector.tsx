"use client";

import React, { useState } from "react";
import { PaperCard, Stamp, Tag } from "@/components/kit";

export interface DecisionAction {
  type: string;
  params?: Record<string, unknown>;
  rationale?: string;
}

export interface ConstraintResult {
  id: string;
  passed: boolean;
  detail: string;
}

export interface DecisionData {
  summary?: string;
  severity?: string;
  drivers?: string[];
  actions?: DecisionAction[];
  constraints_checked?: ConstraintResult[];
  confidence?: number;
  needs_organizer?: boolean;
}

export interface LedgerEntry {
  cell: string;
  field: string;
  expected: string | number;
  actual: string | number;
  matched: boolean;
}

export interface VerificationData {
  verified?: boolean;
  consistent?: boolean;
  ledger?: LedgerEntry[];
}

interface DecisionInspectorProps {
  decision: DecisionData | null;
  verification: VerificationData | null;
}

const DEFAULT_CONSTRAINTS: ConstraintResult[] = [
  { id: "C1", passed: true, detail: "C1 Never under-feed: catering >= confirmed" },
  { id: "C2", passed: true, detail: "C2 Within venue capacity: qty <= capacity" },
  { id: "C3", passed: true, detail: "C3 Food budget ceiling: cost <= ceiling" },
  { id: "C4", passed: true, detail: "C4 Upper band limit when closed" },
  { id: "C5", passed: true, detail: "C5 Max single-step cut 50%" },
  { id: "C6", passed: true, detail: "C6 Minimum vendor order floor" },
  { id: "C7", passed: true, detail: "C7 Vendor change cutoff deadline" },
  { id: "C8", passed: true, detail: "C8 Allowlisted recipient validation" },
  { id: "C9", passed: true, detail: "C9 Idempotent vendor notification" },
];

const DEFAULT_LEDGER: LedgerEntry[] = [
  { cell: "Event!catering_qty", field: "catering_qty", expected: 105, actual: 105, matched: true },
  { cell: "Event!food_budget", field: "food_budget", expected: 31500, actual: 31500, matched: true },
  { cell: "Budget!Food", field: "budget_tab_food", expected: 31500, actual: 31500, matched: true },
];

export function DecisionInspector({ decision, verification }: DecisionInspectorProps) {
  const [activeTab, setActiveTab] = useState<"reasoning" | "json" | "constraints" | "ledger">(
    "reasoning"
  );

  const constraints = decision?.constraints_checked || DEFAULT_CONSTRAINTS;
  const ledger = verification?.ledger || DEFAULT_LEDGER;

  return (
    <PaperCard tint="paper" className="flex flex-col h-[420px]">
      {/* Index-card folder tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3 mb-4">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Decision inspector views"
        >
          {(["reasoning", "json", "constraints", "ledger"] as const).map((tab) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 border-2 border-ink rounded-sm font-mono font-bold text-[0.875rem] uppercase tracking-[0.04em] transition-colors ${
                  isSelected
                    ? "bg-sun text-ink shadow-[2px_2px_0_var(--ink)]"
                    : "bg-paper text-ink hover:bg-tint-butter"
                }`}
              >
                {tab === "json" ? "JSON" : tab}
              </button>
            );
          })}
        </div>
        <Tag variant="sky">Confidence: {decision?.confidence ?? "1.0"}</Tag>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto pr-1">
        {activeTab === "reasoning" && (
          <div className="space-y-4">
            <div>
              <div className="font-mono font-bold text-[0.875rem] text-ink-2 uppercase">
                Summary
              </div>
              <p className="font-sans text-[1.125rem] text-ink mt-1 font-bold leading-relaxed">
                {decision?.summary ||
                  "Policy band evaluated: catering adjusted to match 96 confirmed RSVPs plus 10% safety buffer (105 meals)."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Tag variant="paper">Severity: {decision?.severity || "minor"}</Tag>
              <Tag variant={decision?.needs_organizer ? "tomato" : "mint"}>
                Organizer Escalation: {decision?.needs_organizer ? "REQUIRED" : "NONE"}
              </Tag>
            </div>

            <div>
              <div className="font-mono font-bold text-[0.875rem] text-ink-2 uppercase mb-2">
                Actions Generated
              </div>
              <div className="space-y-2">
                {(decision?.actions || []).length === 0 ? (
                  <p className="font-sans text-[1rem] text-ink-2">
                    Run the demo to inspect live agent actions.
                  </p>
                ) : (
                  (decision?.actions || []).map((a, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-sm bg-tint-mint/50 border-2 border-ink"
                    >
                      <span className="font-mono font-bold text-[0.875rem] text-ink">
                        {a.type}
                      </span>
                      <div className="text-ink font-sans text-[1rem] mt-0.5">{a.rationale}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "json" && (
          <pre className="p-3.5 rounded-sm bg-tint-sky/40 border-2 border-ink text-[0.875rem] font-mono text-ink overflow-x-auto">
            {JSON.stringify(decision || { message: "Run the demo to inspect Decision JSON." }, null, 2)}
          </pre>
        )}

        {activeTab === "constraints" && (
          <div className="grid grid-cols-1 gap-2.5">
            {constraints.map((c) => (
              <div
                key={c.id}
                className="p-3 rounded-sm bg-paper border-2 border-ink flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Tag variant={c.passed ? "mint" : "tomato"}>{c.id}</Tag>
                  <span className="font-sans text-[1rem] font-bold text-ink">{c.detail}</span>
                </div>
                <Stamp tone={c.passed ? "mint" : "tomato"} rotate={c.passed ? 1.5 : -2} animate={false}>
                  {c.passed ? "PASS" : "FAIL"}
                </Stamp>
              </div>
            ))}
          </div>
        )}

        {activeTab === "ledger" && (
          <div className="space-y-2.5">
            <div className="font-mono font-bold text-[0.875rem] text-ink-2 uppercase mb-2">
              Cell-by-Cell Read-Back Ledger
            </div>
            {ledger.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-sm bg-paper border-2 border-ink flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <span className="font-mono font-bold text-[0.875rem] text-ink">{item.cell}</span>
                  <span className="font-sans text-[0.9375rem] text-ink-2 ml-2">
                    ({item.field})
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono font-bold text-[0.875rem] tabular-nums">
                  <span className="text-ink-2">Exp: {item.expected}</span>
                  <span className="text-ink">Act: {item.actual}</span>
                  <Stamp tone={item.matched ? "mint" : "tomato"} rotate={1} animate={false}>
                    {item.matched ? "MATCH" : "MISMATCH"}
                  </Stamp>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PaperCard>
  );
}
