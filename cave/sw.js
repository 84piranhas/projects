/* Ma cave : garde une copie de la page pour l'ouvrir sans réseau (au sous-sol).
   Réseau d'abord, copie locale s'il ne répond pas en 3 secondes. */
const CACHE = 'ma-cave-2', FILES = ['./', 'icon.svg', 'icon-32.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ma-cave-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;     // Supabase n'est jamais mis en cache
  const net = fetch(r, { cache: 'no-cache' });
  e.waitUntil(net.then(res => { if (!res.ok) return; const copy = res.clone(); return caches.open(CACHE).then(c => c.put(r, copy)); }).catch(() => {}));
  const local = () => caches.match(r, { ignoreSearch: true });
  e.respondWith(Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]).catch(async () => (await local()) || net));
});
