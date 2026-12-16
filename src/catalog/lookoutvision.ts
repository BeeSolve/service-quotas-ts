export const lookoutvisionQuotas = {
  "L-1B1011CA": {
    serviceCode: "lookoutvision",
    serviceName: "Amazon Lookout for Vision",
    name: "Maximum number of models per project",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-2489F742": {
    serviceCode: "lookoutvision",
    serviceName: "Amazon Lookout for Vision",
    name: "Maximum number of concurrent training jobs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5863F741": {
    serviceCode: "lookoutvision",
    serviceName: "Amazon Lookout for Vision",
    name: "Maximum number of concurrent trial detection tasks",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-64685F61": {
    serviceCode: "lookoutvision",
    serviceName: "Amazon Lookout for Vision",
    name: "Maximum number of projects",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6C6DBBAE": {
    serviceCode: "lookoutvision",
    serviceName: "Amazon Lookout for Vision",
    name: "Maximum number of API requests per second, excluding DetectAnomalies",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-82DA2ABD": {
    serviceCode: "lookoutvision",
    serviceName: "Amazon Lookout for Vision",
    name: "Maximum number of running models",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-84E8C9F8": {
    serviceCode: "lookoutvision",
    serviceName: "Amazon Lookout for Vision",
    name: "Maximum number of inference units per started model",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9A58AC7A": {
    serviceCode: "lookoutvision",
    serviceName: "Amazon Lookout for Vision",
    name: "Maximum number of DetectAnomalies API requests per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A2F581AB": {
    serviceCode: "lookoutvision",
    serviceName: "Amazon Lookout for Vision",
    name: "Maximum number of concurrent model packaging jobs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type LookoutvisionQuotaCode = keyof typeof lookoutvisionQuotas;

export const lookoutvisionQuotaCodesByName = {
  "Maximum number of API requests per second, excluding DetectAnomalies": "L-6C6DBBAE",
  "Maximum number of concurrent model packaging jobs": "L-A2F581AB",
  "Maximum number of concurrent training jobs": "L-2489F742",
  "Maximum number of concurrent trial detection tasks": "L-5863F741",
  "Maximum number of DetectAnomalies API requests per second": "L-9A58AC7A",
  "Maximum number of inference units per started model": "L-84E8C9F8",
  "Maximum number of models per project": "L-1B1011CA",
  "Maximum number of projects": "L-64685F61",
  "Maximum number of running models": "L-82DA2ABD",
} as const;

export type LookoutvisionQuotaName = keyof typeof lookoutvisionQuotaCodesByName;
