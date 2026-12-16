export const route53resolverQuotas = {
  "L-02CC8B74": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "DNS Firewall rules groups per Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-1B2BDF0A": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "Domains in a file imported from S3",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4A669CC0": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "Maximum number of resolver endpoints per AWS Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-51D8A1FB": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "Resolver rules per AWS Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-740A4B31": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "Domains per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8B4B9B75": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "Resolver rule associations to a Route 53 Profile.",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-94E19253": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "Associations between resolver rules and VPCs per AWS Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9FA3C0A4": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "Domain lists per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D2FE9758": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "IP addresses per resolver endpoint",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F763F4D9": {
    serviceCode: "route53resolver",
    serviceName: "Route 53 Resolver",
    name: "Rules in a DNS Firewall rule group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type Route53resolverQuotaCode = keyof typeof route53resolverQuotas;

export const route53resolverQuotaCodesByName = {
  "Associations between resolver rules and VPCs per AWS Region": "L-94E19253",
  "DNS Firewall rules groups per Region": "L-02CC8B74",
  "Domain lists per account": "L-9FA3C0A4",
  "Domains in a file imported from S3": "L-1B2BDF0A",
  "Domains per account": "L-740A4B31",
  "IP addresses per resolver endpoint": "L-D2FE9758",
  "Maximum number of resolver endpoints per AWS Region": "L-4A669CC0",
  "Resolver rule associations to a Route 53 Profile.": "L-8B4B9B75",
  "Resolver rules per AWS Region": "L-51D8A1FB",
  "Rules in a DNS Firewall rule group": "L-F763F4D9",
} as const;

export type Route53resolverQuotaName = keyof typeof route53resolverQuotaCodesByName;
