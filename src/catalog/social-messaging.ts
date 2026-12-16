export const socialMessagingQuotas = {
  "L-8479D5F2": {
    serviceCode: "social-messaging",
    serviceName: "AWS End User Messaging Social",
    name: "WhatsApp Business Accounts per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SocialMessagingQuotaCode = keyof typeof socialMessagingQuotas;
