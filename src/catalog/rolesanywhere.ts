export const rolesanywhereQuotas = {
  "L-0017E049": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "Combined rate of CRL requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-19368711": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "CRLs per trust anchor",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-1A26F220": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "Combined rate of subject requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8436C93F": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "Bundle size per trust anchor",
    unit: "Bytes",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-950ED79F": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "Profiles",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A9D9612A": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "Rate of CreateSession requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-AB49EEA7": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "Trust anchors",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BCE17F1C": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "Combined rate of tagging requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E7B077D9": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "Combined rate of trust anchor requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F8680437": {
    serviceCode: "rolesanywhere",
    serviceName: "IAM Roles Anywhere",
    name: "Combined rate of profile requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type RolesanywhereQuotaCode = keyof typeof rolesanywhereQuotas;

export const rolesanywhereQuotaCodesByName = {
  "Bundle size per trust anchor": "L-8436C93F",
  "Combined rate of CRL requests": "L-0017E049",
  "Combined rate of profile requests": "L-F8680437",
  "Combined rate of subject requests": "L-1A26F220",
  "Combined rate of tagging requests": "L-BCE17F1C",
  "Combined rate of trust anchor requests": "L-E7B077D9",
  "CRLs per trust anchor": "L-19368711",
  "Profiles": "L-950ED79F",
  "Rate of CreateSession requests": "L-A9D9612A",
  "Trust anchors": "L-AB49EEA7",
} as const;

export type RolesanywhereQuotaName = keyof typeof rolesanywhereQuotaCodesByName;
