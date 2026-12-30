/* sw.js: sparar hela spelet i mobilen, så att det startar direkt och går att spela utan nät.
 * Varje publicering får ett eget VERSION (se .github/workflows/pages.yml). Den nya versionen hämtas i bakgrunden
 * och tar över nästa gång spelet öppnas, aldrig mitt i en match. test.mjs kontrollerar att FILER är komplett. */
const VERSION = 'utveckling';
const NAMN = 'passa-blicken-', LADA = NAMN + VERSION;
const FILER = [
  './',
  'manifest.webmanifest',
  'ikoner/ikon-192.png',
  'ikoner/ikon-512.png',
  'ikoner/ikon-180.png',
  'ikoner/ikon-enfargad.png',
  'bana.js',
  'gester.js',
  'kort-bank.js',
  'kort.js',
  'motor/engine.js',
  'motor/karna/arm.js',
  'motor/karna/figur.js',
  'motor/karna/hand.js',
  'motor/karna/kedja.js',
  'motor/karna/kompilera.js',
  'motor/karna/matte.js',
  'motor/karna/rorelse.js',
  'motor/karna/spar.js',
  'motor/karna/tidslinje.js',
  'motor/karna/tvahand.js',
  'motor/personer.js',
  'motor/rita/grund.js',
  'motor/rita/hand.js',
  'motor/rita/har.js',
  'motor/rita/huvud.js',
  'motor/rita/kropp.js',
  'motor/rita/mun.js',
  'motor/rita/three.js',
  'motor/utseende.js',
  'motor/vendor/three.module.min.js',
  'roller.js',
  'scen3d.js',
  'scener-karlek.js',
  'scener-missar.js',
  'scener.js',
  'spel.js',
  'typsnitt/onest-latin.woff2',
];

self.addEventListener('install', (e) => e.waitUntil(
  caches.open(LADA).then((l) => l.addAll(FILER.map((f) => new Request(f, { cache: 'reload' }))))));

// Andra appar på samma adress (github.io) har egna lådor. Bara spelets egna gamla lådor tas bort.
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((n) => Promise.all(n.filter((x) => x.startsWith(NAMN) && x !== LADA).map((x) => caches.delete(x))))
  .then(() => self.clients.claim())));

self.addEventListener('message', (e) => { if (e.data === 'ta-over') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const adress = e.request.url.replace(/index\.html(?=$|[?#])/, '');
  e.respondWith(caches.open(LADA).then((l) => l.match(adress, { ignoreSearch: true })).then((svar) => svar || fetch(e.request)));
});
