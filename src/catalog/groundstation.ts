export const groundstationQuotas = {
  "L-09DEC198": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Contact Lead Time Maximum",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5342B9BF": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Mission profile limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5CCF0BC2": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Config limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-98A63A85": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Dataflow endpoints per group limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BD84767C": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Enabled Ephemerides limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CCFDE387": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Maximum Contact Duration",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D6A1915B": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Dataflow endpoint group limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DE376FC5": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Ephemeris Validation limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DF7B6DEC": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Scheduled Contacts Limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FED20749": {
    serviceCode: "groundstation",
    serviceName: "AWS Ground Station",
    name: "Scheduled Minutes Limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type GroundstationQuotaCode = keyof typeof groundstationQuotas;

export const groundstationQuotaCodesByName = {
  "Config limit": "L-5CCF0BC2",
  "Contact Lead Time Maximum": "L-09DEC198",
  "Dataflow endpoint group limit": "L-D6A1915B",
  "Dataflow endpoints per group limit": "L-98A63A85",
  "Enabled Ephemerides limit": "L-BD84767C",
  "Ephemeris Validation limit": "L-DE376FC5",
  "Maximum Contact Duration": "L-CCFDE387",
  "Mission profile limit": "L-5342B9BF",
  "Scheduled Contacts Limit": "L-DF7B6DEC",
  "Scheduled Minutes Limit": "L-FED20749",
} as const;

export type GroundstationQuotaName = keyof typeof groundstationQuotaCodesByName;
