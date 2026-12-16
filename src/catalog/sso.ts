export const ssoQuotas = {
  "L-0299121C": {
    serviceCode: "sso",
    serviceName: "AWS IAM Identity Center (successor to AWS Single Sign-On)",
    name: "Total number of AWS accounts or applications that can be configured",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3C8D41A0": {
    serviceCode: "sso",
    serviceName: "AWS IAM Identity Center (successor to AWS Single Sign-On)",
    name: "Number of users supported in IAM Identity Center",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7E1D4E33": {
    serviceCode: "sso",
    serviceName: "AWS IAM Identity Center (successor to AWS Single Sign-On)",
    name: "Number of groups supported in IAM Identity Center",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-89954265": {
    serviceCode: "sso",
    serviceName: "AWS IAM Identity Center (successor to AWS Single Sign-On)",
    name: "Number of permission sets allowed per AWS account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B44C7A29": {
    serviceCode: "sso",
    serviceName: "AWS IAM Identity Center (successor to AWS Single Sign-On)",
    name: "Number of permission sets allowed in IAM Identity Center",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D519A297": {
    serviceCode: "sso",
    serviceName: "AWS IAM Identity Center (successor to AWS Single Sign-On)",
    name: "Total number of regions for IAM Identity Center",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SsoQuotaCode = keyof typeof ssoQuotas;

export const ssoQuotaCodesByName = {
  "Number of groups supported in IAM Identity Center": "L-7E1D4E33",
  "Number of permission sets allowed in IAM Identity Center": "L-B44C7A29",
  "Number of permission sets allowed per AWS account": "L-89954265",
  "Number of users supported in IAM Identity Center": "L-3C8D41A0",
  "Total number of AWS accounts or applications that can be configured": "L-0299121C",
  "Total number of regions for IAM Identity Center": "L-D519A297",
} as const;

export type SsoQuotaName = keyof typeof ssoQuotaCodesByName;
