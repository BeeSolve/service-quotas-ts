export const rumQuotas = {
  "L-35851224": {
    serviceCode: "rum",
    serviceName: "Amazon CloudWatch RUM",
    name: "RUM Events per second per AWS Account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3FB7EA17": {
    serviceCode: "rum",
    serviceName: "Amazon CloudWatch RUM",
    name: "RUM AppMonitors",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type RumQuotaCode = keyof typeof rumQuotas;

export const rumQuotaCodesByName = {
  "RUM AppMonitors": "L-3FB7EA17",
  "RUM Events per second per AWS Account": "L-35851224",
} as const;

export type RumQuotaName = keyof typeof rumQuotaCodesByName;
