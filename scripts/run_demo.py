"""Headless proof of the closed loop (no UI).

Outputs:
150 -> 105, ₹45,000 -> ₹31,500, saved ₹13,500, verified: true
Reference: AGENTS.md & docs/SPEC.md §12
"""

import asyncio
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
from app.models import RSVP


async def run_demo_async():
    # Use isolated temp file for demonstration state
    with tempfile.NamedTemporaryFile(suffix=".json", delete=False) as tmp:
        temp_path = tmp.name

    try:
        sheets = SheetsSandboxAdapter(data_path=temp_path)
        gmail = GmailSandboxAdapter()
        places = PlacesSandboxAdapter()
        llm = GroqLLMAdapter(api_key="")

        loop = AgentLoop(
            sheets_adapter=sheets,
            gmail_adapter=gmail,
            places_adapter=places,
            llm_adapter=llm,
        )

        # Baseline: 88 confirmed RSVPs, open window, 150 catering_qty
        # 1. 8 new RSVPs arrive (reaching 96 confirmed)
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

        # 2. Window closes at 2:00 PM cutoff
        sheets.update_event(rsvp_window="closed")

        # 3. Execute closed agent loop
        result = await loop.run(trigger="demo_2pm_replay")

        # 4. Verify resulting state
        state = sheets.read_all()
        event = state["event"]

        old_qty = 150
        new_qty = event["catering_qty"]
        old_budget = 45000
        new_budget = event["food_budget"]
        saved = old_budget - new_budget
        is_verified = (
            result.get("status") == "ok"
            and result.get("verification", {}).get("verified") is True
            and new_qty == 105
            and new_budget == 31500
            and saved == 13500
        )

        print(
            f"{old_qty} -> {new_qty}, ₹{old_budget:,} -> ₹{new_budget:,}, saved ₹{saved:,}, verified: {str(is_verified).lower()}"
        )

        if not is_verified:
            sys.exit(1)

    finally:
        if os.path.exists(temp_path):
            try:
                os.remove(temp_path)
            except Exception:
                pass


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    asyncio.run(run_demo_async())


if __name__ == "__main__":
    main()
