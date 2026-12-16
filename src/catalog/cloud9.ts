export const cloud9Quotas = {
  "L-5D26553C": {
    serviceCode: "cloud9",
    serviceName: "AWS Cloud9",
    name: "SSH development environments for this user",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8ECD6BDB": {
    serviceCode: "cloud9",
    serviceName: "AWS Cloud9",
    name: "EC2 development environments for this account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A29EDECE": {
    serviceCode: "cloud9",
    serviceName: "AWS Cloud9",
    name: "SSH development environments for this account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C1302C17": {
    serviceCode: "cloud9",
    serviceName: "AWS Cloud9",
    name: "EC2 development environments for this user",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type Cloud9QuotaCode = keyof typeof cloud9Quotas;

export const cloud9QuotaCodesByName = {
  "EC2 development environments for this account": "L-8ECD6BDB",
  "EC2 development environments for this user": "L-C1302C17",
  "SSH development environments for this account": "L-A29EDECE",
  "SSH development environments for this user": "L-5D26553C",
} as const;

export type Cloud9QuotaName = keyof typeof cloud9QuotaCodesByName;
