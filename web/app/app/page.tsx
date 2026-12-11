"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  EventSnapshot,
  HealthResponse,
  OutboxItem,
  fetchEvent,
  fetchHealth,
  fetchOutbox,
  simReplay2pm,
} from "@/lib/api";
import { SSEMessage, subscribeToEventStream } from "@/lib/sse";
import { TopBar } from "@/components/app/TopBar";
import { KpiRow } from "@/components/app/KpiRow";
import { LoopDial, PhaseType } from "@/components/app/LoopDial";
import { PlanBoard } from "@/components/app/PlanBoard";
import { ActivityFeed } from "@/components/app/ActivityFeed";
import {
  DecisionData,
  DecisionInspector,
  VerificationData,
} from "@/components/app/DecisionInspector";
import { VendorsTable } from "@/components/app/VendorsTable";
import { OutboxPanel } from "@/components/app/OutboxPanel";
import { SimDock } from "@/components/app/SimDock";
import { SimulationPreview } from "@/components/app/SimDock";
import { JudgeOverlay } from "@/components/app/JudgeOverlay";
import { CommandPalette } from "@/components/app/CommandPalette";
import { Button, Chip, PaperCard, Tag } from "@/components/kit";
import { AlertIcon } from "@/components/kit/Icons";

export default function CommandCenterPage() {
  const [snapshot, setSnapshot] = useState<EventSnapshot | null>(null);
  const [health, setHealth] = useState<(HealthResponse & { isOffline?: boolean }) | null>(null);
  const [outbox, setOutbox] = useState<OutboxItem[]>([]);
  const [events, setEvents] = useState<SSEMessage[]>([]);
  const [currentPhase, setCurrentPhase] = useState<PhaseType>("idle");
  const [phaseTimings, setPhaseTimings] = useState<Record<string, number>>({});
  const [loopStatus, setLoopStatus] = useState<"idle" | "running" | "done" | "failed">("idle");
  const [latestDecision, setLatestDecision] = useState<DecisionData | null>(null);
  const [latestVerification, setLatestVerification] = useState<VerificationData | null>(null);
  const [isJudgeOpen, setIsJudgeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoRunning, setIsDemoRunning] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [simulationPreview, setSimulationPreview] = useState<SimulationPreview | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("judge") === "1") {
      const frame = window.requestAnimationFrame(() => setIsJudgeOpen(true));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const loadData = useCallback(async () => {
    try {
      const [evData, hData, obData] = await Promise.allSettled([
        fetchEvent(),
        fetchHealth(),
        fetchOutbox(),
      ]);

      if (evData.status === "fulfilled") setSnapshot(evData.value);
      if (hData.status === "fulfilled") setHealth(hData.value);
      if (obData.status === "fulfilled") setOutbox(obData.value.outbox || []);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    const unsubscribe = subscribeToEventStream((msg) => {
      setEvents((prev) => [msg, ...prev.slice(0, 49)]);

      if (msg.type === "loop.started") {
        setLoopStatus("running");
        setPhaseTimings({});
      } else if (msg.type === "loop.phase") {
        const p = msg.payload.phase as PhaseType;
        if (p) setCurrentPhase(p);
        if (msg.payload.ms) {
          setPhaseTimings((prev) => ({
            ...prev,
            [String(msg.payload.phase)]: Number(msg.payload.ms),
          }));
        }
      } else if (msg.type === "decision.ready") {
        setLatestDecision(msg.payload as DecisionData);
      } else if (msg.type === "verify.result") {
        setLatestVerification(msg.payload as VerificationData);
      } else if (msg.type === "loop.finished") {
        setLoopStatus("done");
        setCurrentPhase("idle");
        loadData();
      } else if (msg.type === "state.updated" || msg.type === "rsvp.added") {
        loadData();
      }
    });

    return () => unsubscribe();
  }, [loadData]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleRunDemo = async () => {
    try {
      setIsDemoRunning(true);
      setActionError(null);
      await simReplay2pm();
      setSimulationPreview(null);
      await loadData();
    } catch {
      setActionError(
        "Could not run the demo. Showing the latest available recorded state."
      );
    } finally {
      setIsDemoRunning(false);
    }
  };

  const event = snapshot?.event;
  const isSandbox = health?.data_mode === "sandbox";
  const confirmedCount = (snapshot?.rsvps || [])
    .filter((r) => r.status === "confirmed")
    .reduce((acc, r) => acc + (r.guests || 1), 0);

  const plannedHeadcount = event?.planned_headcount || 150;
  const cateringQty = event?.catering_qty || 150;
  const foodBudget = event?.food_budget || 45000;
  const foodBudgetCeiling = event?.food_budget_ceiling || 45000;
  const venueCapacity = event?.venue_capacity || 200;
  const venueName = event?.venue_name || "Hall A";
  const eventStatus = event?.status || "stable";
  const vendors = snapshot?.vendors || [];

  return (
    <div className="command-center min-h-screen bg-paper py-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-6 relative">
      {/* Mode label + offline recorded fallback */}
      <div className="flex flex-col gap-2">
        <PaperCard tint="butter" padding="sm">
            <div className="cc-banner-content flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 font-sans text-[1rem] font-bold text-ink">
              <Tag variant={health === null ? "paper" : isSandbox ? "sun" : "tomato"}>
                {health === null ? "CHECKING MODE" : health.isOffline ? "RECORDED SANDBOX" : isSandbox ? "SANDBOX DEMO" : "LIVE EVENT DATA"}
              </Tag>
              <span>
                {health === null
                  ? "Checking the data and email modes…"
                  : isSandbox
                    ? "Sample data only. Email drafts are captured and never sent."
                    : health.mail_mode === "send"
                      ? "Email sending is enabled for allowlisted recipients."
                      : "Live event data. Email remains in draft mode."}
              </span>
            </div>
            {isSandbox && (
              <Button variant="primary" size="sm" onClick={handleRunDemo} disabled={isDemoRunning}>
                {isDemoRunning ? "Running 2:00 PM demo…" : "Run the demo"}
              </Button>
            )}
          </div>
        </PaperCard>

        {health?.isOffline && (
          <div
            role="status"
            aria-live="polite"
            className="cc-offline-banner p-3.5 rounded-card bg-paper border-2 border-ink shadow-[3px_3px_0_var(--ink)] text-ink text-[1rem] font-sans flex flex-wrap items-center justify-between gap-2"
          >
            <span className="font-bold inline-flex items-center gap-2">
              <AlertIcon size={18} className="shrink-0" />
              <span>Backend offline — showing a recorded run.</span>
            </span>
            <Tag variant="pink">Recorded fallback</Tag>
          </div>
        )}

        {actionError && (
          <div
            role="alert"
            className="cc-action-error p-3.5 rounded-card bg-tint-butter border-2 border-ink font-sans text-[1rem] font-bold text-ink"
          >
            {actionError}
          </div>
        )}
      </div>

      {/* Top Bar */}
      <TopBar
        eventName={event?.name || "Campus Meet-Up"}
        health={health}
        onOpenJudge={() => setIsJudgeOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* One-line Step Legend */}
      <PaperCard tint="paper" padding="sm" className="cc-step-legend">
        <div className="flex flex-wrap items-center gap-3 font-sans text-[1rem] text-ink">
          <Tag variant="ink">STEP LEGEND</Tag>
          <Chip tone="observe">Observe = read state</Chip>
          <Chip tone="reason">Reason = check C1–C9</Chip>
          <Chip tone="act">Act = update &amp; draft</Chip>
          <Chip tone="verify">Verify = read back &amp; chain</Chip>
        </div>
      </PaperCard>

      {/* KPI Row */}
      {isLoading ? (
        <PaperCard tint="paper" padding="md">
          <p className="font-sans text-[1.125rem] text-ink-2">
            Loading event metrics and vendor state…
          </p>
        </PaperCard>
      ) : (
        <KpiRow
          confirmedRsvps={snapshot ? confirmedCount : 0}
          plannedHeadcount={plannedHeadcount}
          cateringQty={cateringQty}
          foodBudget={foodBudget}
          foodBudgetCeiling={foodBudgetCeiling}
          venueCapacity={venueCapacity}
          venueName={venueName}
        />
      )}

      {/* Primary 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <LoopDial currentPhase={currentPhase} phaseTimings={phaseTimings} status={loopStatus} />
          <PlanBoard
            initialQty={plannedHeadcount}
            currentQty={cateringQty}
            initialBudget={foodBudgetCeiling}
            currentBudget={foodBudget}
            eventStatus={eventStatus}
            preview={simulationPreview}
            isOffline={health?.isOffline ?? false}
          />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <ActivityFeed events={events} />
          <DecisionInspector decision={latestDecision} verification={latestVerification} />
        </div>
      </div>

      {/* Vendors Table */}
      <VendorsTable
        vendors={vendors}
        onVendorUpdated={loadData}
        isLoading={isLoading}
        isSandbox={isSandbox}
      />

      {/* Email Outbox */}
      <OutboxPanel
        outbox={outbox}
        dataMode={health?.data_mode ?? "live"}
        mailMode={health?.mail_mode ?? "draft"}
      />

      {/* SimDock */}
      {isSandbox && (
        <SimDock
          onActionComplete={() => {
            setSimulationPreview(null);
            void loadData();
          }}
          onPreviewChange={setSimulationPreview}
        />
      )}

      {/* Judge Mode Overlay */}
      <JudgeOverlay
        isOpen={isJudgeOpen}
        onClose={() => setIsJudgeOpen(false)}
        onRunReplay={handleRunDemo}
        canReplay={isSandbox}
      />

      {/* ⌘K Command Palette */}
      {isCommandPaletteOpen && <CommandPalette
        onClose={() => setIsCommandPaletteOpen(false)}
        onToggleJudge={() => setIsJudgeOpen((prev) => !prev)}
        isSandbox={isSandbox}
      />}
    </div>
  );
}

