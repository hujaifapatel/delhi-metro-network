// Keeps the whole app on the device so it opens without internet.
// Change VERSION whenever any file changes, so installed copies update.
const VERSION = 'delhi-metro-c58587b2f0';
const FILES = ["./", "manifest.webmanifest", "fonts/anek-devanagari.woff2", "fonts/anek-latin.woff2", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Caches are shared by every site on this domain: only remove this app's own.
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('delhi-metro-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSION).then(async c =>
    (await c.match(e.request.mode === 'navigate' ? './' : e.request)) || fetch(e.request)));
});
