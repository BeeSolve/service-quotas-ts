export const schemasQuotas = {
  "L-037FC7C4": {
    serviceCode: "schemas",
    serviceName: "Amazon EventBridge Schema Registry",
    name: "Discoverers",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-1738102F": {
    serviceCode: "schemas",
    serviceName: "Amazon EventBridge Schema Registry",
    name: "DiscoveredSchemas",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-3C443A2A": {
    serviceCode: "schemas",
    serviceName: "Amazon EventBridge Schema Registry",
    name: "SchemaVersions",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-85663EFB": {
    serviceCode: "schemas",
    serviceName: "Amazon EventBridge Schema Registry",
    name: "Registries",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-EE9E5FA9": {
    serviceCode: "schemas",
    serviceName: "Amazon EventBridge Schema Registry",
    name: "Schemas",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type SchemasQuotaCode = keyof typeof schemasQuotas;

export const schemasQuotaCodesByName = {
  "DiscoveredSchemas": "L-1738102F",
  "Discoverers": "L-037FC7C4",
  "Registries": "L-85663EFB",
  "Schemas": "L-EE9E5FA9",
  "SchemaVersions": "L-3C443A2A",
} as const;

export type SchemasQuotaName = keyof typeof schemasQuotaCodesByName;
