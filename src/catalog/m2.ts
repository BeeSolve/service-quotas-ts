export const m2Quotas = {
  "L-00464274": {
    serviceCode: "m2",
    serviceName: "AWS Mainframe Modernization",
    name: "Max Applications Per AWS Account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-24ACBEAE": {
    serviceCode: "m2",
    serviceName: "AWS Mainframe Modernization",
    name: "Max Instances Per High Availability Environment",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5D943D0B": {
    serviceCode: "m2",
    serviceName: "AWS Mainframe Modernization",
    name: "Max number of EFS filesystems per environment",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6851C542": {
    serviceCode: "m2",
    serviceName: "AWS Mainframe Modernization",
    name: "Max Environments Per AWS Account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C1C41257": {
    serviceCode: "m2",
    serviceName: "AWS Mainframe Modernization",
    name: "Max number of FSX filesystems per environment",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type M2QuotaCode = keyof typeof m2Quotas;
