export const esQuotas = {
  "L-076D529E": {
    serviceCode: "es",
    serviceName: "Amazon OpenSearch Service",
    name: "Domains per Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6408ABDE": {
    serviceCode: "es",
    serviceName: "Amazon OpenSearch Service",
    name: "Instances per domain",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type EsQuotaCode = keyof typeof esQuotas;

export const esQuotaCodesByName = {
  "Domains per Region": "L-076D529E",
  "Instances per domain": "L-6408ABDE",
} as const;

export type EsQuotaName = keyof typeof esQuotaCodesByName;
