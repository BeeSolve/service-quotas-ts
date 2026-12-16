export const wafQuotas = {
  "L-002637B8": {
    serviceCode: "waf",
    serviceName: "AWS WAF Classic (Global)",
    name: "Rate-based rules",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-1A78A466": {
    serviceCode: "waf",
    serviceName: "AWS WAF Classic (Global)",
    name: "Rules",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-A696B8FB": {
    serviceCode: "waf",
    serviceName: "AWS WAF Classic (Global)",
    name: "Requests per second per distribution by WebACL",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-FECDE520": {
    serviceCode: "waf",
    serviceName: "AWS WAF Classic (Global)",
    name: "Web ACLs",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type WafQuotaCode = keyof typeof wafQuotas;
