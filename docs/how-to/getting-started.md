# How to: Get Started

> Full source: https://github.com/BeeSolve/service-quotas-ts/tree/main

## Prerequisites

- Node.js 24+ and TypeScript 6+ (the package is ESM-only)

## Steps

### 1. Install

```sh
npm install @beesolve/service-quotas-ts
```

### 2. Look up a quota

Import a service by its subpath. The object is keyed by quota code.

```ts
import { lambdaQuotas, type LambdaQuotaCode } from "@beesolve/service-quotas-ts/lambda";

const code: LambdaQuotaCode = "L-B99A9384";
console.log(lambdaQuotas[code].name); // "Concurrent executions"
```

The subpath is the service code in lower case, with characters other than letters and digits replaced by `-`. The export is `<camelCaseService>Quotas` and the type is `<PascalCaseService>QuotaCode`.

### 3. Look up a code by quota name

```ts
import { serviceQuotaCodesByName, type ServiceQuotaName } from "@beesolve/service-quotas-ts";

const name: ServiceQuotaName<"lambda"> = "Concurrent executions";
const code = serviceQuotaCodesByName.lambda[name]; // "L-B99A9384"
```

Names are unique within a service. Duplicates get their code appended, for example `"... calls (L-BC4C3BE9)"`.

### 4. Use every quota code

```ts
import * as v from "valibot";
import { serviceQuotaCodes, serviceQuotaCatalog } from "@beesolve/service-quotas-ts";

const quotaCodeSchema = v.picklist(serviceQuotaCodes);
const serviceCode = serviceQuotaCatalog["L-B99A9384"].serviceCode; // "lambda"
```

`serviceQuotaCodes` is a readonly tuple, so it works with `v.picklist` and similar APIs.

## Common Mistakes

- Expecting quota values: the catalog lists which quotas exist and can be raised, not their current values. Read values with the Service Quotas API.
- Importing the root entry only for one service: use the subpath so a bundler can drop the rest.
- Assuming a quota exists in every region: check `regions` on the entry.
- Storing quota names long term: AWS can rename a quota. Store the code when the selection must survive catalog updates.
