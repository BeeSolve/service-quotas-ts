import { readFile } from "node:fs/promises";

export type GeneratorConfig = {
  regions: Array<string>;
};

const regionPattern = /^[a-z]{2}(-[a-z]+)+-\d+$/;

export async function loadGeneratorConfig(props: {
  path: string;
  env: Record<string, string | undefined>;
}): Promise<GeneratorConfig> {
  const raw: unknown = JSON.parse(await readFile(props.path, "utf8"));
  return resolveGeneratorConfig({ raw, env: props.env });
}

export function resolveGeneratorConfig(props: {
  raw: unknown;
  env: Record<string, string | undefined>;
}): GeneratorConfig {
  const override = props.env.QUOTA_REGIONS;
  const candidates =
    override != null && override.trim().length > 0
      ? override.split(",")
      : readConfiguredRegions(props.raw);
  const regions = [...new Set(candidates.map((region) => region.trim()))];
  if (regions.length === 0) {
    throw new Error("At least one region is required in service-quotas.config.json.");
  }
  for (const region of regions) {
    if (!regionPattern.test(region)) {
      throw new Error(`Invalid region "${region}". Expected a value like "eu-central-1".`);
    }
  }
  return { regions: regions.sort((left, right) => left.localeCompare(right)) };
}

function readConfiguredRegions(raw: unknown): Array<string> {
  if (raw == null || typeof raw !== "object" || !("regions" in raw) || !Array.isArray(raw.regions)) {
    throw new Error('service-quotas.config.json must contain a "regions" array.');
  }
  return raw.regions.map((region: unknown) => {
    if (typeof region !== "string") {
      throw new Error('Every entry of "regions" must be a string.');
    }
    return region;
  });
}
