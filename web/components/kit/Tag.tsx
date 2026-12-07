import React from "react";

export type TagVariant = "ink" | "sun" | "mint" | "pink" | "sky" | "violet" | "tomato" | "paper";

const TAG_STYLES: Record<TagVariant, string> = {
  ink: "bg-ink text-paper",
  sun: "bg-sun text-ink",
  mint: "bg-mint text-ink",
  pink: "bg-pink text-ink",
  sky: "bg-sky text-ink",
  violet: "bg-violet text-paper",
  tomato: "bg-tomato text-ink",
  paper: "bg-paper text-ink",
};

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
  children: React.ReactNode;
}

export function Tag({ variant = "ink", className = "", children, ...rest }: TagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 border-2 border-ink rounded-sm font-mono font-bold text-[0.875rem] leading-tight uppercase tracking-[0.06em] ${TAG_STYLES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
