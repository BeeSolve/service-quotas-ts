export const cloudwatchprofilesQuotas = {
  "L-3ABA75C1": {
    serviceCode: "cloudwatchprofiles",
    serviceName: "Amazon CloudWatch Profiles",
    name: "Rate of GetProfileLabelValues requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3E650043": {
    serviceCode: "cloudwatchprofiles",
    serviceName: "Amazon CloudWatch Profiles",
    name: "Rate of GetProfileLabelNames requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5D83B497": {
    serviceCode: "cloudwatchprofiles",
    serviceName: "Amazon CloudWatch Profiles",
    name: "Rate of SelectProfileMergeStacktraces requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A2AE7ACB": {
    serviceCode: "cloudwatchprofiles",
    serviceName: "Amazon CloudWatch Profiles",
    name: "Rate of GetProfileSeries requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BBBAF726": {
    serviceCode: "cloudwatchprofiles",
    serviceName: "Amazon CloudWatch Profiles",
    name: "Rate of PutOtelProfiles requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C2451A9C": {
    serviceCode: "cloudwatchprofiles",
    serviceName: "Amazon CloudWatch Profiles",
    name: "Rate of GetProfileDiff requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E459C002": {
    serviceCode: "cloudwatchprofiles",
    serviceName: "Amazon CloudWatch Profiles",
    name: "Rate of GetProfileTypes requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F5247840": {
    serviceCode: "cloudwatchprofiles",
    serviceName: "Amazon CloudWatch Profiles",
    name: "Rate of SelectProfileHeatmap requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F78D421D": {
    serviceCode: "cloudwatchprofiles",
    serviceName: "Amazon CloudWatch Profiles",
    name: "Rate of SelectProfileSeries requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CloudwatchprofilesQuotaCode = keyof typeof cloudwatchprofilesQuotas;

export const cloudwatchprofilesQuotaCodesByName = {
  "Rate of GetProfileDiff requests": "L-C2451A9C",
  "Rate of GetProfileLabelNames requests": "L-3E650043",
  "Rate of GetProfileLabelValues requests": "L-3ABA75C1",
  "Rate of GetProfileSeries requests": "L-A2AE7ACB",
  "Rate of GetProfileTypes requests": "L-E459C002",
  "Rate of PutOtelProfiles requests": "L-BBBAF726",
  "Rate of SelectProfileHeatmap requests": "L-F5247840",
  "Rate of SelectProfileMergeStacktraces requests": "L-5D83B497",
  "Rate of SelectProfileSeries requests": "L-F78D421D",
} as const;

export type CloudwatchprofilesQuotaName = keyof typeof cloudwatchprofilesQuotaCodesByName;
