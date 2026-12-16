export const endUserMessagingQuotas = {
  "L-5EA12AFB": {
    serviceCode: "end-user-messaging",
    serviceName: "AWS End User Messaging",
    name: "AttributesPerBrandProfile",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-983B073D": {
    serviceCode: "end-user-messaging",
    serviceName: "AWS End User Messaging",
    name: "BrandProfiles",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DFB27F64": {
    serviceCode: "end-user-messaging",
    serviceName: "AWS End User Messaging",
    name: "NotifyCodeConfigurations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type EndUserMessagingQuotaCode = keyof typeof endUserMessagingQuotas;

export const endUserMessagingQuotaCodesByName = {
  "AttributesPerBrandProfile": "L-5EA12AFB",
  "BrandProfiles": "L-983B073D",
  "NotifyCodeConfigurations": "L-DFB27F64",
} as const;

export type EndUserMessagingQuotaName = keyof typeof endUserMessagingQuotaCodesByName;
