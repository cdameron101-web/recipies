/**
 * Recipes PWA Service Worker
 *
 * Caching strategies (manual — no Workbox):
 * - Precache: app shell + static assets (versioned)
 * - Stale-While-Revalidate: images, category lists
 * - Network-First with cache fallback: meal details, search results
 * - Offline fallback page for navigations
 */

const CACHE_VERSION = "v1";
const PRECACHE = `precache-${CACHE_VERSION}`;
const RUNTIME = `runtime-${CACHE_VERSION}`;
const IMAGE_CACHE = `images-${CACHE_VERSION}`;

/** App shell and static assets to precache on install */
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/offline.html",
  "/manifest.webmanifest",
  "/icons/icon.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PRECACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !key.includes(CACHE_VERSION))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

/** Stale-While-Revalidate: return cached response immediately, refresh in background */
async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  const networkFetch = fetch(request)
    .then((response) => {
      if (response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  return cached ?? networkFetch ?? new Response("Offline", { status: 503 });
}

/** Network-First: try network, fall back to cache */
async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);

  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw new Error("Network unavailable and no cache");
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET") return;

  // API routes — network-first with cache fallback
  if (url.pathname.startsWith("/api/")) {
    event.respondWith(
      networkFirst(request, RUNTIME).catch(() =>
        new Response(JSON.stringify({ error: "Offline", meals: null }), {
          status: 503,
          headers: { "Content-Type": "application/json" },
        })
      )
    );
    return;
  }

  // External meal images — stale-while-revalidate
  if (
    url.hostname === "www.themealdb.com" ||
    url.hostname.endsWith(".themealdb.com")
  ) {
    event.respondWith(staleWhileRevalidate(request, IMAGE_CACHE));
    return;
  }

  // Navigation requests — network first, offline fallback
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            caches.open(RUNTIME).then((cache) => cache.put(request, response.clone()));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          return caches.match("/offline.html");
        })
    );
    return;
  }

  // Static assets — cache first, then network
  if (
    url.origin === self.location.origin &&
    (url.pathname.match(/\.(js|css|svg|png|woff2?)$/) || url.pathname === "/")
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response.ok) {
            caches.open(PRECACHE).then((cache) => cache.put(request, response.clone()));
          }
          return response;
        });
      })
    );
  }
});
