import assert from "node:assert/strict";
import test from "node:test";

import { normalizeCatalog } from "./normalize.ts";
import { renderBarrelFile, renderMetaFile, renderServiceFile } from "./render.ts";

const catalog = normalizeCatalog({
  regions: ["eu-central-1"],
  quotas: [
    {
      serviceCode: "lambda",
      serviceName: "AWS Lambda",
      quotaCode: "L-B99A9384",
      quotaName: "Concurrent executions",
      unit: "Count",
      adjustable: true,
      globalQuota: false,
      appliedAtLevel: "ACCOUNT",
      region: "eu-central-1",
    },
  ],
});

test("renders a service file with a const object and a code type", () => {
  const content = renderServiceFile({ slug: "lambda", quotas: catalog.services.lambda });
  assert.match(content, /export const lambdaQuotas = \{/);
  assert.match(content, /"L-B99A9384": \{/);
  assert.match(content, /name: "Concurrent executions"/);
  assert.match(content, /export type LambdaQuotaCode = keyof typeof lambdaQuotas;/);
});

test("renders the meta file with the aggregate catalog and sorted codes", () => {
  const content = renderMetaFile({
    catalog,
    slugsByServiceCode: { lambda: "lambda" },
    sourceSha256: "abc",
  });
  assert.match(content, /import \{ lambdaQuotas \} from "\.\/lambda\.js";/);
  assert.match(content, /\.\.\.lambdaQuotas,/);
  assert.match(content, /export const serviceQuotaCodes = \[\n {2}"L-B99A9384",\n\] as const;/);
  assert.match(content, /export type ServiceQuotaCode = \(typeof serviceQuotaCodes\)\[number\];/);
  assert.match(content, /serviceQuotaCatalog: Readonly<Record<ServiceQuotaCode, ServiceQuota>> = \{/);
  assert.match(content, /serviceQuotaCatalogRegions = \["eu-central-1"\] as const/);
  assert.match(content, /serviceQuotaCatalogQuotaCount = 1;/);
});

test("renders a barrel that re-exports meta and every service", () => {
  assert.equal(
    renderBarrelFile(["s3", "lambda"]),
    `export * from "./_meta.js";\nexport * from "./lambda.js";\nexport * from "./s3.js";\n`,
  );
});
