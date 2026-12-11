# NexusPlan

> **Plan the event. Then let the plan change.**  
> Track 06 — AI Event Planning Agent · Theme: Open Innovation  
> **Amogh Mani Tripathi · Arnav Mukharji**

A closed-loop event operations agent that watches live RSVPs, checks constraints (C1–C9), adjusts catering and budgets automatically, drafts vendor updates, and seals a tamper-evident SHA-256 audit log.

**Canonical demo outcome:**
```
150 -> 105, ₹45,000 -> ₹31,500, saved ₹13,500, verified: true
```

> **Sandbox Mode Note:** By default, NexusPlan runs cleanly in **sandbox mode** (`DATA_MODE=sandbox`, `SEND_MODE=draft`) with **zero API keys required**. In sandbox mode, emails are **drafted in the in-app Outbox and never sent** (`SEND_MODE` must be explicitly configured alongside OAuth credentials for live sending).

The demo uses open-source packages and local/sample integrations. Optional Groq, Google Sheets, Gmail, and Places credentials are only needed if you choose to enable those live services.

---

## What It Is

When 150 seats are planned at ₹300/plate (₹45,000 food budget ceiling) and the RSVP window closes at 2:00 PM with 96 confirmed guests, static spreadsheets stay stale.

NexusPlan runs a continuous **Observe → Reason → Act → Verify** closed loop:
1. **Observe (Mint)** — Reads RSVPs, event targets, budget, and vendors; detects headcount shifts and evaluates integer-arithmetic policy bounds.
2. **Reason (Sun)** — Prompts Groq LLM (with auto-retry and deterministic rules fallback) to produce a constrained `Decision` JSON.
3. **Act (Pink)** — Executes idempotent actions in fixed code order (`set_catering_qty`, `set_food_budget`, `draft_vendor_email`, optional live send if explicitly enabled, `suggest_venues`, `notify_organizer`, `flag_conflict`).
4. **Verify (Sky)** — Re-reads every modified cell into a read-back verification ledger and seals a canonical JSON SHA-256 hash chain in `ActionLog`.

---

## Architecture Overview

```mermaid
flowchart LR
    subgraph State ["Google Sheets / Sandbox JSON (State of Record)"]
        Event["Event Tab"]
        RSVP["RSVP Tab"]
        Budget["Budget Tab"]
        Vendors["Vendors Tab"]
        ActionLog["ActionLog (Hash Chained)"]
    end

    subgraph Loop ["NexusPlan Agent Loop"]
        direction TB
        Observe["01 OBSERVE (Mint)<br/>Read live RSVPs & policy band"]
        Reason["02 REASON (Sun)<br/>Groq LLM + C1–C9 guardrails"]
        Act["03 ACT (Pink)<br/>Update state & draft emails"]
        Verify["04 VERIFY (Sky)<br/>Read-back ledger verification"]
        Observe --> Reason --> Act --> Verify
    end

    subgraph External ["Tools & World"]
        Groq["Groq API"]
        Gmail["Gmail API (draft default)"]
        Places["Google Places API"]
    end

    State --> Observe
    Reason --> Groq
    Act --> Gmail
    Act --> Places
    Act --> State
    Verify --> State
```

---

## Screenshots

Before and after captures at `1440px`, `1024px`, and `390px` live in:
- Before pass: [`docs/screenshots/before/`](docs/screenshots/before/)
- After pass: [`docs/screenshots/after/`](docs/screenshots/after/)

---

## Quickstart — Run Locally (Sandbox Mode)

### Prerequisites
- Node.js 18+ / 20+
- Python 3.11+

### 1. Backend (FastAPI)
```bash
cd api
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Linux/macOS:
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend (Next.js)
```bash
cd web
npm install
# Copy once; the sample points the same-origin /api proxy at the local FastAPI server.
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local` for the copy step. The web app sends requests to `/api/*`; Next.js proxies those requests to `NEXT_PUBLIC_API_URL` so browser requests stay same-origin.

Open:
- Landing page: `/`
- Command Center: `/app` (or `/app?judge=1` for Judge Mode)
- Cryptographic Audit Log: `/audit`
- Setup Wizard: `/app/setup`
- Guest RSVP Form: `/rsvp/campus-meetup`

### 3. Docker Compose (local full stack)
```bash
docker compose up --build
```

### 4. Headless Golden Demo & Tests
```bash
# From repo root (with api/.venv active)
python scripts/run_demo.py
# Output: 150 -> 105, ₹45,000 -> ₹31,500, saved ₹13,500, verified: true

# Backend tests (from api/)
python -m pytest -q tests/        # 89 passed

# Frontend checks (from web/)
npm test                           # 15 passed (policy vectors + Web Crypto audit chain)
npm run typecheck                  # 0 errors
npm run lint                       # 0 warnings
npm run build                      # clean production build
```

---

## Constraints Enforced (C1–C9)

Implemented identically across [`api/app/agent/constraints.py`](api/app/agent/constraints.py), [`api/app/agent/policy.py`](api/app/agent/policy.py), and [`web/lib/policy.ts`](web/lib/policy.ts), verified by [`shared/golden.json`](shared/golden.json):

| ID | Rule |
|----|------|
| **C1** | Never under-feed: `catering_qty >= confirmed` |
| **C2** | Within venue capacity: `catering_qty <= venue_capacity` |
| **C3** | Within budget ceiling: `catering_qty * per_plate <= food_budget_ceiling` |
| **C4** | Upper band limit (when `rsvp_window == "closed"`): `catering_qty <= band_high` |
| **C5** | Single-step cut limit: reduction `<= 50%` of current qty (else escalate to organizer) |
| **C6** | Minimum order floor: `catering_qty >= vendor.min_order` |
| **C7** | Change cutoff deadline: `hours_to_event >= vendor.change_cutoff_hours` (else escalate) |
| **C8** | Allowlisted recipient: email target in `ALLOWED_RECIPIENTS` |
| **C9** | Idempotent notification: skip vendor draft if `last_notified_qty == proposed_qty` |

---

## Deployment

Exact step-by-step instructions for deploying **Vercel (`web/`)**, **Render / Railway (`api/`)**, and **Docker Compose** are in [`docs/DEPLOY.md`](docs/DEPLOY.md).

Summary:
- **Public frontend (Vercel)**: root directory `web/`, set `NEXT_PUBLIC_API_URL` to the deployed FastAPI origin and `NEXT_PUBLIC_APP_URL` to the Vercel URL.
- **Public backend (Render/Railway)**: root directory `api/`, uses `api/Dockerfile` / `render.yaml` with `DATA_MODE=sandbox` and `SEND_MODE=draft`. Browser traffic uses Vercel's same-origin `/api/*` proxy, so CORS configuration is not required for the web app.

---

## Honest Limitations

- **Single event & organizer in MVP**: Designed around one active event tab; multi-event memory and inbound vendor reply parsing are roadmap items only.
- **Sandbox defaults**: Public deployments run with `DATA_MODE=sandbox` and `SEND_MODE=draft` so visitors never send real emails or mutate live sheets.
- **LLM fallback**: If `GROQ_API_KEY` is omitted, hits quota, or times out, the loop seamlessly falls back to deterministic rules (`rules_fallback`) and cached demo state so the walkthrough stays functional.
- **Google OAuth Testing expiry**: When configured for live mode (`docs/SETUP.md`), Google Cloud apps in Testing expire refresh tokens after 7 days.

---

## License

MIT — Amogh Mani Tripathi · Arnav Mukharji

The project license is in [`LICENSE`](LICENSE). Bundled fonts retain their SIL Open Font License terms; see [`web/app/fonts/README.md`](web/app/fonts/README.md).

