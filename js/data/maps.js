/**
 * The Chrono-Tavern | All 5 Region Maps, Named Zones, Obstacles, Portals & Enemy Spawns
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.MAPS = {
    tavern: {
      id: 'tavern',
      ar: 'نُزل المسافرين عبر الزمن',
      en: 'The Chrono-Tavern',
      width: 960,
      height: 540,
      bg: '#2b1e16',
      floorAccent: '#3d2b1f',
      gridColor: 'rgba(251, 191, 36, 0.08)',
      ambientColor: 'rgba(217, 119, 6, 0.07)',
      safeZone: true,
      zones: [
        { ar: 'الاستقبال', en: 'Reception', x: 280, y: 150, w: 180, h: 90, color: '#4a3222' },
        { ar: 'الصالة الرئيسية', en: 'Main Hall', x: 350, y: 245, w: 260, h: 150, color: '#523724' },
        { ar: 'المطبخ', en: 'Kitchen', x: 90, y: 310, w: 210, h: 150, color: '#4b2a22' },
        { ar: 'ركن التاجر', en: 'Merchant Corner', x: 90, y: 110, w: 170, h: 150, color: '#462b38' },
        { ar: 'طاولة الخرائط', en: 'Map Table', x: 480, y: 115, w: 165, h: 105, color: '#2b3a4a' },
        { ar: 'غرفة آرثر', en: "Arthur's Room", x: 90, y: 50, w: 160, h: 52, color: '#3b291d' },
        { ar: 'مختبر نوفا', en: "Nova's Lab", x: 675, y: 110, w: 195, h: 165, color: '#1b3447' },
        { ar: 'غرفة العراف', en: "Seer's Room", x: 675, y: 310, w: 195, h: 150, color: '#2e2144' },
        { ar: 'القبو (3 أختام)', en: 'Basement (3 Seals)', x: 690, y: 468, w: 170, h: 48, color: '#1e1628', lockedUntilCh: 4 },
        { ar: 'الشرفة', en: 'Balcony', x: 380, y: 420, w: 200, h: 86, color: '#2f3542' }
      ],
      walls: [
        { x: 0, y: 0, w: 960, h: 40 },
        { x: 0, y: 508, w: 960, h: 32 },
        { x: 0, y: 0, w: 40, h: 540 },
        { x: 920, y: 0, w: 40, h: 540 },
        // Reception desk & central table
        { x: 310, y: 168, w: 110, h: 24 },
        { x: 445, y: 295, w: 72, h: 42 }
      ],
      portals: [
        { id: 'to_forest', toMap: 'forest', x: 480, y: 60, w: 76, h: 30, targetX: 110, targetY: 270, ar: 'الغابة المنسية', en: 'Forgotten Forest', reqChapter: 1 },
        { id: 'to_market', toMap: 'market', x: 890, y: 270, w: 30, h: 72, targetX: 110, targetY: 270, ar: 'السوق القديم', en: 'Old Market', reqChapter: 2 },
        { id: 'to_future', toMap: 'future', x: 70, y: 270, w: 30, h: 72, targetX: 110, targetY: 270, ar: 'أطلال المستقبل', en: 'Future Ruins', reqChapter: 3 },
        { id: 'to_rift', toMap: 'rift', x: 775, y: 478, w: 68, h: 28, targetX: 120, targetY: 270, ar: 'بوابة الصدع (القبو)', en: 'Rift Gate (Basement)', reqChapter: 4 }
      ],
      enemySpawns: []
    },

    forest: {
      id: 'forest',
      ar: 'الغابة المنسية',
      en: 'Forgotten Forest',
      width: 960,
      height: 540,
      bg: '#10241b',
      floorAccent: '#183629',
      gridColor: 'rgba(52, 211, 153, 0.08)',
      ambientColor: 'rgba(16, 185, 129, 0.07)',
      safeZone: false,
      zones: [
        { ar: 'المدخل الحجري', en: 'Stone Entrance', x: 65, y: 210, w: 170, h: 130, color: '#1f362c' },
        { ar: 'ممر الجذور', en: 'Root Path', x: 250, y: 205, w: 180, h: 140, color: '#1b3d2b' },
        { ar: 'بركة الهمس', en: 'Whispering Pool', x: 430, y: 95, w: 190, h: 130, color: '#133a44' },
        { ar: 'ساحة الحطّاب', en: "Woodcutter's Yard", x: 390, y: 340, w: 180, h: 140, color: '#2d3320' },
        { ar: 'المرصد المهجور', en: 'Abandoned Observatory', x: 645, y: 90, w: 180, h: 140, color: '#1d323a' },
        { ar: 'عرين حارس الجذر', en: 'Root Warden Lair', x: 690, y: 300, w: 205, h: 180, color: '#142c1f' }
      ],
      walls: [
        { x: 0, y: 0, w: 960, h: 40 },
        { x: 0, y: 500, w: 960, h: 40 },
        { x: 0, y: 0, w: 40, h: 540 },
        { x: 920, y: 0, w: 40, h: 540 },
        { x: 340, y: 120, w: 44, h: 90 },
        { x: 590, y: 260, w: 46, h: 90 }
      ],
      portals: [
        { id: 'back_tavern', toMap: 'tavern', x: 62, y: 270, w: 30, h: 72, targetX: 480, targetY: 115, ar: 'العودة إلى النُزل', en: 'Back to Tavern', reqChapter: 1 }
      ],
      enemySpawns: [
        { id: 'root_bug', x: 340, y: 260 },
        { id: 'root_bug', x: 400, y: 310 },
        { id: 'echo_wolf', x: 510, y: 170 },
        { id: 'echo_wolf', x: 540, y: 240 },
        { id: 'bark_guard', x: 640, y: 390 },
        { id: 'boss_root_warden', x: 800, y: 390 }
      ]
    },

    market: {
      id: 'market',
      ar: 'السوق القديم',
      en: 'Old Market',
      width: 960,
      height: 540,
      bg: '#241a10',
      floorAccent: '#362617',
      gridColor: 'rgba(245, 158, 11, 0.08)',
      ambientColor: 'rgba(217, 119, 6, 0.08)',
      safeZone: false,
      zones: [
        { ar: 'ساحة الميزان', en: 'Square of Scales', x: 85, y: 185, w: 230, h: 175, color: '#3b2b1a' },
        { ar: 'زقاق النحاس', en: 'Brass Alley', x: 650, y: 130, w: 220, h: 140, color: '#3d2a1c' },
        { ar: 'قصر السجلات', en: 'Hall of Records', x: 380, y: 80, w: 220, h: 130, color: '#33251f' },
        { ar: 'سوق الأعشاب', en: 'Herb Market', x: 520, y: 315, w: 190, h: 145, color: '#263420' },
        { ar: 'سطح البرج', en: 'Tower Roof', x: 165, y: 65, w: 160, h: 100, color: '#2b2b3a' },
        { ar: 'مخزن السنوات', en: 'Year Vault', x: 745, y: 315, w: 155, h: 155, color: '#422915' }
      ],
      walls: [
        { x: 0, y: 0, w: 960, h: 40 },
        { x: 0, y: 500, w: 960, h: 40 },
        { x: 0, y: 0, w: 40, h: 540 },
        { x: 920, y: 0, w: 40, h: 540 },
        { x: 330, y: 245, w: 90, h: 36 },
        { x: 615, y: 240, w: 40, h: 90 }
      ],
      portals: [
        { id: 'back_tavern', toMap: 'tavern', x: 62, y: 270, w: 30, h: 72, targetX: 830, targetY: 270, ar: 'العودة إلى النُزل', en: 'Back to Tavern', reqChapter: 1 }
      ],
      enemySpawns: [
        { id: 'shadow_thief', x: 680, y: 220 },
        { id: 'shadow_thief', x: 500, y: 290 },
        { id: 'contract_guard', x: 560, y: 170 },
        { id: 'year_watcher', x: 700, y: 390 },
        { id: 'boss_market_mayor', x: 825, y: 395 }
      ]
    },

    future: {
      id: 'future',
      ar: 'أطلال المستقبل',
      en: 'Future Ruins',
      width: 960,
      height: 540,
      bg: '#0c1826',
      floorAccent: '#13263d',
      gridColor: 'rgba(56, 189, 248, 0.09)',
      ambientColor: 'rgba(14, 165, 233, 0.07)',
      safeZone: false,
      zones: [
        { ar: 'محطة النقل', en: 'Transit Hub', x: 90, y: 190, w: 210, h: 165, color: '#132b42' },
        { ar: 'الحديقة الزجاجية', en: 'Glass Garden', x: 520, y: 100, w: 195, h: 145, color: '#14333d' },
        { ar: 'مجمع الطاقة', en: 'Power Complex', x: 325, y: 115, w: 170, h: 135, color: '#122940' },
        { ar: 'مركز الأوامر', en: 'Command Center', x: 330, y: 320, w: 210, h: 150, color: '#182442' },
        { ar: 'السطح المداري', en: 'Orbital Roof', x: 735, y: 95, w: 165, h: 160, color: '#1a2038' },
        { ar: 'الأرشيف البارد', en: 'Cold Archive', x: 645, y: 300, w: 245, h: 175, color: '#1a2248' }
      ],
      walls: [
        { x: 0, y: 0, w: 960, h: 40 },
        { x: 0, y: 500, w: 960, h: 40 },
        { x: 0, y: 0, w: 40, h: 540 },
        { x: 920, y: 0, w: 40, h: 540 },
        { x: 315, y: 268, w: 120, h: 28 },
        { x: 560, y: 270, w: 80, h: 28 }
      ],
      portals: [
        { id: 'back_tavern', toMap: 'tavern', x: 62, y: 270, w: 30, h: 72, targetX: 125, targetY: 270, ar: 'العودة إلى النُزل', en: 'Back to Tavern', reqChapter: 1 }
      ],
      enemySpawns: [
        { id: 'sentry_drone', x: 360, y: 230 },
        { id: 'sentry_drone', x: 460, y: 360 },
        { id: 'rogue_bot', x: 590, y: 390 },
        { id: 'command_turret', x: 775, y: 185 },
        { id: 'boss_protocol_warden', x: 815, y: 380 }
      ]
    },

    rift: {
      id: 'rift',
      ar: 'بوابة الصدع الزمني',
      en: 'Rift Gate',
      width: 960,
      height: 540,
      bg: '#160d26',
      floorAccent: '#25153f',
      gridColor: 'rgba(192, 132, 252, 0.1)',
      ambientColor: 'rgba(168, 85, 247, 0.08)',
      safeZone: false,
      zones: [
        { ar: 'الممر المتداخل', en: 'Overlapping Corridor', x: 80, y: 195, w: 205, h: 155, color: '#2b184a' },
        { ar: 'قاعة اللحظة', en: 'Hall of the Moment', x: 330, y: 120, w: 245, h: 295, color: '#331a52' },
        { ar: 'ذاكرة المدينة', en: 'Memory of the City', x: 605, y: 90, w: 235, h: 145, color: '#291a4a' },
        { ar: 'مركز الساعة', en: 'Clock Center', x: 620, y: 265, w: 275, h: 205, color: '#3d153d' }
      ],
      walls: [
        { x: 0, y: 0, w: 960, h: 40 },
        { x: 0, y: 500, w: 960, h: 40 },
        { x: 0, y: 0, w: 40, h: 540 },
        { x: 920, y: 0, w: 40, h: 540 },
        { x: 295, y: 120, w: 26, h: 100 },
        { x: 295, y: 325, w: 26, h: 100 }
      ],
      portals: [
        { id: 'back_tavern', toMap: 'tavern', x: 62, y: 270, w: 30, h: 72, targetX: 775, targetY: 440, ar: 'العودة إلى النُزل', en: 'Back to Tavern', reqChapter: 1 }
      ],
      enemySpawns: [
        { id: 'traveler_echo', x: 380, y: 320 },
        { id: 'council_phantom', x: 520, y: 250 },
        { id: 'moment_keeper', x: 675, y: 175 },
        { id: 'boss_first_echo', x: 785, y: 370 }
      ]
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.MAPS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
