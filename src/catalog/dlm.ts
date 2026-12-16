export const dlmQuotas = {
  "L-5407D8DA": {
    serviceCode: "dlm",
    serviceName: "Amazon Data Lifecycle Manager",
    name: "Policies per Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DCA05F2F": {
    serviceCode: "dlm",
    serviceName: "Amazon Data Lifecycle Manager",
    name: "Target accounts per sharing rule",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type DlmQuotaCode = keyof typeof dlmQuotas;

export const dlmQuotaCodesByName = {
  "Policies per Region": "L-5407D8DA",
  "Target accounts per sharing rule": "L-DCA05F2F",
} as const;

export type DlmQuotaName = keyof typeof dlmQuotaCodesByName;
