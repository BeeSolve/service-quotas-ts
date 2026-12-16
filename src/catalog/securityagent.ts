export const securityagentQuotas = {
  "L-5EB2D333": {
    serviceCode: "securityagent",
    serviceName: "AWS Security Agent",
    name: "Concurrently Running Pentest Jobs",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-812A42D7": {
    serviceCode: "securityagent",
    serviceName: "AWS Security Agent",
    name: "Concurrently Running Threat Model Jobs",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-EC8BA326": {
    serviceCode: "securityagent",
    serviceName: "AWS Security Agent",
    name: "Concurrently Running Code Review Jobs",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SecurityagentQuotaCode = keyof typeof securityagentQuotas;
