import React from "react";
import { Tape, TapeColor, TapePosition } from "./Tape";

export type PaperCardTint = "paper" | "mint" | "butter" | "lilac" | "sky" | "sun" | "navy";
export type PaperCardShadow = "ink" | "hero" | "none";
export type PaperCardTilt = "none" | "left" | "right";
export type TapePlacement = {
  position: TapePosition;
  color?: TapeColor;
  rotate?: number;
};

const TINT_CLASSES: Record<PaperCardTint, string> = {
  paper: "bg-paper text-ink",
  mint: "bg-tint-mint text-ink",
  butter: "bg-tint-butter text-ink",
  lilac: "bg-tint-lilac text-ink",
  sky: "bg-tint-sky text-ink",
  sun: "bg-sun text-ink",
  navy: "bg-ink text-paper",
};

const SHADOW_CLASSES: Record<PaperCardShadow, string> = {
  ink: "shadow-card",
  hero: "shadow-hero",
  none: "",
};

const TILT_STYLE: Record<PaperCardTilt, React.CSSProperties> = {
  none: {},
  left: { transform: "rotate(-0.8deg)" },
  right: { transform: "rotate(0.8deg)" },
};

export interface PaperCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tint?: PaperCardTint;
  shadow?: PaperCardShadow;
  tilt?: PaperCardTilt;
  tapes?: TapePlacement[];
  padding?: "none" | "sm" | "md" | "lg";
  children: React.ReactNode;
}

const PADDING_CLASSES = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function PaperCard({
  tint = "paper",
  shadow = "ink",
  tilt = "none",
  tapes,
  padding = "md",
  className = "",
  style,
  children,
  ...rest
}: PaperCardProps) {
  const hasTape = Boolean(tapes && tapes.length > 0);

  return (
    <div
      style={{ ...TILT_STYLE[tilt], ...style }}
      className={`paper-card relative border-2 border-ink rounded-card ${TINT_CLASSES[tint]} ${SHADOW_CLASSES[shadow]} ${PADDING_CLASSES[padding]} ${
        hasTape ? "tape-card" : ""
      } ${className}`}
      {...rest}
    >
      {tapes?.map((t, idx) => (
        <Tape key={`${t.position}-${idx}`} position={t.position} color={t.color} rotate={t.rotate} />
      ))}
      {children}
    </div>
  );
}
