const CACHE = 'fitt-offline-v5';
const files = [
  './', './index.html', './manifest.webmanifest',
  ...['app.js','cut.js','fit.js','interface.css','interface.js','wardrobe-data.js','audio/tick.wav','audio/land.wav'].map(file => './'+file+'?v=fitt3'),
  ...Array.from({length:22}, (_,i) => './wardrobe/fitt-'+String(i+1).padStart(2,'0')+'.png'),
  './icons/fitt-apple.png', './icons/fitt-192.png', './icons/fitt-512.png',
  './fonts/big-shoulders-display-latin-wght-normal.woff2',
  './fonts/ibm-plex-mono-latin-400-normal.woff2',
  './fonts/ibm-plex-mono-latin-500-normal.woff2',
  './fonts/ibm-plex-mono-latin-600-normal.woff2',
  ...['CG-01','DN-01','EZ-01','EZ-02','HD-01','KN-01','KN-02','KN-03','LS-01','OS-01','PO-01','PO-02','SH-01','SH-02','TR-01','TR-02','TS-01','TS-02'].map(id => './img/' + id + '.webp')
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => (key.startsWith('hunting-tooth-offline-') || key.startsWith('fitt-offline-')) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
