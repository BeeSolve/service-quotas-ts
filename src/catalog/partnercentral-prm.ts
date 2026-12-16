export const partnercentralPrmQuotas = {
  "L-6097648F": {
    serviceCode: "partnercentral-prm",
    serviceName: "AWS Partner Central Revenue Measurement",
    name: "Revenue attributions per account in AWS catalog",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type PartnercentralPrmQuotaCode = keyof typeof partnercentralPrmQuotas;

export const partnercentralPrmQuotaCodesByName = {
  "Revenue attributions per account in AWS catalog": "L-6097648F",
} as const;

export type PartnercentralPrmQuotaName = keyof typeof partnercentralPrmQuotaCodesByName;
