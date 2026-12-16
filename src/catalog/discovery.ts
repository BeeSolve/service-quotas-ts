export const discoveryQuotas = {
  "L-E92F1B88": {
    serviceCode: "discovery",
    serviceName: "AWS Application Discovery Service",
    name: "Imported servers per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type DiscoveryQuotaCode = keyof typeof discoveryQuotas;

export const discoveryQuotaCodesByName = {
  "Imported servers per account": "L-E92F1B88",
} as const;

export type DiscoveryQuotaName = keyof typeof discoveryQuotaCodesByName;
