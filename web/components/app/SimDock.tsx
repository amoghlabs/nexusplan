"use client";

import React, { useState, useEffect } from "react";
import {
  simReplay2pm,
  simAddRsvps,
  simCloseWindow,
  simAddLate,
  simReset,
} from "@/lib/api";
import { ReasonSparkIcon } from "@/components/kit/Icons";
import { Button, Tag } from "@/components/kit";

interface SimDockProps {
  onActionComplete: () => void;
}

export function SimDock({ onActionComplete }: SimDockProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
      setErrorMsg("Backend unavailable. Showing offline recorded run.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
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
              onClick={() => setIsOpen(false)}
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

          {errorMsg && (
            <p className="font-sans text-[0.9375rem] font-bold text-[#9E1C13]">{errorMsg}</p>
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
