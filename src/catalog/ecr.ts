export const ecrQuotas = {
  "L-03A36CE1": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Images per repository",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-16E70933": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Rate of BatchGetImage requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-44194860": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Rate of CompleteLayerUpload requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-55A41110": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Rate of GetAuthorizationToken requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-95B28F8D": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Rate of InitiateLayerUpload requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A1670B10": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Rate of UploadLayerPart requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A60A366D": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Rate of GetDownloadUrlForLayer requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-AD52DFB2": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Rate of PutImage requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B9173138": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Rate of BatchCheckLayerAvailability requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CFEB8E8D": {
    serviceCode: "ecr",
    serviceName: "Amazon Elastic Container Registry (Amazon ECR)",
    name: "Registered repositories",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type EcrQuotaCode = keyof typeof ecrQuotas;

export const ecrQuotaCodesByName = {
  "Images per repository": "L-03A36CE1",
  "Rate of BatchCheckLayerAvailability requests": "L-B9173138",
  "Rate of BatchGetImage requests": "L-16E70933",
  "Rate of CompleteLayerUpload requests": "L-44194860",
  "Rate of GetAuthorizationToken requests": "L-55A41110",
  "Rate of GetDownloadUrlForLayer requests": "L-A60A366D",
  "Rate of InitiateLayerUpload requests": "L-95B28F8D",
  "Rate of PutImage requests": "L-AD52DFB2",
  "Rate of UploadLayerPart requests": "L-A1670B10",
  "Registered repositories": "L-CFEB8E8D",
} as const;

export type EcrQuotaName = keyof typeof ecrQuotaCodesByName;
