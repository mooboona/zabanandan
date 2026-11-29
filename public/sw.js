// Zabandan service worker (spec 25): offline support WITHOUT stale app code.
//
// v3 strategy (fixes the "old app served from cache" bug):
//   - navigations (HTML): NETWORK-FIRST — fresh app code whenever online;
//     cached shell is only a fallback when the network fails.
//   - content-HASHED assets only (prod /_next/static chunks, /_next/static/media,
//     /icons/*): cache-first — these URLs are immutable, so cache-first is safe.
//     Dev-mode Turbopack chunks (…._.js) keep stable URLs but changing content,
//     so they are NEVER served cache-first (root cause of bug: stale code after
//     reloads while the old SW cached dev chunks under zbd-shell-v2).
//   - any other same-origin GET: network-first with cache fallback.
//   - /api/content/*: cache-first (curated content ships with the app version).
//   - /api/tts?lang&text: cache-first (pronunciation audio; content-addressed —
//     the same URL always returns the same audio, so cache-first is safe).
//   - all other /api/*: network-only (server is truth; the app queues offline ops).
// Cache names are versioned: when this file changes, bump BOTH versions so
// activate() purges every older cache on already-installed clients.
const SHELL_CACHE = "zbd-shell-v4";
const CONTENT_CACHE = "zbd-content-v4";
const AUDIO_CACHE = "zbd-audio-v4";
const SHELL_ASSETS = ["/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"];

// true only for URLs that are immutable (content-hashed) — safe for cache-first
function isImmutableAsset(url) {
  const p = url.pathname;
  if (/\._\.(?:js|css)$/i.test(p)) return false; // Turbopack dev chunk: stable URL, changing content
  if (p.startsWith("/_next/static/media/")) return true; // hashed fonts/images
  if (p.startsWith("/_next/static/") && /\.[0-9a-f]{8,}\.(?:js|css|mjs|map|woff2?|ttf|otf|png|jpe?g|svg|webp|ico)$/i.test(p)) return true; // prod hashed chunks
  if (p.startsWith("/icons/")) return true;
  return false;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      await cache.addAll(SHELL_ASSETS);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== SHELL_CACHE && k !== CONTENT_CACHE && k !== AUDIO_CACHE).map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});

// Let the page request an immediate activation on updates.
self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

async function networkFirst(req, { cacheName, fallbackUrls = [] } = {}) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res.ok && (req.mode === "navigate" || isImmutableAsset(new URL(req.url)))) {
      cache.put(req, res.clone());
    }
    return res;
  } catch {
    for (const fallback of fallbackUrls) {
      const hit = await caches.match(fallback);
      if (hit) return hit;
    }
    const hit = await cache.match(req);
    if (hit) return hit;
    return new Response("offline", { status: 503 });
  }
}

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    return new Response(JSON.stringify({ error: "offline" }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // curated content: cache-first (offline lessons/flashcards, spec 25)
  if (url.pathname.startsWith("/api/content/")) {
    event.respondWith(cacheFirst(req, CONTENT_CACHE));
    return;
  }

  // pronunciation audio: cache-first — content-addressed URL, immutable audio
  if (url.pathname.startsWith("/api/tts")) {
    event.respondWith(cacheFirst(req, AUDIO_CACHE));
    return;
  }

  if (url.pathname.startsWith("/api/")) return; // network-only; app handles offline

  // immutable hashed assets only: cache-first is safe (never dev chunks)
  if (isImmutableAsset(url)) {
    event.respondWith(cacheFirst(req, SHELL_CACHE));
    return;
  }

  // everything else (HTML navigations, manifest, etc.): NETWORK-FIRST so users
  // always get the latest app code while online; cache is only the offline net.
  event.respondWith(
    networkFirst(req, {
      cacheName: SHELL_CACHE,
      fallbackUrls: req.mode === "navigate" ? ["/"] : [],
    }),
  );
});
