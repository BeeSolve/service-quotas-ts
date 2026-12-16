export const quicksightQuotas = {
  "L-04458D9F": {
    serviceCode: "quicksight",
    serviceName: "Amazon QuickSight",
    name: "Maximum applicable groups per approval policy",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-264703A8": {
    serviceCode: "quicksight",
    serviceName: "Amazon QuickSight",
    name: "Amazon Quick Automate Maximum Concurrent Tests and Deployed Executions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-29203CBA": {
    serviceCode: "quicksight",
    serviceName: "Amazon QuickSight",
    name: "Amazon Quick Automate Maximum Credentials",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5FE00BED": {
    serviceCode: "quicksight",
    serviceName: "Amazon QuickSight",
    name: "Amazon Quick Automate Maximum Automations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-61EC97DA": {
    serviceCode: "quicksight",
    serviceName: "Amazon QuickSight",
    name: "Maximum approver groups per approval policy",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-681A9699": {
    serviceCode: "quicksight",
    serviceName: "Amazon QuickSight",
    name: "Amazon Quick Automate Maximum Automation Groups",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8D8B7044": {
    serviceCode: "quicksight",
    serviceName: "Amazon QuickSight",
    name: "Maximum number of approval policies per asset type",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D75C2D48": {
    serviceCode: "quicksight",
    serviceName: "Amazon QuickSight",
    name: "Maximum number of approval policies per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type QuicksightQuotaCode = keyof typeof quicksightQuotas;

export const quicksightQuotaCodesByName = {
  "Amazon Quick Automate Maximum Automation Groups": "L-681A9699",
  "Amazon Quick Automate Maximum Automations": "L-5FE00BED",
  "Amazon Quick Automate Maximum Concurrent Tests and Deployed Executions": "L-264703A8",
  "Amazon Quick Automate Maximum Credentials": "L-29203CBA",
  "Maximum applicable groups per approval policy": "L-04458D9F",
  "Maximum approver groups per approval policy": "L-61EC97DA",
  "Maximum number of approval policies per account": "L-D75C2D48",
  "Maximum number of approval policies per asset type": "L-8D8B7044",
} as const;

export type QuicksightQuotaName = keyof typeof quicksightQuotaCodesByName;
