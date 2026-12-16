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

export const securityagentQuotaCodesByName = {
  "Concurrently Running Code Review Jobs": "L-EC8BA326",
  "Concurrently Running Pentest Jobs": "L-5EB2D333",
  "Concurrently Running Threat Model Jobs": "L-812A42D7",
} as const;

export type SecurityagentQuotaName = keyof typeof securityagentQuotaCodesByName;
