# CONTENT.md — exact copy + seed data (verbatim, from the Neural Nexus deck)

Rules: use these strings exactly (curly quotes and “→” included). `{{MODEL}}` is filled at runtime with the model id the API actually used. Where the deck says "Llama", the site says "LLM" in static copy and shows `{{MODEL}}` wherever it is dynamic (Groq retired its Llama models for free-tier use on 16 Aug 2026, so the deck's wording is out of date — do not claim Llama anywhere).

## Global
- Product: **NexusPlan** · Team: **Neural Nexus** · Event: **ASCENDANT AGENTS / TRACK 06** · Track pill: `TRACK 06  /  EVENT PLANNING AGENT`
- Footer strip (every page): `NEURAL NEXUS / ASCENDANT AGENTS / TRACK 06`
- Phase names: OBSERVE (teal) · REASON (amber) · ACT (magenta) · VERIFY (mint)
- Team members / links: read from `web/content/team.ts` (placeholder `[Add team names]`; do not invent).
- SEO title: `NexusPlan — Plan the event. Then let the plan change.` · Description: `A closed-loop AI agent that watches live RSVPs, reasons over the event state, and takes the next operational action.`

## Landing §0 Hero
Kicker: ASCENDANT AGENTS · Pill: TRACK 06  /  EVENT PLANNING AGENT · Title: NEXUSPLAN
Tagline (2 lines): "Plan the event." / "Then let the plan change."
Sub: A closed-loop AI agent that watches live RSVPs, reasons over the event state, and takes the next operational action.
Phase pills: OBSERVE · REASON · ACT · VERIFY
Sign-off: **Neural Nexus** — Real tools. Real state. Real replanning.
Event Control card: label EVENT CONTROL · title Neural Nexus Meet-Up · RSVP **96** / 150 planned · BUDGET **₹84k** venue + food + vendor · AGENT ACTIVITY:
`14:03 96 RSVPs detected` · `14:03 Catering qty revised: 150 → 105` · `14:04 Vendor update drafted` · `14:04 Organizer notified`
(The hero card is an ambient replay; label it with a tiny chip `PREVIEW`. The real thing is /app.)
CTAs: primary `Open the Command Center` → /app · secondary `Run the 90-second demo` → /app?judge=1

## §01 / THE PROBLEM
H2: A plan is static. An event is not.
Sub: The moment reality changes; most event tools stop at “update the spreadsheet.”
Card label: THE 2:00 PM PROBLEM · Big: "150 guests planned." / "96 actually confirmed." · Body: The event is now under-filled — but the plan still assumes the old world.
Rows (Area — Issue — Impact):
Catering — Over-ordering risk — ₹10–15k avoidable
Venue — Wrong room / capacity — Poor fit for turnout
Vendors — Outdated instructions — Manual follow-up
Organizer — Decision fatigue — One more thing to manage
Flow label: WHAT TYPICAL SOFTWARE DOES → [RSVP sheet · data changes] ┄ [Planner · stays unchanged] ┄ [Vendor · waits for a human] ┄ [Organizer · connects the dots] (red dashed connectors)
Statement (teal): The gap is not “better planning.” / It is continuous replanning. · Then (white): That is where our agent lives.

## §02 / THE SOLUTION
H2: Meet NexusPlan. Sub: An event planning agent that treats the event as a live system — not a one-time checklist.
Loop nodes: OBSERVE — RSVPs + event state · REASON — LLM + rules · ACT — Sheets + Gmail · VERIFY — Read back + log · Centre disc: NEXUS PLAN
WHAT IT CAN CHANGE: Catering quantity · Vendor messages · Budget allocation · Venue choice / capacity · Timeline + reminders
WHY IT FEELS AGENTIC: Has persistent state · Uses external tools · Makes a decision · Executes the action · Checks the result
What-if widget (extra, ours): title `Try the rules` · slider `Confirmed RSVPs` (0–200, default 96) · outputs `Catering qty`, `Food budget`, `You save`, `Venue fit`. Footnote: `Same rule engine as the live agent. Sample data.`

## §03 / THE AGENT LOOP
H2: Not a chatbot. A closed-loop operator. Sub: One event state, one reasoning loop, multiple real-world actions.
01 OBSERVE — Read live RSVP rows, event budget, venue capacity and vendor commitments.
02 REASON — The model evaluates what changed, checks constraints and chooses the smallest safe adjustment.
03 ACT — Write back to Sheets, update quantities, draft/send Gmail notifications, flag conflicts.
04 VERIFY — Re-read the state, record the action and only stop when the event is consistent again.
TRIGGER bar: `TRIGGER  RSVP count changes → agent evaluates downstream effects → plan is rewritten → action is logged.`

## §04 / THE DEMO MOMENT
H2: Watch the plan change without touching the plan. Sub: This is the part we want judges to remember.
BEFORE: 150 planned · Catering: 150 meals · Venue: Hall A / 200 cap · Food budget: ₹45,000 · chip STABLE
TRIGGER: 96 RSVPs · -36% from plan · (static copy) The model checks constraints
AFTER / AGENT EXECUTED: Catering 150 → 105 [CHANGED] · Food budget ₹45k → ₹31.5k [CHANGED] · Vendor email drafted + sent [DONE] · Event sheet updated + logged [DONE] · Organizer notified of impact [DONE]
Footer line: No hard-coded story. The state changed; the agent responded.
CTA: `Run it live` → /app?judge=1

## §05 / BUILD
H2: A practical stack for a working demo. Sub: Every box exists for one reason: to let the agent observe, reason, act and verify.
REASONING (amber) — Groq API / LLM — Decision JSON + constraint checks
ORCHESTRATION (teal) — Python service — Agent loop + tool calling + action log
STATE (mint) — Google Sheets / Forms — Live RSVPs, budget, vendors, event status
TOOLS (magenta) — Google Places • Gmail API — Venue/vendor search • operational email
WHY THIS IS DEMO-FRIENDLY: Places — India has free monthly caps for many Essentials SKUs. · Sheets — Standard API use is currently available at no additional cost within quota. · Gmail — Standard API use is currently available at no additional cost within quota. · Groq — Free-plan rate limits are available for supported models.
Footnote: API facts verified against Google Developers and Groq documentation, Aug 2026. Google Cloud billing must be enabled for Places API; free usage caps depend on SKU/region.
Live health chips (ours, from /api/health): `Sheets ● live|sandbox` · `Gmail …` · `Places …` · `LLM {{MODEL}}`

## §06 / DIFFERENTIATION
H2: Why this is more than an AI event planner. Sub: The pitch is not “we use an LLM.” The pitch is “we built a system that keeps acting after the first decision.”
Columns: CAPABILITY · CHATBOT · PLANNER · NEXUSPLAN
Understands live state: — · ✓ · ✓
Uses external tools: — · sometimes · ✓
Takes actions: — · manual · ✓
Replans after change: — · manual · ✓
Verifies outcome: — · — · ✓
Keeps an audit trail: — · limited · ✓
THE ONE-LINE PITCH: “The event changed. Nexus Plan changed with it.” · A planner generates a plan. An agent owns the loop. · Badges: AGENTIC · TOOL-USING

## §07 / IMPACT
H2: Small team. Real operational leverage. Sub: The first MVP is intentionally narrow: one organizer account, one event, four tools, one agent loop.
Cards: 1 live event state · 2 core tools · 3 manual vendor edits for demo replan · 4 closed-loop agent (add our one-line helper under each: 1 "One Google Sheet is the source of truth." 2 "Gmail and Places act on the world." 3 "Edit a vendor row and watch the agent replan." 4 "Observe, reason, act, verify.")
NEXT ITERATION: Multi-event memory • approval rules • vendor response tracking • smarter cost optimization
WHAT WE ARE PROVING: AI can move from recommendation → action.

## Closing
ASCENDANT AGENTS / TRACK 06 · "THE PLAN IS NOT" / "THE PRODUCT." (white) · "THE ADAPTATION IS." (magenta) · NexusPlan by Neural Nexus · Observe. Reason. Act. Verify. · Built for the moment reality changes. · Pills WORKING AGENT (mint) · LIVE DEMO (amber) · Neural Nexus • Track 06 • Event Planning Agent

## App microcopy (ours)
- Empty feed: `Watching the event. Nothing to change.` · Idle loop: `Idle — waiting for the state to change.`
- Phase status: OBSERVE `Reading state from the sheet…` · REASON `Evaluating constraints…` · ACT `Executing {{n}} action(s)…` · VERIFY `Reading it back…` · Done `Event is consistent again.`
- Conflict: `Needs the organizer — {{reason}}` · Offline API: `Backend offline — showing a recorded run.` · Waking API: `Waking the agent… (free hosting cold start)`
- Mode chips: `DATA · LIVE (Google Sheets)` / `DATA · SANDBOX` · `MAIL · DRAFT` / `MAIL · SEND` / `MAIL · SANDBOX (captured, not sent)`
- Sim panel: `Replay the 2:00 PM problem` · `+10 RSVPs` · `Close RSVP window (2:00 PM)` · `Late arrivals +20` · `Vendor price → ₹360` · `Reset to 150 planned`
- RSVP page: `RSVP — Neural Nexus Meet-Up` · button `Count me in` · success `You’re in. See you there.` · closed `RSVPs are closed. Thanks for the interest.`
- Formatting: INR with `en-IN` (`₹45,000`); compact `₹84k`, `₹31.5k`; time `HH:mm:ss` in Asia/Kolkata; percentages with a true minus `−36%`.

## Seed data (label everywhere as "sample data")
Event: Neural Nexus Meet-Up · planned_headcount 150 · venue Hall A · capacity 200 · venue cost ₹24,000 · vendor/AV allocation ₹15,000 · food budget ceiling ₹45,000 · total budget ₹84,000 · per plate ₹300 · buffer 10% · rsvp_cutoff 14:00 IST · event_start = seed day + 7 d, 10:00 IST · RSVP window open · baseline confirmed RSVPs 88 (so replay adds 8 more → 96, then closes the window)
Vendors: `v1 Annapurna Caterers · catering · price_per_plate 300 · min_order 50 · change_cutoff_hours 24 · email = DEMO_VENDOR_EMAIL` · `v2 Hall A — Campus Events Office · venue · email = DEMO_VENDOR_EMAIL` · `v3 LightWorks AV · av · email = DEMO_VENDOR_EMAIL` (invented sample vendors; sandbox uses `*@example.org`)
Organizer: name from `ORGANIZER_NAME`, email `ORGANIZER_EMAIL`.
