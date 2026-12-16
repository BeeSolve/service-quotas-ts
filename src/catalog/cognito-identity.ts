export const cognitoIdentityQuotas = {
  "L-0BF99E8D": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "Rate of GetOpenIdTokenForDeveloperIdentity requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-0D31D6D2": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "Rate of UntagResource requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-14403AD5": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "User pool providers per identity pool",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-50C9AAB8": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "Rate of ListTagsForResource requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-5AE9F13D": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "Rate of GetCredentialsForIdentity requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8692CE1C": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "Identity pools per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A38ADA84": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "Rate of GetId requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DAF3EAFF": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "Rate of TagResource requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DBF99350": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "Rate of ListIdentities requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E97D135E": {
    serviceCode: "cognito-identity",
    serviceName: "Amazon Cognito Federated Identities",
    name: "Rate of GetOpenIdToken requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CognitoIdentityQuotaCode = keyof typeof cognitoIdentityQuotas;

export const cognitoIdentityQuotaCodesByName = {
  "Identity pools per account": "L-8692CE1C",
  "Rate of GetCredentialsForIdentity requests": "L-5AE9F13D",
  "Rate of GetId requests": "L-A38ADA84",
  "Rate of GetOpenIdToken requests": "L-E97D135E",
  "Rate of GetOpenIdTokenForDeveloperIdentity requests": "L-0BF99E8D",
  "Rate of ListIdentities requests": "L-DBF99350",
  "Rate of ListTagsForResource requests": "L-50C9AAB8",
  "Rate of TagResource requests": "L-DAF3EAFF",
  "Rate of UntagResource requests": "L-0D31D6D2",
  "User pool providers per identity pool": "L-14403AD5",
} as const;

export type CognitoIdentityQuotaName = keyof typeof cognitoIdentityQuotaCodesByName;
