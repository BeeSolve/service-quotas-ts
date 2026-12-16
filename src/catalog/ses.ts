export const sesQuotas = {
  "L-10E24536": {
    serviceCode: "ses",
    serviceName: "Amazon Simple Email Service(Amazon SES)",
    name: "Configuration set count",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5C01A92C": {
    serviceCode: "ses",
    serviceName: "Amazon Simple Email Service(Amazon SES)",
    name: "Email identity count",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-804C8AE8": {
    serviceCode: "ses",
    serviceName: "Amazon Simple Email Service(Amazon SES)",
    name: "Sending quota",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CDEF9B6B": {
    serviceCode: "ses",
    serviceName: "Amazon Simple Email Service(Amazon SES)",
    name: "Sending rate",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E7F21B4C": {
    serviceCode: "ses",
    serviceName: "Amazon Simple Email Service(Amazon SES)",
    name: "Tenant count",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SesQuotaCode = keyof typeof sesQuotas;

export const sesQuotaCodesByName = {
  "Configuration set count": "L-10E24536",
  "Email identity count": "L-5C01A92C",
  "Sending quota": "L-804C8AE8",
  "Sending rate": "L-CDEF9B6B",
  "Tenant count": "L-E7F21B4C",
} as const;

export type SesQuotaName = keyof typeof sesQuotaCodesByName;
