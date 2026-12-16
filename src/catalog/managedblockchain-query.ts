export const managedblockchainQueryQuotas = {
  "L-0084BF26": {
    serviceCode: "managedblockchain-query",
    serviceName: "Amazon Managed Blockchain Query",
    name: "Number of GetAssetContract requests per second",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-4DB61B1D": {
    serviceCode: "managedblockchain-query",
    serviceName: "Amazon Managed Blockchain Query",
    name: "Number of ListFilteredTransactionEvents requests per second",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-506D2B91": {
    serviceCode: "managedblockchain-query",
    serviceName: "Amazon Managed Blockchain Query",
    name: "Number of ListTransactions requests per second",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-55D6B880": {
    serviceCode: "managedblockchain-query",
    serviceName: "Amazon Managed Blockchain Query",
    name: "Number of ListTransactionEvents requests per second",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-716ED4D5": {
    serviceCode: "managedblockchain-query",
    serviceName: "Amazon Managed Blockchain Query",
    name: "Number of GetTransaction requests per second",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-7555598E": {
    serviceCode: "managedblockchain-query",
    serviceName: "Amazon Managed Blockchain Query",
    name: "Number of GetTokenBalance requests per second",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-920F1669": {
    serviceCode: "managedblockchain-query",
    serviceName: "Amazon Managed Blockchain Query",
    name: "Number of ListTokenBalances requests per second",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-D1DC054C": {
    serviceCode: "managedblockchain-query",
    serviceName: "Amazon Managed Blockchain Query",
    name: "Number of ListAssetContracts requests per second",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-D4959700": {
    serviceCode: "managedblockchain-query",
    serviceName: "Amazon Managed Blockchain Query",
    name: "Number of BatchGetTokenBalance requests per second",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type ManagedblockchainQueryQuotaCode = keyof typeof managedblockchainQueryQuotas;

export const managedblockchainQueryQuotaCodesByName = {
  "Number of BatchGetTokenBalance requests per second": "L-D4959700",
  "Number of GetAssetContract requests per second": "L-0084BF26",
  "Number of GetTokenBalance requests per second": "L-7555598E",
  "Number of GetTransaction requests per second": "L-716ED4D5",
  "Number of ListAssetContracts requests per second": "L-D1DC054C",
  "Number of ListFilteredTransactionEvents requests per second": "L-4DB61B1D",
  "Number of ListTokenBalances requests per second": "L-920F1669",
  "Number of ListTransactionEvents requests per second": "L-55D6B880",
  "Number of ListTransactions requests per second": "L-506D2B91",
} as const;

export type ManagedblockchainQueryQuotaName = keyof typeof managedblockchainQueryQuotaCodesByName;
