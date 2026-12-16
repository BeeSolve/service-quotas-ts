export const iotfleethubQuotas = {
  "L-65C37C15": {
    serviceCode: "iotfleethub",
    serviceName: "AWS IoT Fleet Hub",
    name: "Number of applications per Region per AWS account",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type IotfleethubQuotaCode = keyof typeof iotfleethubQuotas;

export const iotfleethubQuotaCodesByName = {
  "Number of applications per Region per AWS account": "L-65C37C15",
} as const;

export type IotfleethubQuotaName = keyof typeof iotfleethubQuotaCodesByName;
