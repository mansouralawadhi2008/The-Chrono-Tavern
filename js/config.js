/**
 * The Chrono-Tavern | نُزل المسافرين عبر الزمن
 * Central data-driven configuration & balanced parameters
 * (Resolves Design Bible conflict #3: numeric stats centralized here)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  CT.CONFIG = {
    VERSION: '3.5.0',
    SAVE_KEY: 'chrono_tavern_save_v1',
    BACKUP_KEY: 'chrono_tavern_save_backup_v1',
    MAX_SAVE_SLOTS: 3,

    // Canvas & world rendering
    TILE_SIZE: 48,
    VIEW_WIDTH: 960,
    VIEW_HEIGHT: 540,
    PLAYER_SPEED: 195,
    PLAYER_DASH_SPEED: 460,
    PLAYER_DASH_TIME: 0.16,
    PLAYER_DASH_COOLDOWN: 0.75,
    INTERACT_RADIUS: 68,

    // Combat balance
    BASE_PLAYER_HP: 100,
    BASE_PLAYER_PULSE: 100, // نبض الزمن (Summon resource)
    PULSE_REGEN_PER_SEC: 9,
    BASE_ATTACK_DMG: 18,
    BASE_ATTACK_COOLDOWN: 0.34,
    ATTACK_RANGE: 64,
    INVULN_TIME: 0.55,
    EQUIPPED_CARDS_MAX: 2,

    // Difficulty multipliers (Story / Balanced / Challenge)
    DIFFICULTY: {
      story: { id: 'story', enemyHp: 0.65, enemyDmg: 0.55, rewardMult: 1.15, pulseRegen: 1.35 },
      balanced: { id: 'balanced', enemyHp: 1.0, enemyDmg: 1.0, rewardMult: 1.0, pulseRegen: 1.0 },
      challenge: { id: 'challenge', enemyHp: 1.45, enemyDmg: 1.4, rewardMult: 1.25, pulseRegen: 0.85 }
    },

    // 7 World Laws (referenced in lore & notebook)
    WORLD_LAWS: [
      { id: 'anchor', ar: 'قانون المرساة', en: 'Law of the Anchor' },
      { id: 'trace', ar: 'قانون الأثر', en: 'Law of the Trace' },
      { id: 'cost', ar: 'قانون الثمن', en: 'Law of Cost' },
      { id: 'shards', ar: 'قانون الشظايا', en: 'Law of Shards' },
      { id: 'memory', ar: 'قانون الذاكرة', en: 'Law of Memory' },
      { id: 'sync', ar: 'قانون التزامن', en: 'Law of Sync' },
      { id: 'return', ar: 'قانون العودة', en: 'Law of Return' }
    ],

    // 7 Narrative relationship levels (no raw numbers exposed to player!)
    RELATION_LEVELS: [
      { id: 'stranger', ar: 'غريب', en: 'Stranger', color: '#94a3b8' },
      { id: 'acquainted', ar: 'معروف', en: 'Acquainted', color: '#60a5fa' },
      { id: 'trusted', ar: 'موثوق', en: 'Trusted', color: '#34d399' },
      { id: 'ally', ar: 'حليف', en: 'Ally', color: '#fbbf24' },
      { id: 'companion', ar: 'رفيق', en: 'Companion', color: '#f59e0b' },
      { id: 'hurt', ar: 'مجروح', en: 'Hurt', color: '#f87171' },
      { id: 'reconciled', ar: 'مُصالح', en: 'Reconciled', color: '#c084fc' }
    ],

    // 10 Narrative flags
    NARRATIVE_FLAGS: [
      { id: 'promise', ar: 'وعد', en: 'Promise' },
      { id: 'loyalty', ar: 'وفاء', en: 'Loyalty' },
      { id: 'betrayal', ar: 'خذلان', en: 'Betrayal' },
      { id: 'rescue', ar: 'إنقاذ', en: 'Rescue' },
      { id: 'clue', ar: 'دليل', en: 'Clue' },
      { id: 'reveal', ar: 'كشف', en: 'Reveal' },
      { id: 'monopoly', ar: 'احتكار', en: 'Monopoly' },
      { id: 'balance', ar: 'توازن', en: 'Balance' },
      { id: 'mercy', ar: 'رحمة', en: 'Mercy' },
      { id: 'sacrifice', ar: 'تضحية', en: 'Sacrifice' }
    ],

    // 5 Factions
    FACTIONS: [
      { id: 'roots', ar: 'أهل الجذور', en: 'Folk of the Roots' },
      { id: 'market', ar: 'رابطة السوق', en: 'Market Guild' },
      { id: 'city', ar: 'وحدات المدينة', en: 'City Units' },
      { id: 'tavern', ar: 'حراس النُزل', en: 'Tavern Keepers' },
      { id: 'council', ar: 'بقايا المجلس', en: 'Council Remnants' }
    ],

    // 5 Chapters
    CHAPTERS: [
      { id: 1, ar: 'الفصل الأول: ضيوف لا ينتمون إلى الليلة', en: 'Chapter 1: Guests Who Do Not Belong to the Night' },
      { id: 2, ar: 'الفصل الثاني: سوق الوعود', en: 'Chapter 2: The Market of Promises' },
      { id: 3, ar: 'الفصل الثالث: مدينة لم تصل إلى غدها', en: 'Chapter 3: A City That Never Reached Tomorrow' },
      { id: 4, ar: 'الفصل الرابع: ما تركه المجلس', en: 'Chapter 4: What the Council Left Behind' },
      { id: 5, ar: 'الفصل الخامس: الليلة التي تتكرر', en: 'Chapter 5: The Night That Repeats' }
    ],

    // 3 Endings
    ENDINGS: {
      balance: {
        id: 'balance',
        ar: 'نهاية التوازن — باب مفتوح',
        en: 'Balance Ending — An Open Door',
        descAr: 'اخترتَ أن تفتح الزمن بحذر، وتحفظ ذاكرة الناس دون أن تحبسهم في لحظة واحدة.',
        descEn: 'You opened time with care, preserving people’s memories without trapping them in a single moment.'
      },
      iron: {
        id: 'iron',
        ar: 'الإمبراطورية الحديدية — غد واحد',
        en: 'Iron Empire — One Tomorrow',
        descAr: 'أحكمتَ النظام الحديدي وفرضتَ مساراً واحداً للمستقبل، ثمنُه الحرية والاختلاف.',
        descEn: 'You enforced iron order and a single future path, paid for with freedom and divergence.'
      },
      magic: {
        id: 'magic',
        ar: 'العصر الذهبي السحري — حكاية لا تنتهي',
        en: 'Golden Arcane Age — An Endless Tale',
        descAr: 'حرّرتَ شظايا السحر والاحتمالات كلها، فغدا العالم حكاية حية لا تعرف السكون.',
        descEn: 'You unleashed every shard of magic and possibility, turning the world into a living, endless tale.'
      }
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.CONFIG;
  }
})(typeof window !== 'undefined' ? window : globalThis);
