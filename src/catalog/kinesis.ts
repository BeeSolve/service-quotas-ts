export const kinesisQuotas = {
  "L-0918CF54": {
    serviceCode: "kinesis",
    serviceName: "Amazon Kinesis Data Streams",
    name: "Shards per Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type KinesisQuotaCode = keyof typeof kinesisQuotas;
