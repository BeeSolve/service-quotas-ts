export type RawQuota = {
  serviceCode: string;
  serviceName: string;
  quotaCode: string;
  quotaName: string;
  unit: string | undefined;
  adjustable: boolean;
  globalQuota: boolean;
  appliedAtLevel: string | undefined;
  region: string;
};

export type CatalogQuota = {
  serviceCode: string;
  serviceName: string;
  name: string;
  unit: string;
  global: boolean;
  regions: Array<string>;
};

export type Catalog = {
  regions: Array<string>;
  services: Record<string, Record<string, CatalogQuota>>;
  quotaCount: number;
};

/**
 * Keeps quotas that can be raised on the account level and merges the regions they appear in.
 * Quotas that only exist per resource are dropped, because the Service Quotas request template
 * and RequestServiceQuotaIncrease work on the account level.
 */
export function normalizeCatalog(props: {
  quotas: Array<RawQuota>;
  regions: Array<string>;
}): Catalog {
  const byCode: Record<string, CatalogQuota> = {};
  for (const quota of props.quotas) {
    if (!quota.adjustable) continue;
    if (quota.appliedAtLevel === "RESOURCE") continue;

    const existing = byCode[quota.quotaCode];
    if (existing == null) {
      byCode[quota.quotaCode] = {
        serviceCode: quota.serviceCode,
        serviceName: quota.serviceName,
        name: quota.quotaName,
        unit: quota.unit ?? "None",
        global: quota.globalQuota,
        regions: [quota.region],
      };
      continue;
    }
    if (existing.serviceCode !== quota.serviceCode) {
      throw new Error(
        `Quota code ${quota.quotaCode} belongs to both "${existing.serviceCode}" and "${quota.serviceCode}".`,
      );
    }
    if (!existing.regions.includes(quota.region)) existing.regions.push(quota.region);
  }

  const services: Record<string, Record<string, CatalogQuota>> = {};
  const sortedCodes = Object.keys(byCode).sort((left, right) => left.localeCompare(right));
  for (const code of sortedCodes) {
    const quota = byCode[code];
    quota.regions.sort((left, right) => left.localeCompare(right));
    services[quota.serviceCode] ??= {};
    services[quota.serviceCode][code] = quota;
  }

  const sortedServices = Object.fromEntries(
    Object.entries(services).sort(([left], [right]) => left.localeCompare(right)),
  );
  return {
    regions: [...props.regions].sort((left, right) => left.localeCompare(right)),
    services: sortedServices,
    quotaCount: sortedCodes.length,
  };
}

/**
 * Returns the name a user selects for each quota of one service. Names are unique within a
 * service except for rare AWS duplicates; those get their code appended so every name maps
 * to exactly one code.
 */
export function uniqueQuotaNames(quotas: Record<string, CatalogQuota>): Record<string, string> {
  const counts: Record<string, number> = {};
  for (const quota of Object.values(quotas)) {
    counts[quota.name] = (counts[quota.name] ?? 0) + 1;
  }
  const names: Record<string, string> = {};
  for (const [code, quota] of Object.entries(quotas)) {
    names[code] = (counts[quota.name] ?? 0) > 1 ? `${quota.name} (${code})` : quota.name;
  }
  return names;
}
