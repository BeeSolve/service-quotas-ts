export const dsqlQuotas = {
  "L-9A50E9F1": {
    serviceCode: "dsql",
    serviceName: "Amazon Aurora DSQL",
    name: "Cluster size",
    unit: "Gigabytes",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-AA07A0EE": {
    serviceCode: "dsql",
    serviceName: "Amazon Aurora DSQL",
    name: "Connections per cluster",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B3A4E51E": {
    serviceCode: "dsql",
    serviceName: "Amazon Aurora DSQL",
    name: "Single-Region clusters",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DCF93F11": {
    serviceCode: "dsql",
    serviceName: "Amazon Aurora DSQL",
    name: "Multi-Region clusters",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type DsqlQuotaCode = keyof typeof dsqlQuotas;

export const dsqlQuotaCodesByName = {
  "Cluster size": "L-9A50E9F1",
  "Connections per cluster": "L-AA07A0EE",
  "Multi-Region clusters": "L-DCF93F11",
  "Single-Region clusters": "L-B3A4E51E",
} as const;

export type DsqlQuotaName = keyof typeof dsqlQuotaCodesByName;
