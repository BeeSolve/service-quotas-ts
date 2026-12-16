export const connectCampaignsQuotas = {
  "L-31C1321D": {
    serviceCode: "connect-campaigns",
    serviceName: "Amazon Connect outbound campaigns",
    name: "Total campaigns per instance",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7F7B4C39": {
    serviceCode: "connect-campaigns",
    serviceName: "Amazon Connect outbound campaigns",
    name: "Active campaigns per instance",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ConnectCampaignsQuotaCode = keyof typeof connectCampaignsQuotas;

export const connectCampaignsQuotaCodesByName = {
  "Active campaigns per instance": "L-7F7B4C39",
  "Total campaigns per instance": "L-31C1321D",
} as const;

export type ConnectCampaignsQuotaName = keyof typeof connectCampaignsQuotaCodesByName;
