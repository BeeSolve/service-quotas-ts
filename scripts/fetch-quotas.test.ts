import assert from "node:assert/strict";
import test from "node:test";

import { fetchAllQuotas, type QuotaSource } from "./fetch-quotas.ts";
import type { RawQuota } from "./normalize.ts";

function rawQuota(region: string, serviceCode: string): RawQuota {
  return {
    serviceCode,
    serviceName: serviceCode,
    quotaCode: `L-${serviceCode}`,
    quotaName: "Quota",
    unit: "None",
    adjustable: true,
    globalQuota: false,
    appliedAtLevel: "ACCOUNT",
    region,
  };
}

test("fetches every service of every configured region", async () => {
  const listed = new Array<string>();
  const source: QuotaSource = {
    listServices: async (props) => [
      { code: "lambda", name: "AWS Lambda" },
      { code: `only-${props.region}`, name: "Regional" },
    ],
    listQuotas: async (props) => {
      listed.push(`${props.region}:${props.service.code}`);
      return [rawQuota(props.region, props.service.code)];
    },
  };

  const quotas = await fetchAllQuotas({
    source,
    regions: ["us-east-1", "eu-central-1"],
    log: () => {},
  });

  assert.equal(quotas.length, 4);
  assert.deepEqual(listed.sort(), [
    "eu-central-1:lambda",
    "eu-central-1:only-eu-central-1",
    "us-east-1:lambda",
    "us-east-1:only-us-east-1",
  ]);
});

test("refuses to continue when a region returns no services", async () => {
  const source: QuotaSource = {
    listServices: async () => [],
    listQuotas: async () => [],
  };
  await assert.rejects(
    fetchAllQuotas({ source, regions: ["us-east-1"], log: () => {} }),
    /no services for us-east-1/,
  );
});

test("propagates a failure instead of publishing a partial catalog", async () => {
  const source: QuotaSource = {
    listServices: async () => [{ code: "lambda", name: "AWS Lambda" }],
    listQuotas: async () => {
      throw new Error("AccessDenied");
    },
  };
  await assert.rejects(fetchAllQuotas({ source, regions: ["us-east-1"], log: () => {} }), /AccessDenied/);
});
