export const controltowerQuotas = {
  "L-04D09B14": {
    serviceCode: "controltower",
    serviceName: "AWS Control Tower",
    name: "Concurrent account operations quota",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ControltowerQuotaCode = keyof typeof controltowerQuotas;

export const controltowerQuotaCodesByName = {
  "Concurrent account operations quota": "L-04D09B14",
} as const;

export type ControltowerQuotaName = keyof typeof controltowerQuotaCodesByName;
