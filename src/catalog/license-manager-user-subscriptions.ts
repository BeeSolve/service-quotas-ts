export const licenseManagerUserSubscriptionsQuotas = {
  "L-792C9CCF": {
    serviceCode: "license-manager-user-subscriptions",
    serviceName: "AWS License Manager User Subscriptions",
    name: "User-based subscriptions for Office Professional Plus",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-79A245D6": {
    serviceCode: "license-manager-user-subscriptions",
    serviceName: "AWS License Manager User Subscriptions",
    name: "User-based subscriptions for Visual Studio Enterprise",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8BE7CFDB": {
    serviceCode: "license-manager-user-subscriptions",
    serviceName: "AWS License Manager User Subscriptions",
    name: "Instance associations per user",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FA5F53F9": {
    serviceCode: "license-manager-user-subscriptions",
    serviceName: "AWS License Manager User Subscriptions",
    name: "User-based subscriptions for Visual Studio Professional",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type LicenseManagerUserSubscriptionsQuotaCode = keyof typeof licenseManagerUserSubscriptionsQuotas;

export const licenseManagerUserSubscriptionsQuotaCodesByName = {
  "Instance associations per user": "L-8BE7CFDB",
  "User-based subscriptions for Office Professional Plus": "L-792C9CCF",
  "User-based subscriptions for Visual Studio Enterprise": "L-79A245D6",
  "User-based subscriptions for Visual Studio Professional": "L-FA5F53F9",
} as const;

export type LicenseManagerUserSubscriptionsQuotaName = keyof typeof licenseManagerUserSubscriptionsQuotaCodesByName;
