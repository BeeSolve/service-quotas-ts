export const cloudshellQuotas = {
  "L-937D704D": {
    serviceCode: "cloudshell",
    serviceName: "AWS CloudShell",
    name: "Monthly usage",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C2A56602": {
    serviceCode: "cloudshell",
    serviceName: "AWS CloudShell",
    name: "Concurrent shells",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CloudshellQuotaCode = keyof typeof cloudshellQuotas;

export const cloudshellQuotaCodesByName = {
  "Concurrent shells": "L-C2A56602",
  "Monthly usage": "L-937D704D",
} as const;

export type CloudshellQuotaName = keyof typeof cloudshellQuotaCodesByName;
