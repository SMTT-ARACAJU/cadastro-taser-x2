// Service worker · Cadastro TASER X2 — guarda só os arquivos do app (nunca dados do servidor).
const VERSAO = '4f97f3750a';
const CACHE = 'cadx-' + VERSAO;
const BASICO = ["./","index.html","styles.css?v=4f97f3750a","config.js","manifest.webmanifest","assets/app.js?v=4f97f3750a","assets/c-66FJJR4W.js","assets/c-6BOBXHGF.js","assets/c-6SXDXBCW.js","assets/c-7GNGFUYR.js","assets/c-DLMFWG5R.js","assets/c-E2RFIR77.js","assets/c-E7WFYTUG.js","assets/c-LP7CHXR2.js","assets/c-RLBEWEIR.js","assets/c-V6RUWAXG.js","assets/c-XIA4ISSD.js","fonts/anton-400.woff2","fonts/inter-400.woff2","fonts/inter-600.woff2","fonts/inter-700.woff2","fonts/inter-800.woff2","img/capa-cadastro.webp","img/icone-180.png","img/icone-192.png","img/icone-512.png","img/icone-maskable-512.png","img/logo-smtt.png"];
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
    if (res.ok && (u.pathname.includes('/vendor/') || u.pathname.includes('/assets/') || u.pathname.includes('/fonts/') || u.pathname.includes('/img/'))) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); }
    return res;
  })));
});
