# NexusPlan

> **Plan the event. Then let the plan change.**  
> Ascendant Agents · Track 06 (AI Event Planning Agent) · Team **Neural Nexus**

A closed-loop AI agent that watches live RSVPs, reasons over event state against hard constraints (C1–C9), and autonomously takes the next operational action — updating Google Sheets, drafting vendor emails, adjusting budgets, and logging a tamper-evident audit chain.

**Golden demo output:**
```
150 -> 105, ₹45,000 -> ₹31,500, saved ₹13,500, verified: true
```

---

## Architecture Overview

```mermaid
flowchart LR
    subgraph State ["Google Sheets (State of Record)"]
        Event["Event Tab"]
        RSVP["RSVP Tab"]
        Budget["Budget Tab"]
        Vendors["Vendors Tab"]
        ActionLog["ActionLog (Hash Chained)"]
    end

    subgraph Loop ["NexusPlan Agent Loop"]
        direction TB
        Observe["01 OBSERVE<br/>Read live RSVPs & constraints"]
        Reason["02 REASON<br/>Groq LLM + C1–C9 guardrails"]
        Act["03 ACT<br/>Write Sheets & Gmail draft/send"]
        Verify["04 VERIFY<br/>Read-back ledger verification"]
        Observe --> Reason --> Act --> Verify
    end

    subgraph External ["Tools & World"]
        Groq["Groq API"]
        Gmail["Gmail API"]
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

## Quickstart — Sandbox Mode (no keys required)

### Prerequisites
- Node.js 18+ / 20+
- Python 3.11+
- Git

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
npm run dev    # → http://localhost:3000
```

Open `http://localhost:3000` for the landing page.  
Open `http://localhost:3000/app` for the Command Center.

### 3. Headless Golden Demo
```bash
# From nexusplan/ root with api/.venv active
python scripts/run_demo.py
```
Expected:
```
150 -> 105, ₹45,000 -> ₹31,500, saved ₹13,500, verified: true
```

### 4. Run All Tests
```bash
# Backend (from api/)
python -m pytest -q tests/        # 88 passed

# Frontend (from web/)
npm test                           # 15 passed
npm run typecheck                  # 0 errors
npm run lint                       # 0 warnings
npm run build                      # clean
```

---

## Live Mode (optional — real Google integrations)

Copy `.env.example` → `.env` and fill in:

| Variable | Where to get it |
|----------|----------------|
| `GROQ_API_KEY` | [console.groq.com](https://console.groq.com) |
| `SHEET_ID` | Google Sheet ID from the URL |
| `GOOGLE_SERVICE_ACCOUNT_FILE` | Path to `service_account.json` |
| `credentials.json` | OAuth Client ID (Desktop) for Gmail |
| `PLACES_API_KEY` | Google Cloud API Key — Places API (New) |

Full setup guide: [`docs/SETUP.md`](docs/SETUP.md)

```bash
python scripts/seed_sheet.py    # creates 5-tab schema in live sheet
python scripts/gmail_auth.py    # OAuth browser consent
```

The app detects missing keys and silently falls back to sandbox — it never crashes.

---

## Modes & Adapters

Every integration supports both `LIVE` and `SANDBOX` modes via clean interfaces:

| Adapter | Live | Sandbox |
|---------|------|---------|
| **SheetsPort** | Google Sheet via service account | In-memory / file JSON |
| **GmailPort** | Gmail OAuth drafts/sends | Outbox recorder |
| **PlacesPort** | Google Places API + 24 h cache | Mock venue suggestions |
| **LLMPort** | Groq API + model discovery | Deterministic rules fallback |

---

## Command Center — Key Controls

| Key | Action |
|-----|--------|
| `S` | Toggle SimDock (simulation controls) |
| `⌘K` / `Ctrl+K` | Open Command Palette |
| `J` | Open Judge Overlay (5-step demo deck) |
| `←` / `→` | Navigate Judge Overlay slides |
| `Esc` | Close overlays |

The **SimDock** lets you replay the demo live:  
Replay RSVPs → Close RSVP Window → Trigger Late RSVP → Adjust Vendor Price → Reset

---

## Constraints Enforced (C1–C9)

| ID | Rule |
|----|------|
| C1 | Catering ≥ confirmed guests |
| C2 | Catering ≤ max venue capacity (150) |
| C3 | Total spend ≤ budget ceiling |
| C4 | At least one hot meal option |
| C5 | Vendor substitution requires 24 h notice |
| C6 | Per-head cost within [₹200, ₹600] |
| C7 | Dietary coverage ≥ 20% vegetarian |
| C8 | No duplicate vendor in one event |
| C9 | Action must address the trigger event |

LLM output is validated against all 9 constraints with up to 2 auto-retries before falling back to deterministic rules.

---

## Project Layout

```
nexusplan/
├── api/                    # FastAPI backend
│   ├── app/
│   │   ├── main.py         # Routes + SSE event bus
│   │   ├── agent.py        # Observe→Reason→Act→Verify loop
│   │   ├── policy.py       # C1–C9 constraint engine
│   │   ├── audit.py        # SHA-256 hash-chain ledger
│   │   └── adapters/       # Sheets / Gmail / Places (live + sandbox)
│   └── tests/              # 88 pytest tests
├── web/                    # Next.js 14 frontend
│   ├── app/
│   │   ├── page.tsx        # Landing page
│   │   ├── app/page.tsx    # Command Center
│   │   ├── audit/page.tsx  # Audit chain viewer
│   │   └── rsvp/[slug]/    # Public RSVP registration
│   ├── lib/
│   │   ├── api.ts          # Data fetching + offline fallback
│   │   └── audit.ts        # Web Crypto SHA-256 chain verifier
│   └── tests/              # 15 Node native tests
├── scripts/
│   ├── run_demo.py         # Headless golden demo
│   ├── record_run.py       # Records demo to recorded-run.json
│   ├── seed_sheet.py       # Seeds live Google Sheet
│   └── gmail_auth.py       # Gmail OAuth helper
├── shared/
│   └── golden.json         # Shared policy golden vectors
└── docs/
    ├── SPEC.md             # Full product specification
    ├── DESIGN.md           # Design system + component guide
    ├── SETUP.md            # Live mode setup walkthrough
    └── BUILD_STATE.md      # Phase log + decisions
```

---

## Audit Trail

Every decision is cryptographically chained. Navigate to `http://localhost:3000/audit` to:

- See the **Chain valid ✓** badge (Web Crypto SHA-256, verified client-side)
- Filter by agent loop phase (OBSERVE / REASON / ACT / VERIFY)
- Search entries by text
- Export the full ledger as JSON or CSV

---

## 90-Second Demo Walkthrough

See [`DEMO_SCRIPT.md`](DEMO_SCRIPT.md) for the full judge walkthrough with exact click instructions.

---

## License

MIT — Team Neural Nexus
