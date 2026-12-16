export const mediaconnectQuotas = {
  "L-1D9B2049": {
    serviceCode: "mediaconnect",
    serviceName: "AWS Elemental MediaConnect",
    name: "StandardTypeDestinationEndpoints",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-25EA13F4": {
    serviceCode: "mediaconnect",
    serviceName: "AWS Elemental MediaConnect",
    name: "MediaConnectRouterTypeMediaLiveChannelInputs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-58DF4801": {
    serviceCode: "mediaconnect",
    serviceName: "AWS Elemental MediaConnect",
    name: "RouterOutputs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6C50CD26": {
    serviceCode: "mediaconnect",
    serviceName: "AWS Elemental MediaConnect",
    name: "RouterNetworkInterfaces",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-77138741": {
    serviceCode: "mediaconnect",
    serviceName: "AWS Elemental MediaConnect",
    name: "RouterInputs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A99016A8": {
    serviceCode: "mediaconnect",
    serviceName: "AWS Elemental MediaConnect",
    name: "Flows",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FC90A5C2": {
    serviceCode: "mediaconnect",
    serviceName: "AWS Elemental MediaConnect",
    name: "StandardTypeSourceEndpoints",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type MediaconnectQuotaCode = keyof typeof mediaconnectQuotas;

export const mediaconnectQuotaCodesByName = {
  "Flows": "L-A99016A8",
  "MediaConnectRouterTypeMediaLiveChannelInputs": "L-25EA13F4",
  "RouterInputs": "L-77138741",
  "RouterNetworkInterfaces": "L-6C50CD26",
  "RouterOutputs": "L-58DF4801",
  "StandardTypeDestinationEndpoints": "L-1D9B2049",
  "StandardTypeSourceEndpoints": "L-FC90A5C2",
} as const;

export type MediaconnectQuotaName = keyof typeof mediaconnectQuotaCodesByName;
