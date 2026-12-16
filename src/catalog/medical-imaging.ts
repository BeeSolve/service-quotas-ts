export const medicalImagingQuotas = {
  "L-0D1B2633": {
    serviceCode: "medical-imaging",
    serviceName: "AWS Health Imaging",
    name: "Maximum concurrent CopyImageSet requests per data store",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-164416ED": {
    serviceCode: "medical-imaging",
    serviceName: "AWS Health Imaging",
    name: "Maximum number of ImageFrames allowed to be copied per CopyImageSet request",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-2020885D": {
    serviceCode: "medical-imaging",
    serviceName: "AWS Health Imaging",
    name: "Maximum concurrent DeleteImageSet requests per data store",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-23763099": {
    serviceCode: "medical-imaging",
    serviceName: "AWS Health Imaging",
    name: "Maximum concurrent import jobs per data store",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-685AAB3A": {
    serviceCode: "medical-imaging",
    serviceName: "AWS Health Imaging",
    name: "Maximum number of files in a DICOM import job",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-8588E9BF": {
    serviceCode: "medical-imaging",
    serviceName: "AWS Health Imaging",
    name: "Maximum concurrent UpdateImageSetMetadata requests per data store",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-8829B870": {
    serviceCode: "medical-imaging",
    serviceName: "AWS Health Imaging",
    name: "Maximum data stores",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type MedicalImagingQuotaCode = keyof typeof medicalImagingQuotas;

export const medicalImagingQuotaCodesByName = {
  "Maximum concurrent CopyImageSet requests per data store": "L-0D1B2633",
  "Maximum concurrent DeleteImageSet requests per data store": "L-2020885D",
  "Maximum concurrent import jobs per data store": "L-23763099",
  "Maximum concurrent UpdateImageSetMetadata requests per data store": "L-8588E9BF",
  "Maximum data stores": "L-8829B870",
  "Maximum number of files in a DICOM import job": "L-685AAB3A",
  "Maximum number of ImageFrames allowed to be copied per CopyImageSet request": "L-164416ED",
} as const;

export type MedicalImagingQuotaName = keyof typeof medicalImagingQuotaCodesByName;
