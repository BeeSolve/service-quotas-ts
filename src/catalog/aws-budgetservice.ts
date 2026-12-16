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
