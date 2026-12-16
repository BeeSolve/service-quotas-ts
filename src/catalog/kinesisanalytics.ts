export const kinesisanalyticsQuotas = {
  "L-3729A2EF": {
    serviceCode: "kinesisanalytics",
    serviceName: "Amazon Managed Service for Apache Flink",
    name: "Application count",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3A88E041": {
    serviceCode: "kinesisanalytics",
    serviceName: "Amazon Managed Service for Apache Flink",
    name: "Apache Flink Kinesis Processing Units (KPUs)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-90BEDB9D": {
    serviceCode: "kinesisanalytics",
    serviceName: "Amazon Managed Service for Apache Flink",
    name: "SQL Kinesis Processing Units (KPUs)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type KinesisanalyticsQuotaCode = keyof typeof kinesisanalyticsQuotas;

export const kinesisanalyticsQuotaCodesByName = {
  "Apache Flink Kinesis Processing Units (KPUs)": "L-3A88E041",
  "Application count": "L-3729A2EF",
  "SQL Kinesis Processing Units (KPUs)": "L-90BEDB9D",
} as const;

export type KinesisanalyticsQuotaName = keyof typeof kinesisanalyticsQuotaCodesByName;
