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

export const ceQuotaCodesByName = {
  "Number of active cost allocation tag keys": "L-FE0E51D7",
  "Number of affected accounts in an organization that can be migrated using Bulk Policy Migrator": "L-3B4FC070",
  "Number of affected policies in an organization that can be migrated using Bulk Policy Migrator": "L-563A19D7",
  "Number of Cost Categories": "L-1782F291",
  "Number of rules per Cost Category (API)": "L-FD4BC3F8",
} as const;

export type CeQuotaName = keyof typeof ceQuotaCodesByName;
