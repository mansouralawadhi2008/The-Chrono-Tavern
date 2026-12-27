const CACHE_NAME = 'chrono-tavern-v1.9.0';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './css/style.css',
  './css/mobile.css',
  './js/config.js',
  './js/main.js',
  './js/core/i18n.js',
  './js/core/state.js',
  './js/core/save.js',
  './js/data/characters.js',
  './js/data/cards.js',
  './js/data/items.js',
  './js/data/enemies.js',
  './js/data/quests.js',
  './js/data/letters.js',
  './js/data/dialogues.js',
  './js/data/dialoguePacks.js',
  './js/data/cutscenes.js',
  './js/data/maps.js',
  './js/data/tavernProps.js',
  './js/systems/audio.js',
  './js/systems/input.js',
  './js/systems/mapRenderer.js',
  './js/systems/npcAI.js',
  './js/systems/dialogue.js',
  './js/systems/quest.js',
  './js/systems/combat.js',
  './js/systems/cutscene.js',
  './js/systems/ui.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
