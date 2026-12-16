export const kendraRankingQuotas = {
  "L-B6E8F579": {
    serviceCode: "kendra-ranking",
    serviceName: "Amazon Kendra Intelligent Ranking",
    name: "Rescore capacity units per account",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type KendraRankingQuotaCode = keyof typeof kendraRankingQuotas;

export const kendraRankingQuotaCodesByName = {
  "Rescore capacity units per account": "L-B6E8F579",
} as const;

export type KendraRankingQuotaName = keyof typeof kendraRankingQuotaCodesByName;
