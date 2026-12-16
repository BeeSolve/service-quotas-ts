export const grafanaQuotas = {
  "L-2C2D5119": {
    serviceCode: "grafana",
    serviceName: "Amazon Managed Grafana",
    name: "Number of workspaces",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type GrafanaQuotaCode = keyof typeof grafanaQuotas;

export const grafanaQuotaCodesByName = {
  "Number of workspaces": "L-2C2D5119",
} as const;

export type GrafanaQuotaName = keyof typeof grafanaQuotaCodesByName;
