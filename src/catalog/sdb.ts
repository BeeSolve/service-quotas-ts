export const sdbQuotas = {
  "L-7C4A3D89": {
    serviceCode: "sdb",
    serviceName: "Amazon SimpleDB",
    name: "Total Domains",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-E1EE132B": {
    serviceCode: "sdb",
    serviceName: "Amazon SimpleDB",
    name: "Attribute count per domain",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type SdbQuotaCode = keyof typeof sdbQuotas;
