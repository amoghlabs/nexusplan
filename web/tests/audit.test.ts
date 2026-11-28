import { test } from "node:test";
import assert from "node:assert";
import type { ActionLogItem } from "../lib/api.ts";
import { verifyAuditChainClientSide } from "../lib/audit.ts";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

test("Client-side Audit Hash Chain Verification", async (t) => {
  const recordedPath = path.resolve(__dirname, "../content/recorded-run.json");
  const data = JSON.parse(fs.readFileSync(recordedPath, "utf-8"));
  const entries: ActionLogItem[] = data.audit_trail.entries;

  await t.test("verifies valid recorded hash chain matches 100%", async () => {
    assert.ok(entries.length > 0, "Recorded entries should not be empty");
    const result = await verifyAuditChainClientSide(entries);
    assert.strictEqual(result.isValid, true);
  });

  await t.test("detects tampering in entry summary", async () => {
    const tampered = JSON.parse(JSON.stringify(entries));
    tampered[0].summary = "TAMPERED PAYLOAD";
    const result = await verifyAuditChainClientSide(tampered);
    assert.strictEqual(result.isValid, false);
    assert.strictEqual(result.brokenSeq, tampered[0].seq);
  });

  await t.test("detects tampering in prev_hash pointer", async () => {
    const tampered = JSON.parse(JSON.stringify(entries));
    if (tampered.length > 1) {
      tampered[1].prev_hash = "deadbeef".repeat(8);
      const result = await verifyAuditChainClientSide(tampered);
      assert.strictEqual(result.isValid, false);
      assert.strictEqual(result.brokenSeq, tampered[1].seq);
    }
  });
});
