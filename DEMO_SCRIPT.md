# NexusPlan — 90-Second Judge Walkthrough

> **Goal**: Show the full closed-loop agent cycle, explain what makes it non-trivial, and let the judge inspect the cryptographic audit trail — all in 90 seconds.  
> **Sandbox Note**: The public demo runs in sandbox mode — emails are drafted in the Outbox and never sent.

---

## Timeline

### 0:00 — Landing Hero
- Show headline: *"Plan the event. Then let the plan change."*
- Point out the `Start here` 3-step strip and live `Event Control` preview card (`96 / 150 planned`, `SANDBOX DEMO`).

### 0:10 — Problem Band
- Highlight the 2:00 PM Problem (`150 guests planned` struck through -> `96 actually confirmed`) and the 4 broken handoff nodes.

### 0:25 — Interactive Demo Band
- Drag the notched RSVP slider on the landing page to **96**: watch Catering flip `150 -> 105`, Food Budget `₹45,000 -> ₹31,500`, and `SAVED ₹13,500` stamp appear.

### 0:40 — Command Center (`/app?judge=1`)
- Click **`Run the demo`** (or **`Replay the 2:00 PM problem`** inside `Sim Controls (S)`).
- Watch the 4-step Orbit dial illuminate **Observe (Mint) → Reason (Sun) → Act (Pink) → Verify (Sky)**.
- Inspect **Decision Inspector** (`Constraints C1–C9` + `Read-Back Ledger`) and **Drafted Emails (Outbox)** (`DRAFTED ONLY`).

### 1:10 — Live Vendor Edit (Idempotency Check C9)
- Edit the caterer price per plate in **Vendors & Commitments** and click **Save**: budget recalculates dynamically while C9 skips duplicate vendor drafts when quantity didn't change.

### 1:20 — Cryptographic Audit Trail (`/audit`)
- Open `/audit`, point to **`CHAIN VERIFIED (WEB CRYPTO)`**, expand any row to show `prev_hash` + `hash`, or export JSON/CSV.

### 1:25 — Closing
- *"The plan is not the product. The adaptation is."*
- Credits: **Amogh Mani Tripathi · Arnav Mukharji** · **Track 06 — AI Event Planning Agent**.
