export const opensearchQuotas = {
  "L-B9142967": {
    serviceCode: "opensearch",
    serviceName: "OpenSearch Application",
    name: "OpenSearch Applications per region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type OpensearchQuotaCode = keyof typeof opensearchQuotas;

export const opensearchQuotaCodesByName = {
  "OpenSearch Applications per region": "L-B9142967",
} as const;

export type OpensearchQuotaName = keyof typeof opensearchQuotaCodesByName;
