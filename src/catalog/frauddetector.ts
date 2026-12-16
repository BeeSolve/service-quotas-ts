export const frauddetectorQuotas = {
  "L-71AAD453": {
    serviceCode: "frauddetector",
    serviceName: "Amazon Fraud Detector",
    name: "Total concurrent Event Type statistics update operations",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-7D855745": {
    serviceCode: "frauddetector",
    serviceName: "Amazon Fraud Detector",
    name: "Rate of GetPrediction requests",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type FrauddetectorQuotaCode = keyof typeof frauddetectorQuotas;
