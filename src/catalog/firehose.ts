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
  "L-23F03908": {
    serviceCode: "firehose",
    serviceName: "Amazon Kinesis Data Firehose",
    name: "Dynamic Partitions",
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

export const firehoseQuotaCodesByName = {
  "Delivery streams": "L-14BB0BE7",
  "Dynamic Partitions": "L-23F03908",
  "Rate of data": "L-937C879B",
  "Rate of Put requests": "L-7681C790",
  "Rate of records": "L-17D4EADE",
} as const;

export type FirehoseQuotaName = keyof typeof firehoseQuotaCodesByName;
