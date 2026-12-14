// Checks that every internal link of the built home page has a target.
// Run after `next build`.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const html = readFileSync(".next/server/app/index.html", "utf8");
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const links = [...html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)].map((m) => m[1]);
const internal = links.filter((href) => /^[/#]/.test(href));

assert(internal.length > 0, "No internal link found: is the build up to date?");

const broken = internal.filter((href) => {
  const [path, hash] = href.split("#");
  if (path && path !== "/") return !existsSync(`public${decodeURI(path)}`);
  return hash ? !ids.has(hash) : false;
});

assert.deepEqual(broken, [], "Broken internal links");
console.log(`${internal.length} internal links OK`);
