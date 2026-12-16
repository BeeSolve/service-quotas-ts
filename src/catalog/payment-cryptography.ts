export const paymentCryptographyQuotas = {
  "L-10DEBB19": {
    serviceCode: "payment-cryptography",
    serviceName: "AWS Payment Cryptography",
    name: "Aliases",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-23280857": {
    serviceCode: "payment-cryptography",
    serviceName: "AWS Payment Cryptography",
    name: "Keys",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-946BFBA8": {
    serviceCode: "payment-cryptography",
    serviceName: "AWS Payment Cryptography",
    name: "Combined rate of control plane requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B90266F0": {
    serviceCode: "payment-cryptography",
    serviceName: "AWS Payment Cryptography",
    name: "Combined rate of data plane requests (symmetric)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BBE04029": {
    serviceCode: "payment-cryptography",
    serviceName: "AWS Payment Cryptography",
    name: "Combined rate of data plane requests (asymmetric)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type PaymentCryptographyQuotaCode = keyof typeof paymentCryptographyQuotas;
