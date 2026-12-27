/**
 * The Chrono-Tavern | All 12 Cutscenes S001-S012 (100% Matched to Design Bible Section 11)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.CUTSCENES = [
    { id: 'S001', chapter: 1, titleAr: 'المطر والدفتر', titleEn: 'The Rain and the Ledger', lines: [
      { speakerAr: 'الراوي', speakerEn: 'Narrator', ar: 'كان المطر يطرق زجاج النُزل... فتحتَ دفتر الاستقبال فظهر اسمك: «وصل الحارس».', en: 'Rain struck the glass... the ledger turned by itself: "The Keeper has arrived."' },
      { speakerAr: 'آرثر', speakerEn: 'Arthur', ar: 'ابتعد عن الباب! آرثر من الحرس الملكي. دخلت من بوابة في الغابة ثم وجدت نفسي هنا.', en: 'Step back from the door! I am Arthur of the Royal Guard.' },
      { speakerAr: 'نوفا', speakerEn: 'Nova', ar: 'هذا غير ممكن. البوابة التي فتحتها كانت في محطة النقل. هل أنت الذي عطّل إشارتي؟', en: 'Impossible. My gate opened at the transit hub. Did you jam my signal?' },
      { speakerAr: 'الساعة', speakerEn: 'The Clock', ar: 'هذه المرة لا تختَر بدلاً عنهم.', en: 'This time, do not choose in their place.' }
    ]},
    { id: 'S002', chapter: 1, titleAr: 'أول خلاف', titleEn: 'First Dispute', lines: [
      { speakerAr: 'نوفا', speakerEn: 'Nova', ar: 'إذا شغلت النواة الآن سأسحب الطاقة من الدرع الذي يحمي آرثر.', en: 'Starting the core now drains power from Arthur’s shield.' },
      { speakerAr: 'آرثر', speakerEn: 'Arthur', ar: 'وإذا تركنا النواة سيبقى الممر مفتوحاً. هل يوجد حل ثالث؟', en: 'Leaving it keeps the corridor open. Is there a third way?' }
    ]},
    { id: 'S003', chapter: 1, titleAr: 'ضوء تحت الجذر', titleEn: 'Light Beneath the Root', lines: [
      { speakerAr: 'يامن', speakerEn: 'Yamen', ar: 'الأرض لا تشرح نفسها لمن يستعجل... انظر تحت الجذور.', en: 'The earth does not explain itself to the hasty... look beneath the roots.' },
      { speakerAr: 'يارا', speakerEn: 'Yara', ar: 'الماء يحتفظ بالصوت، لكنه لا يملك حق حبسه.', en: 'Water keeps a voice, yet has no right to imprison it.' }
    ]},
    { id: 'S004', chapter: 1, titleAr: 'ترس لا ينتمي', titleEn: 'A Gear That Does Not Belong', lines: [
      { speakerAr: 'سالم', speakerEn: 'Salem', ar: 'اسمع الطنين... النقش على هذا الترس يطابق جهاز نوفا تماماً.', en: 'Hear the hum... the engraving on this gear matches Nova’s device.' }
    ]},
    { id: 'S005', chapter: 2, titleAr: 'فاتورة العمر', titleEn: 'Invoice of Years', lines: [
      { speakerAr: 'ليان', speakerEn: 'Lian', ar: 'هذا الرجل وقّع عقد سنوات... ولم يعد يذكر اسم ابنته.', en: 'This man signed a contract of years... and forgot his daughter’s name.' }
    ]},
    { id: 'S006', chapter: 3, titleAr: 'غرفة الأوامر', titleEn: 'Command Room', lines: [
      { speakerAr: 'كيان', speakerEn: 'Kian', ar: 'لا أطلب إعادة الضبط؛ أطلب تفسير ما حدث لي.', en: 'I do not ask for a reset; I ask to understand what happened to me.' }
    ]},
    { id: 'S007', chapter: 4, titleAr: 'العراف بلا اسم', titleEn: 'The Nameless Seer', lines: [
      { speakerAr: 'سليم', speakerEn: 'Salim', ar: 'سليم. كنت أصغر أعضاء مجلس الساعات، وأول من اقترح إخفاء أسماء الضحايا.', en: 'Salim. I was the youngest Council member, the first to suggest erasing victims’ names.' }
    ]},
    { id: 'S008', chapter: 4, titleAr: 'القبو', titleEn: 'The Basement', lines: [
      { speakerAr: 'مازن', speakerEn: 'Mazen', ar: 'تركت مكاني ليلة اختفى الحارس... وما زلت أسمع الجرس.', en: 'I left my post the night the Keeper vanished... I still hear the bell.' }
    ]},
    { id: 'S009', chapter: 5, titleAr: 'المدينة المعلقة', titleEn: 'The Suspended City', lines: [
      { speakerAr: 'إليارا', speakerEn: 'Elyara', ar: 'أردت يوماً آخر مع ابنتي، ولم أطلب أن يُسلب العالم أيامه كلها.', en: 'I wanted one more day with my daughter, not to rob the world of all its days.' }
    ]},
    { id: 'S010', chapter: 5, titleAr: 'اجتماع الضيوف', titleEn: 'Gathering of Guests', lines: [
      { speakerAr: 'الراوي', speakerEn: 'Narrator', ar: 'اجتمع الحلفاء حول طاولة الخرائط... والمقاعد الفارغة تشهد على من ابتعد.', en: 'Allies gathered around the map table... empty chairs mark those who drifted away.' }
    ]},
    { id: 'S011', chapter: 5, titleAr: 'كسر الأمر', titleEn: 'Breaking the Directive', lines: [
      { speakerAr: 'الصدى الأول', speakerEn: 'The First Echo', ar: 'لا تفتحوا الباب. خلفه فراق وخطأ وموت.', en: 'Do not open the door. Behind it lie parting, error, and death.' },
      { speakerAr: 'اللاعب', speakerEn: 'Player', ar: 'وخلفه أيضاً حياة لم تبدأ. لن ننسى، لكننا لن نبقى هنا إلى الأبد.', en: 'And behind it lies life yet to begin. We will not forget, yet we cannot stay forever.' }
    ]},
    { id: 'S012', chapter: 5, titleAr: 'صباح جديد', titleEn: 'A New Morning', lines: [
      { speakerAr: 'الراوي', speakerEn: 'Narrator', ar: 'دخل ضوء الصباح نوافذ النُزل... ثم طَرق الباب ضيف جديد.', en: 'Morning light filled the Tavern... and a new guest knocked at the door.' }
    ]}
  ];

  CT.DATA.getCutscene = function (id) {
    return CT.DATA.CUTSCENES.find((s) => s.id === id) || null;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.CUTSCENES;
  }
})(typeof window !== 'undefined' ? window : globalThis);
