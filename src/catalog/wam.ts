export const wamQuotas = {
  "L-0EFAA13E": {
    serviceCode: "wam",
    serviceName: "Amazon WorkSpaces Application Manager",
    name: "User/WorkSpace or group assignments per application",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
  "L-23A8EFD3": {
    serviceCode: "wam",
    serviceName: "Amazon WorkSpaces Application Manager",
    name: "Application assignments per user",
    unit: "None",
    global: false,
    regions: ["us-east-1"],
  },
} as const;

export type WamQuotaCode = keyof typeof wamQuotas;
