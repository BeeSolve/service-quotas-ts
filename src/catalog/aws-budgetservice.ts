export const awsBudgetserviceQuotas = {
  "L-BFFBCC03": {
    serviceCode: "aws-budgetservice",
    serviceName: "AWS Budgets",
    name: "Total number of budgets using a custom billing view",
    unit: "Count",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type AwsBudgetserviceQuotaCode = keyof typeof awsBudgetserviceQuotas;

export const awsBudgetserviceQuotaCodesByName = {
  "Total number of budgets using a custom billing view": "L-BFFBCC03",
} as const;

export type AwsBudgetserviceQuotaName = keyof typeof awsBudgetserviceQuotaCodesByName;
