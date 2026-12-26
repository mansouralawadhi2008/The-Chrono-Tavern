/**
 * The Chrono-Tavern | All 20 Canonical Characters (ASCII IDs + Arabic/English labels)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.CHARACTERS = [
    {
      id: 'ARTHUR', ar: 'آرثر', en: 'Arthur',
      roleAr: 'حارس النُزل الأول', roleEn: 'First Keeper',
      faction: 'tavern', homeMap: 'tavern', color: '#d97706', accent: '#fef3c7',
      x: 340, y: 210,
      bioAr: 'صاحب النُزل، يحمل ترساً مشقوقاً يذكّره بليلة الصدع الأولى.',
      bioEn: 'Keeper of the Tavern, carrying a cracked gear from the first rift night.',
      routine: [{ phase: 'morning', zone: 'الاستقبال', x: 340, y: 210 }, { phase: 'night', zone: 'الصالة', x: 460, y: 270 }]
    },
    {
      id: 'NOVA', ar: 'نوفا', en: 'Nova',
      roleAr: 'مهندسة الزمن', roleEn: 'Chrono Engineer',
      faction: 'city', homeMap: 'tavern', color: '#0ea5e9', accent: '#e0f2fe',
      x: 780, y: 210,
      bioAr: 'خبيرة أجهزة الاستقرار وبطاقات الاستدعاء في مختبرها بالنُزل.',
      bioEn: 'Expert in stabilizers and summon cards in her Tavern lab.',
      routine: [{ phase: 'morning', zone: 'مختبر نوفا', x: 780, y: 210 }, { phase: 'night', zone: 'طاولة الخرائط', x: 560, y: 170 }]
    },
    {
      id: 'SEER', ar: 'سليم (العراف)', en: 'Salim (The Seer)',
      roleAr: 'حافظ الأرشيف والذكريات', roleEn: 'Archivist of Echoes',
      faction: 'council', homeMap: 'tavern', color: '#8b5cf6', accent: '#ede9fe',
      x: 770, y: 400,
      bioAr: 'يقرأ ما بين سطور السجلات القديمة، ويحذّر من أثمان النسيان.',
      bioEn: 'Reads between lines of ancient records, warning of the cost of forgetting.',
      routine: [{ phase: 'morning', zone: 'غرفة العراف', x: 770, y: 400 }, { phase: 'night', zone: 'الشرفة', x: 480, y: 450 }]
    },
    {
      id: 'RIFQ', ar: 'رفق', en: 'Rifq',
      roleAr: 'الطاهي وحارس الدفء', roleEn: 'Cook & Hearth Keeper',
      faction: 'tavern', homeMap: 'tavern', color: '#ef4444', accent: '#fee2e2',
      x: 200, y: 390,
      bioAr: 'يعدّ شاي الزمن الدافئ ويسمع حكايات الضيوف قبل أن يقولوا أسماءهم.',
      bioEn: 'Brews warm Time Tea and listens to guests before they give their names.',
      routine: [{ phase: 'morning', zone: 'المطبخ', x: 200, y: 390 }, { phase: 'night', zone: 'الصالة', x: 380, y: 300 }]
    },
    {
      id: 'MIRA', ar: 'ميرا', en: 'Mira',
      roleAr: 'تاجرة الذاكرة', roleEn: 'Memory Merchant',
      faction: 'market', homeMap: 'tavern', color: '#ec4899', accent: '#fce7f3',
      x: 190, y: 190,
      bioAr: 'تدير ركن التاجر وتقايض المواد والشظايا وتذاكر الذكرى.',
      bioEn: 'Runs the merchant corner, trading materials, shards, and memory tickets.',
      routine: [{ phase: 'morning', zone: 'ركن التاجر', x: 190, y: 190 }]
    },
    {
      id: 'YAMEN', ar: 'يامن', en: 'Yamen',
      roleAr: 'مرشد الغابة المنسية', roleEn: 'Forest Guide',
      faction: 'roots', homeMap: 'forest', color: '#10b981', accent: '#d1fae5',
      x: 250, y: 310,
      bioAr: 'يعرف دروب الجذور وأسرار بركة الهمس.',
      bioEn: 'Knows the root paths and secrets of the Whispering Pool.',
      routine: [{ phase: 'morning', zone: 'المدخل الحجري', x: 250, y: 310 }]
    },
    {
      id: 'LIAN', ar: 'ليان', en: 'Lian',
      roleAr: 'حارسة المرصد', roleEn: 'Observatory Keeper',
      faction: 'roots', homeMap: 'forest', color: '#14b8a6', accent: '#ccfbf1',
      x: 690, y: 180,
      bioAr: 'تراقب النجوم العالقة بين زمنين من فوق المرصد المهجور.',
      bioEn: 'Watches stars trapped between two eras from the abandoned observatory.',
      routine: [{ phase: 'morning', zone: 'المرصد المهجور', x: 690, y: 180 }]
    },
    {
      id: 'SALEM', ar: 'سالم', en: 'Salem',
      roleAr: 'الحطّاب والحدّاد', roleEn: 'Woodcutter & Smith',
      faction: 'roots', homeMap: 'forest', color: '#a16207', accent: '#fef3c7',
      x: 470, y: 400,
      bioAr: 'يصلح الفؤوس والدروع بخشب الجذر الصلب ومطرقته الموروثة.',
      bioEn: 'Repairs gear with sturdy root wood and his heirloom hammer.',
      routine: [{ phase: 'morning', zone: 'ساحة الحطّاب', x: 470, y: 400 }]
    },
    {
      id: 'KIAN', ar: 'كيان', en: 'Kian',
      roleAr: 'سمسار السوق القديم', roleEn: 'Old Market Broker',
      faction: 'market', homeMap: 'market', color: '#f59e0b', accent: '#fef3c7',
      x: 300, y: 260,
      bioAr: 'يشتري الوعود المؤجلة ويبيع مفاتيح الأزقة المخفية.',
      bioEn: 'Buys deferred promises and sells keys to hidden alleys.',
      routine: [{ phase: 'morning', zone: 'ساحة الميزان', x: 300, y: 260 }]
    },
    {
      id: 'ILEN', ar: 'إيلين', en: 'Ilen',
      roleAr: 'بائعة الأعشاب الزمنية', roleEn: 'Chrono Herbalist',
      faction: 'roots', homeMap: 'market', color: '#22c55e', accent: '#dcfce7',
      x: 610, y: 370,
      bioAr: 'تحفظ بذرة نادرة تنبت في الزمانين معاً.',
      bioEn: 'Guards a rare seed that blooms in both eras at once.',
      routine: [{ phase: 'morning', zone: 'سوق الأعشاب', x: 610, y: 370 }]
    },
    {
      id: 'MASKED', ar: 'المقنّع', en: 'The Masked One',
      roleAr: 'جاسوس الظلال', roleEn: 'Shadow Spy',
      faction: 'market', homeMap: 'market', color: '#475569', accent: '#e2e8f0',
      x: 740, y: 200,
      bioAr: 'لا يكشف وجهه، لكنه يعرف من يسرق السنوات من مخزن السوق.',
      bioEn: 'Never reveals his face, yet knows who steals years from the market vault.',
      routine: [{ phase: 'morning', zone: 'زقاق النحاس', x: 740, y: 200 }]
    },
    {
      id: 'FAHR', ar: 'فهر', en: 'Fahr',
      roleAr: 'كاتب السجلات', roleEn: 'Clerk of Ledgers',
      faction: 'market', homeMap: 'market', color: '#b45309', accent: '#fde68a',
      x: 490, y: 165,
      bioAr: 'يوثق كل وعدٍ وكسرِ عهدٍ في قصر السجلات.',
      bioEn: 'Documents every promise and broken oath in the Hall of Records.',
      routine: [{ phase: 'morning', zone: 'قصر السجلات', x: 490, y: 165 }]
    },
    {
      id: 'YARA', ar: 'يارا', en: 'Yara',
      roleAr: 'قائدة صيانة المدينة', roleEn: 'City Maintenance Lead',
      faction: 'city', homeMap: 'future', color: '#06b6d4', accent: '#cffafe',
      x: 270, y: 280,
      bioAr: 'تحاول إنقاذ محطة النقل قبل أن تتوقف الساعة المركزية.',
      bioEn: 'Tries to save the transit hub before the central clock halts.',
      routine: [{ phase: 'morning', zone: 'محطة النقل', x: 270, y: 280 }]
    },
    {
      id: 'NIBRAS', ar: 'نبراس', en: 'Nibras',
      roleAr: 'باحثة الحديقة الزجاجية', roleEn: 'Glass Garden Researcher',
      faction: 'city', homeMap: 'future', color: '#38bdf8', accent: '#e0f2fe',
      x: 610, y: 210,
      bioAr: 'تكتب مذكراتها بريشة لا يجف حبرها في الأرشيف البارد.',
      bioEn: 'Writes notes with a quill whose ink never dries in the Cold Archive.',
      routine: [{ phase: 'morning', zone: 'الحديقة الزجاجية', x: 610, y: 210 }]
    },
    {
      id: 'ELYARA', ar: 'إليارا', en: 'Elyara',
      roleAr: 'زعيمة مجلس الساعات السابقة', roleEn: 'Former Head of Council of Hours',
      faction: 'council', homeMap: 'rift', color: '#a855f7', accent: '#f3e8ff',
      x: 490, y: 200,
      bioAr: 'جمّدت لحظة واحدة لتنقذ ابنتها ومدينتها... فنشأ الصدع.',
      bioEn: 'Froze a single moment to save her daughter and city, creating the Rift.',
      routine: [{ phase: 'morning', zone: 'قاعة اللحظة', x: 490, y: 200 }]
    },
    {
      id: 'ECHO', ar: 'الصدى الأول', en: 'The First Echo',
      roleAr: 'وعي الاحتمالات غير المعاشة', roleEn: 'Voice of Unlived Possibilities',
      faction: 'council', homeMap: 'rift', color: '#f43f5e', accent: '#ffe4e6',
      x: 490, y: 120,
      bioAr: 'يردد بلا توقف: «لا تدعهم يفقدون شيئاً».',
      bioEn: 'Repeats endlessly: "Do not let them lose a thing."',
      routine: [{ phase: 'morning', zone: 'مركز الساعة', x: 490, y: 120 }]
    },
    {
      id: 'SUHA', ar: 'سهى', en: 'Suha',
      roleAr: 'عازفة الألحان العابرة', roleEn: 'Wandering Bard',
      faction: 'tavern', homeMap: 'tavern', color: '#f472b6', accent: '#fce7f3',
      x: 560, y: 340,
      bioAr: 'تعزف لحناً يهدئ الأصداء ويشفي جراح المسافرين.',
      bioEn: 'Plays a melody that calms echoes and soothes weary travelers.',
      routine: [{ phase: 'morning', zone: 'الصالة', x: 560, y: 340 }]
    },
    {
      id: 'MAZEN', ar: 'مازن', en: 'Mazen',
      roleAr: 'رسول بين العصور', roleEn: 'Cross-Era Courier',
      faction: 'market', homeMap: 'market', color: '#fb923c', accent: '#ffedd5',
      x: 420, y: 380,
      bioAr: 'ينقل الرسائل المختومة بين السوق القديم وأطلال المستقبل.',
      bioEn: 'Carries sealed letters between the Old Market and Future Ruins.',
      routine: [{ phase: 'morning', zone: 'ساحة الميزان', x: 420, y: 380 }]
    },
    {
      id: 'RUBA', ar: 'ربى', en: 'Ruba',
      roleAr: 'محللة الأرشيف البارد', roleEn: 'Cold Archive Analyst',
      faction: 'city', homeMap: 'future', color: '#818cf8', accent: '#e0e7ff',
      x: 730, y: 350,
      bioAr: 'تستخرج أشرطة الصوت القديمة وتكشف نوايا وحدات المدينة.',
      bioEn: 'Extracts old audio tapes and uncovers the intent of City Units.',
      routine: [{ phase: 'morning', zone: 'الأرشيف البارد', x: 730, y: 350 }]
    },
    {
      id: 'DAL', ar: 'دال', en: 'Dal',
      roleAr: 'رفيق الدرون الذكي', roleEn: 'Autonomous Drone Companion',
      faction: 'city', homeMap: 'future', color: '#2dd4bf', accent: '#ccfbf1',
      x: 430, y: 200,
      bioAr: 'وحدة درون مستقلة تبحث عن معنى الذاكرة البشرية.',
      bioEn: 'An autonomous drone searching for the meaning of human memory.',
      routine: [{ phase: 'morning', zone: 'مجمع الطاقة', x: 430, y: 200 }]
    }
  ];

  CT.DATA.getCharacter = function (id) {
    return CT.DATA.CHARACTERS.find((c) => c.id === id) || null;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.CHARACTERS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
