export const accessAnalyzerQuotas = {
  "L-1E51937C": {
    serviceCode: "access-analyzer",
    serviceName: "Access Analyzer",
    name: "Archive rules per analyzer",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6F85FE0C": {
    serviceCode: "access-analyzer",
    serviceName: "Access Analyzer",
    name: "Organization level analyzer",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8750DAE0": {
    serviceCode: "access-analyzer",
    serviceName: "Access Analyzer",
    name: "Access previews per analyzer per hour",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AccessAnalyzerQuotaCode = keyof typeof accessAnalyzerQuotas;

export const accessAnalyzerQuotaCodesByName = {
  "Access previews per analyzer per hour": "L-8750DAE0",
  "Archive rules per analyzer": "L-1E51937C",
  "Organization level analyzer": "L-6F85FE0C",
} as const;

export type AccessAnalyzerQuotaName = keyof typeof accessAnalyzerQuotaCodesByName;
