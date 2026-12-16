export const fargateQuotas = {
  "L-3032A538": {
    serviceCode: "fargate",
    serviceName: "AWS Fargate",
    name: "Fargate On-Demand vCPU resource count",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-36FBB829": {
    serviceCode: "fargate",
    serviceName: "AWS Fargate",
    name: "Fargate Spot vCPU resource count",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-551A4E9D": {
    serviceCode: "fargate",
    serviceName: "AWS Fargate",
    name: "Fargate On-Demand Sustained Launch Rate",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6BAD92DD": {
    serviceCode: "fargate",
    serviceName: "AWS Fargate",
    name: "Fargate On-Demand Burst Launch Rate",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F6E37E82": {
    serviceCode: "fargate",
    serviceName: "AWS Fargate",
    name: "Fargate Spot Burst Launch Rate",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FAA52651": {
    serviceCode: "fargate",
    serviceName: "AWS Fargate",
    name: "Fargate Spot Sustained Launch Rate",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type FargateQuotaCode = keyof typeof fargateQuotas;

export const fargateQuotaCodesByName = {
  "Fargate On-Demand Burst Launch Rate": "L-6BAD92DD",
  "Fargate On-Demand Sustained Launch Rate": "L-551A4E9D",
  "Fargate On-Demand vCPU resource count": "L-3032A538",
  "Fargate Spot Burst Launch Rate": "L-F6E37E82",
  "Fargate Spot Sustained Launch Rate": "L-FAA52651",
  "Fargate Spot vCPU resource count": "L-36FBB829",
} as const;

export type FargateQuotaName = keyof typeof fargateQuotaCodesByName;
