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

export const marketplaceagreementQuotaCodesByName = {
  "Active agreements per resource": "L-F1BF419D",
  "Agreement value for general proposal": "L-C00A36D2",
  "Agreement value for targeted proposal": "L-A67D6489",
} as const;

export type MarketplaceagreementQuotaName = keyof typeof marketplaceagreementQuotaCodesByName;
