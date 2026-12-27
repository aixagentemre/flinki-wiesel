// Speichert Flinki auf dem Gerät, damit alles ohne Internet läuft.
// Bei jeder neuen Version die Nummer erhöhen, sonst sehen Kinder den alten Stand.
const VERSION = 'flinki-1';
const BILDER = 'winken erklaeren denken jubeln wald apfel erdbeere eichel stern sonne mond haus ball fisch katze baum buch schluessel tomate ente zitrone'.split(' ');
const DATEIEN = ['./', 'index.html', 'style.css', 'app.js', 'aufgaben.js', 'sprachen.js', 'manifest.webmanifest', 'img/icon-192.png',
  'schrift/latin.woff2', 'schrift/latin-ext.woff2', 'schrift/arabic.woff2', ...BILDER.map(b => `img/${b}.webp`)];

self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('flinki-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
