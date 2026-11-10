# NexusPlan

> **Plan the event. Then let the plan change.**  
> Ascendant Agents · Track 06 (AI Event Planning Agent) · Team **Neural Nexus**

A closed-loop AI agent that watches live RSVPs, reasons over event state against hard constraints (C1–C9), and autonomously takes the next operational action (updating Google Sheets, drafting/sending vendor emails, adjusting budgets, and logging a tamper-evident audit chain).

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

## Quickstart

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

Verify tests:
```bash
cd api
pytest -q
```

### 2. Frontend (Next.js)
```bash
cd web
npm install
npm run dev # http://localhost:3000
```

Verify checks:
```bash
npm run typecheck
npm run lint
npm run build
```

### 3. Headless Demo
```bash
python scripts/run_demo.py
```

---

## Modes & Adapters
Every integration supports both `LIVE` and `SANDBOX` modes via clean interfaces:
- **SheetsPort**: Real Google Sheet via service account vs in-memory/file JSON sandbox.
- **GmailPort**: Real Gmail OAuth drafts/sends vs sandbox outbox recorder.
- **PlacesPort**: Real Google Places API with 24h cache vs mock venue suggestions.
- **LLMPort**: Groq API with automatic model discovery vs deterministic rules fallback.

---

## License
MIT — Team Neural Nexus

