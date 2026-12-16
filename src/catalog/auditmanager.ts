export const auditmanagerQuotas = {
  "L-0255B75F": {
    serviceCode: "auditmanager",
    serviceName: "AWS Audit Manager",
    name: "Custom controls",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-724DD74D": {
    serviceCode: "auditmanager",
    serviceName: "AWS Audit Manager",
    name: "Controls per framework",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8935A6F1": {
    serviceCode: "auditmanager",
    serviceName: "AWS Audit Manager",
    name: "Custom frameworks",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-92B50F18": {
    serviceCode: "auditmanager",
    serviceName: "AWS Audit Manager",
    name: "Running assessments",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BEA222D4": {
    serviceCode: "auditmanager",
    serviceName: "AWS Audit Manager",
    name: "Accounts in scope across all assessments",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AuditmanagerQuotaCode = keyof typeof auditmanagerQuotas;

export const auditmanagerQuotaCodesByName = {
  "Accounts in scope across all assessments": "L-BEA222D4",
  "Controls per framework": "L-724DD74D",
  "Custom controls": "L-0255B75F",
  "Custom frameworks": "L-8935A6F1",
  "Running assessments": "L-92B50F18",
} as const;

export type AuditmanagerQuotaName = keyof typeof auditmanagerQuotaCodesByName;
