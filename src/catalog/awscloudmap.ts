export const awscloudmapQuotas = {
  "L-0BA10AAE": {
    serviceCode: "AWSCloudMap",
    serviceName: "AWS Cloud Map",
    name: "DiscoverInstancesRevision operation per account rate",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-0FE3F50E": {
    serviceCode: "AWSCloudMap",
    serviceName: "AWS Cloud Map",
    name: "Namespaces per Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-514A639A": {
    serviceCode: "AWSCloudMap",
    serviceName: "AWS Cloud Map",
    name: "DiscoverInstances operation per account steady rate",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-76CF203B": {
    serviceCode: "AWSCloudMap",
    serviceName: "AWS Cloud Map",
    name: "DiscoverInstances operation per account burst rate",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D95E8A57": {
    serviceCode: "AWSCloudMap",
    serviceName: "AWS Cloud Map",
    name: "Instances per namespace",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AwscloudmapQuotaCode = keyof typeof awscloudmapQuotas;

export const awscloudmapQuotaCodesByName = {
  "DiscoverInstances operation per account burst rate": "L-76CF203B",
  "DiscoverInstances operation per account steady rate": "L-514A639A",
  "DiscoverInstancesRevision operation per account rate": "L-0BA10AAE",
  "Instances per namespace": "L-D95E8A57",
  "Namespaces per Region": "L-0FE3F50E",
} as const;

export type AwscloudmapQuotaName = keyof typeof awscloudmapQuotaCodesByName;
