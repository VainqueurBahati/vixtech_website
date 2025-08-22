
const CACHE = 'vixtech-cache-v1';
const ASSETS = [
  './',
  './index.html','./services.html','./boutique.html','./cart.html','./devis.html','./rendezvous.html','./about.html','./contact.html',
  './assets/styles/style.css',
  './scripts/main.js','./scripts/boutique.js','./scripts/devis.js','./scripts/rendezvous.js','./scripts/weather.js',
  './assets/images/hero_bg.svg','./assets/images/logo_vixtech.svg'
];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));
});
self.addEventListener('fetch', e=>{
  const url = new URL(e.request.url);
  if (ASSETS.includes(url.pathname.replace(location.origin,''))) {
    e.respondWith(caches.match(e.request).then(res=>res || fetch(e.request)));
  }
});
