export const kafkaQuotas = {
  "L-03FD6822": {
    serviceCode: "kafka",
    serviceName: "Amazon Managed Streaming for Kafka (MSK)",
    name: "Number of brokers per KRaft cluster",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-36D29E8C": {
    serviceCode: "kafka",
    serviceName: "Amazon Managed Streaming for Kafka (MSK)",
    name: "Number of revisions per configuration",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8F940D28": {
    serviceCode: "kafka",
    serviceName: "Amazon Managed Streaming for Kafka (MSK)",
    name: "Number of replicators per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9B45E609": {
    serviceCode: "kafka",
    serviceName: "Amazon Managed Streaming for Kafka (MSK)",
    name: "Number of data channels per cluster",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B2FDE22A": {
    serviceCode: "kafka",
    serviceName: "Amazon Managed Streaming for Kafka (MSK)",
    name: "Number of configurations per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-EDD31C36": {
    serviceCode: "kafka",
    serviceName: "Amazon Managed Streaming for Kafka (MSK)",
    name: "Number of brokers per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FAB9E493": {
    serviceCode: "kafka",
    serviceName: "Amazon Managed Streaming for Kafka (MSK)",
    name: "Number of brokers per cluster",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type KafkaQuotaCode = keyof typeof kafkaQuotas;

export const kafkaQuotaCodesByName = {
  "Number of brokers per account": "L-EDD31C36",
  "Number of brokers per cluster": "L-FAB9E493",
  "Number of brokers per KRaft cluster": "L-03FD6822",
  "Number of configurations per account": "L-B2FDE22A",
  "Number of data channels per cluster": "L-9B45E609",
  "Number of replicators per account": "L-8F940D28",
  "Number of revisions per configuration": "L-36D29E8C",
} as const;

export type KafkaQuotaName = keyof typeof kafkaQuotaCodesByName;
