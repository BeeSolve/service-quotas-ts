export const accountAccessQuotas = {
  "L-42A1D874": {
    serviceCode: "account-access",
    serviceName: "Account access manager",
    name: "Group entitlements per role",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AccountAccessQuotaCode = keyof typeof accountAccessQuotas;
