"use client";

import React, { useState } from "react";
import { cellRef } from "@/lib/provenance";

interface ProvenanceTooltipProps {
  fieldKey: string;
  timestamp?: string;
  children: React.ReactNode;
}

export function ProvenanceTooltip({ fieldKey, timestamp, children }: ProvenanceTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = cellRef(fieldKey);
  const displayTime = timestamp || "14:00:00";

  return (
    <div
      className="relative inline-flex items-center gap-2 group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {children}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        aria-expanded={isOpen}
        aria-label={`Inspect data source cell ${ref}`}
        className="w-7 h-7 rounded-full border-2 border-ink bg-sun font-mono font-bold text-[0.875rem] text-ink hover:bg-mint flex items-center justify-center shrink-0"
      >
        ?
      </button>

      {isOpen && (
        <div
          role="note"
          className="absolute z-50 bottom-full left-0 mb-2 w-56 max-w-[calc(100vw-2rem)] px-3.5 py-2 rounded-card bg-sun border-2 border-ink text-[0.875rem] font-mono font-bold text-ink shadow-card whitespace-normal break-words"
        >
          Source: {ref} · read {displayTime}
        </div>
      )}
    </div>
  );
}

