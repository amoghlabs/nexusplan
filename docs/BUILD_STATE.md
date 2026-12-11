# BUILD_STATE.md — read me first, update me last

Last updated: 2026-12-11 · Current phase: **UI Redesign R3 complete; R4 next**

## Phases
- [x] P0 Scaffold — repo, tooling, tokens, fonts, env template, ports + sandbox stubs
- [x] P1 Design system + Landing page (+ what-if slider, golden test in TS)
- [x] P2 Core logic — policy/constraints + golden tests, fallback rules, sandbox adapters, SSE bus, audit chain
- [x] P3 Agent loop + LLM (Groq model discovery, retries, fallback), endpoints, `scripts/run_demo.py`
- [x] P4 Command Center wired to SSE (KPIs, LoopDial, PlanBoard, feed, inspector, vendors, outbox, SimDock, provenance)
- [x] P5 Live integrations (Sheets, RSVP page/Forms, Gmail, Places) + SETUP.md + seed/auth scripts *(built; live calls gracefully blocked until real keys exist)*
- [x] P6 Judge Mode, /audit with chain verification, ⌘K, offline recorded run, OG image, polish (+ setup wizard stretch)
- [x] P7 Hardening + ship (a11y, perf, tests, README, DEMO_SCRIPT, deploy notes)

## Decisions (record every default you chose instead of asking)
- Git repository initialized at `NexusPlan_Antigravity_Kit/nexusplan` matching the root layout in `docs/SPEC.md` §2.
- Source deck reviewed; kept NexusPlan, Track 06, Open Innovation, and the `150 → 105` demo figures, while honoring the user's instruction to omit the alternate team label from active copy.
- Node.js LTS v26 installed; TypeScript policy tests run via Node's native type runner (`node --experimental-strip-types --test`) to ensure 100% portability without binary `.node` compilation restrictions.
- Design tokens defined in `web/styles/tokens.css` and fully mirrored in `web/tailwind.config.ts`.
- Fonts configured in `web/app/layout.tsx` via `next/font/google`: Bricolage Grotesque (700/800), Instrument Sans (400/500/600), JetBrains Mono (400/500).
- Python 3.13 virtual environment initialized at `api/.venv` with FastAPI, Pydantic v2, and pytest suite.
- Golden vectors created in `shared/golden.json` and verified in both Python (`pytest`) and TypeScript (`npm test`).
- Fast, non-blocking synchronous route testing pattern in `api/tests/test_health.py` allowing complete sandbox compatibility.
- Landing page (§0 to §07 + Closing) implemented verbatim from `docs/CONTENT.md` and styled per `docs/DESIGN.md` with 4 hand-drawn SVG accents, OrbitLoop visual, slide 1 EventControl preview card, and slide 9 concentric orbit animation.
- What-If slider dynamically calls pure `evaluatePolicy` with INR formatting and capacity utilisation metrics.
- P2 Core logic completed: pure policy engine (`evaluate_policy`), constraint engine C1–C9 (`check_c1`..`check_c9`), deterministic rules fallback (`fallback_reason`), sandbox adapters (Sheets, Gmail, Places), SSE event bus with ring buffer and replay via Last-Event-ID, and cryptographic audit trail with SHA256 canonical JSON chain verification and tamper detection. 70/70 backend tests passing cleanly without deprecation warnings.
- P3 Agent loop completed: Groq adapter with dynamic model discovery and non-blocking startup query, prompt contracts with user-input sanitization, C1–C9 guardrail validation with up to 2 retries, deterministic rules fallback, single-flight async loop lock with re-run queueing, read-back cell verification ledger, audit hash-chain sealing, full simulation endpoints (`/sim/replay`, `/sim/rsvps`, `/sim/close-window`, `/sim/late`, `/sim/vendor-price`, `/sim/reset`), and headless proof script `scripts/run_demo.py` verifying the golden 150 -> 105 demo output. 88/88 backend tests passing.
- P4 Command Center completed: full mission-control console at `/app` wired to live SSE streams, featuring dynamic KPI cards with tabular-nums and provenance popovers, SVG LoopDial with concentric rings and real millisecond phase highlights, PlanBoard showing `150 → 105` diff strike-throughs and `₹13,500` savings ticker, real-time Activity Feed with colored phase indicators, Decision Inspector (Reasoning summary, Decision JSON, C1–C9 ConstraintGrid, and cell-by-cell Read-Back Ledger), interactive Vendors table with inline price editing that triggers automatic loop replanning, captured communication Outbox panel, collapsible SimDock (`S` key toggle), 90-second Judge Mode overlay stepper, and `⌘K` Command Palette. Zero console or lint errors across web and api.
- P5 Live integrations completed: `SheetsLiveAdapter`, `GmailLiveAdapter`, and `PlacesLiveAdapter` with 24h cache and quota caps built with automatic degradation to sandbox if credentials are omitted. Full setup documentation written in `docs/SETUP.md`. Seeding script `scripts/seed_sheet.py` with schema validation and Gmail OAuth helper `scripts/gmail_auth.py` created. Branded public RSVP registration route at `web/app/rsvp/[slug]/page.tsx` with honeypot anti-spam and live API integration.

- P6 Audit + offline fallback completed: Web Crypto SHA-256 client-side hash-chain verification via `web/lib/audit.ts` with `verifyAuditChainClientSide()`, JSON/CSV export, and `verifyAuditChainClientSide` 3-test suite. `/audit` page with live chain badge, phase filter buttons, search bar, and sortable expandable table. `ensure_ascii=False` fix in `api/app/audit.py` `canonical_json()` to match JavaScript `JSON.stringify` encoding for ₹ symbol. `scripts/record_run.py` saves 4-entry sandbox loop with verified hash chain to `web/content/recorded-run.json`. `web/lib/api.ts` offline fallback reads `recorded-run.json` for all 4 data functions when backend unreachable. Offline banner injected in `/app` page when `health.isOffline`. 3-step setup wizard at `/app/setup`. All 15 web tests + 88 backend tests passing; build exit:0.

- P7 Hardening + ship completed: `README.md` comprehensive top-level with mermaid architecture, golden demo output, accurate C1–C9 constraints, honest limitations, and Vercel/Render/Railway deploy notes; `DEMO_SCRIPT.md` & `docs/DEMO_SCRIPT.md` 90-second judge walkthrough. Added `web/app/icon.tsx`, `web/app/robots.ts`, `web/app/sitemap.ts`, and concentric orbit mark in `web/app/opengraph-image.tsx`. Eliminated all `any` types and emoji-as-icons (`lucide-react` `AlertTriangle`/`Zap`), wired `/app?judge=1`, fixed `CommandPalette` `⌘K` listener conflict, removed hardcoded `|| 96` KPI fallback, fixed single-`<main>` landmarks, and refined a11y/empty states. Verified: 88 pytest + 15 web tests + 0 typecheck + 0 lint + Next build exit:0 + live HTTP 200 smoke pass across all 11 web & API routes.

## Optional integrations
- The sandbox demo and headless agent run without API keys, memberships, or paid services. They use sample state, deterministic rules, and captured email drafts.
- Groq is optional. A user-owned key enables live reasoning; free-tier model rate limits are provider-managed and vary by model/account. The rules engine remains the fallback.
- Live Google Sheets, Gmail, and Places require their own credentials and may have provider charges. Gmail sending remains disabled by default.

## Half-done / known issues
- R3 is implemented and verified locally; R4–R5 remain as the next redesign phases.
- Production is live at https://nexusplan-two.vercel.app/app with the Free Render API at https://nexusplan-api.onrender.com. The API auto-deploys public GitHub `main`; the Vercel frontend used a direct source upload to the existing project with root `web/`.
- Verification for this checkpoint: 94 API tests, 15 web tests, lint, typecheck, production build, local API/proxy replay and health checks, and the computed headless demo passed. One Starlette/httpx deprecation warning remains in the API test dependency stack.
- Deployment verification: public pages and API health returned HTTP 200. A replay through Vercel verified 96 RSVPs, 150 → 105 meals, ₹45,000 → ₹31,500, ₹13,500 saved, a valid audit chain, streamed completion events, and captured drafts. The frontend moved to Next.js 16.5.1 and React 19.3.1 for current security support. This checkpoint includes the approved frontend source used for the production deployment.

## Next session starts with…
1. Start R4 with the remaining routes and metadata.
2. Verify R4 at the required viewport widths.
3. Keep the public API in sandbox/draft mode and Groq optional.

## UI Redesign R0–R5
Last updated: 2026-12-11 · Current redesign phase: **R3 complete (R4 next)**

### Redesign Phases
- [x] R0 Kit — tokens, fonts, graph-paper backgrounds, `Doodle`, PaperCard, Button, Tag, Chip, Stamp, Tape, Marker, Note, HandRule, 12 custom icons, temporary `/dev/kit` page, removed `lucide-react` usages
- [x] R1 Landing — 8 deck-tinted sections, interactive demo slider, scroll-draw animations, responsive down to 360px
- [x] R2 Command Center core — top bar, KPIs, Orbit, PlanBoard, Activity feed
- [x] R3 Command Center rest — truthful Inspector state, mode-aware Vendors/Outbox, RSVP ghost preview and scenario action, Judge Mode sandbox walkthrough, sandbox-only command palette actions, precise offline/error copy, and mobile/tablet SimDock flow layout
- [ ] R4 Other pages — `/audit`, `/rsvp/[slug]`, `/app/setup`, OG image, favicon, 404/empty/error states
- [ ] R5 Polish and QA — motion pass, reduced-motion, contrast audit, keyboard walk-through, Lighthouse, branding/slop grep, README screenshots, delete `/dev/kit`

### UI Redesign Decisions (R0)
- Copied `REDESIGN.md` to `docs/REDESIGN.md` and the 40 supplied SVG doodles into `web/public/doodles/`.
- Replaced palette in `web/styles/tokens.css` and `web/tailwind.config.ts` with notebook tokens (`--ink`, `--ink-2`, `--paper`, `--tomato`, `--sun`, `--mint`, `--pink`, `--sky`, `--violet`, 6 graph-paper tints, hard offset shadows); kept temporary `--bg-*` / `--observe` CSS aliases mapped to light notebook values so R1–R4 migrate routes without breaking existing pages during intermediate phases.
- Loaded `Young_Serif` (weight 400 — the only supported weight in `next/font/google`), `Carlito` (400, 700), `Courier_Prime` (400, 700), and `Caveat` (700) in `web/app/layout.tsx`, and updated layout footer branding to `"NEXUSPLAN · AMOGH MANI TRIPATHI · ARNAV MUKHARJI · TRACK 06 — AI EVENT PLANNING AGENT"`.
- Added CSS 24px/96px graph-paper backgrounds (`.graph-paper`, `-mint`, `-butter`, `-lilac`, `-sky`, `-navy`), marker highlights (without `mix-blend-mode: multiply`), pressable button physics, tape corner tilt hover, stamp slam keyframes, 3px violet focus rings, and `prefers-reduced-motion` fallbacks in `web/app/globals.css`.
- Built typed UI kit primitives (`Doodle`, `Tape`, `PaperCard`, `Button`, `ButtonLink`, `Tag`, `Chip`, `Stamp`, `Marker`, `Note`, `HandRule`, and 12 custom 2.5px hand-drawn SVG icons in `web/components/kit/`), removed all 3 `lucide-react` usages in components, and created showcase route `/dev/kit`.
- Verified WCAG AA contrast by defaulting `text-ink` on light/vibrant surfaces (`sun`, `mint`, `pink`, `sky`, `tomato`, `paper`) and `text-paper` on `ink`/`violet`.

### UI Redesign Decisions (R1)
- Redesigned landing page (`web/app/(marketing)/page.tsx` + `web/components/landing/*`) into 8 alternating graph-paper tinted sections: Hero (lilac), Problem (paper), Solution + Loop (mint), Demo Moment (butter), Build (paper), Differentiation (sky), Impact (paper), and Closing (navy).
- Merged the 4 tilted taped step cards (`#loop`) and self-drawing `Verify -> Observe` loop-back arrow directly into `SolutionSection.tsx` (deleted orphaned `AgentLoopSection.tsx`), preserving `#loop` navigation compatibility.
- Wired interactive `WhatIfSlider` (notched RSVP slider + Reset 96) inside `DemoMomentSection.tsx` driving pure `evaluatePolicy` updates across the Before card, violet Trigger circle, and After card (`CHANGED`/`DONE`/`SAVED ₹13,500` slam stamps and venue fit status).
- Added IntersectionObserver scroll-draw SVG strokes (`svg-draw-line` on Problem `150` strike-through, Solution U-loop arrow, Differentiation checks), `useInViewOnce`, count-up on Impact `1 / 4 / 0 / 1` stickies with red-circled `0` + `zero!`, animated 4-planet orbit in Closing, and IntersectionObserver active-section marker highlight in `Navbar`.
- Replaced the deck's alternate team/program branding on landing & `web/content/team.ts` with `"NexusPlan"`, `"Amogh Mani Tripathi · Arnav Mukharji"`, `"Track 06 — AI Event Planning Agent"`, and `"Theme: Open Innovation"`.

### UI Redesign Half-done / known issues
- R3 complete: the Command Center now avoids invented pre-run results, uses PII-safe public state and activity payloads, labels sample data and sandbox drafts accurately, and supports agent-computed RSVP scenarios. The responsive SimDock returns to page flow at tablet and phone widths. Development `/api/*` requests default to `127.0.0.1:8000`; production still uses `NEXT_PUBLIC_API_URL`.
- Verified locally with 94 API tests, 15 web tests, lint, typecheck, production build, `/health`, replay through the same-origin `/api` proxy, the headless demo, and visual review. Browser is open at `http://localhost:3000/app`.
- The demo runs with no API keys: local sample state, deterministic rules fallback, captured email drafts, and sample Places results. Optional live integrations remain opt-in; live Gmail stays disabled by default.
- Aligned sample event and organizer copy to `Campus Meet-Up` and `Campus Events Team`, and regenerated the recorded offline run. Fixed Windows UTF-8 output in the headless demo scripts. The headless scripts explicitly disable external LLM keys so they stay deterministic and do not consume a provider quota.
- Remaining redesign phases: R4 other routes; R5 polish and QA.
- The public Vercel Command Center is connected to the Render FastAPI service. Render Free may sleep and discard sandbox state after inactivity.

### Next session starts with…
1. Use the approved frontend release on public `main` as the R4 baseline.
2. Continue with R4 other routes.
3. Leave R5 motion, accessibility, and visual QA for its own phase.

## UI, Usability & Deployment Pass (Phases 0–5)
Last updated: 2026-12-07 · Current phase: **ALL PHASES 0–5 COMPLETE (DEPLOYMENT READY)**

- [x] PHASE 0 — Audit: Chrome headless screenshots saved to `docs/screenshots/before/` at `1440px`, `1024px`, `390px` for landing sections + `/app` + `/audit` + `/rsvp` + `/app/setup`. Automated contrast/a11y/font-size baseline (`docs/screenshots/audit-before.json`): landing had `172` `<14px` elements & `6` tomato contrast failures; `/app` had `112` `<14px` elements & `35` contrast failures; `/audit` `52` `<14px` & `10` contrast failures; `/rsvp` `12` `<14px`, `4` contrast failures, `2` missing input labels; `/setup` `16` `<14px`, `2` contrast failures, `4` missing input labels.
- [x] PHASE 1 — Readability: updated `tokens.css`, `globals.css`, `layout.tsx`, and `kit/` primitives (`Button`, `Tag`, `Chip`, `Stamp`, `Note`) to enforce `rem` typography floors (`>= 18px` body, `>= 16px` secondary, `>= 14px` mono short labels & nav, `>= 22px` Caveat notes, zero `<12px` text). Fixed all landing contrast failures (dark crimson `#9E1C13` on crisp paper note strips for `Note`, `text-ink` numerals with `--tomato` strike-through graphic, solid paper cards for body text), converted mono sentences to Carlito `font-sans`, and stacked Solution step card tags cleanly above titles to eliminate overlap.
- [x] PHASE 2 — Vibrant hand-made UI: applied saturated deck bands (`Hero` sun, `Problem` paper, `Solution` mint, `Demo` ink-navy, `Build` sky, `Compare` paper, `Impact` pink, `Closing/Footer` ink-navy) with solid paper cards (`#FFFDF7`), `2px solid var(--ink)` borders, hard offset shadows, masking tape, and step colours. Re-skinned `/app`, `/audit`, `/rsvp/[slug]`, `/app/setup`, and `not-found.tsx` to notebook primitives with proper `<label htmlFor>` links and AA contrast.
- [x] PHASE 3 — Navigation & first-run usability: shrunk header to single `64px` row (`Navbar.tsx`) with logo left, centered section links (`scroll-margin-top: 5rem`), one primary button right, responsive mobile menu drawer (`aria-expanded`, `aria-controls`), `StartHereStrip` ("1) Run the demo 2) Watch the agent replan 3) Read the drafted emails"), floating `BackToTop` button, and `/app` top-level `Run the demo` button + 4-step legend + plain-language empty/loading/error states.
- [x] PHASE 4 — Honest sandbox labels & branding check: updated `web/app/opengraph-image.tsx`, `web/app/icon.tsx`, `README.md`, `DEMO_SCRIPT.md`, and `docs/DEMO_SCRIPT.md` to notebook branding (`NexusPlan`, `Amogh Mani Tripathi · Arnav Mukharji`, `Track 06 — AI Event Planning Agent`, `Theme: Open Innovation`). Replaced `LIVE SYSTEM` / `Real tools` / `draft/send` copy with `SANDBOX DEMO` and `"Sandbox demo: emails are drafted, never sent."` banners across landing & `/app`. Seeded backend strings kept untouched where tests/hashes depend on them (listed in Final Report).
- [x] PHASE 5 — Production deployment readiness: added `api/Dockerfile`, `api/.dockerignore`, `web/Dockerfile`, `web/.dockerignore`, `web/vercel.json`, `render.yaml`, `docker-compose.yml`, `api/.env.example`, `web/.env.example`, pinned `api/requirements.txt`, `ENABLE_LIVE_GMAIL` + `SEND_MODE=draft` public safeguard, LLM rate limiting (`check_llm_rate_limit`), env-driven `web/lib/env.ts` (zero hardcoded `localhost` literals), `web/app/error.tsx`, `web/app/global-error.tsx`, route metadata layouts, self-hosted `next/font/local` `.woff2` fonts (`web/app/fonts/`), removed dead `web/components/ui/` and temporary `/dev/kit`, wrote `docs/DEPLOY.md`, updated `README.md`, captured `docs/screenshots/after/` (0 `<14px` elements, 0 contrast failures, 0 a11y issues across all routes), Lighthouse 100/100/100, and created project `.zip` archive.

### Resume Instructions (Complete)
All UI, usability, and deployment-readiness phases (0–5) are complete and verified.

