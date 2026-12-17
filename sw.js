// Service worker · Cadastro TASER X2 — guarda só os arquivos do app (nunca dados do servidor).
const VERSAO = '35d6346072';
const CACHE = 'cadx-' + VERSAO;
const BASICO = ["./","index.html","styles.css?v=35d6346072","config.js","manifest.webmanifest","app.js?v=35d6346072","anton-400.woff2","c-2XNW7XIA.js","c-66FJJR4W.js","c-6BOBXHGF.js","c-6SXDXBCW.js","c-7GNGFUYR.js","c-AFNQ6TXV.js","c-DLMFWG5R.js","c-IFZSJVCV.js","c-LP7CHXR2.js","c-RLBEWEIR.js","c-XUWHHPVC.js","capa-cadastro.webp","icone-180.png","icone-192.png","icone-512.png","icone-maskable-512.png","inter-400.woff2","inter-600.woff2","inter-700.woff2","inter-800.woff2","logo-smtt.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASICO)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cadx-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // Firebase e outros: direto na rede
  const fresco = r.mode === 'navigate' || u.pathname.endsWith('/config.js') || u.pathname.endsWith('/index.html');
  if (fresco) {
    // página e configuração: rede primeiro (pega atualizações), cópia guardada se estiver sem internet
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok && /\.(js|wasm|gz|woff2|png|webp|jpg)$/.test(u.pathname)) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); }
    return res;
  })));
});
