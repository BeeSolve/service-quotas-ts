export const pcsQuotas = {
  "L-0ADE95E3": {
    serviceCode: "pcs",
    serviceName: "AWS Parallel Computing Service",
    name: "Clusters",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type PcsQuotaCode = keyof typeof pcsQuotas;
