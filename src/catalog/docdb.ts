export const docdbQuotas = {
  "L-02DEA053": {
    serviceCode: "docdb",
    serviceName: "Amazon DocumentDB (with MongoDB compatibility)",
    name: "Subnet groups",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-13F31459": {
    serviceCode: "docdb",
    serviceName: "Amazon DocumentDB (with MongoDB compatibility)",
    name: "Clusters",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5BA57179": {
    serviceCode: "docdb",
    serviceName: "Amazon DocumentDB (with MongoDB compatibility)",
    name: "Read replicas per cluster",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-739A3A85": {
    serviceCode: "docdb",
    serviceName: "Amazon DocumentDB (with MongoDB compatibility)",
    name: "Instances",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B2551F83": {
    serviceCode: "docdb",
    serviceName: "Amazon DocumentDB (with MongoDB compatibility)",
    name: "Manual cluster snapshots",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F7FABF71": {
    serviceCode: "docdb",
    serviceName: "Amazon DocumentDB (with MongoDB compatibility)",
    name: "Event subscriptions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type DocdbQuotaCode = keyof typeof docdbQuotas;

export const docdbQuotaCodesByName = {
  "Clusters": "L-13F31459",
  "Event subscriptions": "L-F7FABF71",
  "Instances": "L-739A3A85",
  "Manual cluster snapshots": "L-B2551F83",
  "Read replicas per cluster": "L-5BA57179",
  "Subnet groups": "L-02DEA053",
} as const;

export type DocdbQuotaName = keyof typeof docdbQuotaCodesByName;
