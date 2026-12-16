export const managedblockchainQuotas = {
  "L-56698730": {
    serviceCode: "managedblockchain",
    serviceName: "Amazon Managed Blockchain",
    name: "Number of Ethereum nodes an AWS account can have",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-C71C12D1": {
    serviceCode: "managedblockchain",
    serviceName: "Amazon Managed Blockchain",
    name: "Number of Standard Edition networks in which an AWS account can have a member",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-D3936217": {
    serviceCode: "managedblockchain",
    serviceName: "Amazon Managed Blockchain",
    name: "Number of Starter Edition networks in which an AWS account can have a member",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type ManagedblockchainQuotaCode = keyof typeof managedblockchainQuotas;

export const managedblockchainQuotaCodesByName = {
  "Number of Ethereum nodes an AWS account can have": "L-56698730",
  "Number of Standard Edition networks in which an AWS account can have a member": "L-C71C12D1",
  "Number of Starter Edition networks in which an AWS account can have a member": "L-D3936217",
} as const;

export type ManagedblockchainQuotaName = keyof typeof managedblockchainQuotaCodesByName;
