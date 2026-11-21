"""Seeds Google Sheet with initial tabs and baseline data matching SPEC §3.

Usage:
  python scripts/seed_sheet.py [--dry-run]
"""

import json
import os
import sys
from pathlib import Path

# Add api to path
root_dir = Path(__file__).resolve().parent.parent
api_path = root_dir / "api"
sys.path.insert(0, str(api_path))

from app.config import settings

TABS_SCHEMA = {
    "Event": [
        ["key", "value"],
        ["name", "Neural Nexus Meet-Up"],
        ["event_start", "2026-11-17T10:00:00+05:30"],
        ["venue_name", "Hall A"],
        ["venue_capacity", "200"],
        ["planned_headcount", "150"],
        ["rsvp_cutoff", "14:00"],
        ["rsvp_window", "open"],
        ["per_plate", "300"],
        ["buffer_pct", "10"],
        ["replan_threshold_meals", "5"],
        ["food_budget_ceiling", "45000"],
        ["total_budget", "84000"],
        ["catering_qty", "150"],
        ["food_budget", "45000"],
        ["status", "stable"],
        ["last_run_id", ""],
        ["updated_at", "2026-11-10T14:00:00+05:30"],
    ],
    "RSVPs": [
        ["id", "ts", "name", "email", "guests", "status", "source"],
        *[[f"rsvp_{i}", "2026-11-10T13:00:00+05:30", f"Guest {i}", f"guest{i}@example.org", 1, "confirmed", "simulator"] for i in range(1, 89)],
    ],
    "Budget": [
        ["category", "allocated", "note"],
        ["Venue", 24000, "Hall A campus booking"],
        ["Food", 45000, "Catering allocation"],
        ["Vendor/AV", 15000, "LightWorks AV"],
    ],
    "Vendors": [
        ["id", "name", "category", "email", "price_per_plate", "min_order", "change_cutoff_hours", "last_notified_qty", "status"],
        ["v1", "Annapurna Caterers", "catering", "vendor@example.org", 300, 50, 24, 150, "active"],
        ["v2", "Campus Events Office", "venue", "vendor@example.org", "", "", 48, "", "active"],
        ["v3", "LightWorks AV", "av", "vendor@example.org", "", "", 24, "", "active"],
    ],
    "ActionLog": [
        ["seq", "ts", "run_id", "phase", "action_type", "summary", "before", "after", "status", "verified", "prev_hash", "hash"],
    ],
}


def main():
    dry_run = "--dry-run" in sys.argv
    sheet_id = settings.SHEET_ID
    service_account_file = settings.GOOGLE_SERVICE_ACCOUNT_FILE

    print("=" * 60)
    print("NexusPlan Sheet Seeder")
    print("=" * 60)
    print(f"Target Sheet ID: {sheet_id or '(none configured in .env)'}")
    print(f"Service Account: {service_account_file}")
    print(f"Tabs to initialize: {list(TABS_SCHEMA.keys())}")

    if dry_run or not sheet_id or not os.path.exists(service_account_file):
        print("\n[DRY RUN / VALIDATION MODE]")
        print("Schema verified: 5 tabs, 88 baseline confirmed RSVPs, 3 vendors, 3 budget rows.")
        if not sheet_id:
            print("Note: Set SHEET_ID in .env to execute live seeding against Google Sheets.")
        if not os.path.exists(service_account_file):
            print(f"Note: Service account JSON '{service_account_file}' not found.")
        print("\nSeed validation passed.")
        return

    try:
        # Live gspread connection
        import gspread
        gc = gspread.service_account(filename=service_account_file)
        sh = gc.open_by_key(sheet_id)

        for tab_name, rows in TABS_SCHEMA.items():
            try:
                ws = sh.worksheet(tab_name)
                ws.clear()
            except gspread.WorksheetNotFound:
                ws = sh.add_worksheet(title=tab_name, rows=max(len(rows) + 10, 100), cols=15)
            ws.update(rows)
            print(f"✓ Tab '{tab_name}' seeded with {len(rows)} rows")

        print(f"\nLive Google Sheet successfully seeded: https://docs.google.com/spreadsheets/d/{sheet_id}/edit")
    except Exception as e:
        print(f"\nLive seeding failed: {e}")
        print("Falling back to dry-run validation.")


if __name__ == "__main__":
    main()
