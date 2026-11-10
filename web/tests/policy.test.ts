import { describe, it } from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { evaluatePolicy } from "../lib/policy.ts";
import type { PolicyInputs } from "../lib/policy.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const goldenPath = path.resolve(__dirname, "../../shared/golden.json");
const goldenData = JSON.parse(fs.readFileSync(goldenPath, "utf-8"));

describe("Policy Engine Golden Vectors", () => {
  const base = goldenData.base;

  goldenData.cases.forEach((testCase: any) => {
    it(`handles case: ${testCase.name}`, () => {
      const inputs: PolicyInputs = {
        confirmed: testCase.inputs.confirmed,
        current_qty: testCase.inputs.current_catering_qty ?? base.current_catering_qty,
        window: testCase.inputs.window,
        capacity: base.venue_capacity,
        per_plate: testCase.inputs.per_plate ?? base.per_plate,
        food_budget_ceiling: base.food_budget_ceiling,
        buffer_pct: base.buffer_pct,
        threshold: base.replan_threshold_meals,
        min_order: base.min_order,
      };

      const result = evaluatePolicy(inputs);

      if (testCase.expected.status === "conflict") {
        assert.strictEqual(result.status, "conflict");
        assert.strictEqual(result.needs_organizer, true);
      } else {
        assert.strictEqual(result.target_qty, testCase.expected.target_qty);
        assert.strictEqual(result.food_budget, testCase.expected.food_budget);
        if (testCase.expected.saved !== undefined) {
          assert.strictEqual(result.savings, testCase.expected.saved);
        }
      }
    });
  });
});
