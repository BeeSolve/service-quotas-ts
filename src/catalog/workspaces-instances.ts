export const workspacesInstancesQuotas = {
  "L-4842BC54": {
    serviceCode: "workspaces-instances",
    serviceName: "Amazon WorkSpaces Managed Instances",
    name: "Concurrent WorkSpaces Managed Instances in allocating state",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-7D173EC3": {
    serviceCode: "workspaces-instances",
    serviceName: "Amazon WorkSpaces Managed Instances",
    name: "WorkSpaces Managed Instances",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type WorkspacesInstancesQuotaCode = keyof typeof workspacesInstancesQuotas;

export const workspacesInstancesQuotaCodesByName = {
  "Concurrent WorkSpaces Managed Instances in allocating state": "L-4842BC54",
  "WorkSpaces Managed Instances": "L-7D173EC3",
} as const;

export type WorkspacesInstancesQuotaName = keyof typeof workspacesInstancesQuotaCodesByName;
