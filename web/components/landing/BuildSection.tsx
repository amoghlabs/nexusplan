"use client";

import React, { useEffect, useState } from "react";
import { fetchHealth, HealthResponse } from "../../lib/api";
import { Chip, Marker, PaperCard, Tag } from "../kit";
import {
  ActPointerIcon,
  ObserveEyeIcon,
  ReasonSparkIcon,
  VerifyCheckIcon,
} from "../kit/Icons";

const STACK_LAYERS = [
  {
    layer: "REASONING",
    tech: "Groq API / LLM",
    summary: "Decision JSON + constraint checks",
    job: "Evaluates C1–C9 policy bounds via dynamic model discovery with automatic retry + deterministic fallback.",
    tagVariant: "sun" as const,
    offsetClass: "lg:ml-0",
    Icon: ReasonSparkIcon,
  },
  {
    layer: "ORCHESTRATION",
    tech: "Python service",
    summary: "Agent loop + tool calling + action log",
    job: "Single-flight async loop (Observe → Reason → Act → Verify), SSE telemetry bus, and SHA-256 audit sealing.",
    tagVariant: "mint" as const,
    offsetClass: "lg:ml-6",
    Icon: ObserveEyeIcon,
  },
  {
    layer: "STATE",
    tech: "Google Sheets / Forms",
    summary: "Live RSVPs, budget, vendors, event status",
    job: "Shared 5-tab sheet as source of truth with read-back cell verification and sandbox parity.",
    tagVariant: "sky" as const,
    offsetClass: "lg:ml-3",
    Icon: VerifyCheckIcon,
  },
  {
    layer: "TOOLS",
    tech: "Google Places • Gmail API",
    summary: "Venue search • drafted emails",
    job: "24h-cached venue alternatives and allowlisted vendor/organizer email drafts (live sending disabled in sandbox).",
    tagVariant: "pink" as const,
    offsetClass: "lg:ml-9",
    Icon: ActPointerIcon,
  },
];

const DEMO_STICKIES = [
  {
    service: "Places",
    tagVariant: "pink" as const,
    tilt: "left" as const,
    note: "India has free monthly caps for many Essentials SKUs.",
  },
  {
    service: "Sheets",
    tagVariant: "mint" as const,
    tilt: "right" as const,
    note: "Standard API use is available within free tier quotas.",
  },
  {
    service: "Gmail",
    tagVariant: "sky" as const,
    tilt: "left" as const,
    note: "Standard draft compose is available within free tier quotas.",
  },
  {
    service: "Groq",
    tagVariant: "sun" as const,
    tilt: "right" as const,
    note: "Free-plan rate limits work for supported models, with deterministic fallback.",
  },
];

export function BuildSection() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [hoveredLayer, setHoveredLayer] = useState<string | null>(null);

  useEffect(() => {
    fetchHealth()
      .then((data) => setHealth(data))
      .catch(() => {
        setHealth({
          status: "ok",
          data_mode: "sandbox",
          mail_mode: "draft",
          model: "fallback-rules",
          integrations: {
            sheets: "sandbox",
            gmail: "sandbox",
            places: "sandbox",
            groq: "fallback",
          },
        });
      });
  }, []);

  return (
    <section id="build" className="bg-sky border-b-2 border-ink py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Solid Paper Header Card */}
        <PaperCard tint="paper" padding="md" className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <Tag variant="ink" className="mb-3">
                04 / BUILD
              </Tag>
              <h2 className="font-display text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
                A <Marker color="sun">practical stack</Marker> for a working demo.
              </h2>
              <p className="text-[1.125rem] text-ink max-w-2xl font-sans mt-3 leading-relaxed">
                Every box exists for one reason: to let the agent observe, reason, act and verify.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Chip tone="observe">Sheets · {health?.integrations.sheets || "sandbox"}</Chip>
              <Chip tone="act">Gmail · {health?.integrations.gmail || "sandbox"}</Chip>
              <Chip tone="verify">Places · {health?.integrations.places || "sandbox"}</Chip>
              <Chip tone="reason">REASONER · {health?.model || "checking"}</Chip>
            </div>
          </div>
        </PaperCard>

        {/* 4 Slightly Offset Stacked Paper Sheets */}
        <div className="space-y-4 mb-12 max-w-4xl">
          {STACK_LAYERS.map((item) => {
            const Icon = item.Icon;
            const isHovered = hoveredLayer === item.layer;
            return (
              <div
                key={item.layer}
                onMouseEnter={() => setHoveredLayer(item.layer)}
                onMouseLeave={() => setHoveredLayer(null)}
                className={`transition-transform duration-150 hover:-translate-y-1.5 ${item.offsetClass}`}
              >
                <PaperCard tint="paper" padding="md">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <Tag variant={item.tagVariant}>
                        <Icon size={15} />
                        <span>{item.layer}</span>
                      </Tag>
                      <h3 className="font-display text-2xl text-ink">{item.tech}</h3>
                    </div>
                    <span className="font-sans font-bold text-[1rem] text-ink-2">
                      {item.summary}
                    </span>
                  </div>
                  <p
                    className={`font-sans text-[1.125rem] text-ink mt-3 pt-3 border-t-2 border-dashed border-ink-2/40 leading-relaxed ${
                      isHovered ? "font-bold" : ""
                    }`}
                  >
                    {item.job}
                  </p>
                </PaperCard>
              </div>
            );
          })}
        </div>

        {/* Demo-Friendly Notes as Paper Cards with Service Tags */}
        <div className="mb-6">
          <div className="mb-4">
            <Tag variant="ink">WHY THIS IS DEMO-FRIENDLY</Tag>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEMO_STICKIES.map((sticky) => (
              <PaperCard
                key={sticky.service}
                tint="paper"
                tilt={sticky.tilt}
                padding="md"
                tapes={[{ position: "top-center", color: "yellow" }]}
              >
                <Tag variant={sticky.tagVariant} className="mb-3">
                  {sticky.service}
                </Tag>
                <p className="font-sans text-[1.125rem] text-ink leading-relaxed">{sticky.note}</p>
              </PaperCard>
            ))}
          </div>
        </div>

        <PaperCard tint="paper" padding="sm">
          <p className="font-sans text-[1rem] text-ink">
            <strong>API note:</strong> Free-tier limits depend on Google Cloud SKU and Groq plan quotas; sandbox mode works offline with zero keys.
          </p>
        </PaperCard>
      </div>
    </section>
  );
}
