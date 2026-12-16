export const migrationhubstrategyQuotas = {
  "L-33C4B34A": {
    serviceCode: "migrationhubstrategy",
    serviceName: "Migration Hub Strategy Recommendations",
    name: "Active Import Maximum",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-649F667C": {
    serviceCode: "migrationhubstrategy",
    serviceName: "Migration Hub Strategy Recommendations",
    name: "Maximum Server per Assessment",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7571197D": {
    serviceCode: "migrationhubstrategy",
    serviceName: "Migration Hub Strategy Recommendations",
    name: "Assessment Maximum",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A80C6746": {
    serviceCode: "migrationhubstrategy",
    serviceName: "Migration Hub Strategy Recommendations",
    name: "Active Assessment Maximum",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type MigrationhubstrategyQuotaCode = keyof typeof migrationhubstrategyQuotas;
