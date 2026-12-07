import React from "react";

export type ChipTone = "observe" | "reason" | "act" | "verify" | "neutral" | "tomato" | "violet";

const CHIP_STYLES: Record<ChipTone, string> = {
  observe: "bg-step-observe text-ink",
  reason: "bg-step-reason text-ink",
  act: "bg-step-act text-ink",
  verify: "bg-step-verify text-ink",
  neutral: "bg-paper text-ink",
  tomato: "bg-tomato text-ink",
  violet: "bg-violet text-paper",
};

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: ChipTone;
  children: React.ReactNode;
}

export function Chip({ tone = "neutral", className = "", children, ...rest }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1 border-2 border-ink rounded-pill font-mono font-bold text-[0.875rem] leading-tight tracking-[0.05em] ${CHIP_STYLES[tone]} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
