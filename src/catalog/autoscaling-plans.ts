export const autoscalingPlansQuotas = {
  "L-BD401546": {
    serviceCode: "autoscaling-plans",
    serviceName: "AWS Auto Scaling Plans",
    name: "Scaling plans",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AutoscalingPlansQuotaCode = keyof typeof autoscalingPlansQuotas;
