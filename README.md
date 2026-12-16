# @beesolve/service-quotas-ts

A typed catalog of AWS Service Quotas that can be raised, generated nightly from the Service Quotas API.

Each AWS service lives in its own module, so a bundler keeps only what you import. The catalog is also available as one aggregate with every quota code, which is what a type-safe picklist needs.

## Installation

```bash
npm install @beesolve/service-quotas-ts
```

## Usage

Per service, with autocomplete over that service's quota codes:

```ts
import { lambdaQuotas, type LambdaQuotaCode } from "@beesolve/service-quotas-ts/lambda";

const code: LambdaQuotaCode = "L-B99A9384";
lambdaQuotas[code].name; // "Concurrent executions"
```

Select a quota by its name instead of its code:

```ts
import { lambdaQuotaCodesByName, type LambdaQuotaName } from "@beesolve/service-quotas-ts/lambda";
import { serviceQuotaCodesByName, type ServiceQuotaName } from "@beesolve/service-quotas-ts";

lambdaQuotaCodesByName["Concurrent executions"]; // "L-B99A9384"
serviceQuotaCodesByName.lambda["Concurrent executions"]; // "L-B99A9384"
const name: ServiceQuotaName<"lambda"> = "Concurrent executions";
```

Quota names are unique within a service. When AWS gives two quotas of one service the same name, both names get their code appended, for example `"Replenishment rate of SetKeepJobFlowAliveWhenNoSteps calls (L-BC4C3BE9)"`. AWS can rename a quota, the code never changes.

The whole catalog:

```ts
import {
  serviceQuotaCatalog,
  serviceQuotaCodes,
  type ServiceQuotaCode,
} from "@beesolve/service-quotas-ts";

serviceQuotaCatalog["L-B99A9384"].serviceCode; // "lambda"
```

`serviceQuotaServices` lists every service code, and `ServiceQuotaService` is its union type.

Every entry has:

| Field         | Meaning                                                                  |
| ------------- | ------------------------------------------------------------------------ |
| `serviceCode` | Service Quotas service code, for example `lambda`                        |
| `serviceName` | Display name of the service                                              |
| `name`        | Display name of the quota                                                |
| `unit`        | Unit reported by AWS, for example `Count`                                |
| `global`      | `true` when the quota is not tied to a region                            |
| `regions`     | Scanned regions in which the quota exists and can be adjusted            |

## What is in the catalog

Only quotas that AWS reports as adjustable and that apply to the account (not per resource). The catalog holds no quota values, because those differ per account.

## How it is generated

`npm run generate` calls `ListServices` and `ListAWSDefaultServiceQuotas` in every configured region and merges the result. A GitHub workflow runs it every night, and publishes a new version (`YY.M.D`) only when the catalog changed. A failed or empty fetch fails the run, so a partial catalog is never published.

The regions are configured in [`service-quotas.config.json`](./service-quotas.config.json):

```json
{
  "regions": ["us-east-1", "eu-central-1"]
}
```

To scan other regions for a single run, set `QUOTA_REGIONS` (comma separated). It overrides the file.

```bash
QUOTA_REGIONS=us-east-1,ap-southeast-2 npm run generate
```

The generator needs AWS credentials with `servicequotas:ListServices` and `servicequotas:ListAWSDefaultServiceQuotas`. The workflow assumes a read-only role through GitHub OIDC. Set the `AWS_ROLE_ARN` repository variable to use another role.

## Development

```bash
npm ci
npm test
npm run typecheck
npm run generate   # needs AWS credentials
npm run build
```

## License

MIT
