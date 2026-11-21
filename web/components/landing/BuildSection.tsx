"use client";

import React, { useEffect, useState } from "react";
import { fetchHealth, HealthResponse } from "../../lib/api";

export function BuildSection() {
  const [health, setHealth] = useState<HealthResponse | null>(null);

  useEffect(() => {
    fetchHealth()
      .then((data) => setHealth(data))
      .catch(() => {
        // Graceful fallback when API is not running locally
        setHealth({
          status: "ok",
          data_mode: "sandbox",
          mail_mode: "draft",
          model: "openai/gpt-oss-120b",
          integrations: {
            sheets: "sandbox",
            gmail: "sandbox",
            places: "sandbox",
            groq: "fallback",
          },
        });
      });
  }, []);

  const boxes = [
    {
      title: "REASONING",
      tech: "Groq API / LLM",
      detail: "Decision JSON + constraint checks",
      color: "text-reason",
      bg: "bg-reason-bg",
      border: "border-reason/40",
    },
    {
      title: "ORCHESTRATION",
      tech: "Python service",
      detail: "Agent loop + tool calling + action log",
      color: "text-observe",
      bg: "bg-observe-bg",
      border: "border-observe/40",
    },
    {
      title: "STATE",
      tech: "Google Sheets / Forms",
      detail: "Live RSVPs, budget, vendors, event status",
      color: "text-verify",
      bg: "bg-verify-bg",
      border: "border-verify/40",
    },
    {
      title: "TOOLS",
      tech: "Google Places • Gmail API",
      detail: "Venue/vendor search • operational email",
      color: "text-act",
      bg: "bg-act-bg",
      border: "border-act/40",
    },
  ];

  return (
    <section id="build" className="py-16 md:py-28 border-t border-line-1 bg-bg-1/40 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="text-xs font-mono font-bold text-observe uppercase tracking-[0.18em] mb-3">
            05 / BUILD
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-text-1 tracking-tight mb-4">
            A practical stack for a working demo.
          </h2>
          <p className="text-base sm:text-lg text-text-3 max-w-2xl font-sans mb-6">
            Every box exists for one reason: to let the agent observe, reason, act and verify.
          </p>

          {/* Live Health Chips */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-text-4 text-[11px] uppercase mr-1">Status:</span>
            <span className="px-2.5 py-1 rounded-pill bg-bg-2 border border-line-2 text-text-2 flex items-center gap-1.5">
              <span>Sheets</span>
              <span className="w-1.5 h-1.5 rounded-full bg-verify" />
              <span className="text-text-4">{health?.integrations.sheets || "sandbox"}</span>
            </span>
            <span className="px-2.5 py-1 rounded-pill bg-bg-2 border border-line-2 text-text-2 flex items-center gap-1.5">
              <span>Gmail</span>
              <span className="w-1.5 h-1.5 rounded-full bg-verify" />
              <span className="text-text-4">{health?.integrations.gmail || "sandbox"}</span>
            </span>
            <span className="px-2.5 py-1 rounded-pill bg-bg-2 border border-line-2 text-text-2 flex items-center gap-1.5">
              <span>Places</span>
              <span className="w-1.5 h-1.5 rounded-full bg-verify" />
              <span className="text-text-4">{health?.integrations.places || "sandbox"}</span>
            </span>
            <span className="px-2.5 py-1 rounded-pill bg-bg-2 border border-line-2 text-text-2 flex items-center gap-1.5">
              <span>LLM</span>
              <span className="w-1.5 h-1.5 rounded-full bg-reason" />
              <span className="text-reason font-semibold">{health?.model || "openai/gpt-oss-120b"}</span>
            </span>
          </div>
        </div>

        {/* 4 Architectural Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {boxes.map((box, idx) => (
            <div
              key={idx}
              className={`rounded-card border ${box.border} ${box.bg} p-6 md:p-8 flex flex-col justify-between shadow-lg`}
            >
              <div>
                <div className="text-[11px] font-mono font-bold tracking-widest uppercase mb-3 text-text-4">
                  {box.title}
                </div>
                <div className={`text-xl font-display font-extrabold ${box.color} mb-2`}>
                  {box.tech}
                </div>
                <div className="text-text-2 text-sm font-sans leading-relaxed">
                  {box.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Why this is demo-friendly */}
        <div className="rounded-card border border-line-2 bg-bg-2 p-6 md:p-8 mb-6">
          <div className="text-xs font-mono font-bold text-text-3 uppercase tracking-[0.18em] mb-4">
            WHY THIS IS DEMO-FRIENDLY
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
            <div className="p-3 rounded bg-bg-1 border border-line-1">
              <span className="font-bold text-text-1 block mb-1">Places</span>
              <span className="text-text-3">India has free monthly caps for many Essentials SKUs.</span>
            </div>
            <div className="p-3 rounded bg-bg-1 border border-line-1">
              <span className="font-bold text-text-1 block mb-1">Sheets</span>
              <span className="text-text-3">Standard API use is currently available at no additional cost within quota.</span>
            </div>
            <div className="p-3 rounded bg-bg-1 border border-line-1">
              <span className="font-bold text-text-1 block mb-1">Gmail</span>
              <span className="text-text-3">Standard API use is currently available at no additional cost within quota.</span>
            </div>
            <div className="p-3 rounded bg-bg-1 border border-line-1">
              <span className="font-bold text-text-1 block mb-1">Groq</span>
              <span className="text-text-3">Free-plan rate limits are available for supported models.</span>
            </div>
          </div>
        </div>

        {/* Footnote */}
        <div className="text-xs font-mono text-text-4 leading-relaxed">
          Footnote: API facts verified against Google Developers and Groq documentation, Aug 2026. Google Cloud billing must be enabled for Places API; free usage caps depend on SKU/region.
        </div>
      </div>
    </section>
  );
}

