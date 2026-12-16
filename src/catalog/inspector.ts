export const inspectorQuotas = {
  "L-12943E2F": {
    serviceCode: "inspector",
    serviceName: "Amazon Inspector Classic",
    name: "Assessment runs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6750F872": {
    serviceCode: "inspector",
    serviceName: "Amazon Inspector Classic",
    name: "Instances in running assessments",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7A3AEC10": {
    serviceCode: "inspector",
    serviceName: "Amazon Inspector Classic",
    name: "Assessment Templates",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E1AFB5F4": {
    serviceCode: "inspector",
    serviceName: "Amazon Inspector Classic",
    name: "Assessment Targets",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type InspectorQuotaCode = keyof typeof inspectorQuotas;

export const inspectorQuotaCodesByName = {
  "Assessment runs": "L-12943E2F",
  "Assessment Targets": "L-E1AFB5F4",
  "Assessment Templates": "L-7A3AEC10",
  "Instances in running assessments": "L-6750F872",
} as const;

export type InspectorQuotaName = keyof typeof inspectorQuotaCodesByName;
