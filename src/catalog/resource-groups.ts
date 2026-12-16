export const resourceGroupsQuotas = {
  "L-2BAA18A0": {
    serviceCode: "resource-groups",
    serviceName: "AWS Resource Groups",
    name: "Resource groups per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ResourceGroupsQuotaCode = keyof typeof resourceGroupsQuotas;
