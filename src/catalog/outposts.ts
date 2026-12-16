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
