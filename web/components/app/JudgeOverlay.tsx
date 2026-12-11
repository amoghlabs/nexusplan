"use client";

import React, { useState, useEffect } from "react";
import { ReasonSparkIcon } from "@/components/kit/Icons";
import { Button, Note, PaperCard, Tag } from "@/components/kit";

interface JudgeOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onRunReplay: () => void;
  canReplay: boolean;
}

const STEPS = [
  {
    num: "1",
    title: "The Problem",
    deckSlide: "Slide 2",
    caption: "150 planned, ₹45,000 committed. 2:00 PM cutoff reaches with only 96 confirmed.",
  },
  {
    num: "2",
    title: "The Trigger",
    deckSlide: "Slide 3",
    caption: "RSVP window closes at 14:00. The agent detects a −36% deviation beyond threshold.",
  },
  {
    num: "3",
    title: "Closed Loop",
    deckSlide: "Slide 4",
    caption: "OBSERVE → REASON (LLM + C1–C9 constraints) → ACT (order cut to 105) → VERIFY.",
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
    caption: "Cryptographic SHA-256 hash chain sealed. Every edit verified by read-back ledger.",
  },
];

export function JudgeOverlay({ isOpen, onClose, onRunReplay, canReplay }: JudgeOverlayProps) {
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
      className="fixed inset-0 z-50 flex items-start justify-center pt-10 bg-ink/70 p-4"
    >
      <PaperCard tint="paper" shadow="hero" padding="md" className="max-w-2xl w-full space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
          <Tag variant="sun">JUDGE MODE · SAMPLE DATA WALKTHROUGH</Tag>
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close (ESC)
          </Button>
        </div>

        {/* Stepper Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 border-b-2 border-ink pb-4">
          {STEPS.map((s, idx) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setCurrentStep(idx)}
              className={`py-2 px-2 min-h-[44px] border-2 border-ink rounded-sm font-mono font-bold text-[0.875rem] transition-colors text-center ${currentStep === idx
                ? "bg-sun text-ink shadow-[2px_2px_0_var(--ink)]"
                : "bg-paper text-ink hover:bg-tint-butter"
                }`}
            >
              {s.num}. {s.title}
            </button>
          ))}
        </div>

        {/* Current Step Sticky */}
        <PaperCard tint="butter" padding="sm" className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Tag variant="ink">{step.deckSlide}</Tag>
            <span className="font-mono font-bold text-[0.875rem] text-ink">
              Step {currentStep + 1} of {STEPS.length}
            </span>
          </div>
          <h3 className="font-display text-2xl text-ink">{step.title}</h3>
          <p className="font-sans text-[1.125rem] text-ink leading-relaxed">{step.caption}</p>
          <Note tone="tomato" rotate={-1}>
            arrows ← / → step through
          </Note>
        </PaperCard>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {canReplay ? (
            <Button variant="primary" size="md" onClick={() => onRunReplay()}>
              <ReasonSparkIcon size={16} />
              <span>Replay sample 2:00 PM scenario</span>
            </Button>
          ) : (
            <p className="font-sans text-[1rem] font-bold text-ink-2">
              Replay controls are available only with sandbox sample data.
            </p>
          )}

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentStep((p) => Math.max(0, p - 1))}
              disabled={currentStep === 0}
            >
              ← Prev
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentStep((p) => Math.min(STEPS.length - 1, p + 1))}
              disabled={currentStep === STEPS.length - 1}
            >
              Next →
            </Button>
          </div>
        </div>
      </PaperCard>
    </div>
  );
}

