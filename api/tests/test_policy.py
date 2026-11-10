import json
import os
from pathlib import Path
from app.agent.policy import PolicyInputs, evaluate_policy


def test_golden_vectors():
    # Locate shared/golden.json
    root_dir = Path(__file__).resolve().parent.parent.parent
    golden_path = root_dir / "shared" / "golden.json"
    
    with open(golden_path, "r", encoding="utf-8") as f:
        golden_data = json.load(f)

    base = golden_data["base"]

    for case in golden_data["cases"]:
        inputs = PolicyInputs(
            confirmed=case["inputs"]["confirmed"],
            current_qty=case["inputs"].get("current_catering_qty", base["current_catering_qty"]),
            window=case["inputs"]["window"],
            capacity=base["venue_capacity"],
            per_plate=case["inputs"].get("per_plate", base["per_plate"]),
            food_budget_ceiling=base["food_budget_ceiling"],
            buffer_pct=base["buffer_pct"],
            threshold=base["replan_threshold_meals"],
            min_order=base["min_order"],
        )

        result = evaluate_policy(inputs)
        expected = case["expected"]

        if expected["status"] == "conflict":
            assert result.status == "conflict", f"Failed for {case['name']}"
            assert result.needs_organizer is True, f"Failed for {case['name']}"
        else:
            assert result.target_qty == expected["target_qty"], f"Target qty mismatch for {case['name']}"
            assert result.food_budget == expected["food_budget"], f"Food budget mismatch for {case['name']}"
            if "saved" in expected:
                assert result.savings == expected["saved"], f"Savings mismatch for {case['name']}"

