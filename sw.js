const V = '5-gh';
const CACHE = 'kafilog-' + V;
const SHELL = ['./', 'index.html', 'app.js', 'data.enc.json', 'manifest.webmanifest', '6-icon-192.png', '7-icon-512.png', '8-icon-512-maskable.png', '9-apple-touch-icon.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(r, { cache: 'no-store' });
      if (res.ok) { const c = await caches.open(CACHE); c.put(r, res.clone()); }
      return res;
    } catch (err) {
      const m = (await caches.match(r, { ignoreSearch: true })) || (r.mode === 'navigate' ? await caches.match('index.html') : null);
      if (!m) return new Response('offline', { status: 503 });
      const h = new Headers(m.headers); h.set('x-kl-cache', '1');
      return new Response(m.body, { status: m.status, headers: h });
    }
  })());
});
