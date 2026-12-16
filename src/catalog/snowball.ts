export const snowballQuotas = {
  "L-9F53AA61": {
    serviceCode: "snowball",
    serviceName: "AWS Snow Family",
    name: "Snowcone devices",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B6883B9F": {
    serviceCode: "snowball",
    serviceName: "AWS Snow Family",
    name: "Snowball Edge devices",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SnowballQuotaCode = keyof typeof snowballQuotas;

export const snowballQuotaCodesByName = {
  "Snowball Edge devices": "L-B6883B9F",
  "Snowcone devices": "L-9F53AA61",
} as const;

export type SnowballQuotaName = keyof typeof snowballQuotaCodesByName;
