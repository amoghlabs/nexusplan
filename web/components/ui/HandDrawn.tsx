import React from "react";

export function SquiggleUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M2 10C24 4 48 14 72 8C96 3 120 13 142 8C148 7 154 6 158 8"
        stroke="var(--act)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandCircled({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <svg
        viewBox="0 0 100 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)] pointer-events-none select-none"
        preserveAspectRatio="none"
        style={{ transform: "rotate(-1.2deg)" }}
      >
        <path
          d="M12 28C10 14 28 6 52 5C78 4 94 14 93 30C92 46 72 54 46 54C22 54 6 44 8 28C9 18 20 10 36 8"
          stroke="var(--reason)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="220"
          strokeDashoffset="0"
        />
      </svg>
    </span>
  );
}

export function ImperfectArrow({
  className = "",
  direction = "right",
}: {
  className?: string;
  direction?: "right" | "down";
}) {
  if (direction === "down") {
    return (
      <svg
        width="16"
        height="32"
        viewBox="0 0 16 32"
        fill="none"
        className={className}
        style={{ transform: "rotate(0.8deg)" }}
      >
        <path
          d="M8 2 C8.5 12 7.5 20 8 30 M3 24 C5 27 7 29 8 30 C9 29 11 27 13 24"
          stroke="var(--text-4)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="32"
      height="16"
      viewBox="0 0 32 16"
      fill="none"
      className={className}
      style={{ transform: "rotate(-0.9deg)" }}
    >
      <path
        d="M2 8 C12 7.5 20 8.5 30 8 M24 3 C27 5 29 7 30 8 C29 9 27 11 24 13"
        stroke="var(--text-4)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandJudgesNote({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 text-xs font-mono text-reason select-none ${className}`}
      style={{ transform: "rotate(-1deg)" }}
    >
      <span className="text-sm">←</span>
      <span className="tracking-wide">this is the part judges remember</span>
    </div>
  );
}

