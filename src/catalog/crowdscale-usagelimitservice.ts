export const crowdscaleUsagelimitserviceQuotas = {
  "L-EC45676A": {
    serviceCode: "crowdscale-usagelimitservice",
    serviceName: "Mechanical Turk",
    name: "Monthly Usage",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
} as const;

export type CrowdscaleUsagelimitserviceQuotaCode = keyof typeof crowdscaleUsagelimitserviceQuotas;
