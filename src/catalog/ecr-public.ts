export const ecrPublicQuotas = {
  "L-1EDF7132": {
    serviceCode: "ecr-public",
    serviceName: "Amazon Elastic Container Registry Public (Amazon ECR Public)",
    name: "Rate of InitiateLayerUpload requests",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-33392ECC": {
    serviceCode: "ecr-public",
    serviceName: "Amazon Elastic Container Registry Public (Amazon ECR Public)",
    name: "Rate of authenticated image pulls",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-502CB705": {
    serviceCode: "ecr-public",
    serviceName: "Amazon Elastic Container Registry Public (Amazon ECR Public)",
    name: "Registered repositories",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-8FA37FDE": {
    serviceCode: "ecr-public",
    serviceName: "Amazon Elastic Container Registry Public (Amazon ECR Public)",
    name: "Rate of CompleteLayerUpload requests",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-A1FEAB1E": {
    serviceCode: "ecr-public",
    serviceName: "Amazon Elastic Container Registry Public (Amazon ECR Public)",
    name: "Rate of BatchCheckLayerAvailability requests",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-B5773E0E": {
    serviceCode: "ecr-public",
    serviceName: "Amazon Elastic Container Registry Public (Amazon ECR Public)",
    name: "Rate of GetAuthorizationToken requests",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-B6387A7C": {
    serviceCode: "ecr-public",
    serviceName: "Amazon Elastic Container Registry Public (Amazon ECR Public)",
    name: "Rate of UploadLayerPart requests",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-EF0362CE": {
    serviceCode: "ecr-public",
    serviceName: "Amazon Elastic Container Registry Public (Amazon ECR Public)",
    name: "Rate of PutImage requests",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-F0CAD50B": {
    serviceCode: "ecr-public",
    serviceName: "Amazon Elastic Container Registry Public (Amazon ECR Public)",
    name: "Images per repository",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type EcrPublicQuotaCode = keyof typeof ecrPublicQuotas;

export const ecrPublicQuotaCodesByName = {
  "Images per repository": "L-F0CAD50B",
  "Rate of authenticated image pulls": "L-33392ECC",
  "Rate of BatchCheckLayerAvailability requests": "L-A1FEAB1E",
  "Rate of CompleteLayerUpload requests": "L-8FA37FDE",
  "Rate of GetAuthorizationToken requests": "L-B5773E0E",
  "Rate of InitiateLayerUpload requests": "L-1EDF7132",
  "Rate of PutImage requests": "L-EF0362CE",
  "Rate of UploadLayerPart requests": "L-B6387A7C",
  "Registered repositories": "L-502CB705",
} as const;

export type EcrPublicQuotaName = keyof typeof ecrPublicQuotaCodesByName;
