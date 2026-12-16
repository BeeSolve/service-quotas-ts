export const smsQuotas = {
  "L-3290AB9E": {
    serviceCode: "sms",
    serviceName: "AWS Server Migration Service",
    name: "Duration of service usage per VM in days",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-AFABDADD": {
    serviceCode: "sms",
    serviceName: "AWS Server Migration Service",
    name: "Concurrent VM migrations",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SmsQuotaCode = keyof typeof smsQuotas;
