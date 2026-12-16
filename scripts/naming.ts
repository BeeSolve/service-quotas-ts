/**
 * Turns a Service Quotas service code into a file-name friendly slug.
 * Examples: "lambda" -> "lambda", "AWSCloudMap" -> "awscloudmap", "elasticloadbalancing" -> "elasticloadbalancing"
 */
export function serviceCodeToSlug(serviceCode: string): string {
  const slug = serviceCode
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (slug.length === 0) {
    throw new Error(`Cannot derive a file name from service code "${serviceCode}".`);
  }
  return slug;
}

/**
 * Examples: "lambda" -> "lambda", "access-analyzer" -> "accessAnalyzer", "4xyz" -> "_4xyz"
 */
export function slugToCamelCase(slug: string): string {
  const camel = slug.replace(/-([a-z0-9])/g, (_match, char: string) => char.toUpperCase());
  return /^[0-9]/.test(camel) ? `_${camel}` : camel;
}

export function slugToPascalCase(slug: string): string {
  const camel = slugToCamelCase(slug);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}
