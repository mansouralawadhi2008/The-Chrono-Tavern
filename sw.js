const CACHE_NAME = 'chrono-tavern-v3.5.0';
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
  './assets/voices/D_ARTHUR_C1_INTRO_001.mp3',
  './assets/voices/D_ARTHUR_C2_MEM_002.mp3',
  './assets/voices/D_DAL_C3_DRN_001.mp3',
  './assets/voices/D_ECHO_C5_CORE_001.mp3',
  './assets/voices/D_ELYARA_C4_HALL_001.mp3',
  './assets/voices/D_FAHR_C2_REG_001.mp3',
  './assets/voices/D_ILEN_C2_SEED_001.mp3',
  './assets/voices/D_KIAN_C2_MKT_001.mp3',
  './assets/voices/D_LIAN_C1_OBS_001.mp3',
  './assets/voices/D_MASKED_C2_SPY_001.mp3',
  './assets/voices/D_MAZEN_C2_COUR_001.mp3',
  './assets/voices/D_MIRA_C1_SHOP_001.mp3',
  './assets/voices/D_NIBRAS_C3_GAR_001.mp3',
  './assets/voices/D_NOVA_C1_LAB_001.mp3',
  './assets/voices/D_NOVA_C2_MEM_002.mp3',
  './assets/voices/D_RIFQ_C1_TEA_001.mp3',
  './assets/voices/D_RUBA_C3_ARC_001.mp3',
  './assets/voices/D_SALEM_C1_YARD_001.mp3',
  './assets/voices/D_SEER_C1_ARCH_001.mp3',
  './assets/voices/D_SEER_C2_MEM_002.mp3',
  './assets/voices/D_SUHA_C1_HALL_001.mp3',
  './assets/voices/D_YAMEN_C1_FOREST_001.mp3',
  './assets/voices/D_YAMEN_C2_MEM_002.mp3',
  './assets/voices/D_YARA_C3_HUB_001.mp3',
  './assets/voices/PACK_000.mp3',
  './assets/voices/PACK_001.mp3',
  './assets/voices/PACK_002.mp3',
  './assets/voices/PACK_003.mp3',
  './assets/voices/PACK_004.mp3',
  './assets/voices/PACK_005.mp3',
  './assets/voices/PACK_006.mp3',
  './assets/voices/PACK_007.mp3',
  './assets/voices/PACK_008.mp3',
  './assets/voices/PACK_009.mp3',
  './assets/voices/PACK_010.mp3',
  './assets/voices/PACK_011.mp3',
  './assets/voices/PACK_012.mp3',
  './assets/voices/PACK_013.mp3',
  './assets/voices/PACK_014.mp3',
  './assets/voices/PACK_015.mp3',
  './assets/voices/PACK_016.mp3',
  './assets/voices/PACK_017.mp3',
  './assets/voices/PACK_018.mp3',
  './assets/voices/PACK_019.mp3',
  './assets/voices/PACK_020.mp3',
  './assets/voices/PACK_021.mp3',
  './assets/voices/PACK_022.mp3',
  './assets/voices/PACK_023.mp3',
  './assets/voices/PACK_024.mp3',
  './assets/voices/PACK_025.mp3',
  './assets/voices/PACK_026.mp3',
  './assets/voices/PACK_027.mp3',
  './assets/voices/PACK_028.mp3',
  './assets/voices/PACK_029.mp3',
  './assets/voices/PACK_030.mp3',
  './assets/voices/PACK_031.mp3',
  './assets/voices/PACK_032.mp3',
  './assets/voices/PACK_033.mp3',
  './assets/voices/PACK_034.mp3',
  './assets/voices/PACK_035.mp3',
  './assets/voices/PACK_036.mp3',
  './assets/voices/PACK_037.mp3',
  './assets/voices/PACK_038.mp3',
  './assets/voices/PACK_039.mp3',
  './assets/voices/PACK_040.mp3',
  './assets/voices/PACK_041.mp3',
  './assets/voices/PACK_042.mp3',
  './assets/voices/PACK_043.mp3',
  './assets/voices/PACK_044.mp3',
  './assets/voices/PACK_045.mp3',
  './assets/voices/PACK_046.mp3',
  './assets/voices/PACK_047.mp3',
  './assets/voices/PACK_048.mp3',
  './assets/voices/PACK_049.mp3',
  './assets/voices/PACK_050.mp3',
  './assets/voices/PACK_051.mp3',
  './assets/voices/PACK_052.mp3',
  './assets/voices/PACK_053.mp3',
  './assets/voices/PACK_054.mp3',
  './assets/voices/PACK_055.mp3',
  './assets/voices/PACK_056.mp3',
  './assets/voices/PACK_057.mp3',
  './assets/voices/PACK_058.mp3',
  './assets/voices/PACK_059.mp3',
  './assets/voices/PACK_060.mp3',
  './assets/voices/PACK_061.mp3',
  './assets/voices/PACK_062.mp3',
  './assets/voices/PACK_063.mp3',
  './assets/voices/PACK_064.mp3',
  './assets/voices/PACK_065.mp3',
  './assets/voices/PACK_066.mp3',
  './assets/voices/PACK_067.mp3',
  './assets/voices/PACK_068.mp3',
  './assets/voices/PACK_069.mp3',
  './assets/voices/PACK_070.mp3',
  './assets/voices/PACK_071.mp3',
  './assets/voices/PACK_072.mp3',
  './assets/voices/PACK_073.mp3',
  './assets/voices/PACK_074.mp3',
  './assets/voices/PACK_075.mp3',
  './assets/voices/PACK_076.mp3',
  './assets/voices/PACK_077.mp3',
  './assets/voices/PACK_078.mp3',
  './assets/voices/PACK_079.mp3',
  './assets/voices/S001_L0.mp3',
  './assets/voices/S001_L1.mp3',
  './assets/voices/S001_L2.mp3',
  './assets/voices/S001_L3.mp3',
  './assets/voices/S002_L0.mp3',
  './assets/voices/S002_L1.mp3',
  './assets/voices/S003_L0.mp3',
  './assets/voices/S003_L1.mp3',
  './assets/voices/S004_L0.mp3',
  './assets/voices/S005_L0.mp3',
  './assets/voices/S006_L0.mp3',
  './assets/voices/S007_L0.mp3',
  './assets/voices/S008_L0.mp3',
  './assets/voices/S009_L0.mp3',
  './assets/voices/S010_L0.mp3',
  './assets/voices/S011_L0.mp3',
  './assets/voices/S011_L1.mp3',
  './assets/voices/S012_L0.mp3',








































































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
  './js/data/postEnding.js',
  './js/data/moods.js',
  './js/data/characterStates.js',
  './js/data/companionLines.js',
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
