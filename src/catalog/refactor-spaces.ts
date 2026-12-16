export const refactorSpacesQuotas = {
  "L-B19E8A2B": {
    serviceCode: "refactor-spaces",
    serviceName: "AWS Migration Hub Refactor Spaces",
    name: "Services",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CE52EEA2": {
    serviceCode: "refactor-spaces",
    serviceName: "AWS Migration Hub Refactor Spaces",
    name: "Routes",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DEF84811": {
    serviceCode: "refactor-spaces",
    serviceName: "AWS Migration Hub Refactor Spaces",
    name: "Environments",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-EACEDE8E": {
    serviceCode: "refactor-spaces",
    serviceName: "AWS Migration Hub Refactor Spaces",
    name: "Applications",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type RefactorSpacesQuotaCode = keyof typeof refactorSpacesQuotas;

export const refactorSpacesQuotaCodesByName = {
  "Applications": "L-EACEDE8E",
  "Environments": "L-DEF84811",
  "Routes": "L-CE52EEA2",
  "Services": "L-B19E8A2B",
} as const;

export type RefactorSpacesQuotaName = keyof typeof refactorSpacesQuotaCodesByName;
