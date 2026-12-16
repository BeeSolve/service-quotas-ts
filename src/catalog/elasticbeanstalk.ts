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
