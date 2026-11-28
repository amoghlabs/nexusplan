# NexusPlan — 90-Second Judge Walkthrough

> **Goal**: Show the full closed-loop agent cycle, explain what makes it non-trivial, and let the judge inspect the cryptographic audit trail — all in 90 seconds.

---

## Before You Start

1. Start the backend: `cd api && uvicorn app.main:app --port 8000`
2. Start the frontend: `cd web && npm run dev`
3. Open `http://localhost:3000/app` in a full-screen window
4. Have the terminal visible in a split pane (optional but impressive)

---

## The Script

### Slide 0 — Problem (0–10 s)

> *"You're running a 150-person tech event. At 2 PM the RSVP window closes — only 96 people confirmed. You have catering pre-booked for 150 and a ₹45,000 budget locked. What do you do?"*

Point to the **KPI row** at the top: Confirmed RSVPs · Catering Qty · Budget Used · Last Action.

---

### Slide 1 — Trigger the loop (10–25 s)

1. Press **`S`** to open the SimDock at the bottom of the screen.
2. Click **"Replay RSVPs"** — watch the feed populate with RSVP events.
3. Click **"Close RSVP Window"** — this is the trigger.

> *"The agent observes the closed window, sees 96 RSVPs vs 150 planned, and enters the reasoning phase."*

Watch the **LoopDial** in the centre — the OBSERVE ring lights up teal, then REASON lights amber.

---

### Slide 2 — Watch it reason and act (25–45 s)

> *"The agent sends the full context — guest count, constraints, budget — to the LLM. It checks 9 hard constraints before accepting any action."*

Point to the **Activity Feed** (right column):
- Phase dots: teal (OBSERVE) → amber (REASON) → magenta (ACT)
- Expand any event to see the raw JSON payload

Click the most recent **ACT** event to open the **Decision Inspector**:
- **Reasoning tab**: the LLM's natural language justification
- **Constraints tab**: C1–C9 grid — all green ticks
- **Ledger tab**: cell-by-cell read-back verification

> *"Every cell the agent writes is immediately read back and compared. If there's a mismatch, the loop flags it."*

---

### Slide 3 — See the result (45–60 s)

Point to the **PlanBoard** (left column):

```
Catering:  150  →  105   (saved headroom for 10%)
Budget:  ₹45,000  →  ₹31,500
Savings:  ₹13,500
```

> *"Catering drops from 150 to 105 — not 96, because constraint C1 requires a 10% buffer above confirmed guests. Budget adjusts proportionally. ₹13,500 saved, automatically."*

Point to the **Outbox panel**: a draft vendor email is waiting, ready to send once the user approves.

---

### Slide 4 — Audit chain (60–80 s)

Navigate to `http://localhost:3000/audit` (or press **`⌘K`** and search "audit").

> *"Every decision is cryptographically chained. Each entry hashes the previous one — like a mini blockchain for event ops."*

Point to the **Chain valid ✓** green badge at the top.

Click any row to expand the hash details:
- `hash`: SHA-256 of this entry's canonical JSON
- `prev_hash`: links to the previous entry
- `summary`: human-readable what changed

Click **Export JSON** — the entire ledger downloads as a verifiable file.

> *"You can hand this to any auditor. The chain is verified client-side in the browser using the Web Crypto API — no server needed."*

---

### Slide 5 — Wrap (80–90 s)

> *"No hardcoded numbers. No mocked state. Every KPI you see is computed live from the policy engine. The agent runs the same loop whether this is a 100-person meetup or a 10,000-person conference — just change the constraints."*

Press **`J`** to open the Judge Overlay for a visual recap of the 5-phase story.

---

## Key Numbers to Know

| Metric | Value |
|--------|-------|
| Confirmed RSVPs | 96 |
| Original catering | 150 |
| Adjusted catering | 105 (96 × 1.1, rounded up) |
| Original budget | ₹45,000 |
| Adjusted budget | ₹31,500 |
| Savings | ₹13,500 |
| Constraints checked | 9 (C1–C9) |
| Backend tests | 88 passed |
| Frontend tests | 15 passed |
| Audit chain | verified: true |

---

## If Something Goes Wrong

| Issue | Fix |
|-------|-----|
| Backend not running | `cd api && uvicorn app.main:app --port 8000` |
| KPIs show "—" | Check the orange offline banner — the app is in recorded-run mode (still fully demoable) |
| Loop doesn't trigger | Click Reset in SimDock, then Replay RSVPs → Close Window |
| Audit chain badge red | Re-run `python scripts/record_run.py` and hard-refresh |

---

## Offline Demo Mode

If the backend is unavailable, the Command Center automatically shows a banner:

> **Backend offline — showing a recorded run**

All KPIs, the activity feed, audit chain, and plan board are populated from `web/content/recorded-run.json` — a pre-recorded verified run. The demo is fully presentable without a running backend.
