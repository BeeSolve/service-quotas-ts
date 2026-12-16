export const elementalInferenceQuotas = {
  "L-6FCCF60B": {
    serviceCode: "elemental-inference",
    serviceName: "AWS Elemental Inference",
    name: "Total dictionaries per account",
    unit: "Count",
    global: false,
    regions: ["us-east-1"],
  },
  "L-EB1E4A1B": {
    serviceCode: "elemental-inference",
    serviceName: "AWS Elemental Inference",
    name: "Active feeds per account",
    unit: "Count",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type ElementalInferenceQuotaCode = keyof typeof elementalInferenceQuotas;

export const elementalInferenceQuotaCodesByName = {
  "Active feeds per account": "L-EB1E4A1B",
  "Total dictionaries per account": "L-6FCCF60B",
} as const;

export type ElementalInferenceQuotaName = keyof typeof elementalInferenceQuotaCodesByName;
