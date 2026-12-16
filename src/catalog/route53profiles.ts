export const route53profilesQuotas = {
  "L-0B404E57": {
    serviceCode: "route53profiles",
    serviceName: "Route 53 Profiles",
    name: "VPC Endpoint associations to a Route 53 Profile.",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9BABD1D7": {
    serviceCode: "route53profiles",
    serviceName: "Route 53 Profiles",
    name: "VPC to Route 53 Profile associations per Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BA3424AB": {
    serviceCode: "route53profiles",
    serviceName: "Route 53 Profiles",
    name: "Private hosted zone associations to a Route 53 Profile.",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D9B2356C": {
    serviceCode: "route53profiles",
    serviceName: "Route 53 Profiles",
    name: "Route 53 Profiles per account per Region.",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type Route53profilesQuotaCode = keyof typeof route53profilesQuotas;

export const route53profilesQuotaCodesByName = {
  "Private hosted zone associations to a Route 53 Profile.": "L-BA3424AB",
  "Route 53 Profiles per account per Region.": "L-D9B2356C",
  "VPC Endpoint associations to a Route 53 Profile.": "L-0B404E57",
  "VPC to Route 53 Profile associations per Region": "L-9BABD1D7",
} as const;

export type Route53profilesQuotaName = keyof typeof route53profilesQuotaCodesByName;
