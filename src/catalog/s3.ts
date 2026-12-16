export const s3Quotas = {
  "L-1A9B467F": {
    serviceCode: "s3",
    serviceName: "Amazon Simple Storage Service (Amazon S3)",
    name: "Replication Destinations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-349AD9CA": {
    serviceCode: "s3",
    serviceName: "Amazon Simple Storage Service (Amazon S3)",
    name: "Replication transfer rate",
    unit: "Gigabits",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-775A314D": {
    serviceCode: "s3",
    serviceName: "Amazon Simple Storage Service (Amazon S3)",
    name: "Directory buckets",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-DC2B2D3D": {
    serviceCode: "s3",
    serviceName: "Amazon Simple Storage Service (Amazon S3)",
    name: "General purpose buckets",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-FAABEEBA": {
    serviceCode: "s3",
    serviceName: "Amazon Simple Storage Service (Amazon S3)",
    name: "Access Points",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type S3QuotaCode = keyof typeof s3Quotas;

export const s3QuotaCodesByName = {
  "Access Points": "L-FAABEEBA",
  "Directory buckets": "L-775A314D",
  "General purpose buckets": "L-DC2B2D3D",
  "Replication Destinations": "L-1A9B467F",
  "Replication transfer rate": "L-349AD9CA",
} as const;

export type S3QuotaName = keyof typeof s3QuotaCodesByName;
