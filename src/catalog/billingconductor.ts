export const billingconductorQuotas = {
  "L-10E5FE79": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Billing groups",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-2DD50B87": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Pricing plans per pricing rule",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-3384ACF5": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Associations per flat custom line item",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-4008823B": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Accounts per billing group",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-65F90CBC": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Pricing rules per pricing plan",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-6A7F198B": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Custom line items",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-AA2FA005": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Pricing rules",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-B185E19E": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Resource values per percentage custom line item",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-E4FB5498": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Custom line items with line item filters",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-F16D2B15": {
    serviceCode: "billingconductor",
    serviceName: "AWS Billing Conductor",
    name: "Pricing plans",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type BillingconductorQuotaCode = keyof typeof billingconductorQuotas;

export const billingconductorQuotaCodesByName = {
  "Accounts per billing group": "L-4008823B",
  "Associations per flat custom line item": "L-3384ACF5",
  "Billing groups": "L-10E5FE79",
  "Custom line items": "L-6A7F198B",
  "Custom line items with line item filters": "L-E4FB5498",
  "Pricing plans": "L-F16D2B15",
  "Pricing plans per pricing rule": "L-2DD50B87",
  "Pricing rules": "L-AA2FA005",
  "Pricing rules per pricing plan": "L-65F90CBC",
  "Resource values per percentage custom line item": "L-B185E19E",
} as const;

export type BillingconductorQuotaName = keyof typeof billingconductorQuotaCodesByName;
