export const daxQuotas = {
  "L-AB139030": {
    serviceCode: "dax",
    serviceName: "Amazon DynamoDB Accelerator (DAX)",
    name: "Total number of nodes",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type DaxQuotaCode = keyof typeof daxQuotas;

export const daxQuotaCodesByName = {
  "Total number of nodes": "L-AB139030",
} as const;

export type DaxQuotaName = keyof typeof daxQuotaCodesByName;
