"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  simReplay2pm,
  simAddRsvps,
  simCloseWindow,
  simAddLate,
  simReset,
  simSetConfirmedRsvps,
} from "@/lib/api";
import { ReasonSparkIcon } from "@/components/kit/Icons";
import { Button, Tag } from "@/components/kit";
import { evaluatePolicy, PolicyEvaluation } from "@/lib/policy";
import { formatINR } from "@/lib/format";

export interface SimulationPreview {
  confirmed: number;
  evaluation: PolicyEvaluation;
}

interface SimDockProps {
  onActionComplete: () => void;
  onPreviewChange: (preview: SimulationPreview | null) => void;
}

export function SimDock({ onActionComplete, onPreviewChange }: SimDockProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [previewConfirmed, setPreviewConfirmed] = useState(96);
  const evaluation = useMemo(
    () => evaluatePolicy({
      confirmed: previewConfirmed,
      current_qty: 150,
      window: "closed",
      capacity: 200,
      per_plate: 300,
      food_budget_ceiling: 45000,
      buffer_pct: 10,
      threshold: 5,
      min_order: 50,
    }),
    [previewConfirmed]
  );

  useEffect(() => {
    onPreviewChange(isOpen ? { confirmed: previewConfirmed, evaluation } : null);
  }, [evaluation, isOpen, onPreviewChange, previewConfirmed]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "s" || e.key === "S") {
        if (!["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement)?.tagName)) {
          setIsOpen((prev) => !prev);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const executeAction = async (name: string, fn: () => Promise<unknown>) => {
    try {
      setIsLoading(true);
      setErrorMsg(null);
      setLastAction(name);
      await fn();
      onActionComplete();
    } catch {
      setErrorMsg("Simulation could not complete. Check the API connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const closeDock = () => {
    setIsOpen(false);
    onPreviewChange(null);
  };

  return (
    <div className="command-sim-dock fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen ? (
        <div
          role="region"
          aria-label="Simulation controls"
          className="p-4 rounded-card border-2 border-ink bg-paper shadow-card w-80 max-w-[calc(100vw-2.5rem)] flex flex-col gap-3"
        >
          <div className="flex items-center justify-between border-b-2 border-ink pb-2.5">
            <Tag variant="sun">SIMULATION DOCK</Tag>
            <Button
              variant="secondary"
              size="sm"
              onClick={closeDock}
              aria-label="Close simulation dock"
            >
              Hide (S)
            </Button>
          </div>

          <div className="space-y-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => executeAction("Replay 2:00 PM", simReplay2pm)}
              disabled={isLoading}
              className="w-full justify-between"
            >
              <span className="inline-flex items-center gap-1.5">
                <ReasonSparkIcon size={15} />
                <span>Replay the 2:00 PM problem</span>
              </span>
              <span className="font-mono">88→96</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => executeAction("+8 RSVPs", () => simAddRsvps(8))}
              disabled={isLoading}
              className="w-full justify-between"
            >
              <span>+8 Confirmed RSVPs</span>
              <span className="font-mono">+8</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => executeAction("Close Window", simCloseWindow)}
              disabled={isLoading}
              className="w-full justify-between"
            >
              <span>Close RSVP Window</span>
              <span className="font-mono">14:00</span>
            </Button>

            <Button
              variant="danger"
              size="sm"
              onClick={() => executeAction("Late RSVPs", () => simAddLate(5))}
              disabled={isLoading}
              className="w-full justify-between"
            >
              <span>+5 Late RSVPs</span>
              <span className="font-mono">Late</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => executeAction("Reset Sandbox", simReset)}
              disabled={isLoading}
              className="w-full justify-between"
            >
              <span>Reset to Baseline (88)</span>
              <span className="font-mono">Reset</span>
            </Button>
          </div>

          <div className="space-y-2 border-t-2 border-dashed border-ink-2/50 pt-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="sim-preview-rsvps" className="font-mono font-bold text-[0.875rem] uppercase text-ink">
                Ghost preview · sample data
              </label>
              <span className="font-display text-2xl text-ink tabular-nums">{previewConfirmed}</span>
            </div>
            <input
              id="sim-preview-rsvps"
              type="range"
              min={88}
              max={150}
              step={1}
              value={previewConfirmed}
              onChange={(event) => setPreviewConfirmed(Number(event.target.value))}
              aria-valuetext={`${previewConfirmed} confirmed RSVPs`}
              className="w-full h-5 bg-tint-butter border-2 border-ink rounded-sm appearance-none cursor-pointer accent-violet shadow-[2px_2px_0_var(--ink)]"
              disabled={isLoading}
            />
            <div className="grid grid-cols-4 gap-1.5">
              {[88, 96, 120, 150].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setPreviewConfirmed(count)}
                  disabled={isLoading}
                  className={`min-h-11 rounded-sm border-2 border-ink px-1 font-mono text-[0.8125rem] font-bold text-ink transition-colors ${previewConfirmed === count ? "bg-sun" : "bg-paper hover:bg-tint-butter"}`}
                >
                  {count}
                </button>
              ))}
            </div>
            <div className="rounded-sm border-2 border-ink bg-tint-mint/40 p-2.5 font-sans text-[0.9375rem] text-ink" aria-live="polite">
              {evaluation.status === "conflict" ? (
                <span>Organizer review needed: {evaluation.conflict_reason}</span>
              ) : (
                <span>
                  {previewConfirmed} confirmed → {evaluation.target_qty} meals · {formatINR(evaluation.food_budget)} food · {formatINR(evaluation.savings)} saved
                </span>
              )}
              <p className="mt-1 font-mono text-[0.8125rem] text-ink-2">Preview starts from the 150-meal sample plan.</p>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => executeAction("Apply RSVP preview", () => simSetConfirmedRsvps(previewConfirmed))}
              disabled={isLoading || evaluation.status === "conflict"}
              className="w-full"
            >
              Let the agent act
            </Button>
          </div>

          {errorMsg && (
            <p role="alert" className="font-sans text-[0.9375rem] font-bold text-tomato">{errorMsg}</p>
          )}

          {lastAction && !errorMsg && (
            <div className="font-mono font-bold text-[0.875rem] text-ink-2 border-t-2 border-dashed border-ink-2/50 pt-2 flex items-center justify-between">
              <span>Last: {lastAction}</span>
              <span>{isLoading ? "Running…" : "Ready"}</span>
            </div>
          )}
        </div>
      ) : (
        <Button
          variant="primary"
          size="md"
          onClick={() => setIsOpen(true)}
          aria-label="Open simulation dock"
        >
          Sim Controls (S)
        </Button>
      )}
    </div>
  );
}

