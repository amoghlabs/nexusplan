import React from "react";

export type StampTone = "tomato" | "mint" | "sun" | "sky" | "pink" | "violet" | "ink";

const STAMP_STYLES: Record<StampTone, string> = {
  tomato: "bg-tomato text-ink border-ink",
  mint: "bg-mint text-ink border-ink",
  sun: "bg-sun text-ink border-ink",
  sky: "bg-sky text-ink border-ink",
  pink: "bg-pink text-ink border-ink",
  violet: "bg-violet text-paper border-ink",
  ink: "bg-ink text-paper border-ink",
};

export interface StampProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: StampTone;
  rotate?: number;
  animate?: boolean;
  children: React.ReactNode;
}

export function Stamp({
  tone = "mint",
  rotate = -2.5,
  animate = true,
  className = "",
  style,
  children,
  ...rest
}: StampProps) {
  return (
    <span
      style={
        {
          "--stamp-rot": `${rotate}deg`,
          transform: `rotate(${rotate}deg)`,
          ...style,
        } as React.CSSProperties
      }
      className={`inline-flex items-center gap-1.5 px-3 py-1 border-2 rounded-card font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] shadow-[2px_2px_0_var(--ink)] select-none ${STAMP_STYLES[tone]} ${
        animate ? "stamp-slam" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
