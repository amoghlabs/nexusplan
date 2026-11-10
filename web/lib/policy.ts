/**
 * Core Policy Engine (TypeScript implementation)
 * Must remain identical in logic to api/app/agent/policy.py
 * Reference: docs/SPEC.md §4
 */

export interface PolicyInputs {
  confirmed: number;
  current_qty: number;
  window: "open" | "closed";
  capacity: number;
  per_plate: number;
  food_budget_ceiling: number;
  buffer_pct?: number;
  threshold?: number;
  min_order?: number;
  hours_to_event?: number;
  change_cutoff_hours?: number;
}

export interface PolicyEvaluation {
  status: "consistent" | "changed" | "conflict";
  target_qty: number;
  food_budget: number;
  savings: number;
  utilisation: number;
  needs_organizer: boolean;
  conflict_reason?: string;
}

export function evaluatePolicy(inputs: PolicyInputs): PolicyEvaluation {
  const {
    confirmed,
    current_qty,
    window,
    capacity,
    per_plate,
    food_budget_ceiling,
    buffer_pct = 10,
    threshold = 5,
    min_order = 50,
  } = inputs;

  const utilisation = capacity > 0 ? confirmed / capacity : 0;

  // C2: Confirmed cannot exceed capacity
  if (confirmed > capacity) {
    return {
      status: "conflict",
      target_qty: current_qty,
      food_budget: current_qty * per_plate,
      savings: 0,
      utilisation,
      needs_organizer: true,
      conflict_reason: "C2: confirmed exceeds venue capacity",
    };
  }

  // Integer arithmetic only: upper = floor(confirmed * (100 + buffer_pct) / 100)
  const upper = Math.floor((confirmed * (100 + buffer_pct)) / 100);
  const band_high = window === "closed" ? Math.max(upper, min_order) : capacity;

  // Target determination
  let target: number;
  if (window === "open") {
    // While window is open, never shrink below current qty
    if (current_qty < confirmed) {
      target = Math.min(capacity, upper);
    } else {
      target = current_qty;
    }
  } else {
    // Window is closed
    if (current_qty < confirmed) {
      target = Math.min(capacity, upper);
    } else if (current_qty <= band_high + threshold) {
      // Within safe threshold, no change
      target = current_qty;
    } else {
      target = band_high;
    }
  }

  // C3: Cost ceiling check
  const proposed_food_budget = target * per_plate;
  if (proposed_food_budget > food_budget_ceiling) {
    return {
      status: "conflict",
      target_qty: current_qty,
      food_budget: current_qty * per_plate,
      savings: 0,
      utilisation,
      needs_organizer: true,
      conflict_reason: "C3: food cost exceeds budget ceiling",
    };
  }

  // C5: Single-step reduction cannot exceed 50% of current_qty
  if (target < current_qty) {
    const cut = current_qty - target;
    if (cut > current_qty * 0.5) {
      return {
        status: "conflict",
        target_qty: current_qty,
        food_budget: current_qty * per_plate,
        savings: 0,
        utilisation,
        needs_organizer: true,
        conflict_reason: "C5: single-step cut > 50%",
      };
    }
  }

  const initial_budget = current_qty * per_plate;
  const is_changed = target !== current_qty || proposed_food_budget !== initial_budget;
  const savings = Math.max(0, initial_budget - proposed_food_budget);

  return {
    status: is_changed ? "changed" : "consistent",
    target_qty: target,
    food_budget: proposed_food_budget,
    savings,
    utilisation,
    needs_organizer: false,
  };
}

