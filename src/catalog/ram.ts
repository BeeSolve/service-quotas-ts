export const ramQuotas = {
  "L-238C96EE": {
    serviceCode: "ram",
    serviceName: "AWS Resource Access Manager",
    name: "Number of pending invitations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-2870BE9D": {
    serviceCode: "ram",
    serviceName: "AWS Resource Access Manager",
    name: "Number of custom permissions per resource type",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4A6CEE66": {
    serviceCode: "ram",
    serviceName: "AWS Resource Access Manager",
    name: "Number of resource associations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-595828F9": {
    serviceCode: "ram",
    serviceName: "AWS Resource Access Manager",
    name: "Number of resource shares",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8491BF81": {
    serviceCode: "ram",
    serviceName: "AWS Resource Access Manager",
    name: "Number of principal associations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9EBA15DD": {
    serviceCode: "ram",
    serviceName: "AWS Resource Access Manager",
    name: "Number of custom permissions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type RamQuotaCode = keyof typeof ramQuotas;

export const ramQuotaCodesByName = {
  "Number of custom permissions": "L-9EBA15DD",
  "Number of custom permissions per resource type": "L-2870BE9D",
  "Number of pending invitations": "L-238C96EE",
  "Number of principal associations": "L-8491BF81",
  "Number of resource associations": "L-4A6CEE66",
  "Number of resource shares": "L-595828F9",
} as const;

export type RamQuotaName = keyof typeof ramQuotaCodesByName;
