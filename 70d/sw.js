// Service worker: cache-first para la app y el contenido; red para Supabase y videos.
const VERSION = 'curso70d-v16';
const SHELL = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest', './icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname.endsWith('supabase.co') || url.hostname.includes('youtube')) return;
  const sameOrigin = url.origin === location.origin;
  const cacheable = sameOrigin || /fonts\.(googleapis|gstatic)\.com|esm\.sh/.test(url.hostname);
  if (!cacheable) return;
  // Navegación: red primero (para recibir actualizaciones), cache si no hay señal.
  if (e.request.mode === 'navigate') {
    const key = url.pathname.includes('/ez/') ? './ez/index.html' : './index.html';
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); if (r.ok) caches.open(VERSION).then(ca => ca.put(key, c)); return r; })
      .catch(() => caches.match(key)));
    return;
  }
  // Resto: stale-while-revalidate.
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(e.request, { ignoreSearch: sameOrigin });
    const net = fetch(e.request, sameOrigin ? { cache: 'no-cache' } : {}).then(r => { if (r.ok || r.type === 'opaque') cache.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
