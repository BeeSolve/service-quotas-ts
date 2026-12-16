export const tsQuotas = {
  "L-BCE223C4": {
    serviceCode: "ts",
    serviceName: "Diagnostic Tools",
    name: "Concurrent executions",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type TsQuotaCode = keyof typeof tsQuotas;

export const tsQuotaCodesByName = {
  "Concurrent executions": "L-BCE223C4",
} as const;

export type TsQuotaName = keyof typeof tsQuotaCodesByName;
