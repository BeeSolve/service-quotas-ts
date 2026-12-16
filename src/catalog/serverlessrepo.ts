export const serverlessrepoQuotas = {
  "L-38772E7B": {
    serviceCode: "serverlessrepo",
    serviceName: "AWS Serverless Application Repository",
    name: "Public applications",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ServerlessrepoQuotaCode = keyof typeof serverlessrepoQuotas;

export const serverlessrepoQuotaCodesByName = {
  "Public applications": "L-38772E7B",
} as const;

export type ServerlessrepoQuotaName = keyof typeof serverlessrepoQuotaCodesByName;
