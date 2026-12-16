export const apprunnerQuotas = {
  "L-1BDBAAB6": {
    serviceCode: "apprunner",
    serviceName: "AWS App Runner",
    name: "Connections",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-1D8C5BDD": {
    serviceCode: "apprunner",
    serviceName: "AWS App Runner",
    name: "Auto scaling configurations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-69F96A0C": {
    serviceCode: "apprunner",
    serviceName: "AWS App Runner",
    name: "Services",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A0B46A0C": {
    serviceCode: "apprunner",
    serviceName: "AWS App Runner",
    name: "Observability configurations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F7ADEB8C": {
    serviceCode: "apprunner",
    serviceName: "AWS App Runner",
    name: "VPC connectors",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ApprunnerQuotaCode = keyof typeof apprunnerQuotas;

export const apprunnerQuotaCodesByName = {
  "Auto scaling configurations": "L-1D8C5BDD",
  "Connections": "L-1BDBAAB6",
  "Observability configurations": "L-A0B46A0C",
  "Services": "L-69F96A0C",
  "VPC connectors": "L-F7ADEB8C",
} as const;

export type ApprunnerQuotaName = keyof typeof apprunnerQuotaCodesByName;
