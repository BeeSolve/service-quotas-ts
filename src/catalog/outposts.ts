export const outpostsQuotas = {
  "L-0B277C74": {
    serviceCode: "outposts",
    serviceName: "AWS Outposts",
    name: "Outposts per site",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3D389D34": {
    serviceCode: "outposts",
    serviceName: "AWS Outposts",
    name: "Outpost sites",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type OutpostsQuotaCode = keyof typeof outpostsQuotas;

export const outpostsQuotaCodesByName = {
  "Outpost sites": "L-3D389D34",
  "Outposts per site": "L-0B277C74",
} as const;

export type OutpostsQuotaName = keyof typeof outpostsQuotaCodesByName;
