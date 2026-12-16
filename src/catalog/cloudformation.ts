export const cloudformationQuotas = {
  "L-0485CB21": {
    serviceCode: "cloudformation",
    serviceName: "AWS CloudFormation",
    name: "Stacks",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6A4B2F69": {
    serviceCode: "cloudformation",
    serviceName: "AWS CloudFormation",
    name: "Stack instance operations per administrator account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7E146E2E": {
    serviceCode: "cloudformation",
    serviceName: "AWS CloudFormation",
    name: "Version limit per module",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9DE8E4FB": {
    serviceCode: "cloudformation",
    serviceName: "AWS CloudFormation",
    name: "Resource limit per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C8225BA5": {
    serviceCode: "cloudformation",
    serviceName: "AWS CloudFormation",
    name: "Stack instances per stack set",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DCC58E6D": {
    serviceCode: "cloudformation",
    serviceName: "AWS CloudFormation",
    name: "Module limit per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-EA1018E8": {
    serviceCode: "cloudformation",
    serviceName: "AWS CloudFormation",
    name: "Version limit per resource",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-EC62D81A": {
    serviceCode: "cloudformation",
    serviceName: "AWS CloudFormation",
    name: "Stack sets per administrator account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CloudformationQuotaCode = keyof typeof cloudformationQuotas;

export const cloudformationQuotaCodesByName = {
  "Module limit per account": "L-DCC58E6D",
  "Resource limit per account": "L-9DE8E4FB",
  "Stack instance operations per administrator account": "L-6A4B2F69",
  "Stack instances per stack set": "L-C8225BA5",
  "Stack sets per administrator account": "L-EC62D81A",
  "Stacks": "L-0485CB21",
  "Version limit per module": "L-7E146E2E",
  "Version limit per resource": "L-EA1018E8",
} as const;

export type CloudformationQuotaName = keyof typeof cloudformationQuotaCodesByName;
