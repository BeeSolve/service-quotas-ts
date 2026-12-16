export const codedeployQuotas = {
  "L-3F19B6A5": {
    serviceCode: "codedeploy",
    serviceName: "AWS CodeDeploy",
    name: "Applications associated per account per region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-464411D9": {
    serviceCode: "codedeploy",
    serviceName: "AWS CodeDeploy",
    name: "Number of instances used by concurrent deployments that are in progress per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6BCCFC85": {
    serviceCode: "codedeploy",
    serviceName: "AWS CodeDeploy",
    name: "Instances count per deployment",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6DACB4EE": {
    serviceCode: "codedeploy",
    serviceName: "AWS CodeDeploy",
    name: "Auto Scaling groups in a deployment group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-877B748B": {
    serviceCode: "codedeploy",
    serviceName: "AWS CodeDeploy",
    name: "Event notification triggers in a deployment group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9F835576": {
    serviceCode: "codedeploy",
    serviceName: "AWS CodeDeploy",
    name: "Associated alarms per deployment group",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-AB125F0B": {
    serviceCode: "codedeploy",
    serviceName: "AWS CodeDeploy",
    name: "Concurrent deployments per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D9088B77": {
    serviceCode: "codedeploy",
    serviceName: "AWS CodeDeploy",
    name: "Deployment groups associated with a single application",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CodedeployQuotaCode = keyof typeof codedeployQuotas;

export const codedeployQuotaCodesByName = {
  "Applications associated per account per region": "L-3F19B6A5",
  "Associated alarms per deployment group": "L-9F835576",
  "Auto Scaling groups in a deployment group": "L-6DACB4EE",
  "Concurrent deployments per account": "L-AB125F0B",
  "Deployment groups associated with a single application": "L-D9088B77",
  "Event notification triggers in a deployment group": "L-877B748B",
  "Instances count per deployment": "L-6BCCFC85",
  "Number of instances used by concurrent deployments that are in progress per account": "L-464411D9",
} as const;

export type CodedeployQuotaName = keyof typeof codedeployQuotaCodesByName;
