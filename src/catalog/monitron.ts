export const monitronQuotas = {
  "L-25B02F46": {
    serviceCode: "monitron",
    serviceName: "Amazon Monitron",
    name: "Assets per site",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-2C0BD955": {
    serviceCode: "monitron",
    serviceName: "Amazon Monitron",
    name: "Projects per account",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-42582A4B": {
    serviceCode: "monitron",
    serviceName: "Amazon Monitron",
    name: "Users per site",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-6B3EE8A2": {
    serviceCode: "monitron",
    serviceName: "Amazon Monitron",
    name: "Gateways per site",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-7771F483": {
    serviceCode: "monitron",
    serviceName: "Amazon Monitron",
    name: "Asset classes per project",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-7FA56BB1": {
    serviceCode: "monitron",
    serviceName: "Amazon Monitron",
    name: "Sites per project",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-D3D5A0EF": {
    serviceCode: "monitron",
    serviceName: "Amazon Monitron",
    name: "Positions per custom class",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-E7428CE9": {
    serviceCode: "monitron",
    serviceName: "Amazon Monitron",
    name: "Positions per asset",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type MonitronQuotaCode = keyof typeof monitronQuotas;

export const monitronQuotaCodesByName = {
  "Asset classes per project": "L-7771F483",
  "Assets per site": "L-25B02F46",
  "Gateways per site": "L-6B3EE8A2",
  "Positions per asset": "L-E7428CE9",
  "Positions per custom class": "L-D3D5A0EF",
  "Projects per account": "L-2C0BD955",
  "Sites per project": "L-7FA56BB1",
  "Users per site": "L-42582A4B",
} as const;

export type MonitronQuotaName = keyof typeof monitronQuotaCodesByName;
