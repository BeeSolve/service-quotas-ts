export const amplifygen3Quotas = {
  "L-20CC3CA3": {
    serviceCode: "amplifygen3",
    serviceName: "AWS Amplify Gen3",
    name: "Max branches per account",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-437F4782": {
    serviceCode: "amplifygen3",
    serviceName: "AWS Amplify Gen3",
    name: "Max apps per account",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-57ECCF23": {
    serviceCode: "amplifygen3",
    serviceName: "AWS Amplify Gen3",
    name: "Max concurrent deployments per account",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-591DCE19": {
    serviceCode: "amplifygen3",
    serviceName: "AWS Amplify Gen3",
    name: "Max environments per app",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-738850BC": {
    serviceCode: "amplifygen3",
    serviceName: "AWS Amplify Gen3",
    name: "Max backends per account",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-7B5A2833": {
    serviceCode: "amplifygen3",
    serviceName: "AWS Amplify Gen3",
    name: "Max custom domains per app",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-7E47F9D1": {
    serviceCode: "amplifygen3",
    serviceName: "AWS Amplify Gen3",
    name: "Max build duration per app build",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-886D63B5": {
    serviceCode: "amplifygen3",
    serviceName: "AWS Amplify Gen3",
    name: "Max total source upload storage per account",
    unit: "Gigabytes",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type Amplifygen3QuotaCode = keyof typeof amplifygen3Quotas;

export const amplifygen3QuotaCodesByName = {
  "Max apps per account": "L-437F4782",
  "Max backends per account": "L-738850BC",
  "Max branches per account": "L-20CC3CA3",
  "Max build duration per app build": "L-7E47F9D1",
  "Max concurrent deployments per account": "L-57ECCF23",
  "Max custom domains per app": "L-7B5A2833",
  "Max environments per app": "L-591DCE19",
  "Max total source upload storage per account": "L-886D63B5",
} as const;

export type Amplifygen3QuotaName = keyof typeof amplifygen3QuotaCodesByName;
