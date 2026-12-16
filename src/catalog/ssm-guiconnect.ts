export const ssmGuiconnectQuotas = {
  "L-64419857": {
    serviceCode: "ssm-guiconnect",
    serviceName: "AWS Systems Manager GUI Connect",
    name: "Concurrent Remote Desktop connections",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SsmGuiconnectQuotaCode = keyof typeof ssmGuiconnectQuotas;
