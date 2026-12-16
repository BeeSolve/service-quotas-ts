export const airflowQuotas = {
  "L-4BA0CB82": {
    serviceCode: "airflow",
    serviceName: "Amazon Managed Workflows for Apache Airflow",
    name: "Larger environments per account per Region (xlarge, 2xlarge)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-52DCDA32": {
    serviceCode: "airflow",
    serviceName: "Amazon Managed Workflows for Apache Airflow",
    name: "Web servers per environment",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-67D41C6B": {
    serviceCode: "airflow",
    serviceName: "Amazon Managed Workflows for Apache Airflow",
    name: "Environments per account per Region (small, medium, large)",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-78AC1883": {
    serviceCode: "airflow",
    serviceName: "Amazon Managed Workflows for Apache Airflow",
    name: "Workers per environment",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AirflowQuotaCode = keyof typeof airflowQuotas;
