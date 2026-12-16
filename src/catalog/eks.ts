export const eksQuotas = {
  "L-1194D53C": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "Clusters",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-23414FF3": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "Label pairs per Fargate profile selector",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-33415657": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "Fargate profiles per cluster",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5C12D558": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "Remote node networks per cluster",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6AFFD1D8": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "Remote pod networks per cluster",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6D54EA21": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "Managed node groups per cluster",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BD136A63": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "Nodes per managed node group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D78D8AF8": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "Selectors per Fargate profile",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-EA277FDC": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "EKS Anywhere Enterprise Subscriptions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FDFA5F81": {
    serviceCode: "eks",
    serviceName: "Amazon Elastic Kubernetes Service (Amazon EKS)",
    name: "Registered clusters",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type EksQuotaCode = keyof typeof eksQuotas;

export const eksQuotaCodesByName = {
  "Clusters": "L-1194D53C",
  "EKS Anywhere Enterprise Subscriptions": "L-EA277FDC",
  "Fargate profiles per cluster": "L-33415657",
  "Label pairs per Fargate profile selector": "L-23414FF3",
  "Managed node groups per cluster": "L-6D54EA21",
  "Nodes per managed node group": "L-BD136A63",
  "Registered clusters": "L-FDFA5F81",
  "Remote node networks per cluster": "L-5C12D558",
  "Remote pod networks per cluster": "L-6AFFD1D8",
  "Selectors per Fargate profile": "L-D78D8AF8",
} as const;

export type EksQuotaName = keyof typeof eksQuotaCodesByName;
