export const appflowQuotas = {
  "L-0F8AA170": {
    serviceCode: "appflow",
    serviceName: "Amazon AppFlow",
    name: "Connector profiles",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A847D5B6": {
    serviceCode: "appflow",
    serviceName: "Amazon AppFlow",
    name: "Total flows",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B2798F93": {
    serviceCode: "appflow",
    serviceName: "Amazon AppFlow",
    name: "Concurrent flow runs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B96D9407": {
    serviceCode: "appflow",
    serviceName: "Amazon AppFlow",
    name: "Monthly flow runs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AppflowQuotaCode = keyof typeof appflowQuotas;

export const appflowQuotaCodesByName = {
  "Concurrent flow runs": "L-B2798F93",
  "Connector profiles": "L-0F8AA170",
  "Monthly flow runs": "L-B96D9407",
  "Total flows": "L-A847D5B6",
} as const;

export type AppflowQuotaName = keyof typeof appflowQuotaCodesByName;
