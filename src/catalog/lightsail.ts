export const lightsailQuotas = {
  "L-4259AF9B": {
    serviceCode: "lightsail",
    serviceName: "Amazon Lightsail",
    name: "Instances",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BBF0F260": {
    serviceCode: "lightsail",
    serviceName: "Amazon Lightsail",
    name: "Static IP addresses",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type LightsailQuotaCode = keyof typeof lightsailQuotas;

export const lightsailQuotaCodesByName = {
  "Instances": "L-4259AF9B",
  "Static IP addresses": "L-BBF0F260",
} as const;

export type LightsailQuotaName = keyof typeof lightsailQuotaCodesByName;
