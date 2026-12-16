export const mediapackagev2Quotas = {
  "L-0FB78A52": {
    serviceCode: "mediapackagev2",
    serviceName: "AWS Elemental MediaPackage v2",
    name: "Manifests per origin endpoint",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-305BEE26": {
    serviceCode: "mediapackagev2",
    serviceName: "AWS Elemental MediaPackage v2",
    name: "Origin endpoints per channel",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-55777135": {
    serviceCode: "mediapackagev2",
    serviceName: "AWS Elemental MediaPackage v2",
    name: "Channels per channel group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-628CF433": {
    serviceCode: "mediapackagev2",
    serviceName: "AWS Elemental MediaPackage v2",
    name: "Active harvest jobs per channel group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A7040149": {
    serviceCode: "mediapackagev2",
    serviceName: "AWS Elemental MediaPackage v2",
    name: "Channel Groups",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B20140A1": {
    serviceCode: "mediapackagev2",
    serviceName: "AWS Elemental MediaPackage v2",
    name: "Live manifest length",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type Mediapackagev2QuotaCode = keyof typeof mediapackagev2Quotas;

export const mediapackagev2QuotaCodesByName = {
  "Active harvest jobs per channel group": "L-628CF433",
  "Channel Groups": "L-A7040149",
  "Channels per channel group": "L-55777135",
  "Live manifest length": "L-B20140A1",
  "Manifests per origin endpoint": "L-0FB78A52",
  "Origin endpoints per channel": "L-305BEE26",
} as const;

export type Mediapackagev2QuotaName = keyof typeof mediapackagev2QuotaCodesByName;
