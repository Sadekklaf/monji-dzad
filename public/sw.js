/* Monji DZ service worker — app-shell offline support.
 * The precache list between the markers below is rewritten at build time by
 * scripts/gen-sw.mjs so every exported route lands in the cache. */
const VERSION = "monji-dz-v1";
const PRECACHE = /*__PRECACHE__*/[];
const APP_SHELL = PRECACHE;
const NAV_FALLBACK = "./";

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(VERSION);
      await Promise.all(
        APP_SHELL.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => {}),
        ),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

const isNavigation = (request) => request.mode === "navigate";

const isStaticAsset = (url) =>
  url.pathname.includes("/_next/static/") ||
  /\.(?:css|js|woff2?|ttf|png|jpe?g|webp|svg|ico|json)$/i.test(url.pathname);

async function networkFirst(request, cache) {
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) cache.put(request, fresh.clone());
    return fresh;
  } catch {
    const cached = await cache.match(request, { ignoreSearch: false });
    if (cached) return cached;
    const url = new URL(request.url);
    const bare = await cache.match(url.pathname);
    if (bare) return bare;
    if (isNavigation(request)) {
      const shell =
        (await cache.match(NAV_FALLBACK)) ||
        (await cache.match("./")) ||
        (await cache.match("./index.html"));
      if (shell) return shell;
    }
    return Response.error();
  }
}

async function cacheFirst(request, cache) {
  const cached = await cache.match(request);
  if (cached) return cached;
  const fresh = await fetch(request);
  if (fresh && fresh.ok) cache.put(request, fresh.clone());
  return fresh;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(VERSION);
      if (isNavigation(request) || request.destination === "document") {
        return networkFirst(request, cache);
      }
      if (isStaticAsset(url)) {
        return cacheFirst(request, cache);
      }
      return networkFirst(request, cache);
    })(),
  );
});
