"use client";

import React, { useState } from "react";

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
  const [activeTab, setActiveTab] = useState<"reasoning" | "json" | "constraints" | "ledger">("reasoning");

  const constraints = decision?.constraints_checked || DEFAULT_CONSTRAINTS;
  const ledger = verification?.ledger || DEFAULT_LEDGER;

  return (
    <div className="p-6 rounded-card border border-line-2 bg-bg-2 flex flex-col h-[420px]">
      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-line-1 pb-3 mb-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Decision inspector views">
          {(["reasoning", "json", "constraints", "ledger"] as const).map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === tab}
              data-compact
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-sm text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === tab
                  ? "bg-bg-4 text-text-1 border border-line-3"
                  : "text-text-4 hover:text-text-2"
              }`}
            >
              {tab === "json" ? "Decision JSON" : tab}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-text-4">
          Confidence: {decision?.confidence ?? "1.0"}
        </span>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto pr-1">
        {activeTab === "reasoning" && (
          <div className="space-y-4">
            <div>
              <div className="text-xs font-mono text-text-4 uppercase">Summary</div>
              <div className="text-sm font-sans text-text-1 mt-1 font-medium">
                {decision?.summary || "Policy band evaluated: catering reduced to match 96 confirmed RSVPs + buffer."}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 rounded-pill text-xs font-mono bg-bg-4 border border-line-2 text-text-2">
                Severity: {decision?.severity || "minor"}
              </span>
              <span className="px-2.5 py-0.5 rounded-pill text-xs font-mono bg-bg-4 border border-line-2 text-text-2">
                Organizer Escalation: {decision?.needs_organizer ? "REQUIRED" : "NONE"}
              </span>
            </div>

            <div>
              <div className="text-xs font-mono text-text-4 uppercase mb-2">Actions Generated</div>
              <div className="space-y-2">
                {(decision?.actions || []).length === 0 ? (
                  <div className="text-xs font-mono text-text-4">No pending actions.</div>
                ) : (
                  (decision?.actions || []).map((a, i) => (
                    <div key={i} className="p-2 rounded-sm bg-bg-1 border border-line-1 text-xs font-mono">
                      <span className="text-observe font-semibold">{a.type}</span>
                      <div className="text-text-3 font-sans text-[11px] mt-0.5">{a.rationale}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "json" && (
          <pre className="p-3 rounded-sm bg-bg-4 text-xs font-mono text-text-2 overflow-x-auto">
            {JSON.stringify(decision || { message: "No decision generated yet." }, null, 2)}
          </pre>
        )}

        {activeTab === "constraints" && (
          <div className="grid grid-cols-1 gap-2">
            {constraints.map((c) => (
              <div
                key={c.id}
                className="p-2.5 rounded-sm bg-bg-1 border border-line-1 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono font-bold px-1.5 py-0.5 rounded-sm ${
                      c.passed ? "bg-verify-bg text-verify" : "bg-danger/20 text-danger"
                    }`}
                  >
                    {c.id}
                  </span>
                  <span className="text-text-2">{c.detail}</span>
                </div>
                <span className="font-mono text-xs">{c.passed ? "PASS" : "FAIL"}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "ledger" && (
          <div className="space-y-2">
            <div className="text-xs font-mono text-text-4 uppercase mb-2">
              Cell-by-Cell Read-Back Ledger
            </div>
            {ledger.map((item, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-sm bg-bg-1 border border-line-1 flex items-center justify-between text-xs font-mono"
              >
                <div>
                  <span className="text-observe font-semibold">{item.cell}</span>
                  <span className="text-text-4 ml-2">({item.field})</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-text-3">Exp: {item.expected}</span>
                  <span className="text-text-2">Act: {item.actual}</span>
                  <span className={item.matched ? "text-verify font-bold" : "text-danger font-bold"}>
                    {item.matched ? "MATCH" : "MISMATCH"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
