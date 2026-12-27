/**
 * The Chrono-Tavern | Memory-Aware Dialogue Bank (ASCII IDs + Arabic/English labels)
 * Resolves Design Bible conflicts #1 & #2: canonical core voice lines preserved + context-rich variants.
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.DIALOGUES = {
    ARTHUR: [
      {
        id: 'D_ARTHUR_C1_INTRO_001',
        textAr: 'مرحباً بك في نُزل المسافرين عبر الزمن. القواعد سبعٌ، أولها أن كل خطوة تترك أثراً لا يُمحى.',
        textEn: 'Welcome to The Chrono-Tavern. There are seven laws—the first is that every step leaves an unerasable trace.',
        choices: [
          {
            ar: 'سأحفظ هذا العهد وأحمي النُزل.', en: 'I will keep this oath and protect the Tavern.',
            flag: 'promise', rel: 14, align: 'balance',
            replyAr: 'كلمة صادقة تُشبه دقّة ساعة ثابتة. ابدأ بلقاء يامن في الغابة المنسية.',
            replyEn: 'An honest word sounds like a steady clock. Begin by meeting Yamen in the Forgotten Forest.',
            fact: { id: 'oath_arthur', ar: 'تعهدتَ لآرثر بحماية النُزل وحفظ الذاكرة.', en: 'You pledged to Arthur to protect the Tavern and its memory.' }
          },
          {
            ar: 'أريد السيطرة على الصدع مهما كان الثمن.', en: 'I want control over the rift, whatever the cost.',
            flag: 'monopoly', rel: 4, align: 'iron',
            replyAr: 'احذر... من يظن أنه يملك الزمن ينتهي به المطاف سجيناً في تروسه.',
            replyEn: 'Beware... those who think they own time end up trapped inside its gears.'
          },
          {
            ar: 'حدّثني عن الترس المشقوق الذي تحمله.', en: 'Tell me about the cracked gear you carry.',
            flag: 'clue', rel: 10, align: 'magic',
            replyAr: 'إنه من ليلة الصدع الأولى... حين تمنّت إليارا ألا تخسر شيئاً.',
            replyEn: 'It is from the first rift night... when Elyara wished never to lose anything.'
          }
        ]
      },
      {
        id: 'D_ARTHUR_C2_MEM_002',
        requiresFlag: 'promise',
        textAr: 'أتذكّر وعدك لي في الليلة الأولى. الضيوف يشعرون بالأمان حين يكون الحارس وفيّاً.',
        textEn: 'I remember your promise from the first night. Guests feel safe when the keeper stays loyal.',
        choices: [
          { ar: 'سنصل إلى نهاية هذه الليلة معاً.', en: 'We will see this night through together.', flag: 'loyalty', rel: 12, align: 'balance', replyAr: 'هكذا يتكلم حراس النُزل الحقيقيون.', replyEn: 'That is how true Tavern Keepers speak.' }
        ]
      }
    ],
    NOVA: [
      {
        id: 'D_NOVA_C2_MEM_002',
        requiresFlag: 'balance',
        textAr: 'الاستقرار الذي اخترتَه خفّض ارتداد بطاقات الاستدعاء بنسبة ملحوظة. أحسنت أيها الحارس.',
        textEn: 'The balance you chose noticeably lowered summon card recoil. Well done, Keeper.',
        choices: [
          { ar: 'الموازنة تحفظ قوتنا للمواجهة الأخيرة.', en: 'Balance saves our strength for the final stand.', flag: 'loyalty', rel: 10, align: 'balance', replyAr: 'معك لن تتفكّك الخطوط.', replyEn: 'With you, the lines will not fracture.' }
        ]
      },
      {
        id: 'D_NOVA_C1_LAB_001',
        textAr: 'بطاقات الاستدعاء تعمل على نبض الزمن. كلما طوّرتَ مختبري زادت طاقتك واستقرارك.',
        textEn: 'Summon cards run on Time Pulse. Upgrading my lab boosts your capacity and stability.',
        choices: [
          { ar: 'طوّر أدواتنا لتحقيق التوازن.', en: 'Refine our tools for balance.', flag: 'balance', rel: 12, align: 'balance', replyAr: 'اختيار ذكي. لا إفراط ولا تدمير للخطوط.', replyEn: 'Smart choice. No excess, no ruptured lines.' },
          { ar: 'أضف طاقة قصوى لهزيمة الآلات.', en: 'Maximize output to crush the machines.', flag: 'reveal', rel: 8, align: 'iron', replyAr: 'سأعدّ برج نوفا لأقصى قدرة، لكن تحمّل ارتداده.', replyEn: 'I will tune Nova’s Tower to max output—handle the recoil.' }
        ]
      }
    ],
    SEER: [
      {
        id: 'D_SEER_C2_MEM_002',
        requiresFlag: 'mercy',
        textAr: 'رأيتُ أثر رحمتك في سجل المناطق... الصدع يهدأ قليلاً حين نسمع أصحابه لا حين نكتمهم.',
        textEn: 'I saw the trace of your mercy in the region ledger... the rift calms when we listen.',
        choices: [
          { ar: 'سنفهم سبب الصدع قبل أن نغلقه.', en: 'We will understand the rift before we seal it.', flag: 'clue', rel: 12, align: 'balance', replyAr: 'هذه هي الحكمة التي فقدها المجلس.', replyEn: 'That is the wisdom the Council lost.' }
        ]
      },
      {
        id: 'D_SEER_C1_ARCH_001',
        textAr: 'الذاكرة ثلاث طبقات: وقائع لا تتبدّل، وعلاقات تتنفس، ومناطق تذكر خطواتك.',
        textEn: 'Memory has three layers: unshifting facts, living relationships, and regions that remember your steps.',
        choices: [
          { ar: 'أريد حفظ كل حقيقة مهما كانت مؤلمة.', en: 'Preserve every truth, however painful.', flag: 'reveal', rel: 14, align: 'balance', replyAr: 'إذن لا تهرب من أختام القبو الثلاثة حين يحين أوانها.', replyEn: 'Then do not flee the three basement seals when their time arrives.' },
          { ar: 'الرحمة أهم من السجلات الجافة.', en: 'Mercy matters more than cold records.', flag: 'mercy', rel: 12, align: 'magic', replyAr: 'ولعل الرحمة هي المفتاح الذي لم يجرّبه مجلس الساعات.', replyEn: 'Perhaps mercy is the key the Council of Hours never tried.' }
        ]
      }
    ],
    RIFQ: [
      {
        id: 'D_RIFQ_C1_TEA_001',
        textAr: 'خذ رشفة من شاي الزمن... دفء بسيط يُنقذ قلباً أرهقته الرحلة.',
        textEn: 'Take a sip of Time Tea... simple warmth saves a heart worn by travel.',
        choices: [
          { ar: 'شكراً لك، النُزل بيتنا جميعاً.', en: 'Thank you—the Tavern is home to us all.', flag: 'mercy', rel: 14, align: 'balance', replyAr: 'ودائماً سيكون هناك كوب دافئ ينتظرك.', replyEn: 'A warm cup will always be waiting for you.' }
        ]
      }
    ],
    MIRA: [
      {
        id: 'D_MIRA_C1_SHOP_001',
        textAr: 'أقايض شظايا الزمن بالجرع والمؤن. بعض الضيوف دفعوا بذكرياتهم... هل تفتح قائمة التجارة من دفتر الحارس؟',
        textEn: 'I trade Time Shards for tonics and supplies. Check the Inventory tab in your Keeper’s Notebook to trade.',
        choices: [
          { ar: 'لن أسمح لأحد أن يفقد ذكرياته مقابل ثمن.', en: 'I won’t let anyone pay with memories.', flag: 'mercy', rel: 12, align: 'balance', replyAr: 'إذن سأُهديك حسماً معنوياً واحتراماً حقيقياً.', replyEn: 'Then you earn my genuine respect.' },
          { ar: 'الصفقة صفقة يا ميرا.', en: 'A deal is a deal, Mira.', flag: 'monopoly', rel: 5, align: 'iron', replyAr: 'عملية واضحة... لكن تذكّر أن للربح ثمناً.', replyEn: 'Clean business... just remember profit has a cost.' }
        ]
      }
    ],
    YAMEN: [
      {
        id: 'D_YAMEN_C2_MEM_002',
        requiresFlag: 'rescue',
        textAr: 'أهل الجذور يهمسون باسمك بخير. بركة الهمس صارت أكثر صفاءً منذ قدومك.',
        textEn: 'The Root Folk speak kindly of your name. The Whispering Pool runs clearer since you came.',
        choices: [
          { ar: 'الغابة تستحق أن تحيا بسلام.', en: 'The forest deserves to live in peace.', flag: 'balance', rel: 10, align: 'balance', replyAr: 'وستبقى دروبها مفتوحة لك دائماً.', replyEn: 'Its paths will always stay open to you.' }
        ]
      },
      {
        id: 'D_YAMEN_C1_FOREST_001',
        textAr: 'الغابة المنسية تضطرب كلما اقترب حارس الجذر من بركة الهمس. أنقذ الممر أولاً.',
        textEn: 'The Forgotten Forest stirs whenever the Root Warden nears the Whispering Pool. Secure the path first.',
        choices: [
          { ar: 'سأحمي أهل الجذور وأستمع لهم.', en: 'I will protect and listen to the Root Folk.', flag: 'rescue', rel: 14, align: 'balance', replyAr: 'الجذور تذكرك بالخير منذ هذه اللحظة.', replyEn: 'The roots remember your kindness from this moment.' }
        ]
      }
    ],
    LIAN: [
      {
        id: 'D_LIAN_C1_OBS_001',
        textAr: 'النجوم العالقة هنا تعكس احتمالات لم تحدث بعد. خذ زجاج البركة وأره للعراف.',
        textEn: 'The trapped stars here reflect unlived possibilities. Take the Pool Glass to the Seer.',
        choices: [
          { ar: 'سأحفظ هذا الدليل بعناية.', en: 'I will guard this clue carefully.', flag: 'clue', rel: 12, align: 'magic', replyAr: 'كل دليل يقرّبنا من حقيقة إليارا.', replyEn: 'Every clue brings us closer to Elyara’s truth.' }
        ]
      }
    ],
    SALEM: [
      {
        id: 'D_SALEM_C1_YARD_001',
        textAr: 'مطرقتي تحطّم دروع اللحاء... استخدمها بحكمة ولا تنسَ أن للخشب روحاً.',
        textEn: 'My hammer shatters bark armor... use it wisely and remember wood has spirit.',
        choices: [
          { ar: 'أعدك أن أستخدم القوة للحماية فقط.', en: 'I promise to use strength only to protect.', flag: 'promise', rel: 14, align: 'balance', replyAr: 'خذ بطاقة مطرقة سالم... تستحقها.', replyEn: 'Take Salem’s Hammer card—you earned it.' }
        ]
      }
    ],
    KIAN: [
      {
        id: 'D_KIAN_C2_MKT_001',
        textAr: 'السوق القديم يبيع الوعود المؤجلة. هل تساعدنا في كشف عمدة السوق؟',
        textEn: 'The Old Market sells deferred promises. Will you help us expose the Market Mayor?',
        choices: [
          { ar: 'سأكسر احتكار السنوات.', en: 'I will break the monopoly on years.', flag: 'rescue', rel: 12, align: 'balance', replyAr: 'الرابطة كلها ستتذكر وقفتك.', replyEn: 'The whole guild will remember your stand.' },
          { ar: 'ربما أستفيد من نظامه إن أحسنت إدارته.', en: 'Perhaps his system works under better control.', flag: 'monopoly', rel: 2, align: 'iron', replyAr: 'طموح جريء... وقد يكون خطيراً.', replyEn: 'Bold ambition... and perhaps dangerous.' }
        ]
      }
    ],
    ILEN: [
      {
        id: 'D_ILEN_C2_SEED_001',
        textAr: 'هذه البذرة تعيش في زمنين معاً. اعتنِ بها وستشفيك حين يضيق الصدع.',
        textEn: 'This seed lives in two eras at once. Tend it and it will heal you when the rift tightens.',
        choices: [
          { ar: 'سأصونها كرمز للتوازن.', en: 'I will cherish it as a symbol of balance.', flag: 'balance', rel: 14, align: 'magic', replyAr: 'الطبيعة والزمن لا يفترقان حين نُحسن الإصغاء.', replyEn: 'Nature and time never part when we listen well.' }
        ]
      }
    ],
    MASKED: [
      {
        id: 'D_MASKED_C2_SPY_001',
        textAr: 'عمدة السوق يخفي مفاتيح السنوات المسروقة خلف قصر السجلات. لا تثق بكل عقد مكتوب.',
        textEn: 'The Mayor hides stolen year-keys behind the Hall of Records. Trust no written contract blindly.',
        choices: [
          { ar: 'شكراً على التحذير، سأتحقق بنفسي.', en: 'Thanks for the warning—I will verify it myself.', flag: 'clue', rel: 10, align: 'balance', replyAr: 'الظلال لا تخون من يحترم الحقيقة.', replyEn: 'Shadows never betray those who respect truth.' }
        ]
      }
    ],
    FAHR: [
      {
        id: 'D_FAHR_C2_REG_001',
        textAr: 'أوثّق كل وعد يُقطع هنا. لا شيء يختفي من السجلات حتى لو طمره الغبار.',
        textEn: 'I document every oath made here. Nothing vanishes from the ledgers, even beneath dust.',
        choices: [
          { ar: 'أضف حقيقتنا إلى السجل.', en: 'Add our truth to the ledger.', flag: 'reveal', rel: 12, align: 'balance', replyAr: 'تم التوثيق باسم حارس النُزل.', replyEn: 'Recorded in the name of the Tavern Keeper.' }
        ]
      }
    ],
    YARA: [
      {
        id: 'D_YARA_C3_HUB_001',
        textAr: 'وحدات المدينة تحمي بروتوكولاً قديماً يرفض التقدّم نحو الغد. ساعدني في إعادتها للحياة.',
        textEn: 'City Units enforce an old protocol refusing tomorrow. Help me restore the hub.',
        choices: [
          { ar: 'سننقذ المدينة دون محو ذاكرتها.', en: 'We will save the city without erasing its memory.', flag: 'rescue', rel: 14, align: 'balance', replyAr: 'هذا بالضبط ما تحتاجه أطلال المستقبل.', replyEn: 'That is exactly what the Future Ruins need.' }
        ]
      }
    ],
    NIBRAS: [
      {
        id: 'D_NIBRAS_C3_GAR_001',
        textAr: 'ريشتي لا يجف حبرها لأن المدينة ما زالت تنتظر نهاية جملتها الأخيرة.',
        textEn: 'My quill never dries because the city still awaits the end of its last sentence.',
        choices: [
          { ar: 'سنكتب لها فصلاً جديداً.', en: 'We will write it a new chapter.', flag: 'promise', rel: 14, align: 'magic', replyAr: 'خذها... حكاية لا تنتهي تبدأ هنا.', replyEn: 'Take it... an endless tale begins here.' }
        ]
      }
    ],
    DAL: [
      {
        id: 'D_DAL_C3_DRN_001',
        textAr: 'سؤال مسجل: لماذا يتمسك البشر بلحظة واحدة رغم ألمها؟',
        textEn: 'Logged query: Why do humans cling to a single moment despite its pain?',
        choices: [
          { ar: 'لأن فيها من نحب، حتى لو تغيّر الغد.', en: 'Because the ones we love lived there.', flag: 'mercy', rel: 16, align: 'balance', replyAr: 'تم تحديث وحدة الذاكرة... شكراً أيها الحارس.', replyEn: 'Memory unit updated... thank you, Keeper.' },
          { ar: 'لأن الخلل يجب أن يُصحَّح بقواعد صارمة.', en: 'Flaws must be corrected with strict rules.', flag: 'monopoly', rel: 4, align: 'iron', replyAr: 'تم تسجيل الأمر التنفيذي... لكنه يبدو بارداً.', replyEn: 'Executive directive logged... yet it feels cold.' }
        ]
      }
    ],
    RUBA: [
      {
        id: 'D_RUBA_C3_ARC_001',
        textAr: 'الأرشيف البارد يحتفظ بشريط صوت إليارا. اسمعه قبل أن تحكم عليها.',
        textEn: 'The Cold Archive keeps Elyara’s audio tape. Listen before you judge her.',
        choices: [
          { ar: 'سأستمع وأحكم بالعدل والرحمة.', en: 'I will listen and judge with fairness and mercy.', flag: 'mercy', rel: 12, align: 'balance', replyAr: 'هذا هو جوهر عمل العراف والنُزل معاً.', replyEn: 'That is the heart of both the Seer and the Tavern.' }
        ]
      }
    ],
    ELYARA: [
      {
        id: 'D_ELYARA_C4_HALL_001',
        textAr: 'جمّدتُ لحظة واحدة لأُنقذ ابنتي ومدينتي... فلم أتوقع أن تولد منها أصوات تصرخ ألّا نفقد شيئاً.',
        textEn: 'I froze one moment to save my daughter and city... never expecting voices screaming never to lose a thing.',
        choices: [
          { ar: 'سأفتح الباب بتوازن: نحفظ الذكرى ونمضي نحو الغد.', en: 'I will open the door with balance: honor memory and move forward.', flag: 'balance', rel: 18, align: 'balance', replyAr: 'إذن أتمم ما عجزتُ عنه... وأعد الصدع إلى سكونه.', replyEn: 'Then finish what I could not... and return the rift to rest.' },
          { ar: 'سأفرض نظاماً حديدياً يمنع تكرار الفوضى.', en: 'I will enforce iron order so chaos never repeats.', flag: 'monopoly', rel: -10, align: 'iron', replyAr: 'إن أغلقتَ كل باب، فسيبقى الغد واحداً بلا روح.', replyEn: 'If you seal every door, tomorrow becomes soulless.' },
          { ar: 'سأطلق كل شظايا السحر والاحتمالات.', en: 'I will unleash every shard of magic and possibility.', flag: 'sacrifice', rel: 10, align: 'magic', replyAr: 'قد يولّد ذلك عصراً ذهبياً... لا يعرف السكون أبداً.', replyEn: 'That may birth a golden age that never rests.' }
        ]
      }
    ],
    ECHO: [
      {
        id: 'D_ECHO_C5_CORE_001',
        textAr: 'لا تدعهم يفقدون شيئاً! كل احتمال لم يعيشوه يصرخ في مركز الساعة!',
        textEn: 'Do not let them lose a thing! Every unlived possibility cries out in the Clock Center!',
        choices: [
          { ar: 'الفقدان مؤلم، لكن الحياة لا تمضي بدون باب مفتوح.', en: 'Loss hurts, yet life cannot move without an open door.', flag: 'balance', rel: 10, align: 'balance', replyAr: 'إذن أثبت ذلك في المواجهة الأخيرة.', replyEn: 'Then prove it in the final confrontation.' }
        ]
      }
    ],
    SUHA: [
      {
        id: 'D_SUHA_C1_HALL_001',
        textAr: 'موسيقى النُزل هي المرساة التي تُعيد القلوب من عواصف الصدع.',
        textEn: 'The Tavern’s melody is the anchor that brings hearts back from rift storms.',
        choices: [
          { ar: 'اعزفي لنا لحناً يمنحنا الأمل.', en: 'Play us a melody that brings hope.', flag: 'loyalty', rel: 14, align: 'magic', replyAr: 'خذ بطاقة لحن سهى لترافقك في رحلتك.', replyEn: 'Take Suha’s Melody card to accompany your journey.' }
        ]
      }
    ],
    MAZEN: [
      {
        id: 'D_MAZEN_C2_COUR_001',
        textAr: 'الرسائل بين العصور أمانة أثقل من الذهب. أوصل رسالة السوق إلى المستقبل حين تجده.',
        textEn: 'Letters between eras weigh more than gold. Carry the market’s word into the future.',
        choices: [
          { ar: 'سأحافظ عليها حتى تصل.', en: 'I will keep it safe until it arrives.', flag: 'promise', rel: 12, align: 'balance', replyAr: 'هكذا تظل العصور متصلة لا متقاطعة.', replyEn: 'That keeps eras connected instead of severed.' }
        ]
      }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.DIALOGUES;
  }
})(typeof window !== 'undefined' ? window : globalThis);
