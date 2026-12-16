export const bedrockWebsearchQuotas = {
  "L-39158EC4": {
    serviceCode: "bedrock-websearch",
    serviceName: "Amazon Bedrock Web Search",
    name: "Rate of Bedrock Web Search Tool queries",
    unit: "Count/Second",
    global: false,
    regions: ["us-east-1"],
  },
  "L-C4E07D49": {
    serviceCode: "bedrock-websearch",
    serviceName: "Amazon Bedrock Web Search",
    name: "Rate of Bedrock Web Fetch Tool queries",
    unit: "Count/Second",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type BedrockWebsearchQuotaCode = keyof typeof bedrockWebsearchQuotas;
