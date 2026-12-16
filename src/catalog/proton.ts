export const protonQuotas = {
  "L-1C8983C3": {
    serviceCode: "proton",
    serviceName: "AWS Proton",
    name: "Services per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-37A692EA": {
    serviceCode: "proton",
    serviceName: "AWS Proton",
    name: "Environments per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-405DC02B": {
    serviceCode: "proton",
    serviceName: "AWS Proton",
    name: "Templates per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6CC8209C": {
    serviceCode: "proton",
    serviceName: "AWS Proton",
    name: "Environment account connections per environment account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8FBB60E3": {
    serviceCode: "proton",
    serviceName: "AWS Proton",
    name: "Components per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A1B6A95A": {
    serviceCode: "proton",
    serviceName: "AWS Proton",
    name: "Template versions per template",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E8182F7E": {
    serviceCode: "proton",
    serviceName: "AWS Proton",
    name: "Service instances per service",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ProtonQuotaCode = keyof typeof protonQuotas;

export const protonQuotaCodesByName = {
  "Components per account": "L-8FBB60E3",
  "Environment account connections per environment account": "L-6CC8209C",
  "Environments per account": "L-37A692EA",
  "Service instances per service": "L-E8182F7E",
  "Services per account": "L-1C8983C3",
  "Template versions per template": "L-A1B6A95A",
  "Templates per account": "L-405DC02B",
} as const;

export type ProtonQuotaName = keyof typeof protonQuotaCodesByName;
