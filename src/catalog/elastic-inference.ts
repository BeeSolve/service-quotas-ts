export const elasticInferenceQuotas = {
  "L-495D9A1B": {
    serviceCode: "elastic-inference",
    serviceName: "Amazon Elastic Inference",
    name: "Number of Elastic Inference accelerators",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type ElasticInferenceQuotaCode = keyof typeof elasticInferenceQuotas;

export const elasticInferenceQuotaCodesByName = {
  "Number of Elastic Inference accelerators": "L-495D9A1B",
} as const;

export type ElasticInferenceQuotaName = keyof typeof elasticInferenceQuotaCodesByName;
