export const memorydbQuotas = {
  "L-48695EA8": {
    serviceCode: "memorydb",
    serviceName: "Amazon MemoryDB",
    name: "Parameter groups per Region (MemoryDB)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-4BFB02AA": {
    serviceCode: "memorydb",
    serviceName: "Amazon MemoryDB",
    name: "User Groups per Region (MemoryDB)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-63EE95F8": {
    serviceCode: "memorydb",
    serviceName: "Amazon MemoryDB",
    name: "Subnets per subnet group (MemoryDB)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7BC2A09E": {
    serviceCode: "memorydb",
    serviceName: "Amazon MemoryDB",
    name: "Nodes per Region (MemoryDB)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-8B9CD3D0": {
    serviceCode: "memorydb",
    serviceName: "Amazon MemoryDB",
    name: "Subnet groups per Region (MemoryDB)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-95D39780": {
    serviceCode: "memorydb",
    serviceName: "Amazon MemoryDB",
    name: "Users per Region (MemoryDB)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-9DDCFD10": {
    serviceCode: "memorydb",
    serviceName: "Amazon MemoryDB",
    name: "Users per User Group (MemoryDB)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-A1C3C09E": {
    serviceCode: "memorydb",
    serviceName: "Amazon MemoryDB",
    name: "Nodes per cluster (Cluster mode enabled) (MemoryDB)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type MemorydbQuotaCode = keyof typeof memorydbQuotas;

export const memorydbQuotaCodesByName = {
  "Nodes per cluster (Cluster mode enabled) (MemoryDB)": "L-A1C3C09E",
  "Nodes per Region (MemoryDB)": "L-7BC2A09E",
  "Parameter groups per Region (MemoryDB)": "L-48695EA8",
  "Subnet groups per Region (MemoryDB)": "L-8B9CD3D0",
  "Subnets per subnet group (MemoryDB)": "L-63EE95F8",
  "User Groups per Region (MemoryDB)": "L-4BFB02AA",
  "Users per Region (MemoryDB)": "L-95D39780",
  "Users per User Group (MemoryDB)": "L-9DDCFD10",
} as const;

export type MemorydbQuotaName = keyof typeof memorydbQuotaCodesByName;
