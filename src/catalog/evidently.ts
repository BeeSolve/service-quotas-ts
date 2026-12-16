export const evidentlyQuotas = {
  "L-2992F357": {
    serviceCode: "evidently",
    serviceName: "Amazon CloudWatch Evidently",
    name: "Rate of PostProjectEvents requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4F58F1DC": {
    serviceCode: "evidently",
    serviceName: "Amazon CloudWatch Evidently",
    name: "Rate of EvaluateFeature requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-63083ACB": {
    serviceCode: "evidently",
    serviceName: "Amazon CloudWatch Evidently",
    name: "Total launches per project",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-738C873C": {
    serviceCode: "evidently",
    serviceName: "Amazon CloudWatch Evidently",
    name: "Running experiments per project",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B63A538F": {
    serviceCode: "evidently",
    serviceName: "Amazon CloudWatch Evidently",
    name: "Projects per AWS account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DA4D659A": {
    serviceCode: "evidently",
    serviceName: "Amazon CloudWatch Evidently",
    name: "Running launches per project",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E477E349": {
    serviceCode: "evidently",
    serviceName: "Amazon CloudWatch Evidently",
    name: "Total experiments per project",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E6200B63": {
    serviceCode: "evidently",
    serviceName: "Amazon CloudWatch Evidently",
    name: "Features per project",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-ECD3E408": {
    serviceCode: "evidently",
    serviceName: "Amazon CloudWatch Evidently",
    name: "Rate of BatchEvaluateFeature requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type EvidentlyQuotaCode = keyof typeof evidentlyQuotas;

export const evidentlyQuotaCodesByName = {
  "Features per project": "L-E6200B63",
  "Projects per AWS account": "L-B63A538F",
  "Rate of BatchEvaluateFeature requests": "L-ECD3E408",
  "Rate of EvaluateFeature requests": "L-4F58F1DC",
  "Rate of PostProjectEvents requests": "L-2992F357",
  "Running experiments per project": "L-738C873C",
  "Running launches per project": "L-DA4D659A",
  "Total experiments per project": "L-E477E349",
  "Total launches per project": "L-63083ACB",
} as const;

export type EvidentlyQuotaName = keyof typeof evidentlyQuotaCodesByName;
