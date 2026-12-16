export const datasyncQuotas = {
  "L-1FEC79AD": {
    serviceCode: "datasync",
    serviceName: "AWS DataSync",
    name: "Throughput per task",
    unit: "Gigabits",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-74E04279": {
    serviceCode: "datasync",
    serviceName: "AWS DataSync",
    name: "Tasks",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DF42D66D": {
    serviceCode: "datasync",
    serviceName: "AWS DataSync",
    name: "Files per task",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type DatasyncQuotaCode = keyof typeof datasyncQuotas;

export const datasyncQuotaCodesByName = {
  "Files per task": "L-DF42D66D",
  "Tasks": "L-74E04279",
  "Throughput per task": "L-1FEC79AD",
} as const;

export type DatasyncQuotaName = keyof typeof datasyncQuotaCodesByName;
