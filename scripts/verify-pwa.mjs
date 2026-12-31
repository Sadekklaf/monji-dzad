// Post-build verification: serves out/ locally and checks that the PWA
// artifacts and every exported route are reachable and well-formed.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { readdir } from "node:fs/promises";
import { join, extname, relative, sep } from "node:path";

const OUT = "out";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain",
};

if (!existsSync(OUT)) {
  console.error("verify-pwa: out/ not found — run npm run build first");
  process.exit(1);
}

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  let p = decodeURIComponent(url.pathname);
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length);
  if (!p || p === "/") p = "/index.html";
  if (p.endsWith("/")) p += "index.html";
  const file = join(OUT, p);
  if (!file.startsWith(OUT) || !existsSync(file)) {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const origin = `http://127.0.0.1:${port}${BASE}`;

const failures = [];
async function check(path, validate) {
  try {
    const res = await fetch(origin + path);
    const body = res.ok && validate ? await validate(res) : null;
    if (!res.ok) failures.push(`${path} -> HTTP ${res.status}`);
    else console.log(`  ok  ${String(res.status).padEnd(3)} ${path}${body ? "  " + body : ""}`);
  } catch (err) {
    failures.push(`${path} -> ${err}`);
  }
}

async function walk(dir, acc = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const f = join(dir, e.name);
    if (e.isDirectory()) await walk(f, acc);
    else acc.push(f);
  }
  return acc;
}

console.log(`verify-pwa: serving ${OUT}/ at ${origin}`);

await check("/manifest.webmanifest", async (r) => {
  const m = await r.json();
  const ok = m.display === "standalone" && Array.isArray(m.icons) && m.icons.length >= 4;
  if (!ok) failures.push("manifest.webmanifest: missing standalone/icons");
  return `${m.icons?.length ?? 0} icons`;
});
await check("/sw.js", async (r) => {
  const text = await r.text();
  if (text.includes("/*__PRECACHE__*/")) failures.push("sw.js: precache marker not replaced");
  const line = text.split("\n").find((l) => l.startsWith("const PRECACHE = ")) ?? "";
  const json = line.replace("const PRECACHE = ", "").replace(/;\s*$/, "");
  let list = [];
  try {
    list = JSON.parse(json);
  } catch {
    failures.push("sw.js: PRECACHE is not valid JSON");
  }
  if (list.length < 5) failures.push("sw.js: precache list too small");
  if (!list.includes("./") || !list.includes("./restaurants/")) {
    failures.push("sw.js: precache list missing core routes");
  }
  return `${list.length} precached`;
});
for (const icon of [
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-192.png",
  "/icons/maskable-512.png",
  "/icons/apple-touch-icon.png",
  "/icons/favicon-32.png",
]) {
  await check(icon, async (r) => `${(await r.arrayBuffer()).byteLength} bytes`);
}

const html = (await walk(OUT)).filter((f) => f.endsWith("index.html"));
for (const f of html) {
  const rel = "/" + relative(OUT, f).split(sep).join("/").replace(/(^|\/)index\.html$/, "$1");
  await check(rel, async (r) => {
    const t = await r.text();
    if (!t.includes("manifest.webmanifest")) failures.push(`${rel}: no manifest link`);
    if (!t.includes('dir="rtl"')) failures.push(`${rel}: missing dir=rtl`);
    return `${t.length} chars`;
  });
}
await check("/404.html", async (r) => `${(await r.text()).length} chars`);

await check("/", async (r) => {
  const t = await r.text();
  if (!t.includes('rel="manifest"')) failures.push("/: no <link rel=manifest>");
  if (!t.includes('name="theme-color"')) failures.push("/: no theme-color meta");
  if (!t.includes("mobile-web-app-capable")) failures.push("/: no mobile-web-app-capable meta");
  if (!t.includes("apple-mobile-web-app-title")) failures.push("/: no apple app title meta");
  if (!t.includes("icons/apple-touch-icon.png")) failures.push("/: no apple-touch-icon link");
  if (!t.includes(`${BASE}/manifest.webmanifest`)) failures.push("/: manifest path mismatch");
  return "app chrome present";
});

server.close();

if (failures.length) {
  console.error(`\nverify-pwa: ${failures.length} FAILURE(S)`);
  for (const f of failures) console.error("  ✗ " + f);
  process.exit(1);
}
console.log(`\nverify-pwa: all checks passed (${html.length} routes)`);
