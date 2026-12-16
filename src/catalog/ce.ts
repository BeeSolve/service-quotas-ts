export const ceQuotas = {
  "L-1782F291": {
    serviceCode: "ce",
    serviceName: "AWS Cost Explorer",
    name: "Number of Cost Categories",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-3B4FC070": {
    serviceCode: "ce",
    serviceName: "AWS Cost Explorer",
    name: "Number of affected accounts in an organization that can be migrated using Bulk Policy Migrator",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-563A19D7": {
    serviceCode: "ce",
    serviceName: "AWS Cost Explorer",
    name: "Number of affected policies in an organization that can be migrated using Bulk Policy Migrator",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-FD4BC3F8": {
    serviceCode: "ce",
    serviceName: "AWS Cost Explorer",
    name: "Number of rules per Cost Category (API)",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-FE0E51D7": {
    serviceCode: "ce",
    serviceName: "AWS Cost Explorer",
    name: "Number of active cost allocation tag keys",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type CeQuotaCode = keyof typeof ceQuotas;
