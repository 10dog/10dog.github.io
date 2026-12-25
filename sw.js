// Network-first service worker: enables PWA install while always serving the latest GitHub Pages build.
const CACHE = '10dog-launcher-v2';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Always bypass HTTP cache for navigations and launcher files so fresh deploys show up immediately.
  const isNav = req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html');
  const fetchReq = isNav ? new Request(req, { cache: 'no-store' }) : req;

  event.respondWith(
    fetch(fetchReq)
      .then((res) => {
        if (res.ok && isNav && url.pathname === '/') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req)),
  );
});
