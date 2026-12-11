"use client";

import Link from "next/link";
import { HealthResponse } from "@/lib/api";
import { Button, ButtonLink, Chip, Tag } from "@/components/kit";

interface TopBarProps {
  eventName: string;
  health: HealthResponse | null;
  onOpenJudge: () => void;
  onOpenCommandPalette: () => void;
}

export function TopBar({
  eventName,
  health,
  onOpenJudge,
  onOpenCommandPalette,
}: TopBarProps) {
  const dataMode = health?.data_mode;
  const mailMode = health?.mail_mode;
  const gmailStatus = health?.integrations.gmail;
  const mailLabel = !health
    ? "CHECKING"
    : mailMode === "send"
      ? gmailStatus === "live" ? "LIVE SEND" : "SEND CONFIGURED · UNAVAILABLE"
      : dataMode === "sandbox" ? "SANDBOX · NEVER SENT" : "DRAFT ONLY";
  const activeModel = health?.model || "checking";
  const displayTitle = eventName || "Campus Meet-Up";

  return (
    <header className="cc-topbar border-2 border-ink rounded-card bg-paper shadow-card p-4 md:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/" className="cc-brand inline-flex items-center gap-1.5 mr-2">
          <span className="font-display text-xl text-ink tracking-tight">Nexus</span>
          <span className="font-display text-xl bg-violet text-paper px-2 py-0.5 border-2 border-ink shadow-[2px_2px_0_var(--ink)] -rotate-1">
            Plan
          </span>
        </Link>
        <div>
          <Tag variant="sun" className="mb-1">
            EVENT DESK
          </Tag>
          <h1 className="font-display text-2xl sm:text-3xl text-ink leading-tight">
            {displayTitle}
          </h1>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Chip tone="observe" title="Data Storage Adapter">
          DATA · {dataMode?.toUpperCase() ?? "CHECKING"}
        </Chip>
        <Chip tone="reason" title="Mail Dispatch Adapter">
          MAIL · {mailLabel}
        </Chip>
        <Chip tone="neutral" title="Active Reasoner / Model">
          MODEL · {activeModel}
        </Chip>

        <ButtonLink href="/audit" variant="secondary" size="sm">
          Audit Log
        </ButtonLink>

        <Button variant="secondary" size="sm" onClick={onOpenJudge}>
          Judge Mode
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onOpenCommandPalette}
          aria-label="Open command palette"
        >
          ⌘K
        </Button>

      </div>
    </header>
  );
}

