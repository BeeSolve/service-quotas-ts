import assert from "node:assert/strict";
import test from "node:test";

import { normalizeCatalog, uniqueQuotaNames, type RawQuota } from "./normalize.ts";

function quota(overrides: Partial<RawQuota>): RawQuota {
  return {
    serviceCode: "lambda",
    serviceName: "AWS Lambda",
    quotaCode: "L-B99A9384",
    quotaName: "Concurrent executions",
    unit: "Count",
    adjustable: true,
    globalQuota: false,
    appliedAtLevel: "ACCOUNT",
    region: "eu-central-1",
    ...overrides,
  };
}

test("keeps adjustable account-level quotas", () => {
  const catalog = normalizeCatalog({ quotas: [quota({})], regions: ["eu-central-1"] });
  assert.equal(catalog.quotaCount, 1);
  assert.equal(catalog.services.lambda["L-B99A9384"].name, "Concurrent executions");
});

test("drops quotas that cannot be adjusted", () => {
  const catalog = normalizeCatalog({ quotas: [quota({ adjustable: false })], regions: [] });
  assert.equal(catalog.quotaCount, 0);
});

test("drops quotas applied per resource", () => {
  const catalog = normalizeCatalog({ quotas: [quota({ appliedAtLevel: "RESOURCE" })], regions: [] });
  assert.equal(catalog.quotaCount, 0);
});

test("keeps quotas whose level is ALL or unknown", () => {
  const catalog = normalizeCatalog({
    quotas: [
      quota({ quotaCode: "L-1", appliedAtLevel: "ALL" }),
      quota({ quotaCode: "L-2", appliedAtLevel: undefined }),
    ],
    regions: [],
  });
  assert.equal(catalog.quotaCount, 2);
});

test("merges the regions of a quota that appears in several", () => {
  const catalog = normalizeCatalog({
    quotas: [quota({ region: "us-east-1" }), quota({ region: "eu-central-1" })],
    regions: ["us-east-1", "eu-central-1"],
  });
  assert.deepEqual(catalog.services.lambda["L-B99A9384"].regions, ["eu-central-1", "us-east-1"]);
  assert.deepEqual(catalog.regions, ["eu-central-1", "us-east-1"]);
});

test("sorts services and codes so output is stable", () => {
  const catalog = normalizeCatalog({
    quotas: [
      quota({ serviceCode: "s3", quotaCode: "L-9" }),
      quota({ quotaCode: "L-2" }),
      quota({ quotaCode: "L-1" }),
    ],
    regions: [],
  });
  assert.deepEqual(Object.keys(catalog.services), ["lambda", "s3"]);
  assert.deepEqual(Object.keys(catalog.services.lambda), ["L-1", "L-2"]);
});

test("defaults a missing unit", () => {
  const catalog = normalizeCatalog({ quotas: [quota({ unit: undefined })], regions: [] });
  assert.equal(catalog.services.lambda["L-B99A9384"].unit, "None");
});

test("rejects a quota code that belongs to two services", () => {
  assert.throws(
    () =>
      normalizeCatalog({
        quotas: [quota({}), quota({ serviceCode: "ec2", region: "us-east-1" })],
        regions: [],
      }),
    /belongs to both/,
  );
});

test("uniqueQuotaNames keeps unique names as they are", () => {
  const catalog = normalizeCatalog({
    quotas: [quota({ quotaCode: "L-1", quotaName: "A" }), quota({ quotaCode: "L-2", quotaName: "B" })],
    regions: [],
  });
  assert.deepEqual(uniqueQuotaNames(catalog.services.lambda), { "L-1": "A", "L-2": "B" });
});

test("uniqueQuotaNames appends the code to every quota that shares a name", () => {
  const catalog = normalizeCatalog({
    quotas: [
      quota({ quotaCode: "L-1", quotaName: "Same" }),
      quota({ quotaCode: "L-2", quotaName: "Same" }),
      quota({ quotaCode: "L-3", quotaName: "Other" }),
    ],
    regions: [],
  });
  assert.deepEqual(uniqueQuotaNames(catalog.services.lambda), {
    "L-1": "Same (L-1)",
    "L-2": "Same (L-2)",
    "L-3": "Other",
  });
});
