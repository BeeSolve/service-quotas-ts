export const codepipelineQuotas = {
  "L-447DD651": {
    serviceCode: "codepipeline",
    serviceName: "AWS CodePipeline",
    name: "AWS CloudFormation action timeout",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-519D5A90": {
    serviceCode: "codepipeline",
    serviceName: "AWS CodePipeline",
    name: "Total custom actions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5AA45A27": {
    serviceCode: "codepipeline",
    serviceName: "AWS CodePipeline",
    name: "Action timeout",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-78D200AD": {
    serviceCode: "codepipeline",
    serviceName: "AWS CodePipeline",
    name: "Total pipelines",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-87C878A5": {
    serviceCode: "codepipeline",
    serviceName: "AWS CodePipeline",
    name: "AWS CodeDeploy ECS (Blue/Green) action timeout",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-912817AD": {
    serviceCode: "codepipeline",
    serviceName: "AWS CodePipeline",
    name: "AWS Lambda action timeout",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-ABB870A7": {
    serviceCode: "codepipeline",
    serviceName: "AWS CodePipeline",
    name: "Amazon S3 deployment action timeout",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CE1F2EE9": {
    serviceCode: "codepipeline",
    serviceName: "AWS CodePipeline",
    name: "AWS CodeDeploy action timeout",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FE939BB2": {
    serviceCode: "codepipeline",
    serviceName: "AWS CodePipeline",
    name: "Total webhooks",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CodepipelineQuotaCode = keyof typeof codepipelineQuotas;

export const codepipelineQuotaCodesByName = {
  "Action timeout": "L-5AA45A27",
  "Amazon S3 deployment action timeout": "L-ABB870A7",
  "AWS CloudFormation action timeout": "L-447DD651",
  "AWS CodeDeploy action timeout": "L-CE1F2EE9",
  "AWS CodeDeploy ECS (Blue/Green) action timeout": "L-87C878A5",
  "AWS Lambda action timeout": "L-912817AD",
  "Total custom actions": "L-519D5A90",
  "Total pipelines": "L-78D200AD",
  "Total webhooks": "L-FE939BB2",
} as const;

export type CodepipelineQuotaName = keyof typeof codepipelineQuotaCodesByName;
