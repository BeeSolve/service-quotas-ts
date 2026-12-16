export const cloudhsmQuotas = {
  "L-4B16B391": {
    serviceCode: "cloudhsm",
    serviceName: "AWS CloudHSM",
    name: "Clusters per AWS Region and AWS account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-95BA35D1": {
    serviceCode: "cloudhsm",
    serviceName: "AWS CloudHSM",
    name: "HSMs per AWS Region and AWS account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CloudhsmQuotaCode = keyof typeof cloudhsmQuotas;

export const cloudhsmQuotaCodesByName = {
  "Clusters per AWS Region and AWS account": "L-4B16B391",
  "HSMs per AWS Region and AWS account": "L-95BA35D1",
} as const;

export type CloudhsmQuotaName = keyof typeof cloudhsmQuotaCodesByName;
