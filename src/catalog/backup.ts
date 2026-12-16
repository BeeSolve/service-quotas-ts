export const backupQuotas = {
  "L-514878B6": {
    serviceCode: "backup",
    serviceName: "AWS Backup",
    name: "Recovery points per backup vault",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7705D2CB": {
    serviceCode: "backup",
    serviceName: "AWS Backup",
    name: "Backup vaults per Region per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9122A82F": {
    serviceCode: "backup",
    serviceName: "AWS Backup",
    name: "Versions per backup plan",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B4021FB0": {
    serviceCode: "backup",
    serviceName: "AWS Backup",
    name: "Framework controls per Region per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BD69F607": {
    serviceCode: "backup",
    serviceName: "AWS Backup",
    name: "Backup plans per Region per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C0A8C14B": {
    serviceCode: "backup",
    serviceName: "AWS Backup",
    name: "Maximum backup nest level",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C296F1F5": {
    serviceCode: "backup",
    serviceName: "AWS Backup",
    name: "Report plans per Region per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E43E0ED6": {
    serviceCode: "backup",
    serviceName: "AWS Backup",
    name: "Frameworks per Region per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type BackupQuotaCode = keyof typeof backupQuotas;

export const backupQuotaCodesByName = {
  "Backup plans per Region per account": "L-BD69F607",
  "Backup vaults per Region per account": "L-7705D2CB",
  "Framework controls per Region per account": "L-B4021FB0",
  "Frameworks per Region per account": "L-E43E0ED6",
  "Maximum backup nest level": "L-C0A8C14B",
  "Recovery points per backup vault": "L-514878B6",
  "Report plans per Region per account": "L-C296F1F5",
  "Versions per backup plan": "L-9122A82F",
} as const;

export type BackupQuotaName = keyof typeof backupQuotaCodesByName;
