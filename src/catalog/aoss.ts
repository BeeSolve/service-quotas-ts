export const aossQuotas = {
  "L-1F7A5B5B": {
    serviceCode: "aoss",
    serviceName: "Amazon OpenSearch Serverless",
    name: "Default search MAX Collection Group OCU setting",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B0736F4C": {
    serviceCode: "aoss",
    serviceName: "Amazon OpenSearch Serverless",
    name: "Maximum search capacity (OCUs)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B813BFF3": {
    serviceCode: "aoss",
    serviceName: "Amazon OpenSearch Serverless",
    name: "Maximum indexing capacity (OCUs)",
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
  "Maximum indexing capacity (OCUs)": "L-B813BFF3",
  "Maximum search capacity (OCUs)": "L-B0736F4C",
} as const;

export type AossQuotaName = keyof typeof aossQuotaCodesByName;
