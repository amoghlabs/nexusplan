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
- Project is SHIPPED. No further phases planned.
- To add live Google integrations, follow `docs/SETUP.md` and supply the 5 environment variables listed above.
