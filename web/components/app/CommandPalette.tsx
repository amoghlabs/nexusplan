"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { simReplay2pm, simCloseWindow, simReset } from "@/lib/api";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleJudge: () => void;
}

export function CommandPalette({ isOpen, onClose, onToggleJudge }: CommandPaletteProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: "replay",
      title: "Replay the 2:00 PM Problem",
      detail: "Runs 88 → 96 RSVPs, closes window, triggers closed loop",
      action: async () => {
        await simReplay2pm();
        onClose();
      },
    },
    {
      id: "close_window",
      title: "Close RSVP Window",
      detail: "Sets rsvp_window = closed and evaluates policy",
      action: async () => {
        await simCloseWindow();
        onClose();
      },
    },
    {
      id: "judge",
      title: "Toggle Judge Mode",
      detail: "Opens the 90-second deck stepper walkthrough",
      action: () => {
        onToggleJudge();
        onClose();
      },
    },
    {
      id: "reset",
      title: "Reset Sandbox to Baseline",
      detail: "Resets to 88 confirmed RSVPs and 150 planned order",
      action: async () => {
        await simReset();
        onClose();
      },
    },
    {
      id: "audit",
      title: "Go to /audit Ledger",
      detail: "Inspect cryptographic SHA-256 hash chains",
      action: () => {
        router.push("/audit");
        onClose();
      },
    },
    {
      id: "landing",
      title: "Go to Home / Landing Page",
      detail: "Return to marketing presentation",
      action: () => {
        router.push("/");
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.detail.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-bg-0/80 backdrop-blur-sm p-4">
      <div className="max-w-xl w-full p-4 rounded-card border border-line-3 bg-bg-2 shadow-2xl space-y-3">
        <input
          type="text"
          autoFocus
          placeholder="Type a command or jump to route… (ESC to close)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2.5 rounded-sm bg-bg-4 border border-line-2 text-sm font-mono text-text-1 focus:outline-none focus:border-observe"
        />

        <div className="max-h-80 overflow-y-auto space-y-1 divide-y divide-line-1">
          {filtered.length === 0 ? (
            <div className="p-4 text-center text-xs font-mono text-text-4">
              No matching commands.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={item.action}
                className="w-full p-3 rounded-sm hover:bg-bg-3 transition-colors text-left flex flex-col gap-0.5 group"
              >
                <div className="text-xs font-mono font-bold text-text-1 group-hover:text-observe transition-colors">
                  {item.title}
                </div>
                <div className="text-[11px] font-sans text-text-3">{item.detail}</div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
