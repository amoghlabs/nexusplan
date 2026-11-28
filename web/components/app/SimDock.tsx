"use client";

import React, { useState, useEffect } from "react";
import { Zap } from "lucide-react";
import {
  simReplay2pm,
  simAddRsvps,
  simCloseWindow,
  simAddLate,
  simReset,
} from "@/lib/api";

interface SimDockProps {
  onActionComplete: () => void;
}

export function SimDock({ onActionComplete }: SimDockProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "s" || e.key === "S") {
        if (!["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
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
      setLastAction(name);
      await fn();
      onActionComplete();
    } catch (err) {
      console.error(`Simulation action "${name}" failed`, err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {isOpen ? (
        <div className="p-4 rounded-card border border-line-3 bg-bg-2 shadow-2xl backdrop-blur-md w-80 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-line-1 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-observe animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-text-1">
                SIMULATION DOCK
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-text-4">Press &apos;S&apos;</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-text-4 hover:text-text-2 text-xs font-mono"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {/* 1. Replay 2:00 PM Problem (Signature CTA) */}
            <button
              onClick={() => executeAction("Replay 2:00 PM", simReplay2pm)}
              disabled={isLoading}
              className="w-full py-2.5 px-3 rounded-sm bg-observe-bg text-observe border border-observe/40 hover:bg-observe hover:text-bg-0 text-xs font-mono font-bold transition-all text-left flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Replay the 2:00 PM problem</span>
              </span>
              <span className="text-[10px]">88→96</span>
            </button>

            {/* 2. +8 RSVPs */}
            <button
              onClick={() => executeAction("+8 RSVPs", () => simAddRsvps(8))}
              disabled={isLoading}
              className="w-full py-2 px-3 rounded-sm bg-bg-3 hover:bg-bg-4 text-text-2 border border-line-2 text-xs font-mono transition-colors text-left flex items-center justify-between"
            >
              <span>+8 Confirmed RSVPs</span>
              <span className="text-text-4">+8</span>
            </button>

            {/* 3. Close Window */}
            <button
              onClick={() => executeAction("Close Window", simCloseWindow)}
              disabled={isLoading}
              className="w-full py-2 px-3 rounded-sm bg-bg-3 hover:bg-bg-4 text-text-2 border border-line-2 text-xs font-mono transition-colors text-left flex items-center justify-between"
            >
              <span>Close RSVP Window</span>
              <span className="text-reason">Cutoff</span>
            </button>

            {/* 4. Late RSVPs */}
            <button
              onClick={() => executeAction("Late RSVPs", () => simAddLate(5))}
              disabled={isLoading}
              className="w-full py-2 px-3 rounded-sm bg-bg-3 hover:bg-bg-4 text-text-2 border border-line-2 text-xs font-mono transition-colors text-left flex items-center justify-between"
            >
              <span>+5 Late RSVPs (Post-Cutoff)</span>
              <span className="text-danger">Late</span>
            </button>

            {/* 5. Reset */}
            <button
              onClick={() => executeAction("Reset Sandbox", simReset)}
              disabled={isLoading}
              className="w-full py-2 px-3 rounded-sm bg-bg-4 hover:bg-bg-3 text-text-4 hover:text-text-2 border border-line-1 text-xs font-mono transition-colors text-left flex items-center justify-between"
            >
              <span>Reset to Baseline (88)</span>
              <span>↺</span>
            </button>
          </div>

          {lastAction && (
            <div className="text-[10px] font-mono text-text-4 border-t border-line-1 pt-2 flex items-center justify-between">
              <span>Last: {lastAction}</span>
              <span>{isLoading ? "Running…" : "Ready"}</span>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="py-2 px-3 rounded-pill bg-bg-2 border border-line-3 text-xs font-mono text-observe shadow-xl hover:bg-bg-3 transition-all flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-observe" />
          <span>SimDock (S)</span>
        </button>
      )}
    </div>
  );
}
