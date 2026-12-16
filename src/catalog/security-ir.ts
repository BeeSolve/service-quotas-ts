export const securityIrQuotas = {
  "L-5052B1EE": {
    serviceCode: "security-ir",
    serviceName: "Security Incident Response",
    name: "Service managed cases created in the last day",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-87F7FF63": {
    serviceCode: "security-ir",
    serviceName: "Security Incident Response",
    name: "Active self managed cases",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A44E2290": {
    serviceCode: "security-ir",
    serviceName: "Security Incident Response",
    name: "Active service managed cases",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SecurityIrQuotaCode = keyof typeof securityIrQuotas;
