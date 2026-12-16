import assert from "node:assert/strict";
import test from "node:test";

import { serviceCodeToSlug, slugToCamelCase, slugToPascalCase } from "./naming.ts";

test("serviceCodeToSlug lowercases and replaces separators", () => {
  assert.equal(serviceCodeToSlug("lambda"), "lambda");
  assert.equal(serviceCodeToSlug("AWSCloudMap"), "awscloudmap");
  assert.equal(serviceCodeToSlug("Amazon.Thing_X"), "amazon-thing-x");
});

test("serviceCodeToSlug rejects codes without usable characters", () => {
  assert.throws(() => serviceCodeToSlug("..."), /Cannot derive/);
});

test("slugToCamelCase converts hyphens", () => {
  assert.equal(slugToCamelCase("access-analyzer"), "accessAnalyzer");
});

test("slugToCamelCase avoids a leading digit", () => {
  assert.equal(slugToCamelCase("4xyz"), "_4xyz");
});

test("slugToPascalCase capitalizes the first letter", () => {
  assert.equal(slugToPascalCase("access-analyzer"), "AccessAnalyzer");
});
