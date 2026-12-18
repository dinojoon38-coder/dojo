// 일본어 도장: 오프라인 저장. 내 파일은 네트워크 먼저(업데이트가 바로 오도록), 안 되면 저장본.
const V = 'nihongo-dojo-v1';
const CORE = ['./', './index.html', './play/', './play/index.html', './play/words.js', './play/examples.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(req, c)); } return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || caches.match(new URL('./play/', self.registration.scope).href)))
  );
});
