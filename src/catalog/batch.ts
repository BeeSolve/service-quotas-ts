export const batchQuotas = {
  "L-144F0CA5": {
    serviceCode: "batch",
    serviceName: "AWS Batch",
    name: "Compute environment limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4CEA37AD": {
    serviceCode: "batch",
    serviceName: "AWS Batch",
    name: "Job queue limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-AD075A76": {
    serviceCode: "batch",
    serviceName: "AWS Batch",
    name: "Job dependencies limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F9381E33": {
    serviceCode: "batch",
    serviceName: "AWS Batch",
    name: "Maximum array size limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type BatchQuotaCode = keyof typeof batchQuotas;

export const batchQuotaCodesByName = {
  "Compute environment limit": "L-144F0CA5",
  "Job dependencies limit": "L-AD075A76",
  "Job queue limit": "L-4CEA37AD",
  "Maximum array size limit": "L-F9381E33",
} as const;

export type BatchQuotaName = keyof typeof batchQuotaCodesByName;
