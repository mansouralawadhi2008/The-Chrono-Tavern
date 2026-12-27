/**
 * The Chrono-Tavern | Bilingual AR/EN Localization System
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  const DICT = {
    ar: {
      gameTitle: 'نُزل المسافرين عبر الزمن',
      gameSubtitle: 'The Chrono-Tavern',
      play: 'ابدأ الرحلة',
      continueGame: 'متابعة الحفظ',
      newGame: 'رحلة جديدة',
      settings: 'الإعدادات',
      notebook: 'دفتر الحارس',
      installApp: 'تثبيت اللعبة',
      offlineBadge: '💾 حفظ محلي • بدون حساب أو إنترنت',
      resetHints: 'إعادة الإرشادات',
      installGateTitle: 'ثبّت نُزل المسافرين عبر الزمن',
      installGateDesc: 'العب بدون إنترنت وبشاشة كاملة وأداء أفضل على الجوال والكمبيوتر.',
      installNow: 'تثبيت الآن',
      skipBrowser: 'متابعة في المتصفح',
      installIOS: 'على iPhone/iPad: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».',
      installDesktop: 'على الكمبيوتر: اضغط أيقونة التثبيت في شريط العنوان أعلى المتصفح.',
      installAndroid: 'على Android: افتح قائمة المتصفح ثم اختر «تثبيت التطبيق».',
      save: 'حفظ',
      load: 'تحميل',
      savedOk: 'تم حفظ التقدم بنجاح',
      loadedOk: 'تم تحميل الحفظ بنجاح',
      noSave: 'لا يوجد حفظ متاح',
      interact: 'تفاعل',
      attack: 'هجوم',
      dash: 'اندفاع',
      close: 'إغلاق',
      back: 'رجوع',
      equip: 'تجهيز',
      equipped: 'مُجهّز',
      upgrade: 'تطوير',
      buy: 'شراء',
      use: 'استخدام',
      travel: 'انتقال',
      locked: 'مغلق',
      hp: 'الصحة',
      pulse: 'نبض الزمن',
      shards: 'شظايا الزمن',
      seals: 'أختام الضيوف',
      tickets: 'تذاكر الذكرى',
      tabQuests: 'المهام',
      tabChars: 'الشخصيات',
      tabCards: 'الاستدعاء',
      tabInventory: 'المخزون',
      tabMemory: 'الذاكرة',
      tabTavern: 'تطوير النُزل',
      tabMap: 'الخرائط',
      tabSettings: 'الإعدادات',
      diffLabel: 'مستوى الصعوبة',
      diffStory: 'قصة',
      diffBalanced: 'متوازن',
      diffChallenge: 'تحدٍّ',
      musicToggle: 'الموسيقى',
      sfxToggle: 'المؤثرات الصوتية',
      shakeToggle: 'اهتزاز الشاشة',
      flashToggle: 'تقليل الوميض',
      textSize: 'حجم النص',
      langToggle: 'English',
      defeated: 'سقطتَ في الصدع... جارٍ العودة إلى النُزل',
      victory: 'انتصرتَ!',
      bossLabel: 'زعيم المنطقة',
      memoryFacts: 'سجل الوقائع',
      memoryRelations: 'سجل العلاقات',
      memoryRegions: 'سجل المناطق',
      lettersTitle: 'رسائل الشخصيات',
      letterUnlocked: 'حصلتَ على رسالة جديدة:',
      letterLocked: 'تحدّث مع الشخصية لفتح الرسالة.',
      relicsTitle: 'الآثار الثمينة',
      materialsTitle: 'مواد المناطق',
      questActive: 'نشطة',
      questDone: 'مكتملة',
      questLocked: 'متاحة لاحقاً',
      acceptQuest: 'قبول المهمة',
      claimReward: 'استلام المكافأة',
      chapterLabel: 'الفصل',
      noCutsceneSkip: 'تخطي المشهد',
      nextLine: 'التالي',
      endingTitle: 'نهاية الحكاية',
      replayEnding: 'العودة إلى النُزل'
    },
    en: {
      gameTitle: 'The Chrono-Tavern',
      gameSubtitle: 'نُزل المسافرين عبر الزمن',
      play: 'Start Journey',
      continueGame: 'Continue Save',
      newGame: 'New Journey',
      settings: 'Settings',
      notebook: "Keeper's Notebook",
      installApp: 'Install Game',
      offlineBadge: '💾 Local Save • No Account or Internet',
      resetHints: 'Replay Hints',
      installGateTitle: 'Install The Chrono-Tavern',
      installGateDesc: 'Play offline in fullscreen with smoother performance on mobile and desktop.',
      installNow: 'Install Now',
      skipBrowser: 'Continue in Browser',
      installIOS: 'On iPhone/iPad: Tap Share, then "Add to Home Screen".',
      installDesktop: 'On Desktop: Click the install icon in your browser address bar.',
      installAndroid: 'On Android: Open the browser menu and select "Install app".',
      save: 'Save',
      load: 'Load',
      savedOk: 'Progress saved',
      loadedOk: 'Save loaded',
      noSave: 'No save found',
      interact: 'Interact',
      attack: 'Attack',
      dash: 'Dash',
      close: 'Close',
      back: 'Back',
      equip: 'Equip',
      equipped: 'Equipped',
      upgrade: 'Upgrade',
      buy: 'Buy',
      use: 'Use',
      travel: 'Travel',
      locked: 'Locked',
      hp: 'HP',
      pulse: 'Time Pulse',
      shards: 'Time Shards',
      seals: 'Guest Seals',
      tickets: 'Memory Tickets',
      tabQuests: 'Quests',
      tabChars: 'Characters',
      tabCards: 'Summons',
      tabInventory: 'Inventory',
      tabMemory: 'Memory',
      tabTavern: 'Tavern',
      tabMap: 'Maps',
      tabSettings: 'Settings',
      diffLabel: 'Difficulty',
      diffStory: 'Story',
      diffBalanced: 'Balanced',
      diffChallenge: 'Challenge',
      musicToggle: 'Music',
      sfxToggle: 'SFX',
      shakeToggle: 'Screen Shake',
      flashToggle: 'Reduced Flashes',
      textSize: 'Text Size',
      langToggle: 'العربية',
      defeated: 'You fell into the rift... Returning to the Tavern',
      victory: 'Victory!',
      bossLabel: 'Region Boss',
      memoryFacts: 'Facts Ledger',
      memoryRelations: 'Relations Ledger',
      memoryRegions: 'Regions Ledger',
      lettersTitle: 'Character Letters',
      letterUnlocked: 'New letter collected:',
      letterLocked: 'Speak with this character to unlock.',
      relicsTitle: 'Relics',
      materialsTitle: 'Regional Materials',
      questActive: 'Active',
      questDone: 'Completed',
      questLocked: 'Locked',
      acceptQuest: 'Accept Quest',
      claimReward: 'Claim Reward',
      chapterLabel: 'Chapter',
      noCutsceneSkip: 'Skip',
      nextLine: 'Next',
      endingTitle: 'End of the Tale',
      replayEnding: 'Return to Tavern'
    }
  };

  let currentLang = 'ar';

  CT.i18n = {
    getLang() {
      return currentLang;
    },
    setLang(lang) {
      currentLang = lang === 'en' ? 'en' : 'ar';
      if (typeof document !== 'undefined') {
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
      }
      return currentLang;
    },
    toggle() {
      return this.setLang(currentLang === 'ar' ? 'en' : 'ar');
    },
    t(key) {
      return (DICT[currentLang] && DICT[currentLang][key]) || (DICT.ar[key]) || key;
    },
    pick(obj) {
      if (!obj) return '';
      if (typeof obj === 'string') return obj;
      return currentLang === 'en' ? (obj.en || obj.ar || '') : (obj.ar || obj.en || '');
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.i18n;
  }
})(typeof window !== 'undefined' ? window : globalThis);
