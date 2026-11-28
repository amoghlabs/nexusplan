# NexusPlan — 90-Second Judge Walkthrough

> **Goal**: Show the full closed-loop agent cycle, explain what makes it non-trivial, and let the judge inspect the cryptographic audit trail — all in 90 seconds.

---

## Before You Start

1. Start the backend: `cd api && .venv\Scripts\activate && uvicorn app.main:app --port 8000`
2. Start the frontend: `cd web && npm run dev`
3. Open `http://localhost:3000` (and keep `http://localhost:3000/app?judge=1` ready)

---

## Timeline

### 0:00 — Landing Hero
- Show headline: *"The event changed. Nexus Plan changed with it."*
- Highlight live integration chips (if backend is running) and interactive "Try the rules" slider powered by `web/lib/policy.ts`.

### 0:10 — Problem Card
- Explain the 2:00 PM cutoff problem: **150 planned guests**, **₹45,000 budget**, only **96 confirmed**.
- Static sheets do not shrink orders or notify caterers autonomously.

### 0:20 — Open Command Center (`/app?judge=1`)
- Judge Mode opens the 5-step guided deck overlay (`ESC` closes, `←`/`→` steps through).
- Point to the KPI Row: Confirmed RSVPs, Catering Qty, Food Budget & Savings, Venue Fit.

### 0:25 — Replay the 2:00 PM Problem
1. Press **`S`** if SimDock is collapsed, or use Judge Mode directly.
2. Click **`Replay the 2:00 PM problem`** (`88 -> 96` RSVPs stream in, then the RSVP window closes).

### 0:40 — Watch Observe -> Reason -> Act -> Verify
- **LoopDial**: rings illuminate sequentially (`OBSERVE` teal -> `REASON` amber -> `ACT` magenta -> `VERIFY` mint) with real millisecond timings.
- **Activity Feed**: live SSE log entries appear with expandable JSON payloads.
- **Decision Inspector**:
  - **Reasoning tab**: summary and actions (`set_catering_qty`, `set_food_budget`, `draft_vendor_email`).
  - **Constraints tab**: all **C1–C9** checks pass (`C1` never under-feed `105 >= 96`, `C4` upper band limit with 10% buffer `floor(96 * 110 / 100) = 105`, etc.).
  - **Ledger tab**: cell-by-cell read-back verification confirms written cells match expected state.

### 1:00 — PlanBoard & Outbox
- Point to **PlanBoard**:
  - Catering: `150 -> 105`
  - Food budget: `₹45,000 -> ₹31,500`
  - Computed savings: **`₹13,500`**
- Point to **Outbox**: drafted caterer email is captured in sandbox (`draft` / `captured`), never falsely claiming a real email was sent unless `SEND_MODE=send`.

### 1:10 — Live Vendor Price Edit (Idempotency Check C9)
- In **Vendors & Commitments**, click **Edit Price** on the caterer and change per-plate price.
- The agent replans the budget dynamically (`food_budget` follows price) while **C9 idempotency** skips duplicate vendor notification when quantity didn't change.

### 1:20 — Cryptographic Audit Trail (`/audit`)
- Press **`⌘K`** -> select **Go to /audit Ledger** (or navigate to `/audit`).
- Point to **`Chain valid ✓ (Web Crypto Verified)`** badge computed client-side via `SubtleCrypto` SHA-256.
- Click any row to inspect `prev_hash`, sealed `hash`, and canonical payload, or export **JSON / CSV**.

### 1:25 — Closing
- *"The plan is not the product. The adaptation is."*

---

## Offline Fallback Mode

If the backend is stopped during presentation, `/app` displays **`Backend offline — showing a recorded run.`** and seamlessly loads [`web/content/recorded-run.json`](web/content/recorded-run.json) with a pre-verified SHA-256 audit chain so the walkthrough cannot hard-fail.
