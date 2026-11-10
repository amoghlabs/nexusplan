# DEMO_SCRIPT.md — NexusPlan 90-Second Walkthrough

Target duration: ~90 seconds. Designed for live judge presentation.

---

## Timeline

- **0:00 — Landing Hero**
  - Show headline: *"The event changed. Nexus Plan changed with it."*
  - Point out real-time status chips and live architecture overview.

- **0:10 — Problem Card**
  - Highlight the 2:00 PM Problem: 150 planned guests, only 96 confirmed.
  - Explain the gap: spreadsheet updates don't trigger operational actions.

- **0:20 — Open Command Center**
  - Navigate to `/app?judge=1` with side-by-side view of the state (Google Sheet / Sandbox).

- **0:25 — Replay the 2:00 PM Problem**
  - Click `Replay the 2:00 PM problem` in SimDock.
  - Live RSVPs update from 88 → 96.

- **0:40 — Agent Execution Loop**
  - **OBSERVE**: Agent detects window closing at cutoff and 96 confirmed.
  - **REASON**: Groq LLM evaluates policy band + checks constraints C1–C9.
  - **ACT**:
    - Catering qty recalculated: 150 → 105.
    - Food budget adjusted: ₹45,000 → ₹31,500 (Saved ₹13,500).
    - Vendor notification drafted & sent.
    - Organizer notified.
  - **VERIFY**: Read-back ledger confirms all changes match target state.

- **1:00 — Plan Board & Metrics**
  - Verify KPIs: Catering 105, Saved ₹13,500, Venue fit 48% with advisory.

- **1:10 — Manual Vendor Edit**
  - Edit vendor price in sheet → Agent re-evaluates budget automatically without resending vendor email (idempotency C9).

- **1:20 — Tamper-Evident Audit**
  - Open `/audit` page.
  - Verify client-side SHA-256 hash chain: `Chain valid ✓`.

- **1:25 — Closing**
  - *"The plan is not the product. The adaptation is."*

