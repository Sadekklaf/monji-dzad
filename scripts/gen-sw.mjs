// Post-build step: inject the full precache list into out/sw.js
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const OUT = "out";
const swPath = join(OUT, "sw.js");

if (!existsSync(swPath)) {
  console.error("gen-sw: out/sw.js missing — run `next build` first");
  process.exit(1);
}

async function walk(dir, acc = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

const files = (await walk(OUT)).map((f) => relative(OUT, f).split(sep).join("/"));

const routes = files
  .filter((f) => f === "index.html" || f.endsWith("/index.html"))
  .map((f) => "./" + f.replace(/(^|\/)index\.html$/, "$1"))
  .sort();

const extras = ["./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];
const precache = [...new Set(["./", ...routes, ...extras])];

const src = readFileSync(swPath, "utf8");
const MARKER = "/*__PRECACHE__*/[]";
if (!src.includes(MARKER)) {
  console.error(`gen-sw: marker ${MARKER} not found in out/sw.js`);
  process.exit(1);
}
const next = src.replace(MARKER, JSON.stringify(precache));
writeFileSync(swPath, next);

const { size } = await stat(swPath);
console.log(`gen-sw: precached ${precache.length} entries into out/sw.js (${size} bytes)`);
