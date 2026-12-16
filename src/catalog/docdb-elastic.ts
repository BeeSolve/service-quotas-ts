export const docdbElasticQuotas = {
  "L-00CE4D32": {
    serviceCode: "docdb-elastic",
    serviceName: "Amazon DocumentDB Elastic Clusters",
    name: "Manual cluster snapshots",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B3699347": {
    serviceCode: "docdb-elastic",
    serviceName: "Amazon DocumentDB Elastic Clusters",
    name: "Elastic clusters",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BA054AA8": {
    serviceCode: "docdb-elastic",
    serviceName: "Amazon DocumentDB Elastic Clusters",
    name: "Elastic clusters vCPU limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type DocdbElasticQuotaCode = keyof typeof docdbElasticQuotas;
