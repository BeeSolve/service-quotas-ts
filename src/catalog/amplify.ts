export const amplifyQuotas = {
  "L-1BED97F3": {
    serviceCode: "amplify",
    serviceName: "AWS Amplify",
    name: "Apps",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-2A8ABB91": {
    serviceCode: "amplify",
    serviceName: "AWS Amplify",
    name: "Concurrent jobs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4113FC04": {
    serviceCode: "amplify",
    serviceName: "AWS Amplify",
    name: "Webhooks per app",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-AD277529": {
    serviceCode: "amplify",
    serviceName: "AWS Amplify",
    name: "Domains per app",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CE88B60E": {
    serviceCode: "amplify",
    serviceName: "AWS Amplify",
    name: "Request tokens per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AmplifyQuotaCode = keyof typeof amplifyQuotas;

export const amplifyQuotaCodesByName = {
  "Apps": "L-1BED97F3",
  "Concurrent jobs": "L-2A8ABB91",
  "Domains per app": "L-AD277529",
  "Request tokens per second": "L-CE88B60E",
  "Webhooks per app": "L-4113FC04",
} as const;

export type AmplifyQuotaName = keyof typeof amplifyQuotaCodesByName;
