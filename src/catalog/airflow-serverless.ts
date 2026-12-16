export const airflowServerlessQuotas = {
  "L-053986BB": {
    serviceCode: "airflow-serverless",
    serviceName: "Amazon MWAA Serverless (airflow-serverless)",
    name: "Maximum task instance XCom data size",
    unit: "Kilobytes",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-2C1A393B": {
    serviceCode: "airflow-serverless",
    serviceName: "Amazon MWAA Serverless (airflow-serverless)",
    name: "Maximum task execution timeout",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-430BC7B5": {
    serviceCode: "airflow-serverless",
    serviceName: "Amazon MWAA Serverless (airflow-serverless)",
    name: "Maximum workflow versions per workflow",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-643FB251": {
    serviceCode: "airflow-serverless",
    serviceName: "Amazon MWAA Serverless (airflow-serverless)",
    name: "Maximum concurrent workflow runs per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-B3B5D226": {
    serviceCode: "airflow-serverless",
    serviceName: "Amazon MWAA Serverless (airflow-serverless)",
    name: "Maximum workflow definition size",
    unit: "Kilobytes",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-D905802C": {
    serviceCode: "airflow-serverless",
    serviceName: "Amazon MWAA Serverless (airflow-serverless)",
    name: "Maximum workflows per account",
    unit: "None",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
  "L-E488E4B4": {
    serviceCode: "airflow-serverless",
    serviceName: "Amazon MWAA Serverless (airflow-serverless)",
    name: "Maximum code storage per account",
    unit: "Megabytes",
    global: false,
    regions: ["eu-central-1","us-east-1"],
  },
} as const;

export type AirflowServerlessQuotaCode = keyof typeof airflowServerlessQuotas;

export const airflowServerlessQuotaCodesByName = {
  "Maximum code storage per account": "L-E488E4B4",
  "Maximum concurrent workflow runs per account": "L-643FB251",
  "Maximum task execution timeout": "L-2C1A393B",
  "Maximum task instance XCom data size": "L-053986BB",
  "Maximum workflow definition size": "L-B3B5D226",
  "Maximum workflow versions per workflow": "L-430BC7B5",
  "Maximum workflows per account": "L-D905802C",
} as const;

export type AirflowServerlessQuotaName = keyof typeof airflowServerlessQuotaCodesByName;
