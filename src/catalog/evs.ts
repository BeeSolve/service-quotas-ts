export const evsQuotas = {
  "L-27E780D9": {
    serviceCode: "evs",
    serviceName: "Amazon Elastic VMware Service",
    name: "Environment count per AWS account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-96A49955": {
    serviceCode: "evs",
    serviceName: "Amazon Elastic VMware Service",
    name: "Host count per EVS environment",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type EvsQuotaCode = keyof typeof evsQuotas;

export const evsQuotaCodesByName = {
  "Environment count per AWS account": "L-27E780D9",
  "Host count per EVS environment": "L-96A49955",
} as const;

export type EvsQuotaName = keyof typeof evsQuotaCodesByName;
