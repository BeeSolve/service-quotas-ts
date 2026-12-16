export const organizationsQuotas = {
  "L-35422876": {
    serviceCode: "organizations",
    serviceName: "AWS Organizations",
    name: "Length of bill-transfer chain",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-DC9D128D": {
    serviceCode: "organizations",
    serviceName: "AWS Organizations",
    name: "Inbound billing transfers",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-E619E033": {
    serviceCode: "organizations",
    serviceName: "AWS Organizations",
    name: "Maximum number of accounts",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type OrganizationsQuotaCode = keyof typeof organizationsQuotas;

export const organizationsQuotaCodesByName = {
  "Inbound billing transfers": "L-DC9D128D",
  "Length of bill-transfer chain": "L-35422876",
  "Maximum number of accounts": "L-E619E033",
} as const;

export type OrganizationsQuotaName = keyof typeof organizationsQuotaCodesByName;
