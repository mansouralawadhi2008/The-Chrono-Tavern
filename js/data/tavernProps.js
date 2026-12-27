/**
 * The Chrono-Tavern | The 10 Interactive Tavern Props (Design Bible Section 20.4)
 * Clock, Reception Bell, Guest Ledger, Story Mirror, Fireplace, Balcony, Basement Door.
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.TAVERN_PROPS = [
    {
      id: 'clock',
      mapId: 'tavern',
      x: 480,
      y: 102,
      r: 30,
      icon: '🕰️',
      ar: 'الساعة الزمنية',
      en: 'Chrono Clock',
      color: '#fbbf24',
      sfx: 'ui_click',
      interact(s) {
        const align = s.alignment || { balance: 0, iron: 0, magic: 0 };
        const end = CT.State.determineEnding();
        const markAr = end === 'iron'
          ? 'العقرب الثالث يميل إلى الصرامة... كل خطوة هنا تفرض نظاماً لا ينثني.'
          : end === 'magic'
          ? 'العقارب تضيء بوهج أرجواني... احتمالات جديدة تنتظر من يفتح بابها.'
          : 'دقّات الساعة ثابتة ومتوازنة. علامة جديدة ظهرت قرب الرقم الثالث.';
        const markEn = end === 'iron'
          ? 'The third hand leans toward order... every step enforces rigid structure.'
          : end === 'magic'
          ? 'The hands glow violet... new possibilities await whoever opens the door.'
          : 'The clock ticks in steady balance. A new mark shines beside the third numeral.';
        return {
          titleAr: 'الساعة الزمنية', titleEn: 'Chrono Clock',
          roleAr: `الفصل ${s.chapter}`, roleEn: `Chapter ${s.chapter}`,
          textAr: markAr, textEn: markEn,
          fact: { id: 'prop_clock_ch' + s.chapter, ar: `فحصتَ الساعة في الفصل ${s.chapter} ورأيتَ علامة الزمن الجديدة.`, en: `You inspected the Chrono Clock in Chapter ${s.chapter}.` }
        };
      }
    },
    {
      id: 'bell',
      mapId: 'tavern',
      x: 365,
      y: 204,
      r: 26,
      icon: '🔔',
      ar: 'جرس الاستقبال',
      en: 'Reception Bell',
      color: '#f59e0b',
      sfx: 'relic',
      interact(s) {
        const activeQ = (s.quests.active || []).length;
        const msgAr = s.chapter >= 4
          ? 'يرنّ الجرس بصوت عميق... الصدع الزمني يطرق أبواب القبو بقوة.'
          : `يرنّ الجرس برنين نحاسي صافٍ. لديك ${activeQ} مهمة نشطة، وضيوف النُزل يلتفتون نحوك.`;
        const msgEn = s.chapter >= 4
          ? 'The bell tolls deeply... the Rift knocks hard at the basement door.'
          : `The brass bell rings clearly. You have ${activeQ} active quest(s) awaiting attention.`;
        return { titleAr: 'جرس الاستقبال', titleEn: 'Reception Bell', roleAr: 'تفاعل النُزل', roleEn: 'Tavern Prop', textAr: msgAr, textEn: msgEn };
      }
    },
    {
      id: 'ledger',
      mapId: 'tavern',
      x: 418,
      y: 204,
      r: 26,
      icon: '📖',
      ar: 'دفتر الاستقبال',
      en: 'Guest Ledger',
      color: '#fde68a',
      sfx: 'ui_open',
      interact(s) {
        const facts = (s.memory.facts || []).length;
        const letters = (s.inventory.letters || []).length;
        return {
          titleAr: 'دفتر الاستقبال', titleEn: 'Guest Ledger',
          roleAr: 'ملاحظات الحارس السابق', roleEn: "Previous Keeper's Notes",
          textAr: `«من يدخل هذا النُزل يترك وراءه ذِكرى لا اسماً فقط.» سجّلتَ حتى الآن ${facts} واقعة و${letters}/8 رسائل شخصية.`,
          textEn: `"Whoever enters leaves behind a memory, not just a name." Recorded: ${facts} facts, ${letters}/8 letters.`,
          openNotebookTab: 'memory'
        };
      }
    },
    {
      id: 'mirror',
      mapId: 'tavern',
      x: 160,
      y: 118,
      r: 28,
      icon: '🪞',
      ar: 'مرآة القصة',
      en: 'Story Mirror',
      color: '#bae6fd',
      sfx: 'memory_write',
      interact(s) {
        const end = CT.State.determineEnding();
        const done = (s.quests.completed || []).length;
        const txtAr = end === 'iron'
          ? `تعكس المرآة حارساً حازماً يمسك بمفتاح من حديد. (${done}/46 مهمة مكتملة)`
          : end === 'magic'
          ? `تعكس المرآة أطيافاً مضيئة تتبدّل كالنجوم. (${done}/46 مهمة مكتملة)`
          : `تعكس المرآة وجهاً هادئاً يحفظ الذكرى دون أن يحبس الغد. (${done}/46 مهمة مكتملة)`;
        const txtEn = end === 'iron'
          ? `The mirror reflects a resolute keeper holding an iron key. (${done}/46 quests complete)`
          : end === 'magic'
          ? `The mirror reflects shifting starlit possibilities. (${done}/46 quests complete)`
          : `The mirror reflects a calm keeper honoring memory without caging tomorrow. (${done}/46 quests complete)`;
        return { titleAr: 'مرآة القصة', titleEn: 'Story Mirror', roleAr: 'انعكاس مسارك', roleEn: 'Path Reflection', textAr: txtAr, textEn: txtEn };
      }
    },
    {
      id: 'fireplace',
      mapId: 'tavern',
      x: 235,
      y: 448,
      r: 30,
      icon: '🔥',
      ar: 'المدفأة',
      en: 'Fireplace',
      color: '#fb923c',
      sfx: 'heal',
      interact(s) {
        const pl = s.player;
        const healed = pl.hp < pl.maxHp || pl.pulse < pl.maxPulse;
        if (healed) {
          pl.hp = Math.min(pl.maxHp, pl.hp + 20);
          pl.pulse = Math.min(pl.maxPulse, pl.pulse + 20);
        }
        return {
          titleAr: 'المدفأة', titleEn: 'Fireplace',
          roleAr: 'راحة المسافر', roleEn: 'Traveler’s Rest',
          textAr: healed
            ? 'دفء الجمر يعيد إليك هدوءك. استعدتَ جزءاً من الصحة ونبض الزمن (+20).'
            : 'تستمع إلى طقطقة الحطب... النُزل دافئ رغم المطر العابر بين العصور.',
          textEn: healed
            ? 'Warm embers restore your calm. Recovered +20 HP and +20 Time Pulse.'
            : 'Crackling logs fill the room... warm despite the rain drifting between eras.'
        };
      }
    },
    {
      id: 'balcony',
      mapId: 'tavern',
      x: 480,
      y: 462,
      r: 32,
      icon: '🌙',
      ar: 'الشرفة',
      en: 'Balcony',
      color: '#93c5fd',
      sfx: 'ui_open',
      interact(s) {
        const msgAr = s.chapter >= 5
          ? 'الفجر يقترب فوق الأفق المكسور. الليلة التي تكررت طويلاً تنتظر قرارك الأخير.'
          : 'مطر خفيف يتساقط على ضوء مصباح واحد. في البعيد، تتقاطع خيوط الغابة والسوق والمستقبل.';
        const msgEn = s.chapter >= 5
          ? 'Dawn nears above the fractured horizon. The repeating night awaits your final choice.'
          : 'Soft rain falls beneath a single lantern. Beyond, threads of Forest, Market, and Future intertwine.';
        return { titleAr: 'الشرفة', titleEn: 'Balcony', roleAr: 'تأمل ليلي', roleEn: 'Night Reflection', textAr: msgAr, textEn: msgEn };
      }
    },
    {
      id: 'basement_door',
      mapId: 'tavern',
      x: 775,
      y: 446,
      r: 30,
      icon: '🚪',
      ar: 'باب القبو',
      en: 'Basement Door',
      color: '#c084fc',
      sfx: s => (s.basementSeals >= 3 ? 'quest_done' : 'error'),
      interact(s) {
        const seals = s.basementSeals || 0;
        const unlocked = seals >= 3 || s.chapter >= 4;
        return {
          titleAr: 'باب القبو', titleEn: 'Basement Door',
          roleAr: `الأختام: ${seals}/3`, roleEn: `Seals: ${seals}/3`,
          textAr: unlocked
            ? 'الأختام الثلاثة متوهجة! باب القبو المؤدي إلى بوابة الصدع الزمني مفتوح الآن.'
            : 'الباب موصد بثلاثة أختام زمنية (الجذور، السوق، والمستقبل). اجمعها لتكشف ما خفي تحت النُزل.',
          textEn: unlocked
            ? 'All three seals glow! The passage to the Rift Gate is open.'
            : 'Sealed by three temporal locks (Roots, Market, and Future). Gather them to reveal what lies below.'
        };
      }
    },
    {
      id: 'map_table',
      mapId: 'tavern',
      x: 615,
      y: 255,
      r: 28,
      icon: '🗺️',
      ar: 'طاولة الخرائط',
      en: 'Map Table',
      color: '#38bdf8',
      sfx: 'ui_open',
      interact(s) {
        const ch = s.chapter || 1;
        const openRegions = ['النُزل', 'الغابة المنسية'];
        if (ch >= 2) openRegions.push('السوق القديم');
        if (ch >= 3) openRegions.push('أطلال المستقبل');
        if (ch >= 4 || (s.basementSeals || 0) >= 3) openRegions.push('بوابة الصدع');
        return {
          titleAr: 'طاولة الخرائط', titleEn: 'Map Table',
          roleAr: 'المسارات المفتوحة', roleEn: 'Open Routes',
          textAr: `المناطق المفتوحة الآن: ${openRegions.join('، ')}. كل قرار يترك أثراً واضحاً على خريطة النُزل.`,
          textEn: `Unlocked regions (${openRegions.length}/5). Every decision leaves a trace across the tavern map.`,
          openNotebookTab: 'map'
        };
      }
    },
    {
      id: 'kitchen',
      mapId: 'tavern',
      x: 745,
      y: 215,
      r: 28,
      icon: '🍲',
      ar: 'المطبخ',
      en: 'Kitchen',
      color: '#fb923c',
      sfx: 'heal',
      interact(s) {
        const pl = s.player;
        const fed = pl.hp < pl.maxHp;
        if (fed) pl.hp = Math.min(pl.maxHp, pl.hp + 15);
        return {
          titleAr: 'المطبخ', titleEn: 'Kitchen',
          roleAr: 'مطبخ ميرا', roleEn: "Mira's Kitchen",
          textAr: fed
            ? 'قدّمتْ لك ميرا طبقاً ساخناً من مكونات العصور. استعدتَ +15 من الصحة، ورائحة الهيل تملأ المكان.'
            : 'تتصاعد رائحة الخبز والشاي من مطبخ ميرا... «الطعام الجيد يُبقي العابرين في صفّ واحد».',
          textEn: fed
            ? 'Mira served a warm dish blended across eras (+15 HP). Cardamom fills the air.'
            : 'Warm bread and tea drift from Mira’s kitchen... "Good food keeps travelers speaking."'
        };
      }
    },
    {
      id: 'relic_shelf',
      mapId: 'tavern',
      x: 245,
      y: 210,
      r: 28,
      icon: '🏺',
      ar: 'رف المقتنيات',
      en: 'Relic Shelf',
      color: '#fde68a',
      sfx: 'relic',
      interact(s) {
        const relCount = (s.inventory && s.inventory.relics ? s.inventory.relics.length : 0);
        const txtAr = relCount > 0
          ? `جمعتَ حتى الآن ${relCount}/10 مقتنيات أثرية. كل تذكار يحفظ لحظة من عصر مضى.`
          : 'الرفّ ينتظر تذكاراتك الأولى من الغابة والسوق والمستقبل... كل مقتنى يحكي سراً.';
        const txtEn = relCount > 0
          ? `Relics collected: ${relCount}/10. Each keepsake preserves a fragment of a past era.`
          : 'The shelf awaits your first keepsakes from the Forest, Market, and Future.';
        return {
          titleAr: 'رف المقتنيات', titleEn: 'Relic Shelf',
          roleAr: 'تذكارات العصور', roleEn: 'Era Keepsakes',
          textAr: txtAr, textEn: txtEn,
          openNotebookTab: 'inventory'
        };
      }
    }
  ];

  CT.DATA.findNearestProp = function (mapId, x, y, maxDist) {
    if (mapId !== 'tavern') return null;
    let best = null;
    let bestD = maxDist || 56;
    for (const p of CT.DATA.TAVERN_PROPS) {
      const d = Math.hypot(x - p.x, y - p.y);
      if (d < bestD) { bestD = d; best = p; }
    }
    return best;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.TAVERN_PROPS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
