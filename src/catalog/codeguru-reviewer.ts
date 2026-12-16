export const codeguruReviewerQuotas = {
  "L-F5129FC6": {
    serviceCode: "codeguru-reviewer",
    serviceName: "Amazon CodeGuru Reviewer",
    name: "Allowed Code Reviews",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type CodeguruReviewerQuotaCode = keyof typeof codeguruReviewerQuotas;
