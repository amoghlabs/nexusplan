import React from "react";
import { Doodle } from "./Doodle";

export type NoteTone = "tomato" | "sun" | "ink" | "violet" | "paper";
export type NoteArrow = "none" | "left" | "right" | "up" | "up-left" | "white";

const NOTE_COLORS: Record<NoteTone, string> = {
  tomato: "text-[#9E1C13] bg-paper/95 border-2 border-ink px-2.5 py-0.5 rounded-sm shadow-[2px_2px_0_var(--ink)]",
  sun: "text-sun",
  ink: "text-ink",
  violet: "text-violet",
  paper: "text-paper",
};

const ARROW_ASSETS = {
  left: "arr_note_l",
  right: "arr_note_r",
  up: "arr_note_u",
  "up-left": "arr_note_ul",
  white: "arr_note_w",
} as const;

export interface NoteProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: NoteTone;
  arrow?: NoteArrow;
  rotate?: number;
  children: React.ReactNode;
}

export function Note({
  tone = "tomato",
  arrow = "none",
  rotate = -1.5,
  className = "",
  style,
  children,
  ...rest
}: NoteProps) {
  return (
    <div
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
      className={`inline-flex items-center gap-1.5 font-hand font-bold text-[1.375rem] sm:text-[1.5rem] leading-tight select-none ${NOTE_COLORS[tone]} ${className}`}
      {...rest}
    >
      {arrow !== "none" && arrow !== "right" && (
        <Doodle name={ARROW_ASSETS[arrow]} className="w-7 h-7 shrink-0" />
      )}
      <span>{children}</span>
      {arrow === "right" && (
        <Doodle name={ARROW_ASSETS.right} className="w-7 h-7 shrink-0" />
      )}
    </div>
  );
}
