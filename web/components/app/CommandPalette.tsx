"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { simReplay2pm, simCloseWindow, simReset } from "@/lib/api";
import { Button, PaperCard, Tag } from "@/components/kit";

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
      detail: "Return to overview presentation",
      action: () => {
        router.push("/");
        onClose();
      },
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.detail.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-ink/70 p-4"
    >
      <PaperCard tint="paper" shadow="hero" padding="md" className="max-w-xl w-full space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Tag variant="sun">QUICK COMMANDS</Tag>
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close (ESC)
          </Button>
        </div>

        <label htmlFor="command-search" className="sr-only">
          Filter commands
        </label>
        <input
          id="command-search"
          type="text"
          autoFocus
          placeholder="Type a command or jump to route…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-sm bg-paper border-2 border-ink font-sans text-[1rem] text-ink placeholder:text-ink-2"
        />

        <div className="max-h-80 overflow-y-auto space-y-2 pt-1">
          {filtered.length === 0 ? (
            <div className="p-4 text-center font-sans text-[1rem] text-ink-2">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="w-full p-3 min-h-[44px] rounded-sm border-2 border-ink bg-paper hover:bg-sun transition-colors text-left flex flex-col gap-0.5"
              >
                <div className="font-mono font-bold text-[0.9375rem] text-ink">
                  {item.title}
                </div>
                <div className="font-sans text-[1rem] text-ink-2">{item.detail}</div>
              </button>
            ))
          )}
        </div>
      </PaperCard>
    </div>
  );
}
