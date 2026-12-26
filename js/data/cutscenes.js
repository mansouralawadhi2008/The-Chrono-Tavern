/**
 * The Chrono-Tavern | All 12 Cutscenes (S001–S012)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.CUTSCENES = [
    {
      id: 'S001', chapter: 1, titleAr: 'جرس الباب الذي لا ينقطع', titleEn: 'The Bell That Never Stops',
      lines: [
        { speakerAr: 'آرثر', speakerEn: 'Arthur', ar: 'في هذه الليلة تتقاطع الأزمنة عند عتبة النُزل... استمع إلى الساعة.', en: 'Tonight, eras cross at the Tavern threshold... listen to the clock.' },
        { speakerAr: 'سليم (العراف)', speakerEn: 'Salim (The Seer)', ar: 'كل ضيف يحمل أثراً، وكل قرار يُكتب في ذاكرة المكان.', en: 'Every guest carries a trace, and every choice is written in memory.' }
      ]
    },
    {
      id: 'S002', chapter: 1, titleAr: 'مدخل الغابة المنسية', titleEn: 'Gate of the Forgotten Forest',
      lines: [
        { speakerAr: 'يامن', speakerEn: 'Yamen', ar: 'الجذور هنا تذكر أسماءً نسيها أصحابها.', en: 'The roots here remember names their owners forgot.' }
      ]
    },
    {
      id: 'S003', chapter: 1, titleAr: 'سقوط حارس الجذر', titleEn: 'Fall of the Root Warden',
      lines: [
        { speakerAr: 'ليان', speakerEn: 'Lian', ar: 'تنفّس المرصد أخيراً... وانفتح الطريق إلى السوق القديم.', en: 'The observatory breathes at last... and the road to the Old Market opens.' }
      ]
    },
    {
      id: 'S004', chapter: 2, titleAr: 'ميزان الوعود', titleEn: 'Scales of Promises',
      lines: [
        { speakerAr: 'كيان', speakerEn: 'Kian', ar: 'في هذا السوق لا يُوزن الذهب، بل تُوزن السنوات والعهود.', en: 'In this market we do not weigh gold—we weigh years and oaths.' }
      ]
    },
    {
      id: 'S005', chapter: 2, titleAr: 'قرع جرس السوق', titleEn: 'Tolling of the Market Bell',
      lines: [
        { speakerAr: 'فهر', speakerEn: 'Fahr', ar: 'سقط الاحتكار عن مخزن السنوات، وعاد السجل إلى أهله.', en: 'Monopoly falls from the Year Vault, and the ledger returns to its people.' }
      ]
    },
    {
      id: 'S006', chapter: 3, titleAr: 'مدينة لم تصل إلى غدها', titleEn: 'A City Without Tomorrow',
      lines: [
        { speakerAr: 'يارا', speakerEn: 'Yara', ar: 'أجهزة المدينة لم تتوقف عن العمل... بل توقفت عن الانتظار.', en: 'The city’s machines never stopped working... they stopped waiting.' }
      ]
    },
    {
      id: 'S007', chapter: 3, titleAr: 'صوت الشريط القديم', titleEn: 'Voice on the Old Tape',
      lines: [
        { speakerAr: 'إليارا (تسجيل)', speakerEn: 'Elyara (Recording)', ar: 'أردتُ فقط ألّا يضيع ذلك اليوم... لم أعلم أن التوقف يبتلع الغد كله.', en: 'I only wanted not to lose that day... I never knew stopping swallows tomorrow.' }
      ]
    },
    {
      id: 'S008', chapter: 4, titleAr: 'انكسار أختام القبو', titleEn: 'Breaking the Basement Seals',
      lines: [
        { speakerAr: 'آرثر', speakerEn: 'Arthur', ar: 'الأختام الثلاثة اجتمعت... حان الوقت لنواجه ما تركه مجلس الساعات.', en: 'The three seals converge... it is time to face what the Council left behind.' }
      ]
    },
    {
      id: 'S009', chapter: 4, titleAr: 'قاعة اللحظة', titleEn: 'Hall of the Moment',
      lines: [
        { speakerAr: 'إليارا', speakerEn: 'Elyara', ar: 'هل جئتَ لتغلق الصدع... أم لتفهم لماذا فُتح؟', en: 'Did you come to close the rift... or to understand why it opened?' }
      ]
    },
    {
      id: 'S010', chapter: 5, titleAr: 'الصدى الأول', titleEn: 'The First Echo',
      lines: [
        { speakerAr: 'الصدى الأول', speakerEn: 'The First Echo', ar: 'لا تدعهم يفقدون شيئاً... لا تدعهم يفقدون شيئاً.', en: 'Do not let them lose a thing... do not let them lose a thing.' }
      ]
    },
    {
      id: 'S011', chapter: 5, titleAr: 'هدوء الساعة المركزية', titleEn: 'Calm of the Central Clock',
      lines: [
        { speakerAr: 'نوفا', speakerEn: 'Nova', ar: 'أصبح التردد في يدك... اختر شكل الغد الذي سيعيشه الجميع.', en: 'The frequency is in your hands... choose the shape of tomorrow everyone will live.' }
      ]
    },
    {
      id: 'S012', chapter: 5, titleAr: 'عودة الضيوف إلى الصباح', titleEn: 'Guests Return to Morning',
      lines: [
        { speakerAr: 'آرثر', speakerEn: 'Arthur', ar: 'نُزل المسافرين عبر الزمن سيظل مضاءً لكل من يبحث عن طريق.', en: 'The Chrono-Tavern will stay lit for every traveler seeking a way.' }
      ]
    }
  ];

  CT.DATA.getCutscene = function (id) {
    return CT.DATA.CUTSCENES.find((s) => s.id === id) || null;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.CUTSCENES;
  }
})(typeof window !== 'undefined' ? window : globalThis);
