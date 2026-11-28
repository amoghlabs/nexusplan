"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AlertTriangle } from "lucide-react";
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
import { DecisionData, DecisionInspector, VerificationData } from "@/components/app/DecisionInspector";
import { VendorsTable } from "@/components/app/VendorsTable";
import { OutboxPanel } from "@/components/app/OutboxPanel";
import { SimDock } from "@/components/app/SimDock";
import { JudgeOverlay } from "@/components/app/JudgeOverlay";
import { CommandPalette } from "@/components/app/CommandPalette";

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

  // Open Judge Mode automatically when navigated to /app?judge=1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("judge") === "1") {
      setIsJudgeOpen(true);
    }
  }, []);

  // Initial load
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
    } catch (err) {
      console.warn("Failed to load initial data", err);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Subscribe to SSE event stream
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

  // Keyboard shortcut for Command Palette (⌘K)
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

  // Compute metrics from snapshot
  const event = snapshot?.event;
  const confirmedCount = (snapshot?.rsvps || []).filter(
    (r) => r.status === "confirmed"
  ).reduce((acc, r) => acc + (r.guests || 1), 0);

  const plannedHeadcount = event?.planned_headcount || 150;
  const cateringQty = event?.catering_qty || 150;
  const foodBudget = event?.food_budget || 45000;
  const foodBudgetCeiling = event?.food_budget_ceiling || 45000;
  const venueCapacity = event?.venue_capacity || 200;
  const venueName = event?.venue_name || "Hall A";
  const eventStatus = event?.status || "stable";
  const vendors = snapshot?.vendors || [];

  return (
    <div className="min-h-screen p-6 max-w-7xl mx-auto flex flex-col gap-6 relative">
      {/* Offline Fallback Banner per SPEC §9 */}
      {health?.isOffline && (
        <div
          role="status"
          aria-live="polite"
          className="p-3 rounded-sm bg-reason-bg border border-reason/40 text-reason text-xs font-mono flex items-center justify-between"
        >
          <span className="font-semibold inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Backend offline — showing a recorded run.</span>
          </span>
          <span className="text-[11px] text-text-4">Recorded sandbox session (2:00 PM cutoff)</span>
        </div>
      )}

      {/* Top Bar */}
      <TopBar
        eventName={event?.name || "Neural Nexus Meet-Up"}
        health={health}
        onOpenJudge={() => setIsJudgeOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* KPI Row */}
      <KpiRow
        confirmedRsvps={snapshot ? confirmedCount : 0}
        plannedHeadcount={plannedHeadcount}
        cateringQty={cateringQty}
        foodBudget={foodBudget}
        foodBudgetCeiling={foodBudgetCeiling}
        venueCapacity={venueCapacity}
        venueName={venueName}
      />

      {/* Primary 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: LoopDial + PlanBoard */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <LoopDial
            currentPhase={currentPhase}
            phaseTimings={phaseTimings}
            status={loopStatus}
          />
          <PlanBoard
            initialQty={plannedHeadcount}
            currentQty={cateringQty}
            initialBudget={foodBudgetCeiling}
            currentBudget={foodBudget}
            eventStatus={eventStatus}
          />
        </div>

        {/* Right Column: ActivityFeed + DecisionInspector */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <ActivityFeed events={events} />
          <DecisionInspector
            decision={latestDecision}
            verification={latestVerification}
          />
        </div>
      </div>

      {/* Secondary Row: Vendors Table */}
      <VendorsTable vendors={vendors} onVendorUpdated={loadData} />

      {/* Tertiary Row: Email Outbox */}
      <OutboxPanel outbox={outbox} />

      {/* SimDock Control Panel */}
      <SimDock onActionComplete={loadData} />

      {/* Judge Mode Overlay */}
      <JudgeOverlay
        isOpen={isJudgeOpen}
        onClose={() => setIsJudgeOpen(false)}
        onRunReplay={async () => {
          await simReplay2pm();
          loadData();
        }}
      />

      {/* ⌘K Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onToggleJudge={() => setIsJudgeOpen((prev) => !prev)}
      />
    </div>
  );
}
