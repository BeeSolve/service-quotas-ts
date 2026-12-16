export const voiceidQuotas = {
  "L-3790424B": {
    serviceCode: "voiceid",
    serviceName: "Amazon Connect Voice ID",
    name: "Watchlists per domain",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-38B73369": {
    serviceCode: "voiceid",
    serviceName: "Amazon Connect Voice ID",
    name: "Active fraudster registration jobs per domain",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-429DC46D": {
    serviceCode: "voiceid",
    serviceName: "Amazon Connect Voice ID",
    name: "Fraudster registration requests per fraudster registration job",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-55441DAB": {
    serviceCode: "voiceid",
    serviceName: "Amazon Connect Voice ID",
    name: "Active speaker enrollment jobs per domain",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-65FE7850": {
    serviceCode: "voiceid",
    serviceName: "Amazon Connect Voice ID",
    name: "Speakers per domain",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-6DD2993B": {
    serviceCode: "voiceid",
    serviceName: "Amazon Connect Voice ID",
    name: "Fraudsters per watchlist",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9EB99B73": {
    serviceCode: "voiceid",
    serviceName: "Amazon Connect Voice ID",
    name: "Speaker enrollment requests per speaker enrollment job",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CF9F1A9B": {
    serviceCode: "voiceid",
    serviceName: "Amazon Connect Voice ID",
    name: "Domains per region",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F4849009": {
    serviceCode: "voiceid",
    serviceName: "Amazon Connect Voice ID",
    name: "Active streaming sessions per domain",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type VoiceidQuotaCode = keyof typeof voiceidQuotas;

export const voiceidQuotaCodesByName = {
  "Active fraudster registration jobs per domain": "L-38B73369",
  "Active speaker enrollment jobs per domain": "L-55441DAB",
  "Active streaming sessions per domain": "L-F4849009",
  "Domains per region": "L-CF9F1A9B",
  "Fraudster registration requests per fraudster registration job": "L-429DC46D",
  "Fraudsters per watchlist": "L-6DD2993B",
  "Speaker enrollment requests per speaker enrollment job": "L-9EB99B73",
  "Speakers per domain": "L-65FE7850",
  "Watchlists per domain": "L-3790424B",
} as const;

export type VoiceidQuotaName = keyof typeof voiceidQuotaCodesByName;
