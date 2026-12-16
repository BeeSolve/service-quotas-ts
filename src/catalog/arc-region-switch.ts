export const arcRegionSwitchQuotas = {
  "L-74C86563": {
    serviceCode: "arc-region-switch",
    serviceName: "Amazon Application Recovery Controller Region Switch",
    name: "Plans per AWS account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type ArcRegionSwitchQuotaCode = keyof typeof arcRegionSwitchQuotas;
