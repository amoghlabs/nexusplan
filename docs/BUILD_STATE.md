# BUILD_STATE.md — read me first, update me last

Last updated: 2026-11-28 · Current phase: **SHIPPED** ✅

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

## Secrets still needed from the user
- To activate live mode instead of sandbox, the user can supply:
  - `GROQ_API_KEY`: Groq API key from console.groq.com
  - `GOOGLE_SERVICE_ACCOUNT_FILE`: `service_account.json` with Sheets API enabled
  - `SHEET_ID`: Target Google Sheet ID shared with the service account
  - `credentials.json`: OAuth Client ID (Desktop) for Gmail consent
  - `PLACES_API_KEY`: Google Cloud API Key with Places API (New) enabled

## Half-done / known issues
- None. All 7 phases complete. 88 backend tests + 15 frontend tests passing. Build exit:0. SHIPPED.

## Next session starts with…
- Continue UI Redesign Phase R1 (Landing page).

## UI Redesign R0–R5
Last updated: 2026-12-06 · Current redesign phase: **R2 next (R1 complete)**

### Redesign Phases
- [x] R0 Kit — tokens, fonts, graph-paper backgrounds, `Doodle`, PaperCard, Button, Tag, Chip, Stamp, Tape, Marker, Note, HandRule, 12 custom icons, temporary `/dev/kit` page, removed `lucide-react` usages
- [x] R1 Landing — 8 deck-tinted sections, interactive demo slider, scroll-draw animations, responsive down to 360px
- [ ] R2 Command Center core — top bar, KPIs, Orbit, PlanBoard, Activity feed
- [ ] R3 Command Center rest — Inspector, Vendors, Outbox, SimDock + ghost preview, Judge Mode, ⌘K, offline banner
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
- Replaced all "Neural Nexus" / "Ascendant Agents" branding on landing & `web/content/team.ts` with `"NexusPlan"`, `"Amogh Mani Tripathi · Arnav Mukharji"`, `"Track 06 — AI Event Planning Agent"`, and `"Theme: Open Innovation"`.

### UI Redesign Half-done / known issues
- `/app` Command Center, `/audit`, `/rsvp/[slug]`, `/app/setup`, and OG/favicon still await redesign in R2–R4; legacy `web/components/ui/HandDrawn.tsx` & `Icons.tsx` are no longer imported by landing and can be cleaned up after R4/R5 checks.

### Next session starts with…
1. Continue straight into Phase 1–5 (UI, usability & deployment pass).

## UI, Usability & Deployment Pass (Phases 0–5)
Last updated: 2026-12-07 · Current phase: **CHECKPOINTED AT PHASE 4 (Ready to resume at PHASE 4 → PHASE 5)**

- [x] PHASE 0 — Audit: Chrome headless screenshots saved to `docs/screenshots/before/` at `1440px`, `1024px`, `390px` for landing sections + `/app` + `/audit` + `/rsvp` + `/app/setup`. Automated contrast/a11y/font-size baseline (`docs/screenshots/audit-before.json`): landing had `172` `<14px` elements & `6` tomato contrast failures; `/app` had `112` `<14px` elements & `35` contrast failures; `/audit` `52` `<14px` & `10` contrast failures; `/rsvp` `12` `<14px`, `4` contrast failures, `2` missing input labels; `/setup` `16` `<14px`, `2` contrast failures, `4` missing input labels.
- [x] PHASE 1 — Readability: updated `tokens.css`, `globals.css`, `layout.tsx`, and `kit/` primitives (`Button`, `Tag`, `Chip`, `Stamp`, `Note`) to enforce `rem` typography floors (`>= 18px` body, `>= 16px` secondary, `>= 14px` mono short labels & nav, `>= 22px` Caveat notes, zero `<12px` text). Fixed all landing contrast failures (dark crimson `#9E1C13` on crisp paper note strips for `Note`, `text-ink` numerals with `--tomato` strike-through graphic, solid paper cards for body text), converted mono sentences to Carlito `font-sans`, and stacked Solution step card tags cleanly above titles to eliminate overlap.
- [x] PHASE 2 — Vibrant hand-made UI: applied saturated deck bands (`Hero` sun, `Problem` paper, `Solution` mint, `Demo` ink-navy, `Build` sky, `Compare` paper, `Impact` pink, `Closing/Footer` ink-navy) with solid paper cards (`#FFFDF7`), `2px solid var(--ink)` borders, hard offset shadows, masking tape, and step colours. Re-skinned `/app`, `/audit`, `/rsvp/[slug]`, `/app/setup`, and `not-found.tsx` to notebook primitives with proper `<label htmlFor>` links and AA contrast.
- [x] PHASE 3 — Navigation & first-run usability: shrunk header to single `64px` row (`Navbar.tsx`) with logo left, centered section links (`scroll-margin-top: 5rem`), one primary button right, responsive mobile menu drawer (`aria-expanded`, `aria-controls`), `StartHereStrip` ("1) Run the demo 2) Watch the agent replan 3) Read the drafted emails"), floating `BackToTop` button, and `/app` top-level `Run the demo` button + 4-step legend + plain-language empty/loading/error states.
- [ ] PHASE 4 — Honest sandbox labels & branding check (remaining items identified by grep: update `web/app/opengraph-image.tsx` + `web/app/icon.tsx` to lilac/notebook branding without `"NEURAL NEXUS"`/`"ASCENDANT AGENTS"`, clean `README.md`/`DEMO_SCRIPT.md`, verify no stray `LIVE SYSTEM`/`draft/send` copy). Note: `api/tests/` (`test_adapters.py`, `test_health.py`, `test_rules_fallback.py`) and `recorded-run.json` retain seeded `"Neural Nexus Meet-Up"` / `"Neural Nexus Team"` because existing tests/SHA-256 chain depend on them (will list in Final Report).
- [ ] PHASE 5 — Production deployment readiness (`vercel.json`, `render.yaml`, `api/Dockerfile`, `api/.dockerignore`, `docker-compose.yml`, pinned `api/requirements.txt`, rate limit on LLM-backed endpoints + scripted/cached fallback, env-driven API URL removing hardcoded `localhost` defaults in production paths, `app/error.tsx` & `global-error.tsx`, delete unused `web/components/ui/HandDrawn.tsx` & `Icons.tsx` & `/dev/kit` if temporary, self-hosted fonts verified, `docs/DEPLOY.md`, `README.md`, Lighthouse 90+, Chrome `docs/screenshots/after/` audit, project `.zip` archive, Final Report).

### Resume Instructions (When User Says "continue")
1. Finish **PHASE 4**: update `web/app/opengraph-image.tsx` (orbit mark on lilac with `NexusPlan` / `Amogh Mani Tripathi · Arnav Mukharji` / `Track 06` / `Open Innovation`), `web/app/icon.tsx` (lilac orbit mark), `README.md` (notebook description, sandbox note, screenshots, honest copy without old branding), and `DEMO_SCRIPT.md`, then check off PHASE 4 in `BUILD_STATE.md`.
2. Execute **PHASE 5**: add `api/Dockerfile`, `api/.dockerignore`, `vercel.json`, `render.yaml`, `docker-compose.yml`, `api/.env.example`, `web/.env.example`, pinned `api/requirements.txt`, LLM endpoint rate limiting + cached fallback verification, env-driven API URL config helper (removing hardcoded `localhost` defaults when configured for deploy while preserving local fallback), `web/app/error.tsx`, remove dead files (`web/components/ui/*`, `/dev/kit` if temporary), verify self-hosted `next/font` bundling, write `docs/DEPLOY.md`, run `pytest` (88) + `npm test` (15) + `typecheck` + `lint` + `next build`, run Chrome audit (`--out after --mode start`) + Lighthouse, create project `.zip` next to root folder, update `BUILD_STATE.md`, and print the 5-item Final Report.
