export const observabilityadminQuotas = {
  "L-57445DF8": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "Pipelines with a third-party integration source",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-73C6BA2C": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "Pipelines with an external cloud source",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-74ABF7EB": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "Organization Telemetry Rules",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-7964BA6F": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "Pipelines for managed OTel metrics experience",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-928E7B34": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "Pipelines with a CloudWatch Logs source",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A344069D": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "Telemetry Rules",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-B19247CC": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "GetTelemetryEnrichmentStatus throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B8EC8109": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "Organization Centralization Rules",
    unit: "None",
    global: true,
    regions: ["us-east-1"],
  },
  "L-C6A78D4B": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "StopTelemetryEnrichment throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E3DAB469": {
    serviceCode: "observabilityadmin",
    serviceName: "Amazon CloudWatch Observability Admin",
    name: "StartTelemetryEnrichment throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type ObservabilityadminQuotaCode = keyof typeof observabilityadminQuotas;

export const observabilityadminQuotaCodesByName = {
  "GetTelemetryEnrichmentStatus throttle limit in transactions per second": "L-B19247CC",
  "Organization Centralization Rules": "L-B8EC8109",
  "Organization Telemetry Rules": "L-74ABF7EB",
  "Pipelines for managed OTel metrics experience": "L-7964BA6F",
  "Pipelines with a CloudWatch Logs source": "L-928E7B34",
  "Pipelines with a third-party integration source": "L-57445DF8",
  "Pipelines with an external cloud source": "L-73C6BA2C",
  "StartTelemetryEnrichment throttle limit in transactions per second": "L-E3DAB469",
  "StopTelemetryEnrichment throttle limit in transactions per second": "L-C6A78D4B",
  "Telemetry Rules": "L-A344069D",
} as const;

export type ObservabilityadminQuotaName = keyof typeof observabilityadminQuotaCodesByName;
