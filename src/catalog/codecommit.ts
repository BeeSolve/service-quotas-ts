export const codecommitQuotas = {
  "L-81790602": {
    serviceCode: "codecommit",
    serviceName: "AWS CodeCommit",
    name: "Allowed repositories",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CodecommitQuotaCode = keyof typeof codecommitQuotas;

export const codecommitQuotaCodesByName = {
  "Allowed repositories": "L-81790602",
} as const;

export type CodecommitQuotaName = keyof typeof codecommitQuotaCodesByName;
