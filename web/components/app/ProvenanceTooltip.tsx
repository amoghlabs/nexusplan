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
      className="relative inline-flex items-center group cursor-help"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
      tabIndex={0}
      aria-label={`Source: ${ref}`}
    >
      {children}
      {isOpen && (
        <div
          role="tooltip"
          className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-sm bg-bg-4 border border-line-3 text-xs font-mono text-text-2 shadow-card whitespace-nowrap pointer-events-none"
        >
          <div className="flex items-center gap-2">
            <span className="text-observe font-semibold">Source {ref}</span>
            <span className="text-text-4">·</span>
            <span className="text-text-3">read {displayTime}</span>
            <span className="text-text-4">·</span>
            <span className="text-verify">Sheet ↗</span>
          </div>
        </div>
      )}
    </div>
  );
}
