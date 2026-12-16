export const partnercentralMarketingQuotas = {
  "L-0B638F00": {
    serviceCode: "partnercentral-marketing",
    serviceName: "AWS Partner Central Marketing",
    name: "Campaigns per account in AWS catalog",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-94DDB24A": {
    serviceCode: "partnercentral-marketing",
    serviceName: "AWS Partner Central Marketing",
    name: "Campaigns per account in Sandbox catalog",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type PartnercentralMarketingQuotaCode = keyof typeof partnercentralMarketingQuotas;
