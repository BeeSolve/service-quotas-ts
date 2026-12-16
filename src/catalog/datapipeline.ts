export const datapipelineQuotas = {
  "L-38666D85": {
    serviceCode: "datapipeline",
    serviceName: "AWS Data Pipeline",
    name: "Number of active instances per object",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-68BE1CDF": {
    serviceCode: "datapipeline",
    serviceName: "AWS Data Pipeline",
    name: "Number of objects per pipeline",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-F826FAFA": {
    serviceCode: "datapipeline",
    serviceName: "AWS Data Pipeline",
    name: "Number of pipelines you can create",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type DatapipelineQuotaCode = keyof typeof datapipelineQuotas;

export const datapipelineQuotaCodesByName = {
  "Number of active instances per object": "L-38666D85",
  "Number of objects per pipeline": "L-68BE1CDF",
  "Number of pipelines you can create": "L-F826FAFA",
} as const;

export type DatapipelineQuotaName = keyof typeof datapipelineQuotaCodesByName;
