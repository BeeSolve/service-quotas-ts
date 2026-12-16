export const redshiftServerlessQuotas = {
  "L-1854027F": {
    serviceCode: "redshift-serverless",
    serviceName: "Amazon Redshift Serverless",
    name: "Redshift Processing Units (RPUs)",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-51089E7F": {
    serviceCode: "redshift-serverless",
    serviceName: "Amazon Redshift Serverless",
    name: "Serverless Workgroups",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-96772D74": {
    serviceCode: "redshift-serverless",
    serviceName: "Amazon Redshift Serverless",
    name: "Serverless Namespaces",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type RedshiftServerlessQuotaCode = keyof typeof redshiftServerlessQuotas;

export const redshiftServerlessQuotaCodesByName = {
  "Redshift Processing Units (RPUs)": "L-1854027F",
  "Serverless Namespaces": "L-96772D74",
  "Serverless Workgroups": "L-51089E7F",
} as const;

export type RedshiftServerlessQuotaName = keyof typeof redshiftServerlessQuotaCodesByName;
