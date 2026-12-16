export const drsQuotas = {
  "L-4B0323BD": {
    serviceCode: "drs",
    serviceName: "ElasticDisasterRecovery",
    name: "Max number of source networks per AWS account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E28BE5E0": {
    serviceCode: "drs",
    serviceName: "ElasticDisasterRecovery",
    name: "Max Total source servers Per AWS Account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type DrsQuotaCode = keyof typeof drsQuotas;
