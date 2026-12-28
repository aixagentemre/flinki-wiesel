// Speichert Flinki auf dem Gerät, damit alles ohne Internet läuft.
// Bei jeder neuen Version die Nummer erhöhen, sonst sehen Kinder den alten Stand.
const VERSION = 'flinki-5';
const BILDER = `winken erklaeren denken jubeln wald
  apfel erdbeere eichel stern sonne mond haus ball fisch katze baum buch schluessel tomate ente zitrone
  igel hase eichhoernchen frosch kuh loewe pinguin elefant giraffe panda biene huhn eisbaer delfin krake vogel schmetterling maus
  gras fleisch bambus wurm blatt fliege blume pilz brot wasser eisbecher jacke
  muenzen schein gold spardose handy ring tausch arbeit mine bank
  ort-wald ort-bauernhof ort-savanne ort-meer ort-eis
  welt-savanne welt-meer welt-eis`.split(/\s+/);
const DATEIEN = ['./', 'index.html', 'style.css', 'app.js', 'spiele.js', 'aufgaben.js', 'wissen.js', 'sprachen.js', 'stimme.js', 'manifest.webmanifest', 'img/icon-192.png',
  'schrift/latin.woff2', 'schrift/latin-ext.woff2', 'schrift/arabic.woff2', ...BILDER.map(b => `img/${b}.webp`)];

const STIMMEN = ['fragen', 'woerter', 'tiere', 'geschichten-1', 'geschichten-2'].map(n => `stimme/de-${n}.mp3`);

// Fehlen die Aufnahmen, läuft das Spiel trotzdem: Dann liest die Stimme des Geräts
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN).then(() => c.addAll(STIMMEN).catch(() => {}))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('flinki-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
