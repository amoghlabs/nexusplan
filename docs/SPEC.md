# SPEC.md — NexusPlan product + architecture

## 0. Judging lens (build to win on every axis)
| Axis | What we ship |
|---|---|
| Works live | Real loop on real tools (Sheets, Gmail, Places, Groq). One-click "Replay the 2:00 PM problem" produces the deck's numbers by computation. |
| Technical depth | Constraint engine C1–C9 around the LLM, idempotent actions, read-back verification, hash-chained audit log, shared golden test vectors (Python = TypeScript). |
| Reliability | Every integration has a LIVE and a SANDBOX adapter behind one interface; LLM failure → rules fallback; API offline → recorded-run replay. The demo cannot hard-fail. |
| Design | Deck-faithful dark console, orbit loop visual, hand-made accents, provenance popovers. |
| Honesty | Sandbox/sample/preview labels everywhere; savings are computed, never typed in. |
| Story | Judge Mode (guided 90-second run) mirrors deck slides 2→5. |

## 1. Scope
MVP (matches the deck): one organizer, one event, four integrations (LLM, Sheets/Forms, Gmail, Places), one closed loop. Triggers: RSVP change, RSVP window closing (the "2:00 PM" cutoff), manual vendor edit (price / min order / status), manual "run now".
Out of scope (deck's "next iteration"): multi-event memory, approval workflows, vendor reply tracking, cost optimisation. Show them only as roadmap copy. A minimal "needs organizer" escalation exists for conflicts (no approval UI).

## 2. Repo layout
```
nexusplan/
  AGENTS.md  README.md  .env.example  .gitignore
  docs/ SPEC.md CONTENT.md DESIGN.md BUILD_STATE.md SETUP.md DEMO_SCRIPT.md
  shared/golden.json                      # policy test vectors used by pytest AND vitest
  web/                                    # Next.js
    app/(marketing)/page.tsx              # landing
    app/app/page.tsx                      # command center
    app/app/setup/page.tsx                # stretch: setup wizard
    app/rsvp/[slug]/page.tsx  app/audit/page.tsx  app/opengraph-image.tsx  app/not-found.tsx
    components/{landing,app,ui}/…  lib/{api.ts,sse.ts,policy.ts,format.ts,provenance.ts}
    content/{team.ts,recorded-run.json}   styles/tokens.css
  api/
    app/main.py config.py models.py events.py audit.py security.py
    app/agent/{loop.py,observe.py,reason.py,act.py,verify.py,policy.py,constraints.py,prompts.py,rules_fallback.py}
    app/adapters/{ports.py,sheets_live.py,sheets_sandbox.py,gmail_live.py,gmail_sandbox.py,places_live.py,places_sandbox.py,llm_groq.py}
    tests/…  requirements.txt  pytest.ini
  scripts/ {seed_sheet.py, gmail_auth.py, run_demo.py, record_run.py}
```

## 3. Data model (Google Sheet = state of record)
Tabs & columns (row 1 headers). Sandbox mirrors the same shape in `api/.data/sandbox.json`.
- **Event** (key | value): name, event_start (ISO), venue_name, venue_capacity, planned_headcount, rsvp_cutoff (HH:mm), rsvp_window (open|closed), per_plate (derived from caterer), buffer_pct (int, 10), replan_threshold_meals (int, 5), food_budget_ceiling, total_budget, catering_qty, food_budget, status (stable|replanning|consistent|needs_attention), last_run_id, updated_at.
- **RSVPs**: id | ts | name | email | guests | status (confirmed|declined) | source (web|form|simulator). Headcount = Σ guests where status=confirmed. Optional `FORM_RESPONSES_TAB` rows count as confirmed (1 guest) — this is the Google Forms path.
- **Budget**: category | allocated | note — Venue 24000, Food (= catering_qty × per_plate), Vendor/AV 15000. committed total = Σ allocated.
- **Vendors**: id | name | category | email | price_per_plate | min_order | change_cutoff_hours | last_notified_qty | status (active|unavailable).
- **ActionLog**: seq | ts | run_id | phase | action_type | summary | before | after | status | verified | prev_hash | hash. `hash = sha256(prev_hash + canonical_json(entry_without_hash))`. First `prev_hash = "GENESIS"`.
Provenance: `cellRef(key)` maps every displayed number to a cell (e.g. catering_qty → `Event!B12`); the UI shows it in popovers and "Open in Sheet ↗" deep-links with `#gid=…&range=…`.

## 4. Policy + constraints (pure functions; the heart of trust)
Implement identically in `api/app/agent/policy.py` and `web/lib/policy.ts`; both must pass `shared/golden.json`. **Use integer arithmetic only** (no float drift): `upper = floor(confirmed * (100 + buffer_pct) / 100)`.
Inputs: confirmed, qty (current), window, capacity, per_plate, food_ceiling, buffer_pct, threshold, min_order, hours_to_event, change_cutoff_hours.
- `band_low = confirmed`; `band_high = window=="closed" ? max(upper, min_order) : capacity` (while the window is open we never shrink the order; we only ensure qty ≥ confirmed).
- `consistent = qty ≥ confirmed AND (window=="open" OR qty ≤ band_high + threshold)`.
- `target(qty)`: if consistent → qty. Else if qty < confirmed → `min(capacity, floor(confirmed*(100+buffer)/100))` (grow with buffer). Else → `band_high` (smallest safe adjustment = nearest in-band value).
Constraints (each returns pass/fail + detail; shown in the UI):
- **C1** never under-feed: qty ≥ confirmed. **C2** qty ≤ venue capacity. **C3** qty × per_plate ≤ food_budget_ceiling and committed total ≤ total_budget. **C4** (window closed) qty ≤ band_high. **C5** single-step change ≤ 50% of current qty, else escalate. **C6** qty ≥ vendor min_order. **C7** now ≤ event_start − change_cutoff_hours, else escalate (late change). **C8** recipient ∈ ALLOWED_RECIPIENTS. **C9** idempotent: no vendor email if `last_notified_qty == qty`.
Escalation (`needs_organizer`): any hard conflict (e.g. confirmed > capacity, cost > ceiling, past vendor cutoff) → no auto-change; actions = `flag_conflict`, `notify_organizer`, and `suggest_venues` (Places) where relevant.
Venue fit advisory: `utilisation = confirmed / capacity`; if < 55% add advisory "Hall A may be oversized" + Places suggestions (not auto-changed — deck keeps the venue).
**Golden vectors** (`shared/golden.json`; base: planned 150, qty 150, per_plate 300, capacity 200, ceiling 45000, buffer 10, threshold 5, min_order 50, hours_to_event ≥ 24):
| confirmed | window | expected |
|---|---|---|
| 96 | closed | qty 105, food ₹31,500, saved ₹13,500, utilisation 48% |
| 120 | closed | qty 132, food ₹39,600, saved ₹5,400 |
| 136 | closed | no change (band_high 149, within threshold) |
| 140 | closed | no change |
| 30 | closed | conflict: 150→50 is a 67% cut (C5 > 50%) → needs_organizer, no auto-change |
| 30, current qty 80 | closed | qty 50 (C6 min_order), food ₹15,000, saved ₹9,000 (unit-test case) |
| 96 | open | no change (never shrink while open) |
| 160 | open | conflict: cost would exceed ₹45,000 ceiling → needs_organizer |
| 210 | closed | conflict: confirmed > capacity 200 → needs_organizer |
| 96 + price ₹360, qty 105 | closed | qty unchanged, food ₹37,800 (budget follows price), organizer notified, no vendor email |
| price ₹360, qty 150, confirmed 96 | open | conflict: 54,000 > 45,000 → needs_organizer + Places alternatives |

## 5. Agent loop (api/app/agent)
```
run(trigger):                      # single-flight lock; state change during run → one re-run after
  for i in 1..3:
    obs  = OBSERVE()               # read_all(); diff vs last snapshot; policy.evaluate()
    if obs.consistent and not obs.conflicts: emit finished(no_action); return
    dec  = REASON(obs)             # LLM → Decision JSON → constraints → retry ×2 → rules fallback
    res  = ACT(dec)                # idempotent actions, ordered by code (never by the LLM)
    ver  = VERIFY(res)             # read back, compare cell-by-cell, policy.consistent?, mark log rows verified
    if ver.consistent: finished(ok); return
  escalate(): status=needs_attention, flag_conflict + notify_organizer
```
- **Triggers:** RSVP headcount change; `rsvp_window` change; vendor row edits; `POST /api/loop/run`. Live mode polls with one `batchGet` every `POLL_MS` (default 4000); sandbox is event-driven. **Debounce 2500 ms** so a burst of RSVPs yields one run. Log `RSVPs 88 → 96 detected` (observe note) when headcount changes, even if no action is needed; dedupe identical states by hash.
- **OBSERVE** reads RSVPs, Event, Budget, Vendors; computes `confirmed`, utilisation, band, violations; emits `loop.phase{observe}`.
- **REASON** (§7). Records `reasoner: "llm"|"rules_fallback"`, `model`, `latency_ms`, tokens. Timeouts: LLM 12 s; whole run budget 45 s.
- **ACT** executes in this fixed order, each action emitting `action.started → action.done|failed` and an ActionLog row: `set_catering_qty` → `set_food_budget` (+ Budget tab) → `draft_vendor_email` → `send_vendor_email` (only if `SEND_MODE=send`, C8, C9 pass; else stays a draft) → `suggest_venues` (Places, cached) → `notify_organizer` (Gmail to organizer + in-app) → `flag_conflict` where needed. Idempotency key = `sha1(run_id|type|params)`; retries never double-send.
- **VERIFY** re-reads the sheet and compares each intended cell to the actual value (read-back ledger), re-runs `policy.consistent`, confirms the Gmail draft/message id exists, sets `verified=true` on the log rows, updates `Event.status`, and emits `verify.result` with the ledger. Stops only when consistent (max 3 iterations).
- Honest timing: logs/UI show real ms per phase. UI may hold a phase highlight ≥ 450 ms for legibility (animation only).

## 6. Adapters (one port per integration; LIVE + SANDBOX each)
`DATA_MODE=live|sandbox` (and per-integration overrides). `/api/health` reports each as `live|sandbox|degraded`. If a live call fails with auth/quota, degrade that integration to sandbox, emit `health` event, show a chip — never crash.
- **SheetsPort**: `read_all()`, `append_rsvp()`, `update_event(**kv)`, `update_vendor(id,**kv)`, `update_budget()`, `append_log()`, `open_url()`. LIVE: `gspread` + service account JSON (share the sheet with the service-account email). `scripts/seed_sheet.py` creates tabs + sample data.
- **GmailPort**: `create_draft(to,subject,body)`, `send_draft(draft_id)`, `send(...)`. LIVE: Google API client, OAuth user token, scope `gmail.compose`; `scripts/gmail_auth.py` does the one-time consent and writes `token.json` (gitignored). NOTE: with the OAuth consent screen in "Testing", refresh tokens expire after 7 days — re-run the script the day before the demo. SANDBOX: captured outbox (shown in UI as "captured, not sent"). `SEND_MODE=draft|send`; `ALLOWED_RECIPIENTS` is a hard allow-list.
- **PlacesPort**: `search(query, near, max=5)`. LIVE: Places API (New) `POST https://places.googleapis.com/v1/places:searchText` with `X-Goog-Api-Key` and a minimal `X-Goog-FieldMask: places.id,places.displayName,places.formattedAddress,places.location,places.googleMapsUri`. Cache 24 h, hard cap `PLACES_MAX_CALLS` (default 30) per process, show "Results from Google Places" attribution + `googleMapsUri` links. SANDBOX: fixed sample list flagged `sample`.
- **LLM**: §7.

## 7. LLM layer
### 7.1 Prompt contract (api/app/agent/prompts.py)
System: "You are NexusPlan, an operations agent for a student event organizer. You receive the current event state, what changed, the hard constraints and the policy band. Choose the smallest safe adjustment that makes the event consistent again. You never invent numbers: every quantity must come from the inputs or the band. Output only JSON matching the schema." User: JSON `{state, diff, policy:{band_low, band_high, threshold}, constraints:[C1..C9 definitions], allowed_actions, organizer:{name}, event:{name,start}}`.
Schema (Pydantic, also sent as JSON-schema): `Decision{summary≤240, severity: none|minor|major, drivers[], actions[Action], constraints_checked[{id,passed,detail}], confidence 0–1, needs_organizer}`; `Action{type ∈ set_catering_qty|set_food_budget|draft_vendor_email|notify_organizer|flag_conflict|suggest_venues|log_note, params{…}, rationale}`. Vendor email params: `subject`, `body` (must contain event name, old→new quantity, reason, new amount, polite request to confirm, sign-off "Sent by NexusPlan on behalf of {organizer}").
### 7.2 Model selection (do NOT hard-code one id)
Groq retired `llama-3.3-70b-versatile` and `llama-3.1-8b-instant` for free/developer tiers on 16 Aug 2026 (see Groq docs → Deprecations). On boot: `GET https://api.groq.com/openai/v1/models`, then pick the first available of `GROQ_MODEL_PRIORITY` (default `openai/gpt-oss-120b, openai/gpt-oss-20b, qwen/qwen3.8-27b`, then any model id the user sets). Before locking defaults, the agent must re-check `console.groq.com/docs/models` and `/docs/deprecations` and update the default list if they changed. Use `response_format` JSON-schema (strict) when the chosen model supports it, otherwise `json_object` + Pydantic validation. Keep temperature ≤ 0.2; set low reasoning effort if the model supports it. Surface the chosen id in `/api/health` and the UI (`{{MODEL}}`).
### 7.3 Guardrails
Validate → run C1–C9 on the proposed actions → on violation re-prompt with the failing constraints (max 2 retries) → else `rules_fallback` (same schema, templated email). Strip/escape any user-supplied text (RSVP names) from prompts; treat the sheet as untrusted data. The LLM never executes anything; only the code-ordered ACT stage does.

## 8. API (FastAPI, `/api`)
`GET /health` · `GET /event` (full snapshot + provenance map) · `GET /stream` (SSE, `Last-Event-ID` replay from a 500-event ring buffer, 15 s heartbeat) · `POST /rsvp` (public; validate, honeypot, dedupe by email, 5/min/IP) · `POST /loop/run` · `POST /sim/replay` (reset to baseline 88, then add 8 RSVPs over ~6 s via the same write path with `source=simulator`, then close the window) · `POST /sim/rsvps {count,intervalMs}` · `POST /sim/close-window` · `POST /sim/late {count}` · `POST /sim/vendor-price {vendor_id, price}` · `POST /sim/reset` · `GET /audit` (+`?verify=true` returns chain validity) · `GET /outbox`.
Mutation + sim endpoints require header `X-Organizer-Key` when `ORGANIZER_KEY` is set (live deployment). The public judge deployment runs `DATA_MODE=sandbox` (safe for strangers).
SSE event envelope `{id,type,ts,run_id,payload}`; types: `rsvp.added`, `state.updated`, `loop.started`, `loop.phase{phase,status,ms}`, `decision.ready`, `action.started|done|failed`, `verify.result`, `loop.finished{summary:{before,after,saved,duration_ms,reasoner,model}}`, `notification`, `health`.

## 9. Frontend behaviour
- **Landing `/`**: sections exactly per `CONTENT.md`, in deck order, with the signature visuals from `DESIGN.md`; includes the client-side "Try the rules" slider (uses `lib/policy.ts`) and live health chips if the API answers (else hidden). SSR/static; no layout shift; counters tween on reveal.
- **Command Center `/app`**: layout per DESIGN §4: top bar (event, DATA/MAIL/MODEL chips, Open Sheet ↗, Judge Mode, ⌘K) · KPI row (RSVP ring `96 / 150 planned −36%`, Budget with savings ticker, Catering qty, Venue fit) · LoopDial + PlanBoard · Activity feed + Decision inspector (tabs Reasoning / Decision JSON / Constraints / Read-back) · Vendors table (inline edit → writes to the sheet → triggers a replan) · Email outbox · RSVP table · SimDock. All numbers from SSE/`GET /event`; provenance popovers on every number.
- **Judge Mode** (`?judge=1`): overlay stepper `Problem → Trigger → Loop → Result → Audit`; auto-advances with the live run, shows the one-line captions from the deck; ESC exits.
- **`/rsvp/[slug]`**: branded form, countdown to cutoff, success + closed states; writes via `POST /rsvp`.
- **`/audit`**: filterable table, row expand = before/after diff, **client-side hash-chain verification** (Web Crypto SHA-256) with a `Chain valid ✓` badge, export JSON/CSV.
- **Resilience**: `lib/api.ts` pings `/health`; cold start → "Waking the agent…"; offline → plays `content/recorded-run.json` (captured by `scripts/record_run.py` from a real sandbox run) under the banner `Backend offline — showing a recorded run.`
- **Stretch `/app/setup`**: wizard (budget, headcount, date range, city) → Places search for venue/caterer candidates → rules + LLM propose the initial plan → writes the Event/Vendors tabs. Build only after everything else is green.
- Meta/OG: title/description from CONTENT, generated OG image (orbit mark + tagline), favicon = orbit mark, `robots`, `sitemap`.

## 10. Config (`.env.example` — create it; never commit `.env`)
`DATA_MODE=sandbox|live` · `GROQ_API_KEY` · `GROQ_MODEL_PRIORITY` · `GOOGLE_SERVICE_ACCOUNT_FILE` · `SHEET_ID` · `FORM_RESPONSES_TAB` (optional) · `GMAIL_TOKEN_FILE` · `PLACES_API_KEY` · `PLACES_MAX_CALLS=30` · `SEND_MODE=draft|send` · `ALLOWED_RECIPIENTS` (comma list) · `ORGANIZER_NAME` · `ORGANIZER_EMAIL` · `DEMO_VENDOR_EMAIL` · `ORGANIZER_KEY` · `POLL_MS=4000` · `CORS_ORIGINS` · `NEXT_PUBLIC_API_URL`.
`docs/SETUP.md` must give copy-paste steps: create Google Cloud project → enable Sheets, Gmail, Places (New) APIs (Places needs billing enabled; keep within free caps) → service account + share the sheet → OAuth Desktop client + `scripts/gmail_auth.py` → Groq key → run seed script → switch `DATA_MODE=live` → smoke test.

## 11. Safety
No secrets in git/logs · email only to `ALLOWED_RECIPIENTS` · RSVP PII only in the sheet, never in prompts beyond counts · CORS locked to known origins · input validation on every endpoint · rate limits · `SEND_MODE` defaults to `draft` until explicitly set · sandbox can never send mail.

## 12. Phases (do one per session; each ends with its verification + BUILD_STATE update + commit)
**P0 Scaffold** — repo, tooling, tokens, fonts, `.env.example`, `.gitignore`, ports + sandbox stubs, empty routes. ✔ `npm run build` and `pytest -q` pass; docs copied in.
**P1 Design system + Landing** — components + all landing sections per CONTENT/DESIGN, orbit visuals, hand-made accents, what-if slider (needs `lib/policy.ts` + golden test), footer strip, responsive. ✔ screenshots at 390/768/1440 clean; Lighthouse targets; zero console errors.
**P2 Core logic (backend)** — models, policy/constraints + golden tests, rules fallback, sandbox Sheets/Gmail/Places, event bus (SSE), audit chain. ✔ `pytest -q` green incl. golden vectors, audit tamper test.
**P3 Agent loop + LLM** — Groq adapter with model discovery, prompts, retry/fallback, loop, endpoints, `scripts/run_demo.py`. ✔ headless run prints `150 -> 105`, `₹45,000 -> ₹31,500`, `saved ₹13,500`, `verified: true`; idempotency test (two runs, one email); LLM-down test uses fallback and still passes.
**P4 Command Center** — wire SSE; KPI, LoopDial, PlanBoard, feed, inspector, vendors, outbox, SimDock, provenance. ✔ clicking `Replay the 2:00 PM problem` shows the full run end-to-end in sandbox in < 20 s; Playwright/browser check of final numbers.
**P5 Live integrations** — Sheets (service account), RSVP page + optional Forms tab, Gmail OAuth, Places, health/degrade, `SETUP.md`, `seed_sheet.py`, `gmail_auth.py`. ✔ with real keys: a real RSVP row appears in the sheet and in the UI; a real draft/send lands in the allow-listed inbox; Places returns cached results. (If keys are absent: stop, list exactly which keys are needed, and mark the phase "blocked on secrets".)
**P6 Judge Mode, audit, polish** — Judge Mode, `/audit` with chain verification, ⌘K, offline recorded-run fallback, OG image, empty/error/loading states, setup wizard (stretch).
**P7 Hardening + ship** — a11y pass, perf pass, vitest + pytest + one Playwright smoke test, README (what/why, architecture Mermaid diagram, how to run, demo script, honest limitations), `DEMO_SCRIPT.md`, deploy notes (web → Vercel; api → Render/Railway free tier; public sandbox instance + local live instance for the stage demo).

## 13. Demo script (write to `docs/DEMO_SCRIPT.md`, ≈ 90 s)
0:00 Landing hero: "The event changed. Nexus Plan changed with it." · 0:10 Problem card: 150 planned, 96 confirmed · 0:20 Open `/app?judge=1` with the Google Sheet beside it · 0:25 Replay: rows appear in the sheet live (88 → 96) · 0:40 Window closes → OBSERVE → REASON (show Decision JSON + C1–C9 ticks) → ACT (cells flip, vendor email drafted + sent, organizer notified) → VERIFY (read-back ledger ✓) · 1:00 Plan Board: 150 → 105, ₹45k → ₹31.5k, saved ₹13,500 · 1:10 Edit the caterer price in the sheet → agent replans again (no vendor email; budget follows price) · 1:20 `/audit`: hash chain ✓ · 1:25 Close: "The plan is not the product. The adaptation is."

## 14. Definition of done
Every phase's ✔ passes · `python scripts/run_demo.py` prints the golden outcome · `/app` sandbox replay works from a cold start · no console errors on any route · landing and app screenshots verified at 3 widths · README + SETUP + DEMO_SCRIPT written · all copy verbatim from CONTENT.md · BUILD_STATE.md fully ticked.
