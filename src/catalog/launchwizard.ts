export const launchwizardQuotas = {
  "L-067B0AC5": {
    serviceCode: "launchwizard",
    serviceName: "AWS Launch Wizard",
    name: "Deployments",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-0DE2E185": {
    serviceCode: "launchwizard",
    serviceName: "AWS Launch Wizard",
    name: "In-Progress Deployments",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B644EE89": {
    serviceCode: "launchwizard",
    serviceName: "AWS Launch Wizard",
    name: "Settings Set",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E64920AC": {
    serviceCode: "launchwizard",
    serviceName: "AWS Launch Wizard",
    name: "Active deployments",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type LaunchwizardQuotaCode = keyof typeof launchwizardQuotas;

export const launchwizardQuotaCodesByName = {
  "Active deployments": "L-E64920AC",
  "Deployments": "L-067B0AC5",
  "In-Progress Deployments": "L-0DE2E185",
  "Settings Set": "L-B644EE89",
} as const;

export type LaunchwizardQuotaName = keyof typeof launchwizardQuotaCodesByName;
