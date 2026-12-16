export const iamQuotas = {
  "L-0DA4ABF3": {
    serviceCode: "iam",
    serviceName: "AWS Identity and Access Management (IAM)",
    name: "Managed policies per role",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-4019AD8B": {
    serviceCode: "iam",
    serviceName: "AWS Identity and Access Management (IAM)",
    name: "Managed policies per user",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-6E65F664": {
    serviceCode: "iam",
    serviceName: "AWS Identity and Access Management (IAM)",
    name: "Instance profiles per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-858F3967": {
    serviceCode: "iam",
    serviceName: "AWS Identity and Access Management (IAM)",
    name: "OpenId connect providers per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-BF35879D": {
    serviceCode: "iam",
    serviceName: "AWS Identity and Access Management (IAM)",
    name: "Server certificates per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-C07B4B0D": {
    serviceCode: "iam",
    serviceName: "AWS Identity and Access Management (IAM)",
    name: "Role trust policy length",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-E95E4862": {
    serviceCode: "iam",
    serviceName: "AWS Identity and Access Management (IAM)",
    name: "Customer managed policies per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-F4A5425F": {
    serviceCode: "iam",
    serviceName: "AWS Identity and Access Management (IAM)",
    name: "Groups per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-FE177D64": {
    serviceCode: "iam",
    serviceName: "AWS Identity and Access Management (IAM)",
    name: "Roles per account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type IamQuotaCode = keyof typeof iamQuotas;

export const iamQuotaCodesByName = {
  "Customer managed policies per account": "L-E95E4862",
  "Groups per account": "L-F4A5425F",
  "Instance profiles per account": "L-6E65F664",
  "Managed policies per role": "L-0DA4ABF3",
  "Managed policies per user": "L-4019AD8B",
  "OpenId connect providers per account": "L-858F3967",
  "Role trust policy length": "L-C07B4B0D",
  "Roles per account": "L-FE177D64",
  "Server certificates per account": "L-BF35879D",
} as const;

export type IamQuotaName = keyof typeof iamQuotaCodesByName;
