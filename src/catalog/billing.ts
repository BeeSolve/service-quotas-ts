export const billingQuotas = {
  "L-39CA4F49": {
    serviceCode: "billing",
    serviceName: "AWS Billing View Service",
    name: "Custom billing views",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-D32828D9": {
    serviceCode: "billing",
    serviceName: "AWS Billing View Service",
    name: "Source views per billing view",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type BillingQuotaCode = keyof typeof billingQuotas;

export const billingQuotaCodesByName = {
  "Custom billing views": "L-39CA4F49",
  "Source views per billing view": "L-D32828D9",
} as const;

export type BillingQuotaName = keyof typeof billingQuotaCodesByName;
