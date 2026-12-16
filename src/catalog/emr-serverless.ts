export const emrServerlessQuotas = {
  "L-1F2073CE": {
    serviceCode: "emr-serverless",
    serviceName: "Amazon EMR Serverless",
    name: "Max concurrent flex vCPUs per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D05C8A75": {
    serviceCode: "emr-serverless",
    serviceName: "Amazon EMR Serverless",
    name: "Max concurrent vCPUs per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type EmrServerlessQuotaCode = keyof typeof emrServerlessQuotas;

export const emrServerlessQuotaCodesByName = {
  "Max concurrent flex vCPUs per account": "L-1F2073CE",
  "Max concurrent vCPUs per account": "L-D05C8A75",
} as const;

export type EmrServerlessQuotaName = keyof typeof emrServerlessQuotaCodesByName;
