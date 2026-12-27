/**
 * The Chrono-Tavern | Companion Exploration Lines (Design Bible Section 20.5)
 * 25 ambient lines (5 characters x 5 lines). Non-repeating per map visit.
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.COMPANION_LINES = {
    ARTHUR: {
      nameAr: 'آرثر',
      nameEn: 'Arthur',
      color: '#f59e0b',
      lines: [
        { ar: '«انتبه إلى المسافة بيننا وبين الباب.»', en: '"Mind the distance between us and the door."' },
        { ar: '«سأبقى في المقدمة، لكن أخبرني إن رأيت شيئاً.»', en: '"I will stay in front, tell me if you spot anything."' },
        { ar: '«هذا الممر أضيق من أن يناسب درعاً كاملاً.»', en: '"This passage is too narrow for full armor."' },
        { ar: '«الصمت هنا لا يعني الأمان.»', en: '"Silence here does not mean safety."' },
        { ar: '«التراجع الآن ليس جبناً.»', en: '"Falling back now is not cowardice."' }
      ]
    },
    NOVA: {
      nameAr: 'نوفا',
      nameEn: 'Nova',
      color: '#38bdf8',
      lines: [
        { ar: '«الإشارة غير مستقرة؛ لا تقترب من اللوح.»', en: '"The signal is unstable; stay clear of the panel."' },
        { ar: '«هذه القطعة أقدم من تصميم مدينتي.»', en: '"This piece is older than my city’s blueprint."' },
        { ar: '«هناك طاقة تحت الأرض.»', en: '"There is energy beneath the floor."' },
        { ar: '«لا تلمس السلك الأزرق.»', en: '"Do not touch the blue wire."' },
        { ar: '«أفسر هذا بعد أن نتجنب الانفجار.»', en: '"I will explain right after we avoid blowing up."' }
      ]
    },
    SEER: {
      nameAr: 'سليم',
      nameEn: 'Salim',
      color: '#c084fc',
      lines: [
        { ar: '«هناك ذكرى لا تخص صاحب المكان الحالي.»', en: '"A memory lingers here that belongs to someone else."' },
        { ar: '«استمع قبل أن تتحرك.»', en: '"Listen before you move."' },
        { ar: '«العلامة التي لا نفهمها قد تكون الأهم.»', en: '"The mark we fail to read may matter most."' },
        { ar: '«لا تتبع صوتاً يكرر اسمك.»', en: '"Do not follow a voice repeating your name."' },
        { ar: '«لن أخمن؛ سنبحث عن دليل.»', en: '"I will not guess; we look for evidence."' }
      ]
    },
    YARA: {
      nameAr: 'يارا',
      nameEn: 'Yara',
      color: '#34d399',
      lines: [
        { ar: '«الجذور تنحني حين يمر بها الخوف.»', en: '"The roots bend whenever fear passes by."' },
        { ar: '«لا تدس على الضوء الصغير.»', en: '"Do not step on the small light."' },
        { ar: '«الماء يحمل أكثر من انعكاس.»', en: '"Water carries more than a reflection."' },
        { ar: '«اترك للغابة وقتاً لتجيب.»', en: '"Give the forest time to answer."' },
        { ar: '«الأرض لم تنسَ خطواتنا.»', en: '"The ground has not forgotten our footsteps."' }
      ]
    },
    DAL: {
      nameAr: 'دال',
      nameEn: 'Dal',
      color: '#fb7185',
      lines: [
        { ar: '«تم تحديد مسار آمن جزئياً.»', en: '"Partially safe route mapped."' },
        { ar: '«أنت تتقدم بسرعة تفوق تقديري.»', en: '"You are moving faster than projected."' },
        { ar: '«سجلت صوتاً جديداً وأريد الاحتفاظ به.»', en: '"I recorded a new sound and want to keep it."' },
        { ar: '«خطر أمامنا؛ أقترح الانحراف يساراً.»', en: '"Hazard ahead; recommending a left detour."' },
        { ar: '«المهمة لا تتطلب التضحية بي.»', en: '"The mission does not require sacrificing me."' }
      ]
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.COMPANION_LINES;
  }
})(typeof window !== 'undefined' ? window : globalThis);
