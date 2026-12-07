# NexusPlan — UI Redesign Brief (docs/REDESIGN.md)

Read this whole file before touching code. This is a **UI-layer redesign of the shipped build**, not a rebuild.
The visual reference is our finished presentation (hand-made notebook look: graph paper, taped cards, marker highlights, hard shadows, handwritten notes). The site must look like the same team made both.

---

## 0. Goal and non-negotiables

**Goal:** the site currently reads as AI-generated. Make it feel like a real product made by people with taste: warm, tactile, vibrant, a little playful, and genuinely interactive. Hand-made means *crafted and intentional*, never sloppy or broken.

**Do NOT change:**
- Anything in `api/`, `shared/golden.json`, the policy/constraint engine, SSE bus, audit chain, or test expectations.
- Golden numbers: 150 planned → 96 RSVPs → catering 150 → 105, food budget ₹45,000 → ₹31,500, saving ₹13,500.
- Routes, API calls, SSE wiring, `data-testid`s, aria-labels, keyboard shortcuts (`⌘K`, `S`, `?judge=1`).
- All existing tests must still pass (88 backend, 15 web). Typecheck, lint and `next build` stay at exit 0.

**Credits / branding:** product name **NexusPlan**. Credit line: "Amogh Mani Tripathi · Arnav Mukharji". Badges: "Track 06 — AI Event Planning Agent" and "Theme: Open Innovation". Remove every occurrence of "Neural Nexus" and "Ascendant Agents" from UI copy, metadata, OG image, README (grep for both).

---

## 1. AI-slop tells to delete (search the codebase for each)

- Dark "mission control" look, neon glows, glassmorphism/backdrop-blur, gradient borders, gradient text, purple-to-blue gradient heroes.
- Same `rounded-2xl` radius on everything; soft blurry drop shadows; 1px low-contrast borders.
- Uniform 3-column icon-in-a-circle feature grids; every section centred with the same padding.
- Default `lucide-react` icon look everywhere; any emoji used as an icon.
- Stat strips with decorative sparklines that don't mean anything.
- Corporate buzzwords in copy ("seamless", "supercharge", "unlock", "leverage", "empower"), em-dash-heavy sentences, lorem-like filler, "AI-powered" badges.
- Perfect symmetry. Real products have rhythm: vary column counts, alignment, card sizes and section backgrounds.

---

## 2. Visual system

### 2.1 Colour tokens (replace the current palette in `web/styles/tokens.css` and mirror in `web/tailwind.config.ts`)

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#16213E` | text, borders, shadows, dark surfaces |
| `--ink-2` | `#3B4A73` | secondary text, captions |
| `--paper` | `#FFFDF7` | cards, default page |
| `--tomato` | `#FF4B3E` | strike-throughs, "changed", handwritten notes (graphics only) |
| `--sun` | `#FFC933` | highlights, REASON step, primary buttons |
| `--mint` | `#2EC4B6` | OBSERVE step, success, DONE |
| `--pink` | `#FF8FB1` | ACT step |
| `--sky` | `#4CC9F0` | VERIFY step |
| `--violet` | `#6C4DFF` | accent text, links, focus rings, hero block |

- **Step colours are fixed everywhere**: Observe = mint, Reason = sun, Act = pink, Verify = sky (LoopDial, feed dots, chips, KPI cards, audit filters).
- **Section / page tints** (each with a graph-paper grid): paper `#FFFDF7` (grid `#DCE6F2`, major `#BFD3EA`), mint `#D6F5EC`, butter `#FFF0B0`, lilac `#E7E0FF`, sky `#D3F0FB`, navy `#16213E` (grid `#3C5484`, major `#4E6AA0`).
- **Contrast:** use violet or ink for accent *text*. Tomato is for lines, strokes and stamps only. All body text must pass WCAG AA.

### 2.2 Typography (load via `next/font/google`, replacing Bricolage / Instrument Sans / JetBrains Mono)

- **Headings:** `Young Serif` (fallback Bookman Old Style, Georgia). Big, bold, tight leading.
- **Body / UI:** `Carlito` (Calibri-metric; fallback Calibri, system-ui).
- **Labels, timestamps, tags, log lines:** `Courier Prime` bold, uppercase labels with ~0.08em tracking.
- **Handwritten notes:** `Caveat` 700, tomato (or `--sun` on navy). Max 1–2 per screen, short, and only where a human would scribble.
- Numbers: tabular-nums. Big numerals in Young Serif.

### 2.3 Surfaces and signature elements (build these as reusable primitives first)

- **PaperCard:** `--paper` fill, **2px solid ink border**, **hard offset shadow** `4px 4px 0 var(--ink)` (hero cards: `6px 6px 0 var(--violet)`). No blur. Square or max 4px radius. Optional tilt of ±0.6–1° on stickies only; never on tables or text-heavy cards.
- **Pressable button:** same border and hard shadow; on hover translate (-1px,-1px) and grow shadow; on `:active` translate (3px,3px) and shadow to 1px so it physically presses. Primary = sun fill, secondary = paper, danger = tomato.
- **Tag:** Courier Prime caps in a small ink or colour-filled rectangle with ink border (like a label-maker strip).
- **Chip/Pill:** rounded rectangle, ink border, step-colour fill.
- **Stamp:** rotated -3° to +3°, rounded border, Courier Prime caps (`CHANGED` tomato fill, `DONE` mint fill, `STABLE`, `SAVED ₹13,500`). Enters with a slam animation.
- **Tape:** the `tape_y/p/b` SVGs placed over card corners, rotated -8°…8°.
- **Marker highlight:** one phrase per page heading gets a slightly rotated (-0.8°) colour block *behind* the text (CSS pseudo-element, `mix-blend-mode: multiply` off; keep text on top).
- **Doodles:** use the supplied kit in `web/public/doodles/` via a `<Doodle name="arr_r_ink" />` component (arrows, circles, squiggles, hand-ruled lines, checks, stars, orbit). Hand-ruled lines replace `<hr>` and table borders.
- **Background:** CSS graph paper, 24px minor grid / 96px major grid, using the tint colours above. No images needed.
- **Icons:** draw a small custom SVG set (about 12: observe/eye, reason/spark, act/hand-pointer, verify/check, mail, venue pin, rupee, users, clock, shield, link, alert) in a 2.5px round-cap stroke with slightly uneven curves. Remove lucide-react where replaced.

---

## 3. Landing page (`/`) — mirror the deck, one tinted section per slide

Keep the copy from `docs/CONTENT.md` (apply only the branding edits above). Vary the layout of every section; no two adjacent sections share a structure.

1. **Hero (lilac tint):** top-left yellow tag "Theme: Open Innovation" + pink tape tag "Track 06 / Event Planning Agent". Huge "Nexus" + "Plan" (violet block, paper text, -1° tilt). "Plan the event. / Then let the plan change." with white squiggle. Right: the **Event Control card** (taped corners, hex shadow) that is *live*: RSVP number with a hand-drawn red circle, ₹ budget, and an Agent Activity log that types itself in a loop. Step pills Observe → Reason → Act → Verify with hand arrows between. CTA: "Open the command center" (sun) + "Watch the 90-second run" (paper).
2. **Problem (paper):** sticky yellow card "150 → 96" with a red strike-through that draws on scroll, the 4-node chain (RSVP sheet / Planner / Vendor / Organizer) joined by dashed arrows, handwritten note "the plan never moved", ruled cost table, marker-highlighted callout "continuous replanning".
3. **Solution (mint):** four colour-coded step cards (tilted ±0.6°, taped) with tool captions, a loop-back arrow that draws itself, then two chip rows ("What it can change", "Why it feels agentic") and the trigger strip.
4. **Demo moment (butter):** **interactive** before/after. A chunky RSVP slider (notched, big live number) drives the real `evaluatePolicy`; the Before card, the violet trigger circle, and the After card with CHANGED/DONE stamps update live. Dragging below the threshold stamps new rows in; "−36% from plan" updates with the value. Reset button.
5. **Build (paper):** four stacked layers (Reasoning, Orchestration, State, Tools) slightly offset like paper sheets; hover lifts a layer and reveals its job. Demo-friendly notes as small stickies with service tags.
6. **Differentiation (sky tint):** hand-ruled comparison table, NexusPlan column highlighted in sun; checks draw themselves when the table enters view; violet pitch card.
7. **Impact (paper):** four stat stickies (1 / 4 / 0 / 1) in step colours with tape, red circle on the 0 and handwritten "zero!". Numbers count up once. "Next iteration" and "What we are proving" cards.
8. **Closing (navy):** "THE PLAN IS NOT THE PRODUCT. THE ADAPTATION IS." in Young Serif with sun second line; orbit sketch (use `orbit.svg` as base) whose four planets slowly orbit and light up Observe → Reason → Act → Verify in sequence; credit line; "Open the command center".

Sticky mini-nav: ink tag-style links; active section marked with a marker highlight.

---

## 4. Command Center (`/app`) — an "event desk", not a dark dashboard

Page background: paper with grid. Keep every component and data flow; re-skin and re-stage them.

- **Top bar:** product wordmark ("Nexus" + violet-block "Plan"), event name, connection status as a Tag (LIVE / SANDBOX / OFFLINE). Offline banner = torn-paper strip.
- **KPI cards:** four step-colour "tickets" (taped). Big Young Serif numerals; when a value changes the old value is struck through in tomato for ~1.2s while the new value rolls in. Provenance "?" opens a small sticky-note popover (not a tooltip).
- **LoopDial → hand-drawn Orbit:** concentric wobbly rings with four coloured planets; the active phase planet pulses and leaves a short trail; Courier Prime millisecond readout; phase label as a Tag.
- **PlanBoard:** a pinned plan sheet. Changes are *performed*: hand-drawn tomato strike draws through `150` (stroke-dashoffset 300ms), new value appears in Caveat beside it, then a `SAVED ₹13,500` stamp slams in.
- **Activity feed:** typed log tape in Courier Prime; each new line types in (~12ms/char, cap 600ms), phase-coloured dot, timestamp, brief highlighter flash. Click a line to pin it into the Inspector.
- **Decision Inspector:** an index card with physical tab dividers (Reasoning / Decision JSON / Constraints / Read-back). `ConstraintGrid` C1–C9 are nine rubber-stamp cells that stamp PASS (mint, hand check) or FAIL (tomato) with a 40ms stagger. Read-back ledger rows get ticked by the hand-drawn check animation.
- **Vendors:** ruled-notebook table; click a price cell to edit (pencil underline scribble), commit triggers the real replan, row flashes highlighter, a "replanning…" Tag shows until the loop finishes.
- **Outbox:** drafted emails as paper slips with a paperclip; stamps DRAFTED / SENT (sandbox); click to expand; Copy button.
- **SimDock:** a physical control panel drawer (toggle `S`). Chunky pressable keys, the notched RSVP slider with live number, scenario buttons. While the slider moves, a **pencil-ghost preview** of the new plan (from the pure `evaluatePolicy`) overlays the PlanBoard; "Let the agent act" commits and runs the real loop.
- **Judge Mode:** spotlight overlay with a dashed hand-drawn circle around the current target and a Caveat sticky-note caption; stepper arrows drawn in tomato. Keep the 90-second flow.
- **⌘K palette:** a paper-slip modal with hard shadow, typed-result highlight in sun.

---

## 5. Other pages

- **`/audit`:** a ledger. Rows on ruled paper; the hash chain shown as linked paperclips between rows; "CHAIN VERIFIED" as a mint stamp that slams in after client-side verification, "TAMPERED" in tomato if it fails. Phase filter buttons use step colours.
- **`/rsvp/[slug]`:** the guest-facing page should feel like an event invitation card: big heading, taped card, one-field-at-a-time friendly form, confetti-free success state (a "You're in" stamp + the guest's count). Keep honeypot and API calls.
- **`/app/setup`:** three-step wizard as a checklist on lined paper; each step's check draws when done.
- **OG image + favicon:** the orbit mark on lilac with the ink-bordered "NexusPlan" wordmark.

---

## 6. Interaction and motion spec

- Everything pressable physically presses (see Pressable button). Focus ring: 3px violet, 2px offset. Hit areas ≥ 44px.
- Scroll reveals use `IntersectionObserver` + CSS (no heavy libraries): hand-drawn arrows and strikes **draw themselves** via `stroke-dasharray/offset`; stickies settle into their tilt with a small spring.
- Stamps: scale 1.35→1, rotate to final angle, 180ms, tiny screen-shake on the card.
- Counters roll once on first view; value changes in the app strike/replace as in §4.
- Hover on taped cards lifts them 2px and increases tape tilt by 1°.
- Optional subtle sound (stamp thud, pencil tick), **off by default** behind a header toggle; skip if quota is tight.
- `prefers-reduced-motion`: replace animations with instant state changes; still show strikes and stamps statically.
- Performance: no animation library unless one is already installed; Lighthouse performance ≥ 90 on `/`.

---

## 7. Copy voice

Plain, specific, a little wry. Short sentences. Real numbers instead of adjectives. Examples: "96 of 150 said yes. The plan should know that." Errors and empty states sound like a person: "No vendors yet. Add one and the agent will price it in." Use Indian formats (₹ with Indian digit grouping).

---

## 8. Engineering rules (free-tier quota is limited, so be efficient)

1. **Refactor in place.** Do not regenerate the project. Grep first, then edit.
2. Work in the phases below. **After each phase:** run `npm run typecheck && npm run lint && npm test` in `web/` (full backend tests and `next build` only at the end of R5), update `BUILD_STATE.md`, post a 5-line summary, then **stop and wait for me to say "continue"**.
3. Add a section "UI Redesign R0–R5" to `BUILD_STATE.md`: checkboxes per phase, every default you chose, anything half-done, and "Next session starts with…". Update it last in every phase.
4. Keep components small and typed (no `any`). Put primitives in `web/components/kit/`.
5. Prefer CSS variables and Tailwind tokens over inline hex.

### Phases

- **R0 Kit:** tokens, fonts, graph-paper backgrounds, `Doodle`, PaperCard, Button, Tag, Chip, Stamp, Tape, Marker, Note, custom icons; a temporary `/dev/kit` page showing every primitive in every colour; remove lucide where replaced.
- **R1 Landing:** all 8 sections, interactive demo slider, scroll-draw animations, responsive down to 360px.
- **R2 Command Center core:** top bar, KPIs, Orbit, PlanBoard, Activity feed.
- **R3 Command Center rest:** Inspector, Vendors, Outbox, SimDock + ghost preview, Judge Mode, ⌘K, offline banner.
- **R4 Other pages:** `/audit`, `/rsvp/[slug]`, `/app/setup`, OG image, favicon, 404/empty/error states.
- **R5 Polish and QA:** motion pass, reduced-motion, contrast audit, keyboard walk-through, Lighthouse, grep for removed branding and slop tells, README screenshots, delete `/dev/kit`.

---

## 9. Acceptance checklist

- [ ] Squint test: screenshots of landing and `/app` read as warm, colourful, tactile (not dark/glassy).
- [ ] No gradients, blur shadows, glows, emoji icons, or default-lucide look remain.
- [ ] Step colours consistent everywhere (mint/sun/pink/sky).
- [ ] Each landing section has a distinct layout and tint; the demo slider works and matches golden outputs.
- [ ] Every change the agent makes is *shown* (strike, write-in, stamp), not just swapped.
- [ ] Hand-drawn pieces look intentional and aligned, never broken or misaligned.
- [ ] AA contrast, visible focus, keyboard-usable, reduced-motion respected.
- [ ] 88 backend + all web tests pass, typecheck/lint clean, `next build` exit 0.
- [ ] No "Neural Nexus" or "Ascendant Agents" anywhere; credits and badges present.
- [ ] `BUILD_STATE.md` updated with R0–R5 status.
