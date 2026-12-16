import {
  ListAWSDefaultServiceQuotasCommand,
  ListServicesCommand,
  ServiceQuotasClient,
} from "@aws-sdk/client-service-quotas";

import type { RawQuota } from "./normalize.ts";

export type QuotaSource = {
  listServices(props: { region: string }): Promise<Array<{ code: string; name: string }>>;
  listQuotas(props: {
    region: string;
    service: { code: string; name: string };
  }): Promise<Array<RawQuota>>;
};

const fetchConcurrency = 5;

export async function fetchAllQuotas(props: {
  source: QuotaSource;
  regions: Array<string>;
  log: (message: string) => void;
}): Promise<Array<RawQuota>> {
  const tasks = new Array<{ region: string; service: { code: string; name: string } }>();
  for (const region of props.regions) {
    const services = await props.source.listServices({ region });
    if (services.length === 0) {
      throw new Error(`Service Quotas returned no services for ${region}. Refusing to continue.`);
    }
    props.log(`${region}: ${services.length} services`);
    for (const service of services) tasks.push({ region, service });
  }

  const results = new Array<Array<RawQuota>>(tasks.length);
  let nextIndex = 0;
  let completed = 0;
  const worker = async (): Promise<void> => {
    let index = nextIndex++;
    while (index < tasks.length) {
      const task = tasks[index];
      results[index] = await props.source.listQuotas(task);
      completed++;
      if (completed % 50 === 0) props.log(`Fetched ${completed}/${tasks.length} service listings`);
      index = nextIndex++;
    }
  };
  await Promise.all(Array.from({ length: Math.min(fetchConcurrency, tasks.length) }, worker));
  return results.flat();
}

export function createAwsQuotaSource(props: { log: (message: string) => void }): QuotaSource {
  const clients: Record<string, ServiceQuotasClient> = {};
  const clientFor = (region: string): ServiceQuotasClient => {
    clients[region] ??= new ServiceQuotasClient({
      region,
      maxAttempts: 10,
      retryMode: "standard",
    });
    return clients[region];
  };

  return {
    async listServices(listProps) {
      const services = new Array<{ code: string; name: string }>();
      let nextToken: string | undefined;
      do {
        const page = await clientFor(listProps.region).send(
          new ListServicesCommand({ MaxResults: 100, NextToken: nextToken }),
        );
        for (const service of page.Services ?? []) {
          if (service.ServiceCode == null) continue;
          services.push({ code: service.ServiceCode, name: service.ServiceName ?? service.ServiceCode });
        }
        nextToken = page.NextToken;
      } while (nextToken != null);
      return services;
    },
    async listQuotas(listProps) {
      const quotas = new Array<RawQuota>();
      let nextToken: string | undefined;
      try {
        do {
          const page = await clientFor(listProps.region).send(
            new ListAWSDefaultServiceQuotasCommand({
              ServiceCode: listProps.service.code,
              MaxResults: 100,
              NextToken: nextToken,
            }),
          );
          for (const quota of page.Quotas ?? []) {
            if (quota.QuotaCode == null || quota.QuotaName == null) continue;
            quotas.push({
              serviceCode: listProps.service.code,
              serviceName: listProps.service.name,
              quotaCode: quota.QuotaCode,
              quotaName: quota.QuotaName,
              unit: quota.Unit,
              adjustable: quota.Adjustable === true,
              globalQuota: quota.GlobalQuota === true,
              appliedAtLevel: quota.QuotaAppliedAtLevel,
              region: listProps.region,
            });
          }
          nextToken = page.NextToken;
        } while (nextToken != null);
      } catch (error: unknown) {
        if (error instanceof Error && error.name === "NoSuchResourceException") {
          props.log(`Skipping ${listProps.service.code} in ${listProps.region}: no quotas available.`);
          return [];
        }
        throw error;
      }
      return quotas;
    },
  };
}
