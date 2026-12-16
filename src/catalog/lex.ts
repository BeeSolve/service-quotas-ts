export const lexQuotas = {
  "L-36FA8BD2": {
    serviceCode: "lex",
    serviceName: "Amazon Lex",
    name: "Bots per account (V2)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-77D6C60C": {
    serviceCode: "lex",
    serviceName: "Amazon Lex",
    name: "Sample utterances per slot (V2)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-ED50DA7C": {
    serviceCode: "lex",
    serviceName: "Amazon Lex",
    name: "Sample utterances per intent (V2)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type LexQuotaCode = keyof typeof lexQuotas;
