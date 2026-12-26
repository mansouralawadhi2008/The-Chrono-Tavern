/**
 * The Chrono-Tavern | Materials, Consumables, 10 Relics & 8 Tavern Upgrades
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.MATERIALS = [
    { id: 'root_wood', ar: 'خشب الجذر', en: 'Root Wood', icon: '🪵', region: 'forest' },
    { id: 'market_brass', ar: 'نحاس السوق', en: 'Market Brass', icon: '🪙', region: 'market' },
    { id: 'energy_core', ar: 'نواة الطاقة', en: 'Energy Core', icon: '🔋', region: 'future' },
    { id: 'echo_dust', ar: 'غبار الصدى', en: 'Echo Dust', icon: '✨', region: 'rift' }
  ];

  CT.DATA.CONSUMABLES = [
    {
      id: 'potion_tea', ar: 'شاي رفق الدافئ', en: "Rifq's Warm Tea", icon: '🍵',
      costShards: 15, effect: 'heal', value: 45,
      descAr: 'يستعيد 45 من الصحة فوراً.', descEn: 'Restores 45 HP immediately.'
    },
    {
      id: 'potion_amber', ar: 'جرعة العنبر الزمني', en: 'Chrono Amber Tonic', icon: '🧪',
      costShards: 22, effect: 'pulse', value: 60,
      descAr: 'يعيد 60 من نبض الزمن.', descEn: 'Restores 60 Time Pulse.'
    },
    {
      id: 'elixir_echo', ar: 'إكسير الذاكرة النقية', en: 'Pure Memory Elixir', icon: '🔮',
      costShards: 38, effect: 'both', value: 55,
      descAr: 'يستعيد الصحة والنبض معاً.', descEn: 'Restores both HP and Time Pulse.'
    }
  ];

  // 10 Canonical Relics
  CT.DATA.RELICS = [
    { id: 'arthur_gear', ar: 'ترس آرثر المشقوق', en: "Arthur's Cracked Gear", icon: '⚙️', descAr: 'شاهد صامت على ليلة الصدع الأولى.', descEn: 'A silent witness to the first rift night.' },
    { id: 'elyara_page', ar: 'ورقة إليارا', en: "Elyara's Page", icon: '📜', descAr: 'اعتراف مكتوب بخط مرتجف عن سبب تجميد اللحظة.', descEn: 'A confession in trembling ink on freezing the moment.' },
    { id: 'market_bell', ar: 'جرس السوق', en: 'Market Bell', icon: '🔔', descAr: 'يُقرع عند توقيع الوعود الصادقة.', descEn: 'Rung whenever an honest promise is sealed.' },
    { id: 'ilen_seed_relic', ar: 'بذرة إيلين', en: "Ilen's Seed", icon: '🌱', descAr: 'تنمو في الزمانين معاً دون أن تذبل.', descEn: 'Grows in two eras at once without wilting.' },
    { id: 'observatory_key', ar: 'مفتاح المرصد', en: 'Observatory Key', icon: '🗝️', descAr: 'يفتح باب النجوم العالقة في الغابة المنسية.', descEn: 'Opens the door to the stars trapped in the forest.' },
    { id: 'audio_tape', ar: 'شريط صوت', en: 'Audio Tape', icon: '📼', descAr: 'تسجيل مفقود من الأرشيف البارد بصوت إليارا.', descEn: 'A lost Cold Archive recording of Elyara’s voice.' },
    { id: 'mira_list', ar: 'قائمة ميرا', en: "Mira's List", icon: '📋', descAr: 'أسماء ضيوف دفعوا بذكرياتهم بدل الشظايا.', descEn: 'Names of guests who paid with memories instead of shards.' },
    { id: 'council_seal', ar: 'ختم المجلس', en: 'Council Seal', icon: '💮', descAr: 'أحد أختام فتح قبو النُزل.', descEn: 'One of the seals unlocking the Tavern basement.' },
    { id: 'nibras_quill', ar: 'ريشة نبراس', en: "Nibras's Quill", icon: '🪶', descAr: 'ريشة لا يجف حبرها، توثق الحقيقة كما حدثت.', descEn: 'A quill that never dries, recording truth as it occurred.' },
    { id: 'pool_glass', ar: 'زجاج البركة', en: 'Pool Glass', icon: '💎', descAr: 'يعكس احتمالات لم يعشها المسافرون بعد.', descEn: 'Reflects possibilities travelers have not lived yet.' }
  ];

  // 8 Tavern Upgrades
  CT.DATA.TAVERN_UPGRADES = [
    {
      id: 'hall', ar: 'ترميم الصالة', en: 'Restore Main Hall', costShards: 35, mat: 'root_wood', matCost: 2,
      bonusAr: '+15 صحة قصوى، دفء أكبر في الصالة.', bonusEn: '+15 Max HP, warmer hall ambiance.'
    },
    {
      id: 'kitchen', ar: 'توسعة المطبخ', en: 'Expand Kitchen', costShards: 40, mat: 'root_wood', matCost: 2,
      bonusAr: 'شاي رفق يعيد صحة إضافية ومكافأة شاي.', bonusEn: 'Stronger Tea healing + bonus tea stock.'
    },
    {
      id: 'map_table', ar: 'طاولة الخرائط', en: 'Upgrade Map Table', costShards: 45, mat: 'market_brass', matCost: 2,
      bonusAr: 'تكشف حالة استقرار المناطق بوضوح أكبر.', bonusEn: 'Reveals clearer regional stability details.'
    },
    {
      id: 'arthur_room', ar: 'غرفة آرثر', en: "Arthur's Room", costShards: 50, mat: 'root_wood', matCost: 3,
      bonusAr: '+6 ضرر للهجوم الأساسي.', bonusEn: '+6 Base Attack Damage.'
    },
    {
      id: 'nova_lab', ar: 'مختبر نوفا', en: "Nova's Lab", costShards: 60, mat: 'energy_core', matCost: 2,
      bonusAr: '+25 نبض زمن أقصى وتسريع التجدد.', bonusEn: '+25 Max Time Pulse & faster regen.'
    },
    {
      id: 'seer_archive', ar: 'أرشيف العراف', en: "Seer's Archive", costShards: 55, mat: 'market_brass', matCost: 2,
      bonusAr: 'يعزز نقاط التوازن والوضوح في الذاكرة.', bonusEn: 'Boosts Balance alignment and archive clarity.'
    },
    {
      id: 'balcony', ar: 'الشرفة', en: 'Open Balcony', costShards: 50, mat: 'energy_core', matCost: 1,
      bonusAr: '+20 صحة قصوى وتأمّل مريح.', bonusEn: '+20 Max HP and peaceful overlook.'
    },
    {
      id: 'basement', ar: 'القبو', en: 'Restore Basement', costShards: 80, mat: 'echo_dust', matCost: 2,
      bonusAr: 'يفتح أسرار مجلس الساعات داخل النُزل.', bonusEn: 'Unlocks Council of Hours secrets beneath the Tavern.'
    }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      MATERIALS: CT.DATA.MATERIALS,
      CONSUMABLES: CT.DATA.CONSUMABLES,
      RELICS: CT.DATA.RELICS,
      TAVERN_UPGRADES: CT.DATA.TAVERN_UPGRADES
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
