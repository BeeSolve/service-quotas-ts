export const appmeshQuotas = {
  "L-33E8F9C9": {
    serviceCode: "appmesh",
    serviceName: "AWS App Mesh",
    name: "Connected Envoy processes per virtual gateway",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-50F6C35A": {
    serviceCode: "appmesh",
    serviceName: "AWS App Mesh",
    name: "Virtual routers per mesh",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-606A910B": {
    serviceCode: "appmesh",
    serviceName: "AWS App Mesh",
    name: "Connected Envoy processes per virtual node",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-87E74146": {
    serviceCode: "appmesh",
    serviceName: "AWS App Mesh",
    name: "Virtual gateways per mesh",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-AC861A39": {
    serviceCode: "appmesh",
    serviceName: "AWS App Mesh",
    name: "Meshes per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-BB90B7FF": {
    serviceCode: "appmesh",
    serviceName: "AWS App Mesh",
    name: "Routes per virtual router",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-DA7495A7": {
    serviceCode: "appmesh",
    serviceName: "AWS App Mesh",
    name: "Virtual services per mesh",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E043DFB4": {
    serviceCode: "appmesh",
    serviceName: "AWS App Mesh",
    name: "Virtual nodes per mesh",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-F6F26D09": {
    serviceCode: "appmesh",
    serviceName: "AWS App Mesh",
    name: "Gateway routes per virtual gateway",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AppmeshQuotaCode = keyof typeof appmeshQuotas;

export const appmeshQuotaCodesByName = {
  "Connected Envoy processes per virtual gateway": "L-33E8F9C9",
  "Connected Envoy processes per virtual node": "L-606A910B",
  "Gateway routes per virtual gateway": "L-F6F26D09",
  "Meshes per account": "L-AC861A39",
  "Routes per virtual router": "L-BB90B7FF",
  "Virtual gateways per mesh": "L-87E74146",
  "Virtual nodes per mesh": "L-E043DFB4",
  "Virtual routers per mesh": "L-50F6C35A",
  "Virtual services per mesh": "L-DA7495A7",
} as const;

export type AppmeshQuotaName = keyof typeof appmeshQuotaCodesByName;
