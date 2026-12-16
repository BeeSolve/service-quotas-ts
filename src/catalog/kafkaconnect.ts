export const kafkaconnectQuotas = {
  "L-5BED8C47": {
    serviceCode: "kafkaconnect",
    serviceName: "Managed Streaming for Kafka Connect",
    name: "Maximum worker configurations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C78B0952": {
    serviceCode: "kafkaconnect",
    serviceName: "Managed Streaming for Kafka Connect",
    name: "Maximum connect workers",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F71212B3": {
    serviceCode: "kafkaconnect",
    serviceName: "Managed Streaming for Kafka Connect",
    name: "Maximum custom plugins",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type KafkaconnectQuotaCode = keyof typeof kafkaconnectQuotas;

export const kafkaconnectQuotaCodesByName = {
  "Maximum connect workers": "L-C78B0952",
  "Maximum custom plugins": "L-F71212B3",
  "Maximum worker configurations": "L-5BED8C47",
} as const;

export type KafkaconnectQuotaName = keyof typeof kafkaconnectQuotaCodesByName;
