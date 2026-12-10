"""Records a complete sandbox execution run for offline playback fallback.

Captures event state, audit trail with SHA-256 hashes, outbox, and metrics,
writing them to web/content/recorded-run.json.
Reference: docs/SPEC.md §8, §9, §12
"""

import asyncio
import json
import os
import sys
import tempfile
from pathlib import Path

# Add api to path
root_dir = Path(__file__).resolve().parent.parent
api_path = root_dir / "api"
sys.path.insert(0, str(api_path))

from app.adapters.gmail_sandbox import GmailSandboxAdapter
from app.adapters.llm_groq import GroqLLMAdapter
from app.adapters.places_sandbox import PlacesSandboxAdapter
from app.adapters.sheets_sandbox import SheetsSandboxAdapter
from app.agent.loop import AgentLoop
from app.audit import audit_trail
from app.models import RSVP


async def record_run_async():
    output_dir = root_dir / "web" / "content"
    output_dir.mkdir(parents=True, exist_ok=True)
    output_file = output_dir / "recorded-run.json"

    with tempfile.NamedTemporaryFile(suffix=".json", delete=False) as tmp:
        temp_data_path = tmp.name

    try:
        sheets = SheetsSandboxAdapter(data_path=temp_data_path)
        gmail = GmailSandboxAdapter()
        places = PlacesSandboxAdapter()
        llm = GroqLLMAdapter(api_key="")

        loop = AgentLoop(
            sheets_adapter=sheets,
            gmail_adapter=gmail,
            places_adapter=places,
            llm_adapter=llm,
        )

        # 1. Bring confirmed RSVPs to 96
        for i in range(89, 97):
            sheets.append_rsvp(
                RSVP(
                    id=f"rsvp_{i}",
                    ts=f"2026-11-10T13:5{i-89}:00+05:30",
                    name=f"Guest {i}",
                    email=f"guest{i}@example.org",
                    guests=1,
                    status="confirmed",
                    source="simulator",
                )
            )

        # 2. Close window
        sheets.update_event(rsvp_window="closed")

        # 3. Execute closed agent loop
        loop_result = await loop.run(trigger="recorded_run")

        # 4. Gather snapshot
        event_state = sheets.read_all()
        audit_entries = [e.model_dump() for e in audit_trail.entries]
        outbox_items = gmail.outbox

        recorded_payload = {
            "recorded_at": "2026-11-10T14:00:15+05:30",
            "scenario": "2:00 PM cutoff problem: 150 planned, 96 confirmed, catering cut 150 -> 105, saved ₹13,500",
            "is_offline_recording": True,
            "health": {
                "status": "ok",
                "data_mode": "sandbox",
                "mail_mode": "draft",
                "model": llm.active_model(),
                "integrations": {
                    "sheets": "sandbox",
                    "gmail": "sandbox",
                    "places": "sandbox",
                    "groq": "fallback",
                },
            },
            "snapshot": event_state,
            "loop_result": loop_result,
            "audit_trail": {
                "entries": audit_entries,
                "is_valid": audit_trail.verify_chain(),
            },
            "outbox": outbox_items,
        }

        with open(output_file, "w", encoding="utf-8") as f:
            json.dump(recorded_payload, f, indent=2)

        print(f"✓ Recorded run successfully written to {output_file}")
        print(f"Entries: {len(audit_entries)}, Outbox: {len(outbox_items)}, Chain verified: {recorded_payload['audit_trail']['is_valid']}")

    finally:
        if os.path.exists(temp_data_path):
            try:
                os.remove(temp_data_path)
            except Exception:
                pass


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    asyncio.run(record_run_async())


if __name__ == "__main__":
    main()
