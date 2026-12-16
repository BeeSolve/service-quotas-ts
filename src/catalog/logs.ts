export const logsQuotas = {
  "L-07A912D5": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "DeleteLogGroup throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3F243AD0": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "DescribeLogStreams throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4284EEDE": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "DescribeLogGroups throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-76507CEF": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "CreateLogStream throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7E1FAE88": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "PutLogEvents throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B53B9649": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "logs anomaly detectors",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C029A21C": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "DeleteLogStream throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-C7B9AAAB": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "Log groups",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D2832119": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "CreateLogGroup throttle limit in transactions per second",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D6990B80": {
    serviceCode: "logs",
    serviceName: "Amazon CloudWatch Logs",
    name: "Live Tail concurrent sessions limit",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type LogsQuotaCode = keyof typeof logsQuotas;

export const logsQuotaCodesByName = {
  "CreateLogGroup throttle limit in transactions per second": "L-D2832119",
  "CreateLogStream throttle limit in transactions per second": "L-76507CEF",
  "DeleteLogGroup throttle limit in transactions per second": "L-07A912D5",
  "DeleteLogStream throttle limit in transactions per second": "L-C029A21C",
  "DescribeLogGroups throttle limit in transactions per second": "L-4284EEDE",
  "DescribeLogStreams throttle limit in transactions per second": "L-3F243AD0",
  "Live Tail concurrent sessions limit": "L-D6990B80",
  "Log groups": "L-C7B9AAAB",
  "logs anomaly detectors": "L-B53B9649",
  "PutLogEvents throttle limit in transactions per second": "L-7E1FAE88",
} as const;

export type LogsQuotaName = keyof typeof logsQuotaCodesByName;
