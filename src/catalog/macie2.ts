export const macie2Quotas = {
  "L-FEB8D34D": {
    serviceCode: "macie2",
    serviceName: "Amazon Macie",
    name: "Sensitive data discovery per month per account",
    unit: "Terabytes",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type Macie2QuotaCode = keyof typeof macie2Quotas;

export const macie2QuotaCodesByName = {
  "Sensitive data discovery per month per account": "L-FEB8D34D",
} as const;

export type Macie2QuotaName = keyof typeof macie2QuotaCodesByName;
