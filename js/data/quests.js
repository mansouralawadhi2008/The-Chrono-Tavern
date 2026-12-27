/**
 * The Chrono-Tavern | All 46 Canonical Quests (F01-F12, M01-M12, T01-T12, R01-R10)
 * Synced verbatim to Design Bible Section 8 titles & openings, with NPC homeMaps aligned to v1.6+ characters.js
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.QUESTS = [
    // سلسلة الغابة المنسية — Forgotten Forest (F01–F12)
    // Region NPCs: YAMEN, YARA, NIBRAS | Tavern hub: ARTHUR, NOVA, SEER, RIFQ, MIRA, SUHA, MAZEN
    {
      id: 'F01', region: 'forest', chapter: 1, giver: 'ARTHUR', targetType: 'talk', target: 'YAMEN', goal: 1,
      rewardShards: 20, rewardMat: 'root_wood', rewardMatQty: 1, rewardCard: null,
      ar: 'أثر لا يخص أحداً', en: 'A Trace Belonging to No One',
      descAr: 'آثار أقدام تنتهي عند جذع في الغابة المنسية. تحدّث مع يامن لمعرفة ما احتجزته الجذور.',
      descEn: 'Footprints end at a trunk in the Forgotten Forest. Speak with Yamen to learn what the roots hold.',
      outcomeAr: 'كشف يارا وفتح بركة الهمس.', outcomeEn: 'Reveal Yara and open the Whispering Pool.'
    },
    {
      id: 'F02', region: 'forest', chapter: 1, giver: 'ARTHUR', targetType: 'kill', target: 'root_bug', goal: 2,
      rewardShards: 22, rewardMat: 'root_wood', rewardMatQty: 2,
      ar: 'الترس المفقود', en: 'The Missing Gear',
      descAr: 'يبحث آرثر عن ترس يحمل نقشاً تقنياً غريباً؛ اقضِ على حشرتين من حشرات الجذر لاستعادته.',
      descEn: 'Arthur seeks a gear with strange technical markings. Defeat 2 Root Beetles to recover it.',
      outcomeAr: 'ربط الماضي بالمستقبل.', outcomeEn: 'Link the past to the future.'
    },
    {
      id: 'F03', region: 'forest', chapter: 1, giver: 'YARA', targetType: 'kill', target: 'echo_wolf', goal: 2,
      rewardShards: 26, rewardMat: 'root_wood', rewardMatQty: 2,
      ar: 'ماء يتذكر', en: 'Water That Remembers',
      descAr: 'تنظيف بركة الهمس من شظايا تكرر الذكريات؛ أبعد ذئبين من ذئاب الصدى عن البركة.',
      descEn: 'Cleanse the Whispering Pool of repeating shards by driving away 2 Echo Wolves.',
      outcomeAr: 'كشف مشهد من تجربة المجلس.', outcomeEn: 'Reveal a scene from the Council experiment.'
    },
    {
      id: 'F04', region: 'forest', chapter: 1, giver: 'YAMEN', targetType: 'talk', target: 'SALEM', goal: 1,
      rewardShards: 24, rewardCard: 'salem_hammer',
      ar: 'خشب لا يموت', en: 'Wood That Never Dies',
      descAr: 'يامن يرفض قطع شجرة يحتاجها سالم لدعامة البوابة؛ قابل سالم في السوق القديم للتوصل إلى بديل.',
      descEn: 'Yamen refuses to cut a tree Salem needs for the gate. Meet Salem in the Old Market to find an alternative.',
      outcomeAr: 'الاختيار بين مورد سريع ومادة بديلة.', outcomeEn: 'Choose between a fast resource and an alternative material.'
    },
    {
      id: 'F05', region: 'forest', chapter: 1, giver: 'YARA', targetType: 'talk', target: 'YARA', goal: 1,
      rewardShards: 25, rewardRelic: 'pool_glass',
      ar: 'الصياد الذي عاد صغيراً', en: 'The Hunter Who Returned Young',
      descAr: 'صياد عاد أصغر وفقد ذكرى ابنته؛ استعن بيارا عند بركة الهمس في الغابة لاستعادة أثره.',
      descEn: 'A hunter returned younger with no memory of his daughter. Consult Yara at the Whispering Pool.',
      outcomeAr: 'إنقاذ لا يعتمد على القتال.', outcomeEn: 'A rescue achieved without combat.'
    },
    {
      id: 'F06', region: 'forest', chapter: 1, giver: 'YAMEN', targetType: 'kill', target: 'bark_guard', goal: 2,
      rewardShards: 30, rewardMat: 'root_wood', rewardMatQty: 3,
      ar: 'أصوات تحت التراب', en: 'Voices Beneath the Soil',
      descAr: 'نداءات عمال منجم اختفى؛ تغلّب على حارسَي لحاء للوصول إلى مصدر الأصوات.',
      descEn: 'Calls echo from a vanished mine. Defeat 2 Bark Sentinels to reach the source.',
      outcomeAr: 'إثبات أن الصدع يأخذ أماكن لا أشخاصاً فقط.', outcomeEn: 'Proof that the Rift takes places, not only people.'
    },
    {
      id: 'F07', region: 'forest', chapter: 1, giver: 'MIRA', targetType: 'talk', target: 'MIRA', goal: 1,
      rewardShards: 20, rewardRelic: 'mira_list',
      ar: 'بذرة من غد', en: 'A Seed from Tomorrow',
      descAr: 'عُثر على بذرة مستقبلية تُزرع دون إتلاف المحلي؛ عُد إلى ميرا في النُزل لتنسيق حفظها.',
      descEn: 'A future seed must be planted without harming native flora. Return to Mira in the Tavern.',
      outcomeAr: 'فتح رابط الغابة بالحديقة.', outcomeEn: 'Link the Forest to the Future Dome garden.'
    },
    {
      id: 'F08', region: 'forest', chapter: 1, giver: 'ARTHUR', targetType: 'boss', target: 'boss_root_warden', goal: 1,
      rewardShards: 60, rewardMat: 'root_wood', rewardMatQty: 4, rewardCard: 'root_guardian', rewardRelic: 'observatory_key', advanceChapter: 2,
      ar: 'حارس الجذر', en: 'The Root Warden',
      descAr: 'شجرة واعية تدافع عن نفسها بسبب الشظايا؛ واجه حارس الجذر في الغابة لفتح السوق القديم.',
      descEn: 'A sentient tree defends itself due to shards. Confront the Root Warden to unlock the Old Market.',
      outcomeAr: 'حجر تثبيت أو مصالحة مع الحارس.', outcomeEn: 'A stabilization stone or truce with the Warden.'
    },
    {
      id: 'F09', region: 'forest', chapter: 1, giver: 'NIBRAS', targetType: 'talk', target: 'NIBRAS', goal: 1,
      rewardShards: 28, rewardCard: 'suha_melody',
      ar: 'حكاية نبراس', en: "Nibras's Tale",
      descAr: 'ساعد الصبي نبراس العالق بين يومين في الغابة المنسية على تذكر يومه.',
      descEn: 'Help Nibras, the boy caught between two days in the Forgotten Forest, remember his day.',
      outcomeAr: 'مفتاح لغز الصدع.', outcomeEn: 'Key to the Rift mystery.'
    },
    {
      id: 'F10', region: 'forest', chapter: 1, giver: 'YAMEN', targetType: 'kill', target: 'echo_wolf', goal: 3,
      rewardShards: 32, rewardMat: 'root_wood', rewardMatQty: 2,
      ar: 'طريق العودة', en: 'The Way Home',
      descAr: 'الصياد يختار العودة أو البقاء مع عائلته الجديدة؛ أمّن الممر بإبعاد 3 من ذئاب الصدى.',
      descEn: 'The hunter chooses between returning or staying. Secure the path by scattering 3 Echo Wolves.',
      outcomeAr: 'اختبار معنى العودة.', outcomeEn: 'Testing the meaning of return.'
    },
    {
      id: 'F11', region: 'forest', chapter: 1, giver: 'SEER', targetType: 'talk', target: 'SEER', goal: 1,
      rewardShards: 26, rewardSeal: 1,
      ar: 'شجرة الأسماء', en: 'Tree of Names',
      descAr: 'جمع أسماء الأشجار التي نسيها يامن وكتابتها؛ عُد بها إلى سليم العراف في النُزل لنيل ختم الجذور.',
      descEn: 'Record the tree names Yamen forgot and bring them to Salim the Seer in the Tavern.',
      outcomeAr: 'تقوية مسار التوازن.', outcomeEn: 'Strengthens the path of Balance.'
    },
    {
      id: 'F12', region: 'forest', chapter: 1, giver: 'RIFQ', targetType: 'talk', target: 'RIFQ', goal: 1,
      rewardShards: 30, rewardItem: 'potion_tea',
      ar: 'الجسر الذي ينتظر', en: 'The Bridge That Waits',
      descAr: 'إصلاح جسر بتعاون يامن وسالم وإيلين؛ نسّق المواد مع رفق في النُزل.',
      descEn: 'Repair a bridge uniting Yamen, Salem, and Ilen. Coordinate supplies with Rifq in the Tavern.',
      outcomeAr: 'إثبات إمكان دمج حلول العصور.', outcomeEn: 'Proves solutions from different eras can unite.'
    },

    // سلسلة السوق القديم — Old Market (M01–M12)
    // Region NPCs: LIAN, SALEM, MASKED, FAHR, RUBA
    {
      id: 'M01', region: 'market', chapter: 2, giver: 'ARTHUR', targetType: 'talk', target: 'LIAN', goal: 1,
      rewardShards: 28, rewardMat: 'market_brass', rewardMatQty: 1,
      ar: 'فاتورة السنوات', en: 'Invoice of Years',
      descAr: 'ليان تطلب مقارنة فاتورتين لشخص واحد؛ سافر إلى السوق القديم وتحدّث مع ليان.',
      descEn: 'Lian asks you to compare two invoices for one person. Travel to the Old Market and speak with Lian.',
      outcomeAr: 'كشف اقتطاع ذكريات الفقراء.', outcomeEn: 'Exposes the deduction of memories from the poor.'
    },
    {
      id: 'M02', region: 'market', chapter: 2, giver: 'LIAN', targetType: 'kill', target: 'shadow_thief', goal: 2,
      rewardShards: 30, rewardMat: 'market_brass', rewardMatQty: 2,
      ar: 'رسالة في زقاق النحاس', en: 'Message in Brass Alley',
      descAr: 'توصيل رسالة لصانع الساعات سالم دون كشف حاملها؛ أوقف لصّي ظل في زقاق النحاس.',
      descEn: 'Deliver a message to clockmaker Salem unnoticed. Stop 2 Shadow Thieves in Brass Alley.',
      outcomeAr: 'التسلل أو التمويه أو المواجهة.', outcomeEn: 'Stealth, disguise, or confrontation.'
    },
    {
      id: 'M03', region: 'market', chapter: 2, giver: 'FAHR', targetType: 'talk', target: 'FAHR', goal: 1,
      rewardShards: 32, rewardCard: 'ilen_seed', rewardRelic: 'ilen_seed_relic',
      ar: 'ميزان مائل', en: 'A Tilted Scale',
      descAr: 'العمدة فهر يعبث بالميزان لإظهار التجار مدينين؛ واجه فهر في السوق القديم.',
      descEn: 'Mayor Fahr rigs the scales to trap merchants in debt. Confront Fahr in the Old Market.',
      outcomeAr: 'كشف التلاعب الاقتصادي.', outcomeEn: 'Exposes the economic manipulation.'
    },
    {
      id: 'M04', region: 'market', chapter: 2, giver: 'RUBA', targetType: 'talk', target: 'RUBA', goal: 1,
      rewardShards: 28, rewardMat: 'market_brass', rewardMatQty: 2,
      ar: 'وصفة مسروقة', en: 'A Stolen Recipe',
      descAr: 'رُبى تبحث عن وصفة طبية سُجلت باسم تاجر نافذ؛ تحدّث مع رُبى في السوق القديم.',
      descEn: 'Ruba searches for a remedy recipe claimed by a wealthy trader. Speak with Ruba in the Old Market.',
      outcomeAr: 'إعادة المعرفة أو استخدامها لعلاج الجميع.', outcomeEn: 'Return the knowledge or share it freely.'
    },
    {
      id: 'M05', region: 'market', chapter: 2, giver: 'LIAN', targetType: 'talk', target: 'MASKED', goal: 1,
      rewardShards: 35, rewardMat: 'market_brass', rewardMatQty: 2,
      ar: 'شاهد لا يتذكر', en: 'A Witness Who Forgets',
      descAr: 'شاهد فقد ذاكرته بعد عقد السنوات؛ ابحث عن أثر مادي بالتحدث مع الحارس المقنّع.',
      descEn: 'A witness lost their memory after a Year Contract. Seek a physical clue with the Masked Guard.',
      outcomeAr: 'البحث عن أثر مادي.', outcomeEn: 'Searching for tangible proof.'
    },
    {
      id: 'M06', region: 'market', chapter: 2, giver: 'MAZEN', targetType: 'talk', target: 'MAZEN', goal: 1,
      rewardShards: 28, rewardItem: 'potion_amber',
      ar: 'باب السجلات', en: 'Door of Records',
      descAr: 'الأرشيف يحتاج ثلاث شهادات متعارضة؛ راجع سجل مازن في النُزل للتحقق قبل الاتهام.',
      descEn: 'The archive requires three conflicting testimonies. Review Mazen’s record in the Tavern first.',
      outcomeAr: 'التحقق قبل الاتهام.', outcomeEn: 'Verify before accusing.'
    },
    {
      id: 'M07', region: 'market', chapter: 2, giver: 'MASKED', targetType: 'kill', target: 'contract_guard', goal: 2,
      rewardShards: 36, rewardMat: 'market_brass', rewardMatQty: 2,
      ar: 'الحارس المقنع', en: 'The Masked Guard',
      descAr: 'الحارس يمنع الناس من المخزن بحجة الحماية؛ تغلّب على حارسَي عقد عند بوابة المخزن.',
      descEn: 'The guard seals the vault in the name of safety. Defeat 2 Contract Guards at the gate.',
      outcomeAr: 'إقناعه أو مواجهته.', outcomeEn: 'Persuade or confront him.'
    },
    {
      id: 'M08', region: 'market', chapter: 2, giver: 'LIAN', targetType: 'kill', target: 'year_watcher', goal: 2,
      rewardShards: 38, rewardMat: 'market_brass', rewardMatQty: 2,
      ar: 'ليلة السوق', en: 'Night of the Market',
      descAr: 'إعلان السجلات واستعادة الثقة؛ اعترض اثنين من مراقبي السنوات لإتمام الإعلان.',
      descEn: 'Publish the ledgers and restore trust. Intercept 2 Year Watchers guarding the square.',
      outcomeAr: 'اختبار سمعة اللاعب.', outcomeEn: 'Tests the player’s reputation.'
    },
    {
      id: 'M09', region: 'market', chapter: 2, giver: 'FAHR', targetType: 'kill', target: 'shadow_thief', goal: 3,
      rewardShards: 40, rewardCard: 'market_shadow',
      ar: 'العمدة والمرآة', en: 'The Mayor and the Mirror',
      descAr: 'فهر يبرر بيع السنوات بالخوف من الانهيار؛ أوقف 3 لصوص ظل وكشف تراجعه أو محاسبته.',
      descEn: 'Fahr justifies selling years out of fear of collapse. Stop 3 Shadow Thieves to press accountability.',
      outcomeAr: 'تراجع أو محاسبة.', outcomeEn: 'Reform or accountability.'
    },
    {
      id: 'M10', region: 'market', chapter: 2, giver: 'NOVA', targetType: 'talk', target: 'NOVA', goal: 1,
      rewardShards: 34, rewardMat: 'market_brass', rewardMatQty: 1,
      ar: 'عقد بلا توقيع', en: 'An Unsigned Contract',
      descAr: 'عقد لا يحمل توقيعاً لكنه يلزم الجميع؛ سلّم نسخته إلى نوفا في النُزل لكشف أثر الصدى.',
      descEn: 'An unsigned contract binds everyone. Deliver it to Nova in the Tavern to trace the Echo.',
      outcomeAr: 'كشف أثر الصدى.', outcomeEn: 'Reveals the Echo’s signature.'
    },
    {
      id: 'M11', region: 'market', chapter: 2, giver: 'SALEM', targetType: 'talk', target: 'SALEM', goal: 1,
      rewardShards: 36, rewardSeal: 1,
      ar: 'ساعة سالم', en: "Salem's Clock",
      descAr: 'إصلاح أداة تفتح سجلاً مخفياً؛ ساعد سالم صانع الساعات في السوق لتحمل مسؤوليته ونيل ختم السوق.',
      descEn: 'Repair a tool that unlocks a hidden ledger. Help Salem in the Market and earn the Market Seal.',
      outcomeAr: 'سالم يتحمل مسؤوليته.', outcomeEn: 'Salem accepts responsibility.'
    },
    {
      id: 'M12', region: 'market', chapter: 2, giver: 'LIAN', targetType: 'boss', target: 'boss_market_mayor', goal: 1,
      rewardShards: 75, rewardMat: 'market_brass', rewardMatQty: 4, rewardRelic: 'market_bell', advanceChapter: 3,
      ar: 'سوق يتذكر', en: 'A Market That Remembers',
      descAr: 'اختيار طريقة حفظ السجلات بعد الإصلاح؛ اهزم عمدة السوق لتفتح طريق أطلال المستقبل.',
      descEn: 'Decide how records are kept after reform. Defeat the Market Mayor to unlock the Future Ruins.',
      outcomeAr: 'معرفة عامة أو محتكرة أو موزعة.', outcomeEn: 'Public, monopolized, or distributed knowledge.'
    },

    // سلسلة أطلال المستقبل — Future Ruins (T01–T12)
    // Region NPCs: KIAN, ILEN, DAL
    {
      id: 'T01', region: 'future', chapter: 3, giver: 'NOVA', targetType: 'talk', target: 'KIAN', goal: 1,
      rewardShards: 36, rewardMat: 'energy_core', rewardMatQty: 1,
      ar: 'أمر متناقض', en: 'A Contradictory Directive',
      descAr: 'نوفا تفحص روبوتاً يكرر أمرين متعارضين؛ ادخل أطلال المستقبل وتحدّث مع كيان.',
      descEn: 'Nova examines a robot looping two conflicting orders. Enter the Future Ruins and speak with Kian.',
      outcomeAr: 'كشف بقاء الأوامر القديمة.', outcomeEn: 'Reveals that old directives persist.'
    },
    {
      id: 'T02', region: 'future', chapter: 3, giver: 'ILEN', targetType: 'talk', target: 'ILEN', goal: 1,
      rewardShards: 40, rewardMat: 'energy_core', rewardMatQty: 2,
      ar: 'بذرة في الزجاج', en: 'A Seed Under Glass',
      descAr: 'إيلين تحمي بذرة من نظام التعقيم في القبة؛ تحدّث مع إيلين في أطلال المستقبل.',
      descEn: 'Ilen protects a seed from sterilization inside the dome. Speak with Ilen in the Future Ruins.',
      outcomeAr: 'السلامة المطلقة أم تجربة محسوبة.', outcomeEn: 'Absolute safety vs calculated growth.'
    },
    {
      id: 'T03', region: 'future', chapter: 3, giver: 'KIAN', targetType: 'kill', target: 'sentry_drone', goal: 2,
      rewardShards: 38, rewardRelic: 'nibras_quill',
      ar: 'نواة الطاقة', en: 'The Energy Core',
      descAr: 'استعادة نواة لتشغيل مختبر نوفا؛ عطّل دروني حراسة في محطة النقل.',
      descEn: 'Recover a core to power Nova’s lab. Disable 2 Sentry Drones at the transit hub.',
      outcomeAr: 'فتح تقنيات الاستدعاء.', outcomeEn: 'Unlocks summoning technologies.'
    },
    {
      id: 'T04', region: 'future', chapter: 3, giver: 'DAL', targetType: 'talk', target: 'DAL', goal: 1,
      rewardShards: 42, rewardCard: 'dal_drone',
      ar: 'سجل دال', en: "Dal's Log",
      descAr: 'درون دال يفقد سجله بعد نبضة؛ تحدّث مع دال في مجمع الطاقة لحماية ذاكرته لا إعادة ضبطها.',
      descEn: 'Scout drone Dal loses its log after a pulse. Speak with Dal to protect its memory rather than reset it.',
      outcomeAr: 'حماية الذاكرة لا إعادة ضبطها.', outcomeEn: 'Protect memory instead of resetting it.'
    },
    {
      id: 'T05', region: 'future', chapter: 3, giver: 'KIAN', targetType: 'kill', target: 'rogue_bot', goal: 2,
      rewardShards: 40, rewardMat: 'energy_core', rewardMatQty: 2,
      ar: 'المحطة الصامتة', en: 'The Silent Station',
      descAr: 'وحدات الصيانة تبحث عن سبب توقف النقل؛ أوقف روبوتين مضطربين للوصول إلى سجل المغادرة.',
      descEn: 'Maintenance units investigate the halted station. Stop 2 Rogue Bots to read the departure log.',
      outcomeAr: 'الناس غادروا المدينة باختيارهم.', outcomeEn: 'Residents left the city by choice.'
    },
    {
      id: 'T06', region: 'future', chapter: 3, giver: 'DAL', targetType: 'kill', target: 'command_turret', goal: 2,
      rewardShards: 44, rewardMat: 'energy_core', rewardMatQty: 2,
      ar: 'بروتوكول الأمان', en: 'Safety Protocol',
      descAr: 'تعطيل بروتوكول يمنع الروبوتات من مغادرة نطاقها؛ فكّك برجي أوامر يحرسان النطاق.',
      descEn: 'Disable the protocol trapping robots inside their sector. Dismantle 2 Command Turrets.',
      outcomeAr: 'المخاطر والحرية.', outcomeEn: 'Risk and freedom.'
    },
    {
      id: 'T07', region: 'future', chapter: 3, giver: 'KIAN', targetType: 'kill', target: 'sentry_drone', goal: 3,
      rewardShards: 48, rewardMat: 'energy_core', rewardMatQty: 2,
      ar: 'بشر في الأرشيف', en: 'Humans in the Archive',
      descAr: 'كبسولات نوم تحمل أسماء السكان؛ عطّل 3 درونات حراسة للوصول إلى الأرشيف البارد.',
      descEn: 'Sleep pods hold citizens’ names. Disable 3 Sentry Drones to reach the Cold Archive.',
      outcomeAr: 'بعضهم اختار الانتظار طوعاً.', outcomeEn: 'Some chose to wait voluntarily.'
    },
    {
      id: 'T08', region: 'future', chapter: 3, giver: 'NOVA', targetType: 'kill', target: 'rogue_bot', goal: 3,
      rewardShards: 46, rewardCard: 'nova_tower',
      ar: 'الحارسة الأخيرة', en: 'The Last Warden',
      descAr: 'حارسة تمنع الوصول لمركز الأوامر؛ اخترق 3 روبوتات مضطربة لجمع الدليل قبل المواجهة.',
      descEn: 'A warden blocks the Command Center. Break through 3 Rogue Bots to gather evidence.',
      outcomeAr: 'حوار أو مواجهة مدعومة بالدليل.', outcomeEn: 'Evidence-backed dialogue or confrontation.'
    },
    {
      id: 'T09', region: 'future', chapter: 3, giver: 'ARTHUR', targetType: 'talk', target: 'ARTHUR', goal: 1,
      rewardShards: 40, rewardRelic: 'arthur_gear',
      ar: 'صوت المدينة', en: 'Voice of the City',
      descAr: 'جمع أصوات قديمة لإعادة بناء الذاكرة؛ عُد إلى آرثر في النُزل لسماع التسجيل الأول.',
      descEn: 'Collect old city sounds to rebuild memory. Return to Arthur in the Tavern.',
      outcomeAr: 'مقطوعة خاصة.', outcomeEn: 'A special memory track.'
    },
    {
      id: 'T10', region: 'future', chapter: 3, giver: 'SEER', targetType: 'talk', target: 'SEER', goal: 1,
      rewardShards: 45, rewardSeal: 1, rewardRelic: 'council_seal',
      ar: 'قرار نوفا', en: "Nova's Decision",
      descAr: 'نوفا تقرر إيقاف النظام المركزي؛ سلّم الدليل إلى سليم في النُزل لنيل ختم القبو الثالث.',
      descEn: 'Nova considers shutting down the central system. Bring the proof to Salim for the 3rd Basement Seal.',
      outcomeAr: 'اللاعب يقدم دليلاً لا يتخذ القرار عنها.', outcomeEn: 'You present evidence without deciding for her.'
    },
    {
      id: 'T11', region: 'future', chapter: 3, giver: 'ILEN', targetType: 'talk', target: 'NIBRAS', goal: 1,
      rewardShards: 52, rewardItem: 'elixir_echo',
      ar: 'حديقة مشتركة', en: 'A Shared Garden',
      descAr: 'نقل نباتات من الغابة للقبة دون فرض التربة؛ تحدّث مع نبراس في الغابة المنسية لاختيار شتلة مشتركة.',
      descEn: 'Transfer forest plants to the dome without forcing soil. Speak with Nibras in the Forest.',
      outcomeAr: 'تعاون بيئي.', outcomeEn: 'Ecological cooperation.'
    },
    {
      id: 'T12', region: 'future', chapter: 3, giver: 'KIAN', targetType: 'boss', target: 'boss_protocol_warden', goal: 1,
      rewardShards: 90, rewardMat: 'energy_core', rewardMatQty: 4, rewardRelic: 'audio_tape', advanceChapter: 4,
      ar: 'الغد الذي نختاره', en: 'The Tomorrow We Choose',
      descAr: 'مواجهة آلة ترى الطاعة الحل الوحيد لمنع الخسارة؛ اهزم حارسة البروتوكول لكشف بوابة الصدع.',
      descEn: 'Confront a machine that sees obedience as the only safety. Defeat the Protocol Warden to open the Rift.',
      outcomeAr: 'السؤال الأخلاقي للفصل الخامس.', outcomeEn: 'Sets up Chapter 5’s moral question.'
    },

    // سلسلة بوابة الصدع — Rift Gate (R01–R10)
    // Region NPCs: ELYARA, ECHO
    {
      id: 'R01', region: 'rift', chapter: 4, giver: 'ARTHUR', targetType: 'talk', target: 'ELYARA', goal: 1,
      rewardShards: 50, rewardMat: 'echo_dust', rewardMatQty: 1,
      ar: 'المفتاح ذو الوجهين', en: 'The Two-Faced Key',
      descAr: 'جمع آثار من المناطق لفتح الممر؛ ادخل بوابة الصدع وتحدّث مع إليارا.',
      descEn: 'Gather relics across the eras to open the passage. Enter the Rift Gate and speak with Elyara.',
      outcomeAr: 'الصدع يتغذى على الحلول المنفردة.', outcomeEn: 'The Rift feeds on solitary solutions.'
    },
    {
      id: 'R02', region: 'rift', chapter: 4, giver: 'ELYARA', targetType: 'kill', target: 'traveler_echo', goal: 2,
      rewardShards: 55, rewardMat: 'echo_dust', rewardMatQty: 2,
      ar: 'أسماء المقاعد', en: 'Names on the Seats',
      descAr: 'اكتشاف أسماء أعضاء المجلس؛ هدّئ صدى مسافرَين تائهين لفتح أرشيف القبو.',
      descEn: 'Uncover the names of the Council members. Calm 2 lost Traveler Echoes.',
      outcomeAr: 'فتح أرشيف القبو.', outcomeEn: 'Opens the basement archive.'
    },
    {
      id: 'R03', region: 'rift', chapter: 4, giver: 'SEER', targetType: 'kill', target: 'council_phantom', goal: 2,
      rewardShards: 60, rewardMat: 'echo_dust', rewardMatQty: 2,
      ar: 'اعتراف العرّاف', en: "The Seer's Confession",
      descAr: 'مواجهة سليم لذاكرته؛ واجه شبحَي المجلس لكشف دوره في المجلس.',
      descEn: 'Salim faces his own memory. Confront 2 Council Phantoms to reveal his role.',
      outcomeAr: 'كشف دوره في المجلس.', outcomeEn: 'Reveals his past in the Council.'
    },
    {
      id: 'R04', region: 'rift', chapter: 4, giver: 'ELYARA', targetType: 'talk', target: 'ELYARA', goal: 1,
      rewardShards: 55, rewardCard: 'clock_flash',
      ar: 'المدينة المعلقة', en: 'The Suspended City',
      descAr: 'مشاهدة مشاهد المدينة المجمدة دون تغييرها بالعنف؛ استمع إلى إليارا في قاعة اللحظة.',
      descEn: 'Observe the frozen city without resorting to violence. Speak with Elyara in the Hall of the Moment.',
      outcomeAr: 'التعاطف مع الضحايا.', outcomeEn: 'Empathy for the trapped citizens.'
    },
    {
      id: 'R05', region: 'rift', chapter: 4, giver: 'NOVA', targetType: 'kill', target: 'moment_keeper', goal: 2,
      rewardShards: 65, rewardMat: 'echo_dust', rewardMatQty: 2,
      ar: 'إليارا', en: 'Elyara',
      descAr: 'سماع دوافع إليارا كاملة وفهم الصدى؛ تغلّب على حارسَي اللحظة للوصول إلى قلب الاعتراف.',
      descEn: 'Hear Elyara’s full motives and understand the Echo. Defeat 2 Moment Keepers.',
      outcomeAr: 'فهم الصدى.', outcomeEn: 'Understanding the First Echo.'
    },
    {
      id: 'R06', region: 'rift', chapter: 4, giver: 'ARTHUR', targetType: 'talk', target: 'ARTHUR', goal: 1,
      rewardShards: 50, advanceChapter: 5,
      ar: 'اجتماع الضيوف', en: 'Gathering of Guests',
      descAr: 'دعوة الحلفاء لصياغة اتفاق في النُزل؛ تحدّث مع آرثر لبدء الفصل الخامس.',
      descEn: 'Invite allies to draft an accord at the Tavern. Speak with Arthur to begin Chapter 5.',
      outcomeAr: 'الحضور وفق العلاقات.', outcomeEn: 'Attendance reflects your relationships.'
    },
    {
      id: 'R07', region: 'rift', chapter: 5, giver: 'ECHO', targetType: 'talk', target: 'ECHO', goal: 1,
      rewardShards: 60,
      ar: 'كسر الأمر', en: 'Breaking the Directive',
      descAr: 'تفكيك الأمر إلى حماية واختيار ووداع؛ واجه الصدى الأول بالحوار عند مركز الساعة.',
      descEn: 'Break the directive into protection, choice, and farewell. Speak with the First Echo.',
      outcomeAr: 'إضعاف الصدى.', outcomeEn: 'Weakens the First Echo.'
    },
    {
      id: 'R08', region: 'rift', chapter: 5, giver: 'ELYARA', targetType: 'kill', target: 'traveler_echo', goal: 3,
      rewardShards: 70, rewardMat: 'echo_dust', rewardMatQty: 3,
      ar: 'الطريق الأخير', en: 'The Final Road',
      descAr: 'اختيار طريقة تثبيت الزمن؛ واجه 3 من أصداء المسافرين لتحديد نبرة النهاية.',
      descEn: 'Choose how to stabilize time. Face 3 Traveler Echoes to shape the ending’s tone.',
      outcomeAr: 'تحديد نبرة النهاية.', outcomeEn: 'Defines the ending’s tone.'
    },
    {
      id: 'R09', region: 'rift', chapter: 5, giver: 'SEER', targetType: 'kill', target: 'moment_keeper', goal: 3,
      rewardShards: 75, rewardMat: 'echo_dust', rewardMatQty: 3,
      ar: 'قلب الساعة', en: 'Heart of the Clock',
      descAr: 'مواجهة تجمع القتال والحوار؛ شقّ طريقك بتجاوز 3 من حراس اللحظة لحسم الصدع.',
      descEn: 'A clash of blade and word. Push past 3 Moment Keepers to resolve the Rift.',
      outcomeAr: 'حسم الصدع.', outcomeEn: 'Resolves the Rift.'
    },
    {
      id: 'R10', region: 'rift', chapter: 5, giver: 'ARTHUR', targetType: 'boss', target: 'boss_first_echo', goal: 1,
      rewardShards: 150, rewardMat: 'echo_dust', rewardMatQty: 5, rewardRelic: 'elyara_page', triggerEnding: true,
      ar: 'صباح جديد', en: 'A New Morning',
      descAr: 'اهزم الصدى الأول عند قلب الساعة لفتح مشاهد النهايات وإغلاق المسار.',
      descEn: 'Defeat the First Echo at the Heart of the Clock to trigger the endings and welcome a new morning.',
      outcomeAr: 'إغلاق المسار وفتح ما بعد النهاية.', outcomeEn: 'Closes the arc and unlocks post-ending play.'
    }
  ];

  CT.DATA.getQuest = function (id) {
    return CT.DATA.QUESTS.find((q) => q.id === id) || null;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.QUESTS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
