# DESIGN.md — NexusPlan visual system

Feel: a mission-control console that was clearly made by humans. Dark, precise, a little playful. The deck's charcoal canvas, four phase colours, outlined cards and letter-spaced eyebrows carry over 1:1. Hand-made accents keep it from reading as template output.

## 1. Tokens (single source: `web/styles/tokens.css`, mirrored in `tailwind.config`)
```
--bg-0:#0B0D12  /* page */          --bg-1:#0F141C  /* section band */
--bg-2:#111620  /* card */          --bg-3:#151B26  /* raised/hover */   --bg-4:#121722 /* inset */
--line-1:#253040 /* hairline */     --line-2:#273143 /* card border */   --line-3:#2A3445 /* strong */
--text-1:#F7F8FB --text-2:#DDE2EC --text-3:#8D96A8 --text-4:#7F8798
--observe:#35E0D1  --reason:#FFB15A  --act:#F26CFF  --verify:#63E6BE  --danger:#FF6B6B
--observe-bg:#13231F --reason-bg:#2A2014 --act-bg:#28172A --verify-bg:#17261F  --act-bg-2:#3A2940
--radius-card:18px --radius-pill:999px --radius-sm:10px
--ring-observe:0 0 0 1px var(--observe),0 0 32px -6px color-mix(in srgb,var(--observe) 45%,transparent)  (same for reason/act/verify)
```
Phase colour mapping is a hard rule: OBSERVE teal · REASON amber · ACT magenta · VERIFY mint. Danger red only for broken links, failures, conflicts. Status chips: STABLE (verify-bg/verify), CHANGED (reason-bg/reason), DONE (act-bg/act for "sent", verify-bg/verify for "logged"), CONFLICT (danger).
Contrast: all body text ≥ 4.5:1 (muted `--text-3` on `--bg-0` is ≈ 6.9:1 — keep it). Never put `--text-3` on `--bg-3`+ for small text.

### Active product palette

The currently shipped site uses the notebook-derived palette below. Keep these hues when restyling routes; the dark Command Center uses the same colors on `--console-*` surfaces from `web/styles/tokens.css`.

```
--ink:#16213E  --ink-2:#24335A  --paper:#FFFDF7
--tomato:#FF4B3E  --sun:#FFC933  --mint:#2EC4B6
--pink:#FF8FB1  --sky:#4CC9F0  --violet:#6C4DFF
```

Command Center surfaces use `--console-bg`, `--console-surface`, `--console-surface-raised`, `--console-line`, and `--console-muted`; phase accents remain Observe=mint, Reason=sun, Act=pink, Verify=sky. Panels use the tokenized `--console-radius` and `--console-shadow` values. Avoid adding new decorative hues.

## 2. Type (next/font/google)
- Display: **Bricolage Grotesque** 700/800 (headlines, big numbers) · Body/UI: **Instrument Sans** 400/500/600 · Mono: **JetBrains Mono** 400/500 (timestamps, JSON, cell refs). Fallback stack ends in system-ui (the deck uses Aptos).
- Scale (clamp): hero `clamp(56px,9vw,112px)/0.95 -0.02em` · h2 `clamp(34px,5vw,60px)/1.02` · h3 24/1.2 · body 16/1.6 · small 13/1.5 · big stat `clamp(56px,7vw,88px)` display 800.
- Eyebrow: 12px, 700, uppercase, tracking .18em, colour `--observe` (e.g. `01 / THE PROBLEM`). Table headers use the same style in `--text-3`.
- Numbers: `font-variant-numeric: tabular-nums` on every counter/timestamp. Animated counters tween, never jump.

## 3. Layout & surfaces
- Container max 1200px, 24px gutters (16px < 480px). Section spacing 112px desktop / 72px mobile. 12-col grid in /app, 1 col < 900px.
- Card: `--bg-2`, 1px `--line-2`, radius 18, padding 24–32. Phase cards use an outlined 1px accent border (deck slides 3/4/8), optional faint accent glow when active. No heavy drop shadows; depth = border + subtle inner highlight.
- Background: `--bg-0` with (a) a faint dot-grid (2 rows × 7 dots echo from slide 1, extended as a masked grid, 6% opacity), (b) one large thin teal arc top-right (slide 1), (c) 3–4% SVG grain overlay (`feTurbulence`, `mix-blend-mode: overlay`). Bottom footer strip = deck strip (`--bg-1`, 11px mono, uppercase).
- Icons: custom inline SVG, 1.5px stroke, square caps — drawn in-house (orbit mark, hex node, check, arrow, sheet, mail, pin, shield). No emoji, no icon-font look-alikes.

## 4. Signature components
1. **OrbitMark / OrbitLoop** — SVG. Landing §02: slide-3 layout (disc "NEXUS PLAN" ringed by 4 outlined nodes, teal arc). Closing: slide-9 orbit (4 concentric rings teal/amber/magenta/magenta-small, white core, 4 dots — mint, amber, teal, magenta — orbiting at different speeds). App `LoopDial`: same rings; the active phase node glows (`--ring-*`), a dot travels along the ring to it; done = check, failed = danger. Real timing (ms) shown under each node.
2. **EventControlCard** (slide 1) — label, title with hairline, RSVP counter + "/ 150 planned", Budget in amber display, activity feed with coloured dots + mono timestamps.
3. **DiffRow / PlanBoard** (slide 5) — label · `old → new` · status chip. On change: old value strikes through, new value types in (200ms), chip flips `STABLE→CHANGED`. Savings ticker counts up to `₹13,500` with a `--verify` underline.
4. **Provenance popover** — hover/focus any live number: mono card `Source Event!B12 · read 14:03:11 · Open in Sheet ↗`.
5. **FeedItem** — `HH:mm:ss` mono · coloured phase dot · sentence · optional `+12ms` real duration · expandable JSON.
6. **ConstraintGrid** — C1–C9 chips ✓/✗ with one-line explanations.
7. **ComparisonMatrix** (slide 7) — rows as 56px-tall bands (alternating `--bg-2`/transparent), ✓ in `--verify` draws in with stroke-dashoffset; NEXUSPLAN column outlined in teal.
8. **SimDock** — bottom-right collapsible control dock (keyboard: `S`). **JudgeOverlay** — top-center stepper `1 Problem → 2 Trigger → 3 Loop → 4 Result → 5 Audit`, ←/→ keys, ESC closes.
9. **CommandPalette** (`⌘/Ctrl+K`) — actions: run replay, close window, open sheet, toggle judge mode, go to routes.

## 5. Hand-made accents (use sparingly — max 4 on the landing page)
Squiggle underline (hand-drawn SVG path, animated `stroke-dashoffset`) under "change" in the tagline · a loose hand-circled "96" on the problem card · slightly imperfect arrow connectors between the four boxes · a tiny "← this is the part judges remember" handwritten-style note (SVG path text, not a script font) beside §04. Rotation ≤ 1.5°, never on interactive controls.

## 6. Motion
- Easing `cubic-bezier(.2,.8,.2,1)`; durations: micro 150ms · card 300ms · section reveal 600ms · counter tween 900ms. Reveal once on scroll (`IntersectionObserver`), stagger 60ms.
- `prefers-reduced-motion: reduce` → no parallax/orbits/typing; show end states instantly; keep colour/state changes.
- Phase highlight must follow REAL backend events. A 450ms minimum highlight dwell is allowed for legibility (animation only — logs always show true durations).

## 7. Responsive & a11y
Breakpoints 480 / 768 / 1024 / 1440. At < 900px: orbit shrinks, tables become stacked cards, SimDock becomes bottom sheet. Targets ≥ 44px. Visible focus ring (2px `--observe`, offset 2). Semantic landmarks, `aria-live="polite"` on the feed, state never conveyed by colour alone (icon + text on chips). Lighthouse: landing perf ≥ 90, a11y ≥ 95, best-practices ≥ 95.

## 8. Anti-slop checklist (reject the build if any is true)
Generic purple/blue gradient hero · centred "Welcome to the future of…" copy · three identical icon-cards in a row with stock icons · emoji bullets · lorem/placeholder text · default shadcn/Material look · unthemed scrollbars · inconsistent radii · more than one accent colour used decoratively outside the phase mapping · layout shifts on counter updates · any console error.

## 9. Visual verification (once per phase)
Open the page in the built-in browser at 390, 768, 1440; capture screenshots; fix overflow, overlap, contrast, and the slide-5 title-wrap trap (headlines must never collide with the sub-line below — give headings explicit `margin-bottom` and test at 390px).
