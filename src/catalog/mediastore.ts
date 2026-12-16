export const mediastoreQuotas = {
  "L-2FCDD326": {
    serviceCode: "mediastore",
    serviceName: "AWS Elemental MediaStore",
    name: "Rate of DeleteObject API requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8038710B": {
    serviceCode: "mediastore",
    serviceName: "AWS Elemental MediaStore",
    name: "Rate of DescribeObject API requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-97AEAA6B": {
    serviceCode: "mediastore",
    serviceName: "AWS Elemental MediaStore",
    name: "Rate of ListItems API requests",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CA39FABB": {
    serviceCode: "mediastore",
    serviceName: "AWS Elemental MediaStore",
    name: "Rate of PutObject API requests for standard upload availability",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-CAF2EF73": {
    serviceCode: "mediastore",
    serviceName: "AWS Elemental MediaStore",
    name: "Rate of PutObject API requests for chunked transfer encoding (also known as streaming upload availability)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DB1D877F": {
    serviceCode: "mediastore",
    serviceName: "AWS Elemental MediaStore",
    name: "Rate of GetObject API requests for standard upload availability",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-FA6DBE33": {
    serviceCode: "mediastore",
    serviceName: "AWS Elemental MediaStore",
    name: "Rate of GetObject API requests for streaming upload availability",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type MediastoreQuotaCode = keyof typeof mediastoreQuotas;

export const mediastoreQuotaCodesByName = {
  "Rate of DeleteObject API requests": "L-2FCDD326",
  "Rate of DescribeObject API requests": "L-8038710B",
  "Rate of GetObject API requests for standard upload availability": "L-DB1D877F",
  "Rate of GetObject API requests for streaming upload availability": "L-FA6DBE33",
  "Rate of ListItems API requests": "L-97AEAA6B",
  "Rate of PutObject API requests for chunked transfer encoding (also known as streaming upload availability)": "L-CAF2EF73",
  "Rate of PutObject API requests for standard upload availability": "L-CA39FABB",
} as const;

export type MediastoreQuotaName = keyof typeof mediastoreQuotaCodesByName;
