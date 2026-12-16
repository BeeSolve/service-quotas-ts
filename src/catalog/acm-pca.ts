export const acmPcaQuotas = {
  "L-1725E639": {
    serviceCode: "acm-pca",
    serviceName: "AWS Private Certificate Authority",
    name: "Rate of GetCertificate requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-799883CD": {
    serviceCode: "acm-pca",
    serviceName: "AWS Private Certificate Authority",
    name: "Number of private certificate authorities",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CAFB4993": {
    serviceCode: "acm-pca",
    serviceName: "AWS Private Certificate Authority",
    name: "Rate of IssueCertificate requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AcmPcaQuotaCode = keyof typeof acmPcaQuotas;

export const acmPcaQuotaCodesByName = {
  "Number of private certificate authorities": "L-799883CD",
  "Rate of GetCertificate requests": "L-1725E639",
  "Rate of IssueCertificate requests": "L-CAFB4993",
} as const;

export type AcmPcaQuotaName = keyof typeof acmPcaQuotaCodesByName;
