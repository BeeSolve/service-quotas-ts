export const translateQuotas = {
  "L-10DB0BCF": {
    serviceCode: "translate",
    serviceName: "Amazon Translate",
    name: "Concurrent batch translation jobs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-2B2DC880": {
    serviceCode: "translate",
    serviceName: "Amazon Translate",
    name: "Parallel data resources",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-4011ABD8": {
    serviceCode: "translate",
    serviceName: "Amazon Translate",
    name: "Custom terminology files",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type TranslateQuotaCode = keyof typeof translateQuotas;

export const translateQuotaCodesByName = {
  "Concurrent batch translation jobs": "L-10DB0BCF",
  "Custom terminology files": "L-4011ABD8",
  "Parallel data resources": "L-2B2DC880",
} as const;

export type TranslateQuotaName = keyof typeof translateQuotaCodesByName;
