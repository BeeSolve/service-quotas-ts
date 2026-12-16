export const aidevopsQuotas = {
  "L-0178C38B": {
    serviceCode: "aidevops",
    serviceName: "AWS Ops Agent",
    name: "aws-orgs-associations-per-agent-space",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-10E2D25F": {
    serviceCode: "aidevops",
    serviceName: "AWS Ops Agent",
    name: "aws-orgs-secondary-accounts-per-agent-space",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-1553F789": {
    serviceCode: "aidevops",
    serviceName: "AWS Ops Agent",
    name: "concurrent-investigations-per-agent-space",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3D8A06B8": {
    serviceCode: "aidevops",
    serviceName: "AWS Ops Agent",
    name: "concurrent-on-demand-invocations-per-agent-space",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4C5B12AA": {
    serviceCode: "aidevops",
    serviceName: "AWS Ops Agent",
    name: "concurrent-code-change-risk-analyses-per-agent-space",
    unit: "Count",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-510AF4A9": {
    serviceCode: "aidevops",
    serviceName: "AWS Ops Agent",
    name: "agent-spaces-per-account-per-region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A998D267": {
    serviceCode: "aidevops",
    serviceName: "AWS Ops Agent",
    name: "concurrent-release-testing-per-agent-space",
    unit: "Count",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type AidevopsQuotaCode = keyof typeof aidevopsQuotas;

export const aidevopsQuotaCodesByName = {
  "agent-spaces-per-account-per-region": "L-510AF4A9",
  "aws-orgs-associations-per-agent-space": "L-0178C38B",
  "aws-orgs-secondary-accounts-per-agent-space": "L-10E2D25F",
  "concurrent-code-change-risk-analyses-per-agent-space": "L-4C5B12AA",
  "concurrent-investigations-per-agent-space": "L-1553F789",
  "concurrent-on-demand-invocations-per-agent-space": "L-3D8A06B8",
  "concurrent-release-testing-per-agent-space": "L-A998D267",
} as const;

export type AidevopsQuotaName = keyof typeof aidevopsQuotaCodesByName;
