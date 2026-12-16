export const mghQuotas = {
  "L-8EBEF2C1": {
    serviceCode: "mgh",
    serviceName: "AWS Migration Hub Journeys",
    name: "Account Connections",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type MghQuotaCode = keyof typeof mghQuotas;

export const mghQuotaCodesByName = {
  "Account Connections": "L-8EBEF2C1",
} as const;

export type MghQuotaName = keyof typeof mghQuotaCodesByName;
