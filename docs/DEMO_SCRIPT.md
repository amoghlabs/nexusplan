# NexusPlan — 90-Second Judge Walkthrough

Target duration: ~90 seconds. Designed for live presentation in **Sandbox Mode** (`DATA_MODE=sandbox`, `SEND_MODE=draft` — emails are drafted, never sent).

---

## Timeline

- **0:00 — Landing Hero**
  - Show headline: *"Plan the event. Then let the plan change."*
  - Point out the `Start here` strip and the `SANDBOX DEMO` Event Control preview (`96 / 150 planned`).

- **0:10 — Problem Band**
  - Highlight the 2:00 PM Problem: **150 planned guests**, **₹45,000 food budget**, only **96 confirmed**.

- **0:20 — Interactive Demo Slider**
  - Adjust the notched slider to **96** and show live policy computation: **150 -> 105**, **₹45,000 -> ₹31,500**, **SAVED ₹13,500**.

- **0:35 — Open Command Center (`/app?judge=1`)**
  - Click **`Run the demo`** (or open `Sim Controls (S)` -> `Replay the 2:00 PM problem`).
  - Live RSVPs update `88 -> 96` and close the window at 14:00 IST.

- **0:45 — Agent Execution Loop**
  - **OBSERVE (Mint)**: Agent detects window closing and 96 confirmed.
  - **REASON (Sun)**: Evaluates policy band + checks constraints C1–C9.
  - **ACT (Pink)**: Recalculates catering `150 -> 105`, food budget `₹45,000 -> ₹31,500`, saves **₹13,500**, and **drafts** the caterer email in Outbox.
  - **VERIFY (Sky)**: Read-back ledger confirms written state matches target state.

- **1:10 — Manual Vendor Edit (C9 Idempotency)**
  - Edit caterer price per plate in Vendors table -> agent replans budget without drafting duplicate vendor emails when meal qty is unchanged.

- **1:20 — Tamper-Evident Audit (`/audit`)**
  - Verify client-side SHA-256 hash chain: **`CHAIN VERIFIED (WEB CRYPTO)`**.

- **1:25 — Closing**
  - *"The plan is not the product. The adaptation is."* — **Amogh Mani Tripathi · Arnav Mukharji** (`Track 06 — AI Event Planning Agent`).
