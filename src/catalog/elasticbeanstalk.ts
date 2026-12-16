export const elasticbeanstalkQuotas = {
  "L-1CEABD17": {
    serviceCode: "elasticbeanstalk",
    serviceName: "AWS Elastic Beanstalk",
    name: "Applications",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8EFC1C51": {
    serviceCode: "elasticbeanstalk",
    serviceName: "AWS Elastic Beanstalk",
    name: "Environments",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9838E43F": {
    serviceCode: "elasticbeanstalk",
    serviceName: "AWS Elastic Beanstalk",
    name: "Configuration templates",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D64F1F14": {
    serviceCode: "elasticbeanstalk",
    serviceName: "AWS Elastic Beanstalk",
    name: "Application versions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E593A077": {
    serviceCode: "elasticbeanstalk",
    serviceName: "AWS Elastic Beanstalk",
    name: "Custom platform versions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ElasticbeanstalkQuotaCode = keyof typeof elasticbeanstalkQuotas;

export const elasticbeanstalkQuotaCodesByName = {
  "Application versions": "L-D64F1F14",
  "Applications": "L-1CEABD17",
  "Configuration templates": "L-9838E43F",
  "Custom platform versions": "L-E593A077",
  "Environments": "L-8EFC1C51",
} as const;

export type ElasticbeanstalkQuotaName = keyof typeof elasticbeanstalkQuotaCodesByName;
