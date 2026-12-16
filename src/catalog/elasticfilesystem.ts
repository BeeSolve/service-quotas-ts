export const elasticfilesystemQuotas = {
  "L-848C634D": {
    serviceCode: "elasticfilesystem",
    serviceName: "Amazon Elastic File System (EFS)",
    name: "File systems per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B34D07B4": {
    serviceCode: "elasticfilesystem",
    serviceName: "Amazon Elastic File System (EFS)",
    name: "Maximum read IOPS per file system with Elastic throughput",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ElasticfilesystemQuotaCode = keyof typeof elasticfilesystemQuotas;

export const elasticfilesystemQuotaCodesByName = {
  "File systems per account": "L-848C634D",
  "Maximum read IOPS per file system with Elastic throughput": "L-B34D07B4",
} as const;

export type ElasticfilesystemQuotaName = keyof typeof elasticfilesystemQuotaCodesByName;
