export const partnercentralAgentsQuotas = {
  "L-68A576CA": {
    serviceCode: "partnercentral-agents",
    serviceName: "AWS Partner Central Agents",
    name: "Burst rate of Partner Central Agents requests",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-AB785D48": {
    serviceCode: "partnercentral-agents",
    serviceName: "AWS Partner Central Agents",
    name: "Rate of Partner Central Agents requests",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type PartnercentralAgentsQuotaCode = keyof typeof partnercentralAgentsQuotas;

export const partnercentralAgentsQuotaCodesByName = {
  "Burst rate of Partner Central Agents requests": "L-68A576CA",
  "Rate of Partner Central Agents requests": "L-AB785D48",
} as const;

export type PartnercentralAgentsQuotaName = keyof typeof partnercentralAgentsQuotaCodesByName;
