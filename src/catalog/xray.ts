export const xrayQuotas = {
  "L-8C0C998A": {
    serviceCode: "xray",
    serviceName: "AWS X-Ray",
    name: "Custom sampling rules per region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type XrayQuotaCode = keyof typeof xrayQuotas;
