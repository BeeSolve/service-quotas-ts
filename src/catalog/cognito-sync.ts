export const cognitoSyncQuotas = {
  "L-2625A4A0": {
    serviceCode: "cognito-sync",
    serviceName: "Amazon Cognito Sync",
    name: "Datasets per identity",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-97A9518B": {
    serviceCode: "cognito-sync",
    serviceName: "Amazon Cognito Sync",
    name: "Records per dataset",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C5EE478A": {
    serviceCode: "cognito-sync",
    serviceName: "Amazon Cognito Sync",
    name: "Dataset size",
    unit: "Megabytes",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CognitoSyncQuotaCode = keyof typeof cognitoSyncQuotas;

export const cognitoSyncQuotaCodesByName = {
  "Dataset size": "L-C5EE478A",
  "Datasets per identity": "L-2625A4A0",
  "Records per dataset": "L-97A9518B",
} as const;

export type CognitoSyncQuotaName = keyof typeof cognitoSyncQuotaCodesByName;
