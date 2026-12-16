export const wafRegionalQuotas = {
  "L-28FAE46F": {
    serviceCode: "waf-regional",
    serviceName: "AWS WAF Classic (Regional)",
    name: "Rate of requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-55785BA2": {
    serviceCode: "waf-regional",
    serviceName: "AWS WAF Classic (Regional)",
    name: "Web ACLs",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6DA23DDF": {
    serviceCode: "waf-regional",
    serviceName: "AWS WAF Classic (Regional)",
    name: "Rate-based rules",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7BF8015E": {
    serviceCode: "waf-regional",
    serviceName: "AWS WAF Classic (Regional)",
    name: "Rules",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type WafRegionalQuotaCode = keyof typeof wafRegionalQuotas;

export const wafRegionalQuotaCodesByName = {
  "Rate of requests": "L-28FAE46F",
  "Rate-based rules": "L-6DA23DDF",
  "Rules": "L-7BF8015E",
  "Web ACLs": "L-55785BA2",
} as const;

export type WafRegionalQuotaName = keyof typeof wafRegionalQuotaCodesByName;
