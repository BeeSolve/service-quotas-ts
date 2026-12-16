export const firehoseQuotas = {
  "L-14BB0BE7": {
    serviceCode: "firehose",
    serviceName: "Amazon Kinesis Data Firehose",
    name: "Delivery streams",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-17D4EADE": {
    serviceCode: "firehose",
    serviceName: "Amazon Kinesis Data Firehose",
    name: "Rate of records",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7681C790": {
    serviceCode: "firehose",
    serviceName: "Amazon Kinesis Data Firehose",
    name: "Rate of Put requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-937C879B": {
    serviceCode: "firehose",
    serviceName: "Amazon Kinesis Data Firehose",
    name: "Rate of data",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type FirehoseQuotaCode = keyof typeof firehoseQuotas;
