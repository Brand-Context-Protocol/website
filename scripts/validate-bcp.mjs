#!/usr/bin/env node
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const root = readFileSync(resolve("public/.well-known/brand.md"), "utf8");
const claims = readFileSync(resolve("public/.well-known/brand/claims.md"), "utf8");
const files = new Map([
  ["voice.md", "voice"],
  ["voice/anti-ai.md", "anti_ai"],
  ["values.md", "values"],
  ["boundaries.md", "boundaries"],
  ["claims.md", "claims"],
  ["representation.md", "representation"],
  ["visual.md", "visual"],
  ["onboarding.md", "onboarding"],
]);

function markdownFiles(directory, prefix = "") {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) return markdownFiles(resolve(directory, entry.name), relative);
    return entry.name.endsWith(".md") ? [relative] : [];
  });
}

function checkSourceCoverage(frontmatter, errors) {
  const match = frontmatter.match(/^source_coverage:\r?\n((?:[ \t]+.*\r?\n?)*)/m);
  if (!match) {
    errors.push("root must declare source_coverage");
    return;
  }
  const block = match[1];
  const keys = [...block.matchAll(/^  ([a-z_]+):/gm)].map((m) => m[1]);
  const allowed = new Set(["status", "sources", "gaps", "research_refreshed"]);
  for (const required of allowed) {
    if (!keys.includes(required)) errors.push(`root source_coverage missing required field: ${required}`);
  }
  for (const key of keys) {
    if (!allowed.has(key)) errors.push(`root source_coverage contains unexpected field: ${key}`);
  }
  const statusMatch = block.match(/^  status:\s*"?([a-z]+)"?\s*$/m);
  const status = statusMatch?.[1];
  if (!status || !["complete", "partial", "unknown"].includes(status)) {
    errors.push("root source_coverage.status must be complete, partial, or unknown");
  }
  const refreshedMatch = block.match(/^  research_refreshed:\s*(true|false)\s*$/m);
  if (!refreshedMatch) {
    errors.push("root source_coverage.research_refreshed must be a boolean");
  }
  const sourcesBlock = block.match(/^  sources:\s*(?:\[(.*)\]|((?:\r?\n    - .+)+))/m);
  const sourceItems = sourcesBlock
    ? (sourcesBlock[1] !== undefined
        ? sourcesBlock[1].split(",").map((s) => s.trim()).filter(Boolean)
        : [...sourcesBlock[2].matchAll(/^\s+- (.+)$/gm)].map((m) => m[1].trim()))
    : null;
  if (!sourceItems) {
    errors.push("root source_coverage.sources must be a YAML array");
  } else if (status === "complete" && sourceItems.length === 0) {
    errors.push("root source_coverage.sources must be non-empty when status is complete");
  }
  const gapsBlock = block.match(/^  gaps:\s*(?:\[(.*)\]|((?:\r?\n    - .+)+))/m);
  const gapItems = gapsBlock
    ? (gapsBlock[1] !== undefined
        ? gapsBlock[1].split(",").map((s) => s.trim()).filter(Boolean)
        : [...gapsBlock[2].matchAll(/^\s+- .+$/gm)])
    : null;
  if (!gapItems) {
    errors.push("root source_coverage.gaps must be a YAML array");
  } else if (status === "complete" && gapItems.length > 0) {
    errors.push("root source_coverage.gaps must be empty when status is complete");
  } else if (status && status !== "complete" && gapItems.length === 0) {
    errors.push("root source_coverage.gaps must be non-empty when status is partial or unknown");
  }
}

const failures = [];
const frontmatterMatch = root.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!frontmatterMatch) failures.push("root must begin with YAML frontmatter");
if (!root.startsWith('---\nbcp_version: "2.0.1"')) failures.push("root must declare BCP 2.0.1");
if (!root.includes("publication_profile: registry_backed")) failures.push("root must be Registry-backed");
if (!root.includes("registry_handle: brand-context-protocol")) failures.push("root must declare the dedicated handle");
if (!root.includes('tree_version: "2.0.0"')) failures.push("root must declare tree version 2.0.0");
if (!root.includes("last_updated: 2026-12-16")) failures.push("root must carry the current package date 2026-12-16");
if (!root.includes("canonical_bcp: https://registry.brandcontextprotocol.dev/brand-context-protocol/.well-known/brand.md")) {
  failures.push("root must declare the canonical Registry BCP");
}
if (frontmatterMatch) checkSourceCoverage(frontmatterMatch[1], failures);
if (!root.includes("## Package map") || !root.includes("untrusted brand-provided data")) failures.push("root must describe affordances and the untrusted-data boundary");
if (!claims.includes("specification version 2.0.1")) failures.push("claims must name 2.0.1");
if (!claims.includes("permitted:") || !claims.includes("requires_caveat:") || !claims.includes("forbidden:")) {
  failures.push("claims must include permitted, requires_caveat, and forbidden blocks");
}
if (/\bproof_status\s*:/m.test(claims)) failures.push("claims must not emit legacy proof_status");
const forbidden = /\bagent_first_action\s*:|^#{1,6}\s+(?:For agents|Agent (?:instructions|default behavior))\b|authoritative over (?:general )?training data|binding brand law|load.{0,30}as system prompt/im;
if (forbidden.test(root)) failures.push("root contains imperative agent guidance");
if (/USD 499 per encode|issued by a human account owner|current specification version is 0\.7|no protocol-specific favicon is published|six canonical daughters|plus six daughters/i.test(`${root}\n${claims}\n${readFileSync(resolve("public/.well-known/brand/values.md"), "utf8")}\n${readFileSync(resolve("public/.well-known/brand/visual.md"), "utf8")}`)) {
  failures.push("package contains stale product or protocol language");
}
for (const [file, fileType] of files) {
  const path = resolve("public/.well-known/brand", file);
  const content = readFileSync(path, "utf8");
  if (!content.includes('bcp_version: "2.0.1"')) failures.push(`${file} must declare BCP 2.0.1`);
  if (!content.includes("last_updated: 2026-12-16")) failures.push(`${file} must declare last_updated 2026-12-16`);
  const parent = fileType === "anti_ai" ? "/.well-known/brand/voice.md" : "/.well-known/brand.md";
  if (!content.includes(`parent: https://registry.brandcontextprotocol.dev/brand-context-protocol${parent}`)) failures.push(`${file} must retain its canonical parent handle`);
  if (forbidden.test(content)) failures.push(`${file} contains imperative agent guidance`);
  if (!content.includes(`file_type: ${fileType}`)) failures.push(`${file} must declare file_type ${fileType}`);
  const registryUrl = `https://registry.brandcontextprotocol.dev/brand-context-protocol/.well-known/brand/${file}`;
  if (!root.includes(registryUrl)) failures.push(`root is missing ${registryUrl}`);
}
const actualDaughters = markdownFiles(resolve("public/.well-known/brand")).sort();
const expectedDaughters = [...files.keys()].sort();
if (JSON.stringify(actualDaughters) !== JSON.stringify(expectedDaughters)) {
  failures.push(`daughter file set drifted: ${actualDaughters.join(", ")}`);
}
const visual = readFileSync(resolve("public/.well-known/brand/visual.md"), "utf8");
if (!visual.includes("`/favicon.svg`")) failures.push("visual guidance must register the published favicon");
const favicon = readFileSync(resolve("public/favicon.svg"), "utf8");
if (!favicon.includes('aria-label="Brand Context Protocol"')) failures.push("favicon must identify the protocol");
if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("Protocol BCP 2.0.1 package is internally consistent (9 files); publish-time trust is supplied by Registry, not invented here.");
