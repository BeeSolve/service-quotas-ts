export const appconfigQuotas = {
  "L-08D2C632": {
    serviceCode: "appconfig",
    serviceName: "AWS AppConfig",
    name: "Maximum number of treatments per experiment",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-48F9B951": {
    serviceCode: "appconfig",
    serviceName: "AWS AppConfig",
    name: "Configuration size limit in AWS AppConfig hosted configuration store",
    unit: "Kilobytes",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A52E46BE": {
    serviceCode: "appconfig",
    serviceName: "AWS AppConfig",
    name: "Maximum number of environments per application",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A5FC0339": {
    serviceCode: "appconfig",
    serviceName: "AWS AppConfig",
    name: "Deployment size limit",
    unit: "Kilobytes",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B858C085": {
    serviceCode: "appconfig",
    serviceName: "AWS AppConfig",
    name: "Maximum number of experiment definitions per application",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-EEB0151E": {
    serviceCode: "appconfig",
    serviceName: "AWS AppConfig",
    name: "Maximum number of applications",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F59D302B": {
    serviceCode: "appconfig",
    serviceName: "AWS AppConfig",
    name: "Maximum number of deployment strategies",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FA210A1F": {
    serviceCode: "appconfig",
    serviceName: "AWS AppConfig",
    name: "Maximum number of configuration profiles per application",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AppconfigQuotaCode = keyof typeof appconfigQuotas;

export const appconfigQuotaCodesByName = {
  "Configuration size limit in AWS AppConfig hosted configuration store": "L-48F9B951",
  "Deployment size limit": "L-A5FC0339",
  "Maximum number of applications": "L-EEB0151E",
  "Maximum number of configuration profiles per application": "L-FA210A1F",
  "Maximum number of deployment strategies": "L-F59D302B",
  "Maximum number of environments per application": "L-A52E46BE",
  "Maximum number of experiment definitions per application": "L-B858C085",
  "Maximum number of treatments per experiment": "L-08D2C632",
} as const;

export type AppconfigQuotaName = keyof typeof appconfigQuotaCodesByName;
