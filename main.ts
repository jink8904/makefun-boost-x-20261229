// Entry checker for a daily Boost X bounty submission.
//
// The whole job is deliberately small: read POSTS.json sitting next to
// this file, make sure it holds a list of X post addresses, print them
// back for a human to eyeball, and finish successfully. Nothing here
// talks to the network; the standard library is all we need.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifestPath = join(here, "POSTS.json");

function fail(reason: string): never {
  console.error(`POSTS.json check failed: ${reason}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(manifestPath, "utf8");
} catch {
  fail(`could not read the manifest at ${manifestPath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("top level must be an object like {\"posts\": [...]}");
}

const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts)) {
  fail("the \"posts\" field must be an array");
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected between 1 and 4 posts, found ${posts.length}`);
}

const postPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== "string" || !postPattern.test(entry)) {
    fail(`not an X post address: ${String(entry)}`);
  }
  if (seen.has(entry)) {
    fail(`duplicate post address: ${entry}`);
  }
  seen.add(entry);
}

console.log(`POSTS.json looks good: ${posts.length} post(s) listed.`);
for (const [index, entry] of posts.entries()) {
  console.log(`  ${index + 1}. ${entry}`);
}
process.exit(0);
