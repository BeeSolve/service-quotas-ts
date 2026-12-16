export const vmimportexportQuotas = {
  "L-0994E50B": {
    serviceCode: "vmimportexport",
    serviceName: "EC2 VM Import/Export",
    name: "Concurrent task limit for ImportInstance, ImportVolume, and CreateInstanceExportTask",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-66ABAAD5": {
    serviceCode: "vmimportexport",
    serviceName: "EC2 VM Import/Export",
    name: "Concurrent task limit for ImportImage, ImportSnapshot, and ExportImage",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type VmimportexportQuotaCode = keyof typeof vmimportexportQuotas;

export const vmimportexportQuotaCodesByName = {
  "Concurrent task limit for ImportImage, ImportSnapshot, and ExportImage": "L-66ABAAD5",
  "Concurrent task limit for ImportInstance, ImportVolume, and CreateInstanceExportTask": "L-0994E50B",
} as const;

export type VmimportexportQuotaName = keyof typeof vmimportexportQuotaCodesByName;
