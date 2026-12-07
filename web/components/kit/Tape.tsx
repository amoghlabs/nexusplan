import React from "react";
import { Doodle, DoodleName } from "./Doodle";

export type TapeColor = "yellow" | "pink" | "blue";
export type TapePosition = "top-left" | "top-right" | "top-center" | "bottom-left" | "bottom-right";

const TAPE_ASSET: Record<TapeColor, DoodleName> = {
  yellow: "tape_y",
  pink: "tape_p",
  blue: "tape_b",
};

const POSITION_CLASSES: Record<TapePosition, string> = {
  "top-left": "-top-3 -left-4",
  "top-right": "-top-3 -right-4",
  "top-center": "-top-3.5 left-1/2 -translate-x-1/2",
  "bottom-left": "-bottom-3 -left-4",
  "bottom-right": "-bottom-3 -right-4",
};

const DEFAULT_ROTATION: Record<TapePosition, number> = {
  "top-left": -7,
  "top-right": 6,
  "top-center": -2,
  "bottom-left": 5,
  "bottom-right": -6,
};

export interface TapeProps {
  color?: TapeColor;
  position?: TapePosition;
  rotate?: number;
  className?: string;
}

export function Tape({
  color = "yellow",
  position = "top-center",
  rotate,
  className = "",
}: TapeProps) {
  const angle = rotate ?? DEFAULT_ROTATION[position];

  return (
    <span
      aria-hidden="true"
      className={`tape-strip absolute z-20 pointer-events-none select-none w-[74px] h-[24px] transition-transform duration-150 ${POSITION_CLASSES[position]} ${className}`}
      style={
        {
          transform: `rotate(${angle}deg)`,
          "--tape-rot": `${angle}deg`,
        } as React.CSSProperties
      }
    >
      <Doodle name={TAPE_ASSET[color]} className="w-full h-full object-contain" />
    </span>
  );
}
