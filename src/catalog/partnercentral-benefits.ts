export const partnercentralBenefitsQuotas = {
  "L-059A61B7": {
    serviceCode: "partnercentral-benefits",
    serviceName: "AWS Partner Central Benefits",
    name: "Benefit applications in Sandbox catalog",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-ED6ED95E": {
    serviceCode: "partnercentral-benefits",
    serviceName: "AWS Partner Central Benefits",
    name: "Benefit applications in AWS catalog",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type PartnercentralBenefitsQuotaCode = keyof typeof partnercentralBenefitsQuotas;

export const partnercentralBenefitsQuotaCodesByName = {
  "Benefit applications in AWS catalog": "L-ED6ED95E",
  "Benefit applications in Sandbox catalog": "L-059A61B7",
} as const;

export type PartnercentralBenefitsQuotaName = keyof typeof partnercentralBenefitsQuotaCodesByName;
