export const cloudwatchpredictionsQuotas = {
  "L-58896C49": {
    serviceCode: "cloudwatchpredictions",
    serviceName: "Amazon CloudWatch Anomaly Detection",
    name: "CloudWatch Anomaly Detection models",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CloudwatchpredictionsQuotaCode = keyof typeof cloudwatchpredictionsQuotas;
