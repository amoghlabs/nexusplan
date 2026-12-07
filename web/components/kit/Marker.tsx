import React from "react";

export type MarkerColor = "sun" | "mint" | "pink" | "sky" | "lilac";

const MARKER_VARS: Record<MarkerColor, string> = {
  sun: "var(--sun)",
  mint: "var(--tint-mint)",
  pink: "#FFB8CF",
  sky: "var(--tint-sky)",
  lilac: "var(--tint-lilac)",
};

export interface MarkerProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: MarkerColor;
  children: React.ReactNode;
}

export function Marker({ color = "sun", className = "", style, children, ...rest }: MarkerProps) {
  return (
    <span
      style={
        {
          "--marker-color": MARKER_VARS[color],
          ...style,
        } as React.CSSProperties
      }
      className={`marker-highlight text-ink ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
