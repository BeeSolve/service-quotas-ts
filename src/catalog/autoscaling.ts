export const autoscalingQuotas = {
  "L-6B80B8FA": {
    serviceCode: "autoscaling",
    serviceName: "Amazon EC2 Auto Scaling",
    name: "Launch configurations per region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CDE20ADC": {
    serviceCode: "autoscaling",
    serviceName: "Amazon EC2 Auto Scaling",
    name: "Auto Scaling groups per region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AutoscalingQuotaCode = keyof typeof autoscalingQuotas;

export const autoscalingQuotaCodesByName = {
  "Auto Scaling groups per region": "L-CDE20ADC",
  "Launch configurations per region": "L-6B80B8FA",
} as const;

export type AutoscalingQuotaName = keyof typeof autoscalingQuotaCodesByName;
