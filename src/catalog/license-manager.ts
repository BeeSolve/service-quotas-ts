export const licenseManagerQuotas = {
  "L-0B08C8C5": {
    serviceCode: "license-manager",
    serviceName: "AWS License Manager",
    name: "License configuration associations per resource",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-252E35E9": {
    serviceCode: "license-manager",
    serviceName: "AWS License Manager",
    name: "Number of instances aggregated per license asset group per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-30F617EC": {
    serviceCode: "license-manager",
    serviceName: "AWS License Manager",
    name: "Number of instances aggregated per license asset group per organization",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-46604BA1": {
    serviceCode: "license-manager",
    serviceName: "AWS License Manager",
    name: "Number of instances tracked per license asset group per organization per region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6FD36464": {
    serviceCode: "license-manager",
    serviceName: "AWS License Manager",
    name: "License conversion tasks per resource per day",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CDB75D7A": {
    serviceCode: "license-manager",
    serviceName: "AWS License Manager",
    name: "License configurations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F6FC7130": {
    serviceCode: "license-manager",
    serviceName: "AWS License Manager",
    name: "Number of instances tracked per license asset group per account per region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type LicenseManagerQuotaCode = keyof typeof licenseManagerQuotas;

export const licenseManagerQuotaCodesByName = {
  "License configuration associations per resource": "L-0B08C8C5",
  "License configurations": "L-CDB75D7A",
  "License conversion tasks per resource per day": "L-6FD36464",
  "Number of instances aggregated per license asset group per account": "L-252E35E9",
  "Number of instances aggregated per license asset group per organization": "L-30F617EC",
  "Number of instances tracked per license asset group per account per region": "L-F6FC7130",
  "Number of instances tracked per license asset group per organization per region": "L-46604BA1",
} as const;

export type LicenseManagerQuotaName = keyof typeof licenseManagerQuotaCodesByName;
