export const ivschatQuotas = {
  "L-0CF8D910": {
    serviceCode: "ivschat",
    serviceName: "Amazon Interactive Video Service Chat",
    name: "Rate of DisconnectUser requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-2D7A45DA": {
    serviceCode: "ivschat",
    serviceName: "Amazon Interactive Video Service Chat",
    name: "Concurrent chat connections",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-766F0845": {
    serviceCode: "ivschat",
    serviceName: "Amazon Interactive Video Service Chat",
    name: "Rate of DeleteMessage requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-85B84D18": {
    serviceCode: "ivschat",
    serviceName: "Amazon Interactive Video Service Chat",
    name: "Rooms",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B11841BF": {
    serviceCode: "ivschat",
    serviceName: "Amazon Interactive Video Service Chat",
    name: "Rate of SendMessage requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F87B0F22": {
    serviceCode: "ivschat",
    serviceName: "Amazon Interactive Video Service Chat",
    name: "Logging Configurations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type IvschatQuotaCode = keyof typeof ivschatQuotas;
