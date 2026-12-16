export const lookoutequipmentQuotas = {
  "L-06FBA868": {
    serviceCode: "lookoutequipment",
    serviceName: "Amazon Lookout for Equipment",
    name: "Datasets",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-1AF8D174": {
    serviceCode: "lookoutequipment",
    serviceName: "Amazon Lookout for Equipment",
    name: "Number of labels per label group",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-1CCF155B": {
    serviceCode: "lookoutequipment",
    serviceName: "Amazon Lookout for Equipment",
    name: "Label groups",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-2B4BB827": {
    serviceCode: "lookoutequipment",
    serviceName: "Amazon Lookout for Equipment",
    name: "Number of import model jobs in progress",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-810626D7": {
    serviceCode: "lookoutequipment",
    serviceName: "Amazon Lookout for Equipment",
    name: "Number of import dataset jobs in progress",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-B52F37B8": {
    serviceCode: "lookoutequipment",
    serviceName: "Amazon Lookout for Equipment",
    name: "Pending models",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-B987A6C9": {
    serviceCode: "lookoutequipment",
    serviceName: "Amazon Lookout for Equipment",
    name: "Pending data ingestion jobs",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-E03BD5FA": {
    serviceCode: "lookoutequipment",
    serviceName: "Amazon Lookout for Equipment",
    name: "Models",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type LookoutequipmentQuotaCode = keyof typeof lookoutequipmentQuotas;

export const lookoutequipmentQuotaCodesByName = {
  "Datasets": "L-06FBA868",
  "Label groups": "L-1CCF155B",
  "Models": "L-E03BD5FA",
  "Number of import dataset jobs in progress": "L-810626D7",
  "Number of import model jobs in progress": "L-2B4BB827",
  "Number of labels per label group": "L-1AF8D174",
  "Pending data ingestion jobs": "L-B987A6C9",
  "Pending models": "L-B52F37B8",
} as const;

export type LookoutequipmentQuotaName = keyof typeof lookoutequipmentQuotaCodesByName;
