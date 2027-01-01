// Blessings Hub — service worker: menyimpan tampilan supaya cepat dibuka, dan menampilkan notifikasi
// dari server walau aplikasi sedang ditutup.
importScripts('config.js');
const API = (self.BH_CONFIG || {}).API_URL || '';
const CACHE = 'blessings-hub-v142';
const FILES = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'logo-gpia.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'icon-maskable-512.png', 'langit-kartu.jpg', 'langit-tegak.jpg', 'syukur.html', 'ayat-emas.js', 'lib/mp4.js', 'huruf/cormorant-angka-600-normal.woff2', 'huruf/cormorant-angka-700-normal.woff2', 'huruf/cormorant-angka-500-italic.woff2'];
// Hanya untuk laptop yang membuka Blessings Screen, supaya HP jemaat tidak ikut mengunduhnya
const LAYAR = ['layar.html', 'lib/qrcode.js', 'lib/pdf.min.js', 'lib/pdf.worker.min.js', 'langit.html', 'langit-lebar.jpg', 'layar-gaya.css', 'layar-gaya.js', 'layar-gerak.js', 'layar-impor.js', 'layar-alkitab.js', 'layar-buku.js', 'layar-3d.js', 'layar-live.js', 'logo-screen.svg', 'layar-gerak.css', 'layar-ruang.css', 'huruf/montserrat-latin-800-normal.woff2', 'huruf/montserrat-latin-900-normal.woff2', 'huruf/anton-latin-400-normal.woff2', 'huruf/playfair-display-latin-700-normal.woff2', 'huruf/playfair-display-latin-600-italic.woff2', 'huruf/titan-one-latin-400-normal.woff2', 'huruf/kaushan-script-latin-400-normal.woff2'];
const simpanLayar = c => Promise.allSettled(LAYAR.map(f => c.add(f)));
self.addEventListener('message', e => { if (e.data && e.data.layar) e.waitUntil(caches.open(CACHE).then(simpanLayar)); });
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).then(() => caches.match('layar.html').then(ada => ada && simpanLayar(c)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'bh-meta').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/video\/[^/]+\.mp4$/i.test(u.pathname)) return; // video diputar langsung dari server, tidak disimpan di HP
  e.respondWith((async () => {
    const simpanan = () => caches.match(e.request, { ignoreSearch: true });
    const jaringan = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok && r.status !== 206) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)).catch(() => {}); } return r; });
    jaringan.catch(() => {});
    // Sinyal ada tapi macet: setelah 4 detik pakai simpanan, jangan menunggu terus
    const lama = new Promise(ok => setTimeout(async () => { const s = await simpanan(); if (s) ok(s); }, 4000));
    try { const r = await Promise.race([jaringan, lama]); if (r.ok || r.type === 'opaqueredirect' || r.status === 304) return r; return r.status >= 500 ? (await simpanan()) || r : r; }
    catch (x) { return (await simpanan()) || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()); }
  })());
});

// Ada notifikasi dari server: ambil isinya, lalu tampilkan
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let list = [];
    try {
      const sub = await self.registration.pushManager.getSubscription();
      if (sub && API) { const r = await fetch(API + '?action=notif&ep=' + encodeURIComponent(sub.endpoint) + '&t=' + Date.now()); const j = await r.json(); list = j.pesan || []; }
    } catch (x) {}
    const meta = await caches.open('bh-meta'), lr = await meta.match('/last');
    const last = lr ? Number(await lr.text()) || 0 : 0;
    let baru = list.filter(m => m.t > last);
    if (!baru.length) baru = list.length ? [list[list.length - 1]] : [{ title: 'Blessings Hub', body: 'Ada kabar baru dari GPIA Blessings. Ketuk untuk membuka.', go: '', tag: 'bh' }];
    for (const m of baru.slice(-4)) {
      await self.registration.showNotification(m.title, { body: m.body, icon: 'icon-192.png', badge: 'icon-192.png', tag: m.tag || ('bh-' + m.t), renotify: true, data: { go: m.go || '' } });
    }
    if (list.length) await meta.put('/last', new Response(String(Math.max(last, ...list.map(m => m.t)))));
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    cs.forEach(c => c.postMessage({ refresh: true }));
  })());
});

// Notifikasi diketuk: buka aplikasi di halaman yang sesuai
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const go = (e.notification.data && e.notification.data.go) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => 'focus' in x);
    if (c) { if (go) c.postMessage({ go }); return c.focus(); }
    return self.clients.openWindow('./' + (go ? '#' + go : ''));
  }));
});
