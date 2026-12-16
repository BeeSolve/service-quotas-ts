export const codaQuotas = {
  "L-0002E31D": {
    serviceCode: "coda",
    serviceName: "AWS IAM Cross Organization Delegation and Access",
    name: "Active delegations per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-1CB5A6CE": {
    serviceCode: "coda",
    serviceName: "AWS IAM Cross Organization Delegation and Access",
    name: "Pending delegation requests per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-948F22DF": {
    serviceCode: "coda",
    serviceName: "AWS IAM Cross Organization Delegation and Access",
    name: "Packages per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-A6F53C6A": {
    serviceCode: "coda",
    serviceName: "AWS IAM Cross Organization Delegation and Access",
    name: "Custom capabilities per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-B243FC26": {
    serviceCode: "coda",
    serviceName: "AWS IAM Cross Organization Delegation and Access",
    name: "Delegations sent per target per day",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-DF00AC42": {
    serviceCode: "coda",
    serviceName: "AWS IAM Cross Organization Delegation and Access",
    name: "Access groups per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type CodaQuotaCode = keyof typeof codaQuotas;

export const codaQuotaCodesByName = {
  "Access groups per account": "L-DF00AC42",
  "Active delegations per account": "L-0002E31D",
  "Custom capabilities per account": "L-A6F53C6A",
  "Delegations sent per target per day": "L-B243FC26",
  "Packages per account": "L-948F22DF",
  "Pending delegation requests per account": "L-1CB5A6CE",
} as const;

export type CodaQuotaName = keyof typeof codaQuotaCodesByName;
