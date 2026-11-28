"use client";

import React, { useState, useEffect } from "react";
import { Zap } from "lucide-react";

interface JudgeOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onRunReplay: () => void;
}

const STEPS = [
  {
    num: "1",
    title: "The Problem",
    deckSlide: "Slide 2",
    caption: "150 planned, ₹45,000 committed. 2:00 PM cutoff approaches with only 96 confirmed.",
  },
  {
    num: "2",
    title: "The Trigger",
    deckSlide: "Slide 3",
    caption: "RSVP window closes at 14:00. The agent detects a -36% deviation beyond threshold.",
  },
  {
    num: "3",
    title: "Closed Loop",
    deckSlide: "Slide 4",
    caption: "OBSERVE → REASON (LLM + C1–C9 constraints) → ACT (order reduced to 105) → VERIFY.",
  },
  {
    num: "4",
    title: "The Result",
    deckSlide: "Slide 5",
    caption: "Order flipped 150 → 105. Budget ₹45,000 → ₹31,500. Exact ₹13,500 saved.",
  },
  {
    num: "5",
    title: "Audit Trail",
    deckSlide: "Slide 6",
    caption: "Cryptographic SHA-256 hash chain sealed. Every cell edit verified by read-back ledger.",
  },
];

export function JudgeOverlay({ isOpen, onClose, onRunReplay }: JudgeOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setCurrentStep((p) => Math.min(STEPS.length - 1, p + 1));
      if (e.key === "ArrowLeft") setCurrentStep((p) => Math.max(0, p - 1));
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const step = STEPS[currentStep];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Judge mode guided walkthrough"
      className="fixed inset-0 z-50 flex items-start justify-center pt-8 bg-bg-0/80 backdrop-blur-sm p-4"
    >
      <div className="max-w-2xl w-full p-6 rounded-card border border-observe/40 bg-bg-2 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line-1 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-observe" />
            <span className="text-xs font-mono uppercase tracking-widest text-observe font-bold">
              JUDGE MODE · 90-SECOND GUIDED RUN
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-text-4 hover:text-text-2 text-xs font-mono"
          >
            ESC to close
          </button>
        </div>

        {/* Stepper Navigation */}
        <div className="flex items-center justify-between gap-2 border-b border-line-1 pb-4">
          {STEPS.map((s, idx) => (
            <button
              key={s.num}
              onClick={() => setCurrentStep(idx)}
              className={`flex-1 py-1.5 px-2 rounded-sm text-xs font-mono transition-all text-center ${currentStep === idx
                  ? "bg-observe text-bg-0 font-bold"
                  : "bg-bg-3 text-text-3 hover:text-text-1"
                }`}
            >
              {s.num}. {s.title}
            </button>
          ))}
        </div>

        {/* Current Step Display */}
        <div className="p-4 rounded-sm bg-bg-1 border border-line-1 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-text-4">{step.deckSlide}</span>
            <span className="text-xs font-mono text-observe font-semibold">
              Step {currentStep + 1} of {STEPS.length}
            </span>
          </div>
          <h3 className="text-lg font-display font-bold text-text-1">{step.title}</h3>
          <p className="text-sm font-sans text-text-2">{step.caption}</p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => onRunReplay()}
            className="px-4 py-2 rounded-sm bg-observe-bg text-observe border border-observe/40 hover:bg-observe hover:text-bg-0 text-xs font-mono font-bold transition-all inline-flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Trigger Replay from this step</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentStep((p) => Math.max(0, p - 1))}
              disabled={currentStep === 0}
              className="px-3 py-1.5 rounded-sm bg-bg-3 text-text-2 border border-line-2 text-xs font-mono disabled:opacity-40"
            >
              ← Prev
            </button>
            <button
              onClick={() => setCurrentStep((p) => Math.min(STEPS.length - 1, p + 1))}
              disabled={currentStep === STEPS.length - 1}
              className="px-3 py-1.5 rounded-sm bg-bg-3 text-text-2 border border-line-2 text-xs font-mono disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
