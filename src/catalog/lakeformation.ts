export const lakeformationQuotas = {
  "L-1343AC0E": {
    serviceCode: "lakeformation",
    serviceName: "AWS Lake Formation",
    name: "Number of subfolders in an Amazon S3 path",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3D55E97C": {
    serviceCode: "lakeformation",
    serviceName: "AWS Lake Formation",
    name: "Length of a path that can be registered",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3E3798DF": {
    serviceCode: "lakeformation",
    serviceName: "AWS Lake Formation",
    name: "Number of data lake administrators",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-47097528": {
    serviceCode: "lakeformation",
    serviceName: "AWS Lake Formation",
    name: "Number of tag values per lf tag",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9F3EFFAB": {
    serviceCode: "lakeformation",
    serviceName: "AWS Lake Formation",
    name: "Number of lf tag policy per principal per resource type",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B0A837CA": {
    serviceCode: "lakeformation",
    serviceName: "AWS Lake Formation",
    name: "Number of registered paths",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F165AF61": {
    serviceCode: "lakeformation",
    serviceName: "AWS Lake Formation",
    name: "Number of lf tag per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type LakeformationQuotaCode = keyof typeof lakeformationQuotas;

export const lakeformationQuotaCodesByName = {
  "Length of a path that can be registered": "L-3D55E97C",
  "Number of data lake administrators": "L-3E3798DF",
  "Number of lf tag per account": "L-F165AF61",
  "Number of lf tag policy per principal per resource type": "L-9F3EFFAB",
  "Number of registered paths": "L-B0A837CA",
  "Number of subfolders in an Amazon S3 path": "L-1343AC0E",
  "Number of tag values per lf tag": "L-47097528",
} as const;

export type LakeformationQuotaName = keyof typeof lakeformationQuotaCodesByName;
