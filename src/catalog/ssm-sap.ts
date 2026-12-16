export const ssmSapQuotas = {
  "L-458E2EE3": {
    serviceCode: "ssm-sap",
    serviceName: "AWS Systems Manager for SAP",
    name: "Components per SAP application",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5B34AA09": {
    serviceCode: "ssm-sap",
    serviceName: "AWS Systems Manager for SAP",
    name: "Databases per component",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C8103580": {
    serviceCode: "ssm-sap",
    serviceName: "AWS Systems Manager for SAP",
    name: "SAP applications per Region in account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SsmSapQuotaCode = keyof typeof ssmSapQuotas;
