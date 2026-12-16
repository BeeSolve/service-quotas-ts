export const shieldQuotas = {
  "L-0BACF966": {
    serviceCode: "shield",
    serviceName: "AWS Shield Advanced",
    name: "Elastic IP address protections",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BBD47253": {
    serviceCode: "shield",
    serviceName: "AWS Shield Advanced",
    name: "Elastic Load Balancing load balancer protections",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DA881E16": {
    serviceCode: "shield",
    serviceName: "AWS Shield Advanced",
    name: "CloudFront distribution protections",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-DC974CBB": {
    serviceCode: "shield",
    serviceName: "AWS Shield Advanced",
    name: "Amazon Route 53 hosted zone protections",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-E3D64430": {
    serviceCode: "shield",
    serviceName: "AWS Shield Advanced",
    name: "AWS Global Accelerator accelerator protections",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type ShieldQuotaCode = keyof typeof shieldQuotas;

export const shieldQuotaCodesByName = {
  "Amazon Route 53 hosted zone protections": "L-DC974CBB",
  "AWS Global Accelerator accelerator protections": "L-E3D64430",
  "CloudFront distribution protections": "L-DA881E16",
  "Elastic IP address protections": "L-0BACF966",
  "Elastic Load Balancing load balancer protections": "L-BBD47253",
} as const;

export type ShieldQuotaName = keyof typeof shieldQuotaCodesByName;
