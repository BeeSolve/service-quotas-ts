export const neptuneGraphQuotas = {
  "L-145975CA": {
    serviceCode: "neptune-graph",
    serviceName: "Amazon Neptune Analytics",
    name: "Maximum provisioned memory for each graph",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3C6C1453": {
    serviceCode: "neptune-graph",
    serviceName: "Amazon Neptune Analytics",
    name: "Maximum Graph Sessions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6CECD12A": {
    serviceCode: "neptune-graph",
    serviceName: "Amazon Neptune Analytics",
    name: "Maximum Graph snapshots",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-92B85884": {
    serviceCode: "neptune-graph",
    serviceName: "Amazon Neptune Analytics",
    name: "Maximum Active Graph Sessions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D31591F1": {
    serviceCode: "neptune-graph",
    serviceName: "Amazon Neptune Analytics",
    name: "Maximum Graphs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type NeptuneGraphQuotaCode = keyof typeof neptuneGraphQuotas;

export const neptuneGraphQuotaCodesByName = {
  "Maximum Active Graph Sessions": "L-92B85884",
  "Maximum Graph Sessions": "L-3C6C1453",
  "Maximum Graph snapshots": "L-6CECD12A",
  "Maximum Graphs": "L-D31591F1",
  "Maximum provisioned memory for each graph": "L-145975CA",
} as const;

export type NeptuneGraphQuotaName = keyof typeof neptuneGraphQuotaCodesByName;
