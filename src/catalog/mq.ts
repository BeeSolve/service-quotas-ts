export const mqQuotas = {
  "L-42B434B7": {
    serviceCode: "mq",
    serviceName: "Amazon MQ",
    name: "Wire-level connections per larger broker",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4D525FD5": {
    serviceCode: "mq",
    serviceName: "Amazon MQ",
    name: "Number of brokers, per region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type MqQuotaCode = keyof typeof mqQuotas;
