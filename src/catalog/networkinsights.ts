export const networkinsightsQuotas = {
  "L-06B98CB1": {
    serviceCode: "networkinsights",
    serviceName: "Network Insights",
    name: "Network Access Analyzer Access Scope Analyses",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-2AC9F231": {
    serviceCode: "networkinsights",
    serviceName: "Network Insights",
    name: "Network Access Analyzer Concurrent Access Scope Analyses",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-44B7545B": {
    serviceCode: "networkinsights",
    serviceName: "Network Insights",
    name: "Reachability Analyzer Analyses",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-51CB2D5B": {
    serviceCode: "networkinsights",
    serviceName: "Network Insights",
    name: "Reachability Analyzer Paths",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-72DF2E0E": {
    serviceCode: "networkinsights",
    serviceName: "Network Insights",
    name: "Network Access Analyzer Access Scopes",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B393345A": {
    serviceCode: "networkinsights",
    serviceName: "Network Insights",
    name: "Reachability Analyzer concurrent Analyses",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type NetworkinsightsQuotaCode = keyof typeof networkinsightsQuotas;

export const networkinsightsQuotaCodesByName = {
  "Network Access Analyzer Access Scope Analyses": "L-06B98CB1",
  "Network Access Analyzer Access Scopes": "L-72DF2E0E",
  "Network Access Analyzer Concurrent Access Scope Analyses": "L-2AC9F231",
  "Reachability Analyzer Analyses": "L-44B7545B",
  "Reachability Analyzer concurrent Analyses": "L-B393345A",
  "Reachability Analyzer Paths": "L-51CB2D5B",
} as const;

export type NetworkinsightsQuotaName = keyof typeof networkinsightsQuotaCodesByName;
