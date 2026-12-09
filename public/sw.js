// Service Worker：ページは「ネット優先→オフライン時はキャッシュ」、画像・JS・CSSはキャッシュ優先
const V = 'koipi-v1', PRE = ['/', '/offline.html', '/favicon.png', '/manifest.webmanifest', '/logo-sm.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(PRE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.mp3') || r.headers.has('range')) return; // 音楽は対象外
  const html = r.mode === 'navigate' || (r.headers.get('accept') || '').includes('text/html');
  if (html) { e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('/offline.html')))); return; }
  if (u.pathname.startsWith('/_astro/') || /\.(png|webp|jpe?g|svg|woff2?|ico)$/.test(u.pathname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })));
  }
});
