# BUILD_STATE.md — read me first, update me last

Last updated: 2026-11-10 · Current phase: **P2**

## Phases
- [x] P0 Scaffold — repo, tooling, tokens, fonts, env template, ports + sandbox stubs
- [x] P1 Design system + Landing page (+ what-if slider, golden test in TS)
- [ ] P2 Core logic — policy/constraints + golden tests, fallback rules, sandbox adapters, SSE bus, audit chain
- [ ] P3 Agent loop + LLM (Groq model discovery, retries, fallback), endpoints, `scripts/run_demo.py`
- [ ] P4 Command Center wired to SSE (KPIs, LoopDial, PlanBoard, feed, inspector, vendors, outbox, SimDock, provenance)
- [ ] P5 Live integrations (Sheets, RSVP page/Forms, Gmail, Places) + SETUP.md + seed/auth scripts  *(blocked until real keys exist)*
- [ ] P6 Judge Mode, /audit with chain verification, ⌘K, offline recorded run, OG image, polish (+ setup wizard stretch)
- [ ] P7 Hardening + ship (a11y, perf, tests, README, DEMO_SCRIPT, deploy notes)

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

## Secrets still needed from the user
- GROQ_API_KEY · Google Cloud project (Sheets + Gmail + Places APIs) · service-account JSON · OAuth client for Gmail · SHEET_ID · PLACES_API_KEY · ORGANIZER_EMAIL / DEMO_VENDOR_EMAIL

## Half-done / known issues
- None. Phase P1 completed cleanly with all builds, linter checks, and tests passing.

## Next session starts with…
1. Read `docs/BUILD_STATE.md` and open `docs/SPEC.md` §12 for Phase P2.
2. Build Phase P2 Core Logic (backend): policy/constraints + golden tests, fallback rules, sandbox Sheets/Gmail/Places adapters, SSE event bus, and audit tamper-verification test.
3. Run `pytest -q` to confirm all backend tests pass, tick `BUILD_STATE.md`, and commit.
