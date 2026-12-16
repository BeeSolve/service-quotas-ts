export const kiroQuotas = {
  "L-05AF9163": {
    serviceCode: "kiro",
    serviceName: "Kiro",
    name: "Maximum allowed credits to purchase in month",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-295A3FFB": {
    serviceCode: "kiro",
    serviceName: "Kiro",
    name: "Maximum allowed users to onboard per Kiro profile",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-75434B0B": {
    serviceCode: "kiro",
    serviceName: "Kiro",
    name: "Maximum allowed overage per Kiro profile",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type KiroQuotaCode = keyof typeof kiroQuotas;
