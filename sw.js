/* Service worker : l'app doit démarrer en salle, sans réseau.
   Incrémenter CACHE à chaque mise en ligne (et APP_VERSION dans app/version.js). */

const CACHE = 'fonte-v1.1.0';

const SHELL = [
  './',
  'index.html',
  'manifest.json',

  'app/app.css',
  'app/main.js',
  'app/store.js',
  'app/db.js',
  'app/ui.js',
  'app/stats.js',
  'app/format.js',
  'app/version.js',
  'app/progression.js',
  'app/screens/home.js',
  'app/screens/session.js',
  'app/screens/history.js',
  'app/screens/progress.js',
  'app/screens/profile.js',
  'app/screens/workouts.js',
  'app/screens/programs.js',
  'app/screens/records.js',

  'ds/styles.css',
  'ds/tokens/fonts.css',
  'ds/tokens/colors.css',
  'ds/tokens/spacing.css',
  'ds/tokens/motion.css',
  'ds/tokens/elevation.css',
  'ds/tokens/typography.css',
  'ds/base/reset.css',
  'ds/base/layout.css',
  'ds/components/components.css',
  'ds/components/buttons/f-btn.css',
  'ds/components/buttons/f-fab.css',
  'ds/components/input/f-stepper.css',
  'ds/components/input/f-setrow.css',
  'ds/components/input/f-segmented.css',
  'ds/components/input/f-chip.css',
  'ds/components/input/f-sheet.css',
  'ds/components/content/f-card.css',
  'ds/components/content/f-stat.css',
  'ds/components/content/f-row.css',
  'ds/components/content/f-empty.css',
  'ds/components/content/f-skeleton.css',
  'ds/components/feedback/f-resttimer.css',
  'ds/components/feedback/f-progressring.css',
  'ds/components/feedback/f-toast.css',
  'ds/components/feedback/f-prbadge.css',
  'ds/components/structure/f-shell.css',
  'ds/components/structure/f-tabbar.css',
  'ds/components/structure/f-appbar.css',
  'ds/lib/icons.js',
  'ds/lib/haptics.js',

  'fonts/Archivo-latin.woff2',
  'fonts/InstrumentSans-latin.woff2',

  'assets/brand/favicon.svg',
  'assets/brand/icon-192.png',
  'assets/brand/icon-512.png',
  'assets/brand/icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  // Navigation : le réseau d'abord pour récupérer une mise à jour, le cache s'il est absent.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('index.html', copy));
          return res;
        })
        .catch(() => caches.match('index.html').then((r) => r || caches.match('./'))),
    );
    return;
  }

  // Ressources : le cache d'abord pour un démarrage instantané, rafraîchi en arrière-plan.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
