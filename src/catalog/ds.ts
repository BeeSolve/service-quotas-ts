export const dsQuotas = {
  "L-092080C3": {
    serviceCode: "ds",
    serviceName: "AWS Directory Service",
    name: "AD Connector directories",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-25146888": {
    serviceCode: "ds",
    serviceName: "AWS Directory Service",
    name: "AWS Managed Microsoft AD domain controllers",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5B5620DE": {
    serviceCode: "ds",
    serviceName: "AWS Directory Service",
    name: "Simple AD directories",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-EF86B739": {
    serviceCode: "ds",
    serviceName: "AWS Directory Service",
    name: "AWS Managed Microsoft AD directories",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type DsQuotaCode = keyof typeof dsQuotas;

export const dsQuotaCodesByName = {
  "AD Connector directories": "L-092080C3",
  "AWS Managed Microsoft AD directories": "L-EF86B739",
  "AWS Managed Microsoft AD domain controllers": "L-25146888",
  "Simple AD directories": "L-5B5620DE",
} as const;

export type DsQuotaName = keyof typeof dsQuotaCodesByName;
