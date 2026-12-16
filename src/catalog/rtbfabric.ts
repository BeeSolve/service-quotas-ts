export const rtbfabricQuotas = {
  "L-010B9A72": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "Modules per flow",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-0D7BE865": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "Availability zones per gateway",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-24DB5098": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "External outbound links per gateway",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4CB472F0": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "Transactions per second (TPS) per inbound or outbound external link",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-76B04EF7": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "Links per gateway",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7A1DE2E7": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "Certificate associations per gateway",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-93F89653": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "Transactions per second (TPS) per link",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A6B8AC62": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "Number of gateways",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BF687DC1": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "External inbound links per gateway",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E0D1ECDF": {
    serviceCode: "rtbfabric",
    serviceName: "RTB Fabric",
    name: "Routing rules per link",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type RtbfabricQuotaCode = keyof typeof rtbfabricQuotas;

export const rtbfabricQuotaCodesByName = {
  "Availability zones per gateway": "L-0D7BE865",
  "Certificate associations per gateway": "L-7A1DE2E7",
  "External inbound links per gateway": "L-BF687DC1",
  "External outbound links per gateway": "L-24DB5098",
  "Links per gateway": "L-76B04EF7",
  "Modules per flow": "L-010B9A72",
  "Number of gateways": "L-A6B8AC62",
  "Routing rules per link": "L-E0D1ECDF",
  "Transactions per second (TPS) per inbound or outbound external link": "L-4CB472F0",
  "Transactions per second (TPS) per link": "L-93F89653",
} as const;

export type RtbfabricQuotaName = keyof typeof rtbfabricQuotaCodesByName;
