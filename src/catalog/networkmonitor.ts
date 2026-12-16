export const networkmonitorQuotas = {
  "L-A4298AB9": {
    serviceCode: "networkmonitor",
    serviceName: "Amazon CloudWatch Network Monitor",
    name: "Number of monitors per account per AWS region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A8FA6DFE": {
    serviceCode: "networkmonitor",
    serviceName: "Amazon CloudWatch Network Monitor",
    name: "Number of probes per subnet for each monitor",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F192A8D6": {
    serviceCode: "networkmonitor",
    serviceName: "Amazon CloudWatch Network Monitor",
    name: "Number of probes per monitor",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type NetworkmonitorQuotaCode = keyof typeof networkmonitorQuotas;
