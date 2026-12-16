export const mgnQuotas = {
  "L-13A5D930": {
    serviceCode: "mgn",
    serviceName: "Application Migration",
    name: "Max NSX gateway policy rules per network migration definition",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-50980698": {
    serviceCode: "mgn",
    serviceName: "Application Migration",
    name: "Max Non-Archived Source Servers",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-866BF8B4": {
    serviceCode: "mgn",
    serviceName: "Application Migration",
    name: "Max NSX security policy rules per network migration definition",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9A599620": {
    serviceCode: "mgn",
    serviceName: "Application Migration",
    name: "Max Active Source Servers",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D617A7E7": {
    serviceCode: "mgn",
    serviceName: "Application Migration",
    name: "Max network migration definitions per account per Region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DC1BBA2A": {
    serviceCode: "mgn",
    serviceName: "Application Migration",
    name: "Max target FSx file systems per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type MgnQuotaCode = keyof typeof mgnQuotas;

export const mgnQuotaCodesByName = {
  "Max Active Source Servers": "L-9A599620",
  "Max network migration definitions per account per Region": "L-D617A7E7",
  "Max Non-Archived Source Servers": "L-50980698",
  "Max NSX gateway policy rules per network migration definition": "L-13A5D930",
  "Max NSX security policy rules per network migration definition": "L-866BF8B4",
  "Max target FSx file systems per account": "L-DC1BBA2A",
} as const;

export type MgnQuotaName = keyof typeof mgnQuotaCodesByName;
