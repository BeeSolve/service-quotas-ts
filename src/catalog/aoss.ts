export const aossQuotas = {
  "L-1F7A5B5B": {
    serviceCode: "aoss",
    serviceName: "Amazon OpenSearch Serverless",
    name: "Default search MAX Collection Group OCU setting",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E04A9F70": {
    serviceCode: "aoss",
    serviceName: "Amazon OpenSearch Serverless",
    name: "Collections per Collection Group (NextGen)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FBAA6E20": {
    serviceCode: "aoss",
    serviceName: "Amazon OpenSearch Serverless",
    name: "Default indexing MAX Collection Group OCU setting",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AossQuotaCode = keyof typeof aossQuotas;

export const aossQuotaCodesByName = {
  "Collections per Collection Group (NextGen)": "L-E04A9F70",
  "Default indexing MAX Collection Group OCU setting": "L-FBAA6E20",
  "Default search MAX Collection Group OCU setting": "L-1F7A5B5B",
} as const;

export type AossQuotaName = keyof typeof aossQuotaCodesByName;
