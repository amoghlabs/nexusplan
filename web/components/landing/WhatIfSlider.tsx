"use client";

import React from "react";
import { Button, Tag } from "../kit";

export interface NotchedRsvpSliderProps {
  value: number;
  onChange: (value: number) => void;
  onReset?: () => void;
  min?: number;
  max?: number;
  planned?: number;
  defaultResetValue?: number;
  id?: string;
}

const NOTCHES = [0, 50, 96, 136, 150, 200] as const;

export function WhatIfSlider({
  value,
  onChange,
  onReset,
  min = 0,
  max = 200,
  planned = 150,
  defaultResetValue = 96,
  id = "rsvp-slider",
}: NotchedRsvpSliderProps) {
  const pctFromPlan = Math.round(((value - planned) / planned) * 100);
  const pctLabel =
    pctFromPlan === 0
      ? "0% vs plan"
      : pctFromPlan < 0
      ? `−${Math.abs(pctFromPlan)}% from plan`
      : `+${pctFromPlan}% above plan`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <label
            htmlFor={id}
            className="font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink"
          >
            Confirmed RSVPs (Try the rules)
          </label>
          <Tag variant="ink">{pctLabel}</Tag>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-3xl sm:text-4xl text-ink tabular-nums leading-none">
            {value}
            <span className="font-sans text-[1rem] text-ink-2 ml-2">/ {max} cap</span>
          </span>
          {onReset && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onReset}
              disabled={value === defaultResetValue}
              aria-label={`Reset RSVPs to ${defaultResetValue}`}
            >
              Reset ({defaultResetValue})
            </Button>
          )}
        </div>
      </div>

      {/* Chunky tactile slider */}
      <div className="relative pt-1 pb-1">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-5 bg-tint-butter border-2 border-ink rounded-sm appearance-none cursor-pointer accent-violet shadow-[2px_2px_0_var(--ink)]"
        />

        {/* Notched quick-jump markers (min 14px & >= 44px height) */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
          {NOTCHES.map((notch) => {
            const isSelected = value === notch;
            return (
              <button
                key={notch}
                type="button"
                onClick={() => onChange(notch)}
                className={`px-3 py-2 min-h-[44px] border-2 rounded-sm font-mono font-bold text-[0.875rem] tabular-nums transition-colors ${
                  isSelected
                    ? "border-ink bg-sun text-ink shadow-[2px_2px_0_var(--ink)]"
                    : "border-ink bg-paper text-ink hover:bg-tint-butter"
                }`}
              >
                {notch === 96 ? "96 (2 PM)" : notch === 150 ? "150 (Plan)" : notch}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
