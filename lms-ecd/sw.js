const CACHE = 'lanternecd-2';
const MAX = 60;
const BASE = new URL('./', self.location).pathname;
const SHELL = ['./', 'core.css', 'core.js', 'school.js', 'start.js', 'family.js', 'staff.js', 'img/crest.svg', 'vendor/jsqr.js', 'vendor/qr.js'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'no-cache' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('lanternecd-') && k !== CACHE).map((k) => caches.delete(k)))));
});

const keep = async (req, res) => {
  const c = await caches.open(CACHE);
  await c.put(req, res);
  const all = await c.keys();
  await Promise.all(all.slice(0, Math.max(0, all.length - MAX)).map((k) => c.delete(k)));
};

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.search || !url.pathname.startsWith(BASE)) return;
  const path = url.pathname.slice(BASE.length);
  if (path && !/^((img|vendor)\/)?[\w-]+\.(js|css|svg|webp)$/.test(path)) return;
  e.respondWith(fetch(url.href, { cache: 'no-cache' }).then((res) => {
    if (res.status === 200) e.waitUntil(keep(e.request, res.clone()));
    const headers = new Headers(res.headers);
    headers.set('cache-control', 'no-cache');
    return new Response(res.body, { status: res.status, headers });
  }, async (err) => {
    const hit = await caches.match(e.request);
    if (hit) return hit;
    throw err;
  }));
});
