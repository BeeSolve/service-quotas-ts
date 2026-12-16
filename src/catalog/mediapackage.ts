export const mediapackageQuotas = {
  "L-1E1258F1": {
    serviceCode: "mediapackage",
    serviceName: "AWS Elemental MediaPackage",
    name: "Packaging configurations per packaging group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-352B8598": {
    serviceCode: "mediapackage",
    serviceName: "AWS Elemental MediaPackage",
    name: "Channels",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-563EE697": {
    serviceCode: "mediapackage",
    serviceName: "AWS Elemental MediaPackage",
    name: "Assets per packaging group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-66FFDBE4": {
    serviceCode: "mediapackage",
    serviceName: "AWS Elemental MediaPackage",
    name: "Packaging groups",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7F7EDDDF": {
    serviceCode: "mediapackage",
    serviceName: "AWS Elemental MediaPackage",
    name: "Endpoints per channel",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B1B90B42": {
    serviceCode: "mediapackage",
    serviceName: "AWS Elemental MediaPackage",
    name: "Concurrent harvest jobs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F7CB14AC": {
    serviceCode: "mediapackage",
    serviceName: "AWS Elemental MediaPackage",
    name: "Live manifest length",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type MediapackageQuotaCode = keyof typeof mediapackageQuotas;

export const mediapackageQuotaCodesByName = {
  "Assets per packaging group": "L-563EE697",
  "Channels": "L-352B8598",
  "Concurrent harvest jobs": "L-B1B90B42",
  "Endpoints per channel": "L-7F7EDDDF",
  "Live manifest length": "L-F7CB14AC",
  "Packaging configurations per packaging group": "L-1E1258F1",
  "Packaging groups": "L-66FFDBE4",
} as const;

export type MediapackageQuotaName = keyof typeof mediapackageQuotaCodesByName;
