/* ProstoQR service worker (sw2.js): caching for fast loads and offline use.
   Keep this file next to prostoQR.html. The page registers it with a scope limited to itself,
   so it does not clash with any other service worker on the same site (e.g. the label generator).
   Bump CACHE_VERSION on every release to drop old caches. */
const CACHE_VERSION = 'v1';
const APP = 'prostoqr-app-' + CACHE_VERSION;   // the page itself
const RUN = 'prostoqr-run-' + CACHE_VERSION;   // web fonts, symbol lists (runtime)
const SHELL = ['./prostoQR.html'];
const EXTERNAL = new Set(['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'raw.githubusercontent.com']);
const RUN_LIMIT = 120;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)).catch(() => 0).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (k.startsWith('prostoqr-') && k !== APP && k !== RUN) await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (r.mode === 'navigate') return e.respondWith(networkFirst(r));
  if (u.origin === self.location.origin) return e.respondWith(staleWhileRevalidate(r, APP));
  if (u.hostname === 'fonts.gstatic.com') return e.respondWith(cacheFirst(r));
  if (EXTERNAL.has(u.hostname)) return e.respondWith(staleWhileRevalidate(r, RUN));
});

/* the page: always try the network first so updates arrive, fall back to the cache offline */
async function networkFirst(r) {
  const c = await caches.open(APP);
  try {
    const n = await fetch(r);
    if (n.ok) c.put(r, n.clone());
    return n;
  } catch (_) {
    return (await c.match(r, { ignoreSearch: true })) || (await c.match(SHELL[0])) || Response.error();
  }
}

/* answer from the cache immediately and refresh it in the background */
async function staleWhileRevalidate(r, name) {
  const c = await caches.open(name);
  const hit = await c.match(r);
  const net = fetch(r).then(x => {
    if (x.ok || x.type === 'opaque') { c.put(r, x.clone()); if (name === RUN) trim(); }
    return x;
  }).catch(() => hit || Response.error());
  return hit || net;
}

/* font files never change for a given URL */
async function cacheFirst(r) {
  const c = await caches.open(RUN);
  const hit = await c.match(r);
  if (hit) return hit;
  const n = await fetch(r);
  if (n.ok || n.type === 'opaque') { c.put(r, n.clone()); trim(); }
  return n;
}

/* every caption text creates its own tiny font subset URL, so keep the runtime cache bounded */
async function trim() {
  const c = await caches.open(RUN);
  const keys = await c.keys();
  if (keys.length > RUN_LIMIT) await Promise.all(keys.slice(0, keys.length - RUN_LIMIT).map(k => c.delete(k)));
}
