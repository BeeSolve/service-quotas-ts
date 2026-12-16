export const pinpointQuotas = {
  "L-39643E10": {
    serviceCode: "pinpoint",
    serviceName: "Amazon Pinpoint",
    name: "Number of SMS messages that can be sent each second (sending rate)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6D703411": {
    serviceCode: "pinpoint",
    serviceName: "Amazon Pinpoint",
    name: "Number of Amazon SNS topics for two-way SMS per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9AE43654": {
    serviceCode: "pinpoint",
    serviceName: "Amazon Pinpoint",
    name: "Number of emails that can be sent each second (sending rate)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A7D30E78": {
    serviceCode: "pinpoint",
    serviceName: "Amazon Pinpoint",
    name: "SMS spending threshold",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F179D122": {
    serviceCode: "pinpoint",
    serviceName: "Amazon Pinpoint",
    name: "Number of emails that can be sent per 24-hour period (sending quota)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type PinpointQuotaCode = keyof typeof pinpointQuotas;

export const pinpointQuotaCodesByName = {
  "Number of Amazon SNS topics for two-way SMS per account": "L-6D703411",
  "Number of emails that can be sent each second (sending rate)": "L-9AE43654",
  "Number of emails that can be sent per 24-hour period (sending quota)": "L-F179D122",
  "Number of SMS messages that can be sent each second (sending rate)": "L-39643E10",
  "SMS spending threshold": "L-A7D30E78",
} as const;

export type PinpointQuotaName = keyof typeof pinpointQuotaCodesByName;
