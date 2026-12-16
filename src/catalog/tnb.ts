export const tnbQuotas = {
  "L-08069DBD": {
    serviceCode: "tnb",
    serviceName: "AWS Telco Network Builder",
    name: "Function packages",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3328748B": {
    serviceCode: "tnb",
    serviceName: "AWS Telco Network Builder",
    name: "Network packages",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-81A3E723": {
    serviceCode: "tnb",
    serviceName: "AWS Telco Network Builder",
    name: "Concurrent ongoing network service operations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C92FB107": {
    serviceCode: "tnb",
    serviceName: "AWS Telco Network Builder",
    name: "Network service instances",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type TnbQuotaCode = keyof typeof tnbQuotas;
