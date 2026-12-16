export const ec2fastlaunchQuotas = {
  "L-DC79B53E": {
    serviceCode: "ec2fastlaunch",
    serviceName: "EC2 Fast Launch",
    name: "Parallel instance launches",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type Ec2fastlaunchQuotaCode = keyof typeof ec2fastlaunchQuotas;
