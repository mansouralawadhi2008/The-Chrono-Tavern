/**
 * The Chrono-Tavern | All 8 Canonical Character Letters (Design Bible Section 20.1)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.LETTERS = [
    {
      id: 'letter_arthur',
      charId: 'ARTHUR',
      icon: '📜',
      ar: 'رسالة آرثر',
      en: "Arthur's Letter",
      textAr: 'أكتب كي لا أختبئ خلف الدرع. إن كنت حياً فسأبحث عنك، وإن لم تكن فسأحمل اسمك دون أن أجعله أمراً يحكم حياتي.',
      textEn: 'I write so I do not hide behind the shield. If you live, I will look for you; if not, I will carry your name without letting it command my life.',
      locationAr: 'دفتر الحارس أو عند لقاء آرثر في النُزل.',
      locationEn: "Keeper's Notebook or upon meeting Arthur in the Tavern."
    },
    {
      id: 'letter_nova',
      charId: 'NOVA',
      icon: '💠',
      ar: 'رسالة نوفا',
      en: "Nova's Letter",
      textAr: 'لا أعدكم بأن كل شيء سيكون آمناً. أعدكم أن نعرف لماذا نختار، وألا يقرر أحد عنكم باسم الحماية.',
      textEn: 'I do not promise everything will be safe. I promise we will know why we choose, and no one will decide for you in the name of protection.',
      locationAr: 'دفتر الحارس أو عند لقاء نوفا في مختبرها.',
      locationEn: "Keeper's Notebook or upon meeting Nova in her lab."
    },
    {
      id: 'letter_seer',
      charId: 'SEER',
      icon: '🔮',
      ar: 'رسالة سليم',
      en: "Salim's Letter",
      textAr: 'لم يكن الصمت حماية. حفظنا الأمر وتركنا الناس بلا أسماء. سأعيد الأسماء حتى لو لم يغفروا لي.',
      textEn: 'Silence was never protection. We kept the directive and left people nameless. I will restore their names even if they never forgive me.',
      locationAr: 'دفتر الحارس أو عند لقاء سليم العرّاف.',
      locationEn: "Keeper's Notebook or upon meeting Salim the Seer."
    },
    {
      id: 'letter_mira',
      charId: 'MIRA',
      icon: '🍵',
      ar: 'رسالة ميرا',
      en: "Mira's Letter",
      textAr: 'ما زلت أستخدم القدر نفسه. صار لدينا ضيوف من أزمنة مختلفة، لكنهم يجلسون حول المائدة كما كنا نفعل.',
      textEn: 'I still use the same pot. Guests arrive from different eras now, yet they sit around the table just as we used to.',
      locationAr: 'دفتر الحارس أو عند لقاء ميرا في مطبخ النُزل.',
      locationEn: "Keeper's Notebook or upon meeting Mira in the Tavern kitchen."
    },
    {
      id: 'letter_lian',
      charId: 'LIAN',
      icon: '📓',
      ar: 'رسالة ليان',
      en: "Lian's Letter",
      textAr: 'هذه السجلات لا تجعلنا أبرياء، لكنها تمنحنا فرصة أن نعرف ما حدث ونقرر ما يجب إصلاحه.',
      textEn: 'These ledgers do not make us innocent, yet they give us a chance to know what happened and decide what must be mended.',
      locationAr: 'دفتر الحارس أو عند لقاء ليان في السوق القديم.',
      locationEn: "Keeper's Notebook or upon meeting Lian in the Old Market."
    },
    {
      id: 'letter_kian',
      charId: 'KIAN',
      icon: '⚙️',
      ar: 'رسالة كيان',
      en: "Kian's Letter",
      textAr: 'لا أعرف إن كانت الذاكرة تشبه القلب، لكن فقدانها يشبه فقدان شيء يخصني.',
      textEn: 'I do not know if memory resembles a heart, yet losing it feels like losing something that belongs to me.',
      locationAr: 'دفتر الحارس أو عند لقاء كيان في أطلال المستقبل.',
      locationEn: "Keeper's Notebook or upon meeting Kian in the Future Ruins."
    },
    {
      id: 'letter_nibras',
      charId: 'NIBRAS',
      icon: '✒️',
      ar: 'رسالة نبراس',
      en: "Nibras's Letter",
      textAr: 'إذا عدت إلى يومي فسأخاف، لكنني سأمضي. لا أريد أن أبقى صغيراً لأن الغد مجهول.',
      textEn: 'If I return to my day I will be afraid, yet I will walk forward. I do not want to stay small just because tomorrow is unknown.',
      locationAr: 'دفتر الحارس أو عند لقاء نبراس في الغابة المنسية.',
      locationEn: "Keeper's Notebook or upon meeting Nibras in the Forgotten Forest."
    },
    {
      id: 'letter_elyara',
      charId: 'ELYARA',
      icon: '⏳',
      ar: 'رسالة إليارا',
      en: "Elyara's Letter",
      textAr: 'أردت يوماً آخر حتى نسيت أن الأيام لا تُحبس. أنا آسفة لأن خوفي صار قفصاً.',
      textEn: 'I wanted one more day until I forgot that days cannot be caged. I am sorry that my fear became a prison.',
      locationAr: 'دفتر الحارس أو عند لقاء إليارا عند بوابة الصدع.',
      locationEn: "Keeper's Notebook or upon meeting Elyara at the Rift Gate."
    }
  ];

  CT.DATA.getLetterByChar = function (charId) {
    return CT.DATA.LETTERS.find((l) => l.charId === charId) || null;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.LETTERS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
