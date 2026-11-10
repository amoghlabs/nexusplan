# NexusPlan — standing rules (always on)

Project: **NexusPlan by Neural Nexus** — Ascendant Agents, Track 06 (AI Event Planning Agent).
Goal: a hackathon-winning, genuinely WORKING website + agent, built from the team's deck.
Source-of-truth docs (read only what the current phase needs):
- `docs/BUILD_STATE.md` — progress, decisions, next steps. **Read this first, every session.**
- `docs/SPEC.md` — product, architecture, agent loop, API, data model, phases, acceptance tests.
- `docs/CONTENT.md` — exact copy and seed data. Verbatim; never paraphrase.
- `docs/DESIGN.md` — tokens, type, components, motion, anti-slop rules.

## Session protocol (the free quota is limited — work in small, resumable steps)
1. Start: read `docs/BUILD_STATE.md`, then only the SPEC/DESIGN/CONTENT sections for the current phase.
2. Do ONE phase (the first unchecked one). Do not begin the next phase in the same session.
3. Finish a phase = run its verification commands, fix failures, tick its boxes in `BUILD_STATE.md`, write a 3-line "Next session starts with…" note, `git commit -m "phase N: <summary>"`.
4. If you sense you are running low on budget: STOP coding, update `BUILD_STATE.md` immediately (what is done, what is half-done, exact next command), commit. A saved checkpoint beats unfinished code.
5. Do not ask questions you can answer with a sensible default; record the default under "Decisions" in `BUILD_STATE.md`. Stop and ask ONLY for: a secret/API key, or an irreversible/external action.
6. Prefer small diffs. Never rewrite a file that works. Do not re-screenshot repeatedly; verify visually once per phase at 390 / 768 / 1440 px.

## Non-negotiables
- **No faked reality.** The demo outcome is COMPUTED by the agent loop from state, never hard-coded: 150 planned + 96 confirmed → catering 105, food budget ₹31,500, saved ₹13,500. Seed data is labelled "sample data". Sandbox mode is always visibly labelled and never claims a real email was sent.
- **Copy is verbatim** from `docs/CONTENT.md`. No invented statistics, testimonials, logos, team names or sponsor claims.
- **Design tokens only** from `docs/DESIGN.md` (CSS variables / Tailwind theme). No raw hex inside components. No emoji as icons, no stock photos, no lorem ipsum, no unthemed component-library look, no purple-gradient hero.
- **Secrets** live only in `.env` (gitignored). Never print or log keys. Never email anyone outside `ALLOWED_RECIPIENTS`.
- **Honest model label.** The UI shows the model id actually returned by the LLM API, never a hard-coded name. Do not hard-code a single Groq model id (see SPEC §7.2).
- **Quality bar:** TypeScript `strict`; Python 3.11+ with type hints and Pydantic v2; every pure function in `agent/constraints` and `lib/policy` has tests; no `any`, no unhandled promise, no console errors on any route.

## Stack
`web/` Next.js (App Router) + TypeScript + Tailwind + Framer Motion (`motion`) · `api/` FastAPI + httpx + Pydantic v2 + pytest · realtime via SSE · state of record = Google Sheet (Sandbox adapter mirrors it locally).

## Commands (keep this block current as the project grows)
- API: `cd api && python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && uvicorn app.main:app --reload --port 8000`
- API tests: `cd api && pytest -q`
- Web: `cd web && npm install && npm run dev` (port 3000) · `npm run typecheck` · `npm run lint` · `npm test`
- Headless proof of the loop (no UI): `python scripts/run_demo.py` must print `150 -> 105`, `₹45,000 -> ₹31,500`, `saved ₹13,500`, `verified: true`.
