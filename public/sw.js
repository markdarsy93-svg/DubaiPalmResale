/* Only the public app shell and same-origin static assets are cached. */
const VERSION = "ma-property-app-v1";
const SHELL = `${VERSION}-shell`;
const ASSETS = `${VERSION}-assets`;
const MEDIA = `${VERSION}-media`;
const OFFLINE = "/app-offline.html";
const CORE = [OFFLINE, "/app-icons/icon-192.png", "/app-icons/icon-512.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(SHELL).then(cache => cache.addAll(CORE)));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("ma-property-app-") && ![SHELL, ASSETS, MEDIA].includes(key)).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function remember(name, request, response, limit) {
  if (!response.ok || response.type === "opaque" || /private|no-store/.test(response.headers.get("Cache-Control") || "")) return;
  const cache = await caches.open(name);
  await cache.put(request, response);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - limit)).map(key => cache.delete(key)));
}

self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (url.pathname === "/app" && !url.search && response.ok) event.waitUntil(remember(SHELL, "/app", response.clone(), 4));
        return response;
      } catch {
        // A brief can contain personal text: it never enters the page cache.
        if (url.pathname === "/app" && !url.search) {
          const app = await caches.match("/app");
          if (app) return app;
        }
        return await caches.match(OFFLINE) || new Response("You are offline. Reconnect to open the collection.", { status: 503, headers: { "Content-Type": "text/plain" } });
      }
    })());
    return;
  }

  // No RSC, API, enquiry URL, external film, analytics or private data caching.
  if (url.search || !/\.(?:js|css|woff2?|png|webp|jpe?g|svg)$/.test(url.pathname) || url.pathname === "/sw.js") return;
  const isMedia = /\.(?:png|webp|jpe?g|svg)$/.test(url.pathname);
  const name = isMedia ? MEDIA : ASSETS;
  event.respondWith((async () => {
    const cache = await caches.open(name);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    event.waitUntil(remember(name, request, response.clone(), isMedia ? 40 : 100));
    return response;
  })());
});
