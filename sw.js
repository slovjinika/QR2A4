/* QR2A4 service worker — caching for fast and offline starts. License: MIT. https://github.com/slovjinika/QR2A4/
   Page: stale-while-revalidate (an update appears on the next visit). CDN files (jsPDF, fonts): cache-first. */
const V = 'qr2a4-v1';
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./', './index.html'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url), cdn = /(^|\.)(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname);
  if (u.origin !== location.origin && !cdn) return;
  e.respondWith((async () => {
    const c = await caches.open(V), hit = await c.match(r);
    const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => hit);
    if (cdn) return hit || net;
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  })());
});
