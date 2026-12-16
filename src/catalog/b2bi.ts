export const b2biQuotas = {
  "L-05F6A9EF": {
    serviceCode: "b2bi",
    serviceName: "B2B Data Interchange",
    name: "Profiles",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-19B5E505": {
    serviceCode: "b2bi",
    serviceName: "B2B Data Interchange",
    name: "Capabilities",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-CD5D2786": {
    serviceCode: "b2bi",
    serviceName: "B2B Data Interchange",
    name: "Partnerships",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-E15C983E": {
    serviceCode: "b2bi",
    serviceName: "B2B Data Interchange",
    name: "Transformers",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type B2biQuotaCode = keyof typeof b2biQuotas;

export const b2biQuotaCodesByName = {
  "Capabilities": "L-19B5E505",
  "Partnerships": "L-CD5D2786",
  "Profiles": "L-05F6A9EF",
  "Transformers": "L-E15C983E",
} as const;

export type B2biQuotaName = keyof typeof b2biQuotaCodesByName;
