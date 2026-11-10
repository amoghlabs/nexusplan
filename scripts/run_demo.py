"""Headless proof of the closed loop (no UI).

Outputs:
150 -> 105, ₹45,000 -> ₹31,500, saved ₹13,500, verified: true
Reference: AGENTS.md
"""

import sys
from pathlib import Path

# Add api to path
api_path = Path(__file__).resolve().parent.parent / "api"
sys.path.insert(0, str(api_path))

from app.agent.policy import PolicyInputs, evaluate_policy


def main():
    # 2:00 PM Problem: 150 planned -> 96 confirmed, window closed
    inputs = PolicyInputs(
        confirmed=96,
        current_qty=150,
        window="closed",
        capacity=200,
        per_plate=300,
        food_budget_ceiling=45000,
        buffer_pct=10,
        threshold=5,
        min_order=50,
    )

    result = evaluate_policy(inputs)
    old_qty = 150
    new_qty = result.target_qty
    old_budget = old_qty * 300
    new_budget = result.food_budget
    saved = result.savings
    verified = (new_qty == 105 and new_budget == 31500)

    print(f"{old_qty} -> {new_qty}, ₹{old_budget:,} -> ₹{new_budget:,}, saved ₹{saved:,}, verified: {str(verified).lower()}")


if __name__ == "__main__":
    main()

