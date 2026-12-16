export const vendorInsightsQuotas = {
  "L-1922DB2F": {
    serviceCode: "vendor-insights",
    serviceName: "AWS Marketplace Vendor Insights",
    name: "Data sources per security profile",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-5ED1D22F": {
    serviceCode: "vendor-insights",
    serviceName: "AWS Marketplace Vendor Insights",
    name: "Security profiles per account",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-A1493543": {
    serviceCode: "vendor-insights",
    serviceName: "AWS Marketplace Vendor Insights",
    name: "Data sources per account",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-F1F2AAFB": {
    serviceCode: "vendor-insights",
    serviceName: "AWS Marketplace Vendor Insights",
    name: "Daily snapshots per security profile",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type VendorInsightsQuotaCode = keyof typeof vendorInsightsQuotas;

export const vendorInsightsQuotaCodesByName = {
  "Daily snapshots per security profile": "L-F1F2AAFB",
  "Data sources per account": "L-A1493543",
  "Data sources per security profile": "L-1922DB2F",
  "Security profiles per account": "L-5ED1D22F",
} as const;

export type VendorInsightsQuotaName = keyof typeof vendorInsightsQuotaCodesByName;
