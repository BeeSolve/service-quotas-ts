export const interconnectQuotas = {
  "L-00139C4D": {
    serviceCode: "interconnect",
    serviceName: "AWS Interconnect",
    name: "Interconnect Maximum Created Connections",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-14D2B214": {
    serviceCode: "interconnect",
    serviceName: "AWS Interconnect",
    name: "Last Mile Connections Per Provider",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-29F85628": {
    serviceCode: "interconnect",
    serviceName: "AWS Interconnect",
    name: "Interconnect Outstanding Requested Connections",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7B96960D": {
    serviceCode: "interconnect",
    serviceName: "AWS Interconnect",
    name: "Multicloud Connections Per Provider",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type InterconnectQuotaCode = keyof typeof interconnectQuotas;
