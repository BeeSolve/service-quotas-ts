export const globalacceleratorQuotas = {
  "L-2151CAA1": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Endpoints per endpoint group - EC2 instances",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-3D1423D2": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Principals per cross-account attachment",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-6975C1FD": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Endpoints per endpoint group - Network Load Balancers",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-7B7A9DD5": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Port overrides per endpoint group",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-83098BD3": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Endpoints per endpoint group - VPC subnets",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-B7B05447": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Endpoints per endpoint group - Elastic IP addresses",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-BB449727": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Custom routing accelerators per AWS account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-BE074EF3": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Standard accelerators per AWS account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-C6F903E5": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Listeners per accelerator",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-E201D224": {
    serviceCode: "globalaccelerator",
    serviceName: "AWS Global Accelerator",
    name: "Cross-account attachments per AWS account",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type GlobalacceleratorQuotaCode = keyof typeof globalacceleratorQuotas;

export const globalacceleratorQuotaCodesByName = {
  "Cross-account attachments per AWS account": "L-E201D224",
  "Custom routing accelerators per AWS account": "L-BB449727",
  "Endpoints per endpoint group - EC2 instances": "L-2151CAA1",
  "Endpoints per endpoint group - Elastic IP addresses": "L-B7B05447",
  "Endpoints per endpoint group - Network Load Balancers": "L-6975C1FD",
  "Endpoints per endpoint group - VPC subnets": "L-83098BD3",
  "Listeners per accelerator": "L-C6F903E5",
  "Port overrides per endpoint group": "L-7B7A9DD5",
  "Principals per cross-account attachment": "L-3D1423D2",
  "Standard accelerators per AWS account": "L-BE074EF3",
} as const;

export type GlobalacceleratorQuotaName = keyof typeof globalacceleratorQuotaCodesByName;
