export const migrationhuborchestratorQuotas = {
  "L-71F71C2E": {
    serviceCode: "migrationhuborchestrator",
    serviceName: "Migration Hub Orchestrator",
    name: "Maximum steps per step group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9E55B371": {
    serviceCode: "migrationhuborchestrator",
    serviceName: "Migration Hub Orchestrator",
    name: "Maximum workflows",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FD489B05": {
    serviceCode: "migrationhuborchestrator",
    serviceName: "Migration Hub Orchestrator",
    name: "Maximum step groups per workflow",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type MigrationhuborchestratorQuotaCode = keyof typeof migrationhuborchestratorQuotas;

export const migrationhuborchestratorQuotaCodesByName = {
  "Maximum step groups per workflow": "L-FD489B05",
  "Maximum steps per step group": "L-71F71C2E",
  "Maximum workflows": "L-9E55B371",
} as const;

export type MigrationhuborchestratorQuotaName = keyof typeof migrationhuborchestratorQuotaCodesByName;
