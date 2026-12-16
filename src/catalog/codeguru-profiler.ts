export const codeguruProfilerQuotas = {
  "L-DA8D4E8D": {
    serviceCode: "codeguru-profiler",
    serviceName: "Amazon CodeGuru Profiler",
    name: "Number of profiling groups per account and region.",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CodeguruProfilerQuotaCode = keyof typeof codeguruProfilerQuotas;

export const codeguruProfilerQuotaCodesByName = {
  "Number of profiling groups per account and region.": "L-DA8D4E8D",
} as const;

export type CodeguruProfilerQuotaName = keyof typeof codeguruProfilerQuotaCodesByName;
