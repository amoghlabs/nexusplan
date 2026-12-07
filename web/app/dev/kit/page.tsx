"use client";

import React, { useState } from "react";
import {
  ALL_DOODLE_NAMES,
  ActPointerIcon,
  Button,
  ButtonLink,
  Chip,
  Doodle,
  HandRule,
  KIT_ICONS,
  Marker,
  Note,
  ObserveEyeIcon,
  PaperCard,
  ReasonSparkIcon,
  Stamp,
  Tag,
  VerifyCheckIcon,
} from "@/components/kit";

const CORE_SWATCHES = [
  { name: "--ink", hex: "#16213E", cls: "bg-ink text-paper" },
  { name: "--ink-2", hex: "#3B4A73", cls: "bg-ink-2 text-paper" },
  { name: "--paper", hex: "#FFFDF7", cls: "bg-paper text-ink" },
  { name: "--tomato", hex: "#FF4B3E", cls: "bg-tomato text-ink" },
  { name: "--sun", hex: "#FFC933", cls: "bg-sun text-ink" },
  { name: "--mint", hex: "#2EC4B6", cls: "bg-mint text-ink" },
  { name: "--pink", hex: "#FF8FB1", cls: "bg-pink text-ink" },
  { name: "--sky", hex: "#4CC9F0", cls: "bg-sky text-ink" },
  { name: "--violet", hex: "#6C4DFF", cls: "bg-violet text-paper" },
];

const GRAPH_TINTS = [
  { name: "Paper (default)", hex: "#FFFDF7", cls: "graph-paper text-ink" },
  { name: "Mint", hex: "#D6F5EC", cls: "graph-paper-mint text-ink" },
  { name: "Butter", hex: "#FFF0B0", cls: "graph-paper-butter text-ink" },
  { name: "Lilac", hex: "#E7E0FF", cls: "graph-paper-lilac text-ink" },
  { name: "Sky", hex: "#D3F0FB", cls: "graph-paper-sky text-ink" },
  { name: "Navy", hex: "#16213E", cls: "graph-paper-navy text-paper" },
];

export default function DevKitPage() {
  const [stampKey, setStampKey] = useState(0);

  return (
    <div className="min-h-screen">
      {/* Header Band (Lilac) */}
      <section className="graph-paper-lilac border-b-2 border-ink px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Tag variant="sun">R0 KIT · TEMPORARY PREVIEW</Tag>
              <Tag variant="pink">TRACK 06 — AI EVENT PLANNING AGENT</Tag>
              <Tag variant="paper">THEME: OPEN INNOVATION</Tag>
            </div>
            <h1 className="font-display text-4xl md:text-5xl leading-tight text-ink">
              Nexus{" "}
              <span className="inline-block bg-violet text-paper px-3 py-0.5 border-2 border-ink shadow-card -rotate-1">
                Plan
              </span>{" "}
              <Marker color="sun">Notebook Kit</Marker>
            </h1>
            <p className="text-ink-2 text-lg max-w-2xl">
              Every R0 design token, font family, graph-paper tint, tactile primitive, custom hand-drawn icon, and SVG doodle in one verification sheet.
            </p>
          </div>
          <ButtonLink href="/" variant="secondary" size="sm">
            Back to Landing
          </ButtonLink>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* 1. Palette & Graph Paper Tints */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-ink">1. Colour Tokens &amp; Graph Paper Tints</h2>
            <Note tone="tomato" arrow="left">step colours stay fixed</Note>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-3">
            {CORE_SWATCHES.map((s) => (
              <div
                key={s.name}
                className={`border-2 border-ink rounded-card shadow-card p-3 flex flex-col justify-between h-24 ${s.cls}`}
              >
                <span className="font-mono font-bold text-xs">{s.name}</span>
                <span className="font-mono text-[11px] opacity-90">{s.hex}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {GRAPH_TINTS.map((t) => (
              <div
                key={t.name}
                className={`border-2 border-ink rounded-card shadow-card p-4 h-28 flex flex-col justify-between ${t.cls}`}
              >
                <span className="font-mono font-bold text-xs uppercase">{t.name}</span>
                <span className="font-mono text-xs">{t.hex}</span>
              </div>
            ))}
          </div>
        </section>

        <HandRule />

        {/* 2. Typography */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl text-ink">2. Typography Scale</h2>
          <PaperCard tint="paper" tapes={[{ position: "top-right", color: "yellow" }]}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Tag variant="ink">YOUNG SERIF · HEADINGS &amp; BIG NUMERALS</Tag>
                <p className="font-display text-4xl leading-tight text-ink">
                  The plan is not the product. The adaptation is.
                </p>
                <p className="font-display text-5xl tabular-nums text-ink">
                  150 → 105 · ₹13,500
                </p>
              </div>
              <div className="space-y-3">
                <Tag variant="sky">CARLITO · UI COPY</Tag>
                <p className="font-sans text-base text-ink">
                  96 of 150 said yes. At 2:00 PM the RSVP window closed and the agent updated catering and budget automatically.
                </p>
                <Tag variant="mint">COURIER PRIME BOLD · TAGS &amp; LOGS</Tag>
                <p className="font-mono font-bold text-xs uppercase tracking-[0.08em] text-ink-2">
                  [14:00:02] OBSERVE -&gt; REASON -&gt; ACT -&gt; VERIFY (CHAIN VALID)
                </p>
                <Tag variant="pink">CAVEAT 700 · SCRIBBLED NOTES</Tag>
                <div>
                  <Note tone="tomato" arrow="up-left">the plan never moved!</Note>
                </div>
              </div>
            </div>
          </PaperCard>
        </section>

        <HandRule variant="dashed" />

        {/* 3. Cards, Tape, Buttons, Tags, Chips, Stamps, Markers */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl text-ink">3. Surfaces &amp; Controls</h2>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            <PaperCard
              tint="butter"
              tilt="left"
              tapes={[{ position: "top-center", color: "pink" }]}
            >
              <Tag variant="sun">TILTED STICKY + PINK TAPE</Tag>
              <h3 className="font-display text-xl mt-3">PaperCard Sticky</h3>
              <p className="text-sm text-ink-2 mt-1">
                2px ink border, 4px hard offset shadow, slight tilt, lifts 2px on hover.
              </p>
            </PaperCard>

            <PaperCard
              tint="paper"
              shadow="hero"
              tapes={[
                { position: "top-left", color: "yellow" },
                { position: "top-right", color: "blue" },
              ]}
            >
              <Tag variant="violet">HERO SHADOW · 6PX VIOLET</Tag>
              <h3 className="font-display text-xl mt-3">Event Control Card</h3>
              <p className="text-sm text-ink-2 mt-1">
                Dual masking tape corners and violet hero offset shadow.
              </p>
            </PaperCard>

            <PaperCard tint="navy" tapes={[{ position: "top-right", color: "yellow" }]}>
              <Tag variant="sun">NAVY SURFACE</Tag>
              <h3 className="font-display text-xl mt-3 text-paper">Dark Closing Slide</h3>
              <Note tone="sun" arrow="white" className="mt-2">
                sun note on navy ink
              </Note>
            </PaperCard>
          </div>

          {/* Pressable Buttons */}
          <PaperCard tint="paper">
            <div className="space-y-4">
              <div className="font-mono font-bold text-xs uppercase tracking-[0.08em] text-ink-2">
                Pressable Buttons (click &amp; hold to test physical press)
              </div>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary (Sun)</Button>
                <Button variant="secondary">Secondary (Paper)</Button>
                <Button variant="mint">Step Mint</Button>
                <Button variant="violet">Accent Violet</Button>
                <Button variant="danger">Danger (Tomato)</Button>
              </div>
            </div>
          </PaperCard>

          {/* Tags, Chips, Stamps, Markers */}
          <PaperCard tint="paper">
            <div className="space-y-5">
              <div>
                <div className="font-mono font-bold text-xs uppercase tracking-[0.08em] text-ink-2 mb-2">
                  Tags (Label-maker strips)
                </div>
                <div className="flex flex-wrap gap-2">
                  <Tag variant="ink">INK</Tag>
                  <Tag variant="sun">SUN</Tag>
                  <Tag variant="mint">MINT</Tag>
                  <Tag variant="pink">PINK</Tag>
                  <Tag variant="sky">SKY</Tag>
                  <Tag variant="violet">VIOLET</Tag>
                  <Tag variant="tomato">TOMATO</Tag>
                  <Tag variant="paper">PAPER</Tag>
                </div>
              </div>

              <div>
                <div className="font-mono font-bold text-xs uppercase tracking-[0.08em] text-ink-2 mb-2">
                  Step Chips (Fixed Semantics)
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  <Chip tone="observe"><ObserveEyeIcon size={14} /> 01 OBSERVE</Chip>
                  <Doodle name="arr_r_ink" className="w-7 h-4" />
                  <Chip tone="reason"><ReasonSparkIcon size={14} /> 02 REASON</Chip>
                  <Doodle name="arr_r_ink" className="w-7 h-4" />
                  <Chip tone="act"><ActPointerIcon size={14} /> 03 ACT</Chip>
                  <Doodle name="arr_r_ink" className="w-7 h-4" />
                  <Chip tone="verify"><VerifyCheckIcon size={14} /> 04 VERIFY</Chip>
                  <Chip tone="tomato">CONFLICT</Chip>
                  <Chip tone="violet">AGENT</Chip>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-mono font-bold text-xs uppercase tracking-[0.08em] text-ink-2 mb-2">
                    Stamps (Slam animation)
                  </div>
                  <div key={stampKey} className="flex flex-wrap gap-4 items-center py-1">
                    <Stamp tone="tomato" rotate={-3}>CHANGED</Stamp>
                    <Stamp tone="mint" rotate={2}>DONE · VERIFIED</Stamp>
                    <Stamp tone="sun" rotate={-1.5}>STABLE</Stamp>
                    <Stamp tone="sky" rotate={2.5}>SAVED ₹13,500</Stamp>
                    <Stamp tone="pink" rotate={-2}>DRAFTED</Stamp>
                  </div>
                </div>
                <Button size="sm" variant="secondary" onClick={() => setStampKey((k) => k + 1)}>
                  Replay Stamp Slam
                </Button>
              </div>

              <div>
                <div className="font-mono font-bold text-xs uppercase tracking-[0.08em] text-ink-2 mb-2">
                  Marker Highlights
                </div>
                <p className="font-display text-2xl leading-relaxed flex flex-wrap gap-x-3 gap-y-2">
                  <Marker color="sun">continuous replanning</Marker>
                  <Marker color="mint">96 confirmed</Marker>
                  <Marker color="pink">105 meals</Marker>
                  <Marker color="sky">read-back verified</Marker>
                  <Marker color="lilac">SHA-256 chained</Marker>
                </p>
              </div>
            </div>
          </PaperCard>
        </section>

        <HandRule />

        {/* 4. 12 Custom Hand-Drawn SVG Icons */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl text-ink">4. Custom Hand-Drawn Icons (12)</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {KIT_ICONS.map(({ name, Component }) => (
              <PaperCard key={name} padding="sm" className="flex flex-col items-center gap-2 text-center">
                <Component size={24} className="text-ink" />
                <span className="font-mono font-bold text-xs">{name}</span>
              </PaperCard>
            ))}
          </div>
        </section>

        <HandRule />

        {/* 5. SVG Doodle Kit */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl text-ink">
            5. Supplied Doodle Kit ({ALL_DOODLE_NAMES.length} SVGs)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {ALL_DOODLE_NAMES.map((name) => {
              const isWhiteAsset = name.includes("white") || name === "circ_ink_w" || name === "orbit";
              return (
                <PaperCard
                  key={name}
                  tint={isWhiteAsset ? "navy" : "paper"}
                  padding="sm"
                  className="flex flex-col items-center justify-between gap-2 min-h-[110px]"
                >
                  <div className="flex-1 flex items-center justify-center w-full">
                    <Doodle
                      name={name}
                      className={name === "orbit" ? "w-20 h-20 object-contain" : "max-w-full max-h-14 object-contain"}
                    />
                  </div>
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isWhiteAsset ? "text-paper" : "text-ink-2"
                    }`}
                  >
                    {name}
                  </span>
                </PaperCard>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
