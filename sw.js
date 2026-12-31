// Met internet: altijd de nieuwste versie. Zonder internet: de laatst bewaarde versie.
const KAST = 'spelletjes';
const VOORAF = ['./', 'index.html', 'spelletjes.js', 'lib/three.min.js',
  ...['wraffies-dag', 'pijlenroute', 'treinbaan', 'bruggen', 'brokkenjacht'].flatMap(s => [s + '/', 'img/' + s + '.jpg'])];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(KAST).then(k => k.addAll(VOORAF))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(a => {
    if (a.ok || a.type === 'opaque') { const b = a.clone(); e.waitUntil(caches.open(KAST).then(k => k.put(e.request, b))); }
    return a;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(a => a || Response.error())));
});
