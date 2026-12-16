import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { loadGeneratorConfig } from "./config.ts";
import { createAwsQuotaSource, fetchAllQuotas } from "./fetch-quotas.ts";
import { serviceCodeToSlug } from "./naming.ts";
import { normalizeCatalog } from "./normalize.ts";
import { renderBarrelFile, renderMetaFile, renderServiceFile } from "./render.ts";

async function main(): Promise<void> {
  const config = await loadGeneratorConfig({
    path: resolve("service-quotas.config.json"),
    env: process.env,
  });
  console.log(`Regions: ${config.regions.join(", ")}`);

  const quotas = await fetchAllQuotas({
    source: createAwsQuotaSource({ log: console.log }),
    regions: config.regions,
    log: console.log,
  });
  const catalog = normalizeCatalog({ quotas, regions: config.regions });
  if (catalog.quotaCount === 0) {
    throw new Error("The catalog is empty. Refusing to overwrite the existing one.");
  }

  const slugsByServiceCode = toSlugsByServiceCode(Object.keys(catalog.services));
  const catalogDir = resolve("src/catalog");
  await mkdir(catalogDir, { recursive: true });

  let written = 0;
  let skipped = 0;
  const track = (changed: boolean): void => {
    if (changed) written++;
    else skipped++;
  };

  for (const [serviceCode, serviceQuotas] of Object.entries(catalog.services)) {
    const slug = slugsByServiceCode[serviceCode];
    track(
      await writeIfChanged(
        resolve(catalogDir, `${slug}.ts`),
        renderServiceFile({ slug, quotas: serviceQuotas }),
      ),
    );
  }
  track(
    await writeIfChanged(
      resolve(catalogDir, "_meta.ts"),
      renderMetaFile({ catalog, slugsByServiceCode, sourceSha256: sha256(JSON.stringify(catalog)) }),
    ),
  );
  const slugs = Object.values(slugsByServiceCode);
  track(await writeIfChanged(resolve(catalogDir, "index.ts"), renderBarrelFile(slugs)));

  await removeStaleFiles({ catalogDir, slugs: new Set(slugs) });
  await updatePackageJsonExports(slugs);

  console.log(
    `Quota catalog generated: ${Object.keys(catalog.services).length} services, ${catalog.quotaCount} adjustable quotas. ` +
      `Files written: ${written}, unchanged: ${skipped}.`,
  );
}

function toSlugsByServiceCode(serviceCodes: Array<string>): Record<string, string> {
  const result: Record<string, string> = {};
  const owners: Record<string, string> = {};
  for (const serviceCode of serviceCodes) {
    const slug = serviceCodeToSlug(serviceCode);
    if (slug === "meta" || slug === "index") {
      throw new Error(`Service code "${serviceCode}" collides with the reserved file name "${slug}".`);
    }
    const owner = owners[slug];
    if (owner != null) {
      throw new Error(`Service codes "${owner}" and "${serviceCode}" map to the same file "${slug}".`);
    }
    owners[slug] = serviceCode;
    result[serviceCode] = slug;
  }
  return result;
}

async function removeStaleFiles(props: { catalogDir: string; slugs: Set<string> }): Promise<void> {
  for (const entry of await readdir(props.catalogDir)) {
    if (!entry.endsWith(".ts") || entry === "_meta.ts" || entry === "index.ts") continue;
    if (props.slugs.has(entry.slice(0, -3))) continue;
    await unlink(resolve(props.catalogDir, entry));
    console.log(`Removed stale file: src/catalog/${entry}`);
  }
}

async function updatePackageJsonExports(slugs: Array<string>): Promise<void> {
  const packagePath = resolve("package.json");
  const raw = await readFile(packagePath, "utf8");
  const pkg: Record<string, unknown> = JSON.parse(raw);

  const exportsMap: Record<string, { import: string; types: string }> = {
    ".": { import: "./dist/index.js", types: "./dist/index.d.ts" },
    "./_meta": { import: "./dist/catalog/_meta.js", types: "./dist/catalog/_meta.d.ts" },
  };
  for (const slug of [...slugs].sort((left, right) => left.localeCompare(right))) {
    exportsMap[`./${slug}`] = {
      import: `./dist/catalog/${slug}.js`,
      types: `./dist/catalog/${slug}.d.ts`,
    };
  }
  pkg.exports = exportsMap;
  pkg.sideEffects = false;

  const updated = `${JSON.stringify(pkg, null, 2)}\n`;
  if (updated !== raw) await writeFile(packagePath, updated, "utf8");
}

async function writeIfChanged(path: string, content: string): Promise<boolean> {
  const existing = await readIfExists(path);
  if (existing === content) return false;
  await writeFile(path, content, "utf8");
  return true;
}

async function readIfExists(path: string): Promise<string | undefined> {
  try {
    return await readFile(path, "utf8");
  } catch (error: unknown) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return undefined;
    throw error;
  }
}

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

await main();
