export const thinclientQuotas = {
  "L-64C2BDF4": {
    serviceCode: "thinclient",
    serviceName: "Amazon WorkSpaces Thin Client",
    name: "Number of Environments",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ThinclientQuotaCode = keyof typeof thinclientQuotas;

export const thinclientQuotaCodesByName = {
  "Number of Environments": "L-64C2BDF4",
} as const;

export type ThinclientQuotaName = keyof typeof thinclientQuotaCodesByName;
