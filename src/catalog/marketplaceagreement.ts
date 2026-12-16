export const marketplaceagreementQuotas = {
  "L-A67D6489": {
    serviceCode: "marketplaceagreement",
    serviceName: "AWS Marketplace Agreement Service",
    name: "Agreement value for targeted proposal",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-C00A36D2": {
    serviceCode: "marketplaceagreement",
    serviceName: "AWS Marketplace Agreement Service",
    name: "Agreement value for general proposal",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-F1BF419D": {
    serviceCode: "marketplaceagreement",
    serviceName: "AWS Marketplace Agreement Service",
    name: "Active agreements per resource",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type MarketplaceagreementQuotaCode = keyof typeof marketplaceagreementQuotas;
