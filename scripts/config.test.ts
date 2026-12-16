import assert from "node:assert/strict";
import test from "node:test";

import { resolveGeneratorConfig } from "./config.ts";

test("reads and sorts the configured regions", () => {
  const config = resolveGeneratorConfig({
    raw: { regions: ["us-east-1", "eu-central-1"] },
    env: {},
  });
  assert.deepEqual(config.regions, ["eu-central-1", "us-east-1"]);
});

test("QUOTA_REGIONS overrides the file", () => {
  const config = resolveGeneratorConfig({
    raw: { regions: ["us-east-1"] },
    env: { QUOTA_REGIONS: "eu-west-1, ap-southeast-2" },
  });
  assert.deepEqual(config.regions, ["ap-southeast-2", "eu-west-1"]);
});

test("an empty QUOTA_REGIONS falls back to the file", () => {
  const config = resolveGeneratorConfig({ raw: { regions: ["us-east-1"] }, env: { QUOTA_REGIONS: " " } });
  assert.deepEqual(config.regions, ["us-east-1"]);
});

test("removes duplicate regions", () => {
  const config = resolveGeneratorConfig({ raw: { regions: ["us-east-1", "us-east-1"] }, env: {} });
  assert.deepEqual(config.regions, ["us-east-1"]);
});

test("rejects a missing regions array", () => {
  assert.throws(() => resolveGeneratorConfig({ raw: {}, env: {} }), /"regions" array/);
});

test("rejects an empty region list", () => {
  assert.throws(() => resolveGeneratorConfig({ raw: { regions: [] }, env: {} }), /At least one/);
});

test("rejects a malformed region", () => {
  assert.throws(
    () => resolveGeneratorConfig({ raw: { regions: ["europe"] }, env: {} }),
    /Invalid region "europe"/,
  );
});
