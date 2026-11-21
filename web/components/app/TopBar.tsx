"use client";

import Link from "next/link";
import { HealthResponse } from "@/lib/api";

interface TopBarProps {
  eventName: string;
  health: HealthResponse | null;
  onOpenJudge: () => void;
  onOpenCommandPalette: () => void;
  sheetUrl?: string;
}

export function TopBar({
  eventName,
  health,
  onOpenJudge,
  onOpenCommandPalette,
  sheetUrl = "https://docs.google.com/spreadsheets/d/mock-sheet-id/edit",
}: TopBarProps) {
  const dataMode = health?.data_mode || "sandbox";
  const mailMode = health?.mail_mode || "draft";
  const activeModel = health?.model || "fallback-rules";

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line-1 pb-4">
      <div className="flex items-center gap-4">
        <div>
          <div className="text-xs font-mono text-observe uppercase tracking-widest">
            EVENT CONTROL
          </div>
          <h1 className="text-2xl font-display font-bold text-text-1">
            {eventName || "Neural Nexus Meet-Up"}
          </h1>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {/* Mode Chips */}
        <span
          className="px-2.5 py-1 rounded-pill text-xs font-mono border border-line-2 bg-verify-bg text-verify"
          title="Data Storage Adapter"
        >
          DATA · {dataMode.toUpperCase()}
        </span>

        <span
          className="px-2.5 py-1 rounded-pill text-xs font-mono border border-line-2 bg-reason-bg text-reason"
          title="Mail Dispatch Adapter"
        >
          MAIL · {mailMode.toUpperCase()}
        </span>

        <span
          className="px-2.5 py-1 rounded-pill text-xs font-mono border border-line-2 bg-bg-3 text-text-2"
          title="Active Reasoner / Model"
        >
          MODEL · {activeModel}
        </span>

        {/* Quick Actions */}
        <a
          href={sheetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 rounded-pill text-xs font-mono bg-bg-2 hover:bg-bg-3 text-text-2 border border-line-2 transition-colors flex items-center gap-1.5"
        >
          <span>Open Sheet</span>
          <span className="text-observe">↗</span>
        </a>

        <button
          onClick={onOpenJudge}
          className="px-3 py-1 rounded-pill text-xs font-mono bg-observe-bg text-observe border border-line-2 hover:bg-bg-3 transition-colors flex items-center gap-1.5"
        >
          <span>Judge Mode</span>
        </button>

        <button
          onClick={onOpenCommandPalette}
          className="px-2.5 py-1 rounded-sm text-xs font-mono bg-bg-4 text-text-3 border border-line-2 hover:text-text-1 transition-colors"
          title="Command Palette (⌘K)"
        >
          ⌘K
        </button>

        <Link
          href="/"
          className="text-xs text-text-3 hover:text-text-1 transition-colors ml-1"
        >
          ← Home
        </Link>
      </div>
    </header>
  );
}
