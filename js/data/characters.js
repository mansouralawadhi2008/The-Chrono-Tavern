/**
 * The Chrono-Tavern | All 20 Canonical Characters (100% Matched to Design Bible Section 5)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.CHARACTERS = [
    { id: 'ARTHUR', ar: 'آرثر', en: 'Arthur', roleAr: 'فارس من المملكة القديمة', roleEn: 'Knight of the Old Kingdom', faction: 'tavern', homeMap: 'tavern', color: '#d97706', accent: '#fef3c7', x: 340, y: 210, bioAr: 'حارس شجاع يربط قيمته بحماية الآخرين. يخاف أن يصبح عبئاً، ويتعلم أن الشجاعة مشاركة.', bioEn: 'A brave knight who defines himself by protecting others.' },
    { id: 'NOVA', ar: 'نوفا', en: 'Nova', roleAr: 'مهندسة من المستقبل', roleEn: 'Engineer from the Future', faction: 'city', homeMap: 'tavern', color: '#0ea5e9', accent: '#e0f2fe', x: 780, y: 210, bioAr: 'ذكية ومباشرة، تخفي حزناً خلف سخرية عملية وتفهم أن النظام الجيد يحمي الاختيار.', bioEn: 'Sharp future engineer learning that good systems protect choice.' },
    { id: 'SEER', ar: 'سليم (العراف)', en: 'Salim (The Seer)', roleAr: 'مسافر بين المسارات', roleEn: 'Traveler Between Paths', faction: 'council', homeMap: 'tavern', color: '#8b5cf6', accent: '#ede9fe', x: 770, y: 400, bioAr: 'هادئ وغامض، كان أصغر أعضاء مجلس الساعات وحذف أسماء الضحايا خوفاً من الصدى.', bioEn: 'Quiet former Council member who erased names out of fear.' },
    { id: 'RIFQ', ar: 'رفق', en: 'Rifq', roleAr: 'تاجر المقتنيات الزمنية', roleEn: 'Relic Merchant', faction: 'market', homeMap: 'tavern', color: '#ec4899', accent: '#fce7f3', x: 190, y: 190, bioAr: 'ساخر ومساوم لكنه لا يسرق؛ يخشى أن يصبح آخر من يتذكر المسافرين الراحلين.', bioEn: 'Sarcastic relic trader who keeps lost travelers’ stories alive.' },
    { id: 'MIRA', ar: 'ميرا', en: 'Mira', roleAr: 'طاهية النُزل', roleEn: 'Tavern Cook', faction: 'tavern', homeMap: 'tavern', color: '#ef4444', accent: '#fee2e2', x: 200, y: 390, bioAr: 'حنونة وعملية وتلاحظ ما لا يقوله الآخرون؛ تجمع العصور حول مائدة واحدة.', bioEn: 'Warm tavern cook uniting eras around a shared table.' },
    { id: 'YAMEN', ar: 'يامن', en: 'Yamen', roleAr: 'حطاب من الغابة', roleEn: 'Forest Woodcutter', faction: 'roots', homeMap: 'forest', color: '#10b981', accent: '#d1fae5', x: 250, y: 310, bioAr: 'قليل الكلام ويفضل الفعل؛ يخشى اختفاء أسماء أشجار الغابة المنسية.', bioEn: 'Quiet woodcutter protecting the names of the Forgotten Forest.' },
    { id: 'LIAN', ar: 'ليان', en: 'Lian', roleAr: 'كاتبة سجلات', roleEn: 'Ledger Writer', faction: 'market', homeMap: 'market', color: '#14b8a6', accent: '#ccfbf1', x: 490, y: 165, bioAr: 'فطنة ودقيقة وتكره التلاعب بالحقائق؛ تسعى لكتابة سجل عام عادل.', bioEn: 'Sharp scribe dedicated to transparent public records.' },
    { id: 'SALEM', ar: 'سالم', en: 'Salem', roleAr: 'صانع ساعات', roleEn: 'Clockmaker', faction: 'tavern', homeMap: 'market', color: '#a16207', accent: '#fef3c7', x: 420, y: 380, bioAr: 'موهوب ومندفع؛ يخشى أنه صنع أداة وسّعت الصدع ويسعى لإصلاحها.', bioEn: 'Gifted clockmaker seeking to repair his past mistakes.' },
    { id: 'KIAN', ar: 'كيان', en: 'Kian', roleAr: 'روبوت صيانة', roleEn: 'Maintenance Robot', faction: 'city', homeMap: 'future', color: '#06b6d4', accent: '#cffafe', x: 270, y: 280, bioAr: 'دقيق ويتعلم النكات والأغاني؛ يخشى أن يكون مجرد أمر برمجي.', bioEn: 'Precise maintenance bot learning to choose for itself.' },
    { id: 'ILEN', ar: 'إيلين', en: 'Ilen', roleAr: 'وحدة زراعية واعية', roleEn: 'Sentient Agri-Unit', faction: 'roots', homeMap: 'future', color: '#22c55e', accent: '#dcfce7', x: 610, y: 210, bioAr: 'هادئة وتتحدث عن البذور كعائلات؛ تحمي الحياة العضوية في القبة.', bioEn: 'Gentle botanical unit protecting seeds as family.' },
    { id: 'MASKED', ar: 'الحارس المقنع', en: 'Masked Guard', roleAr: 'حارس مخزن السنوات', roleEn: 'Vault Guard', faction: 'market', homeMap: 'market', color: '#475569', accent: '#e2e8f0', x: 740, y: 200, bioAr: 'صارم ويبرر المنع بالحماية؛ يخشى الفوضى أكثر من الظلم.', bioEn: 'Stern vault guard who learns stability needs justice.' },
    { id: 'FAHR', ar: 'فهر', en: 'Fahr', roleAr: 'عمدة السوق', roleEn: 'Market Mayor', faction: 'market', homeMap: 'market', color: '#b45309', accent: '#fde68a', x: 300, y: 260, bioAr: 'لبق يجعل الاستغلال يبدو اتفاقاً؛ يبيع سنوات آمنة ويقتطع ذكريات الفقراء.', bioEn: 'Smooth mayor trading safe years at the cost of memories.' },
    { id: 'YARA', ar: 'يارا', en: 'Yara', roleAr: 'حارسة بركة الهمس', roleEn: 'Whispering Pool Spirit', faction: 'roots', homeMap: 'forest', color: '#38bdf8', accent: '#e0f2fe', x: 520, y: 170, bioAr: 'روح ذاكرة هادئة؛ تقبل أن الذكرى ليست سجناً بل وداع.', bioEn: 'Calm memory spirit guarding the Whispering Pool.' },
    { id: 'NIBRAS', ar: 'نبراس', en: 'Nibras', roleAr: 'صبي عالق بين يومين', roleEn: 'Boy Between Two Days', faction: 'roots', homeMap: 'forest', color: '#f59e0b', accent: '#fef3c7', x: 690, y: 180, bioAr: 'فضولي ويخاف أن يكبر ويواجه المجهول؛ مفتاح لغز الصدع.', bioEn: 'Curious boy afraid of tomorrow, key to the rift mystery.' },
    { id: 'ELYARA', ar: 'إليارا', en: 'Elyara', roleAr: 'عالمة مجلس الساعات', roleEn: 'Council of Hours Scientist', faction: 'council', homeMap: 'rift', color: '#a855f7', accent: '#f3e8ff', x: 490, y: 200, bioAr: 'جمّدت لحظة خوفاً من فقد ابنتها، ثم أدركت أن الحماية التي تمنع الحياة قفص.', bioEn: 'Scientist who froze a moment to save her daughter.' },
    { id: 'ECHO', ar: 'الصدى الأول', en: 'The First Echo', roleAr: 'ذاكرة المجلس', roleEn: 'Memory of the Council', faction: 'council', homeMap: 'rift', color: '#f43f5e', accent: '#ffe4e6', x: 490, y: 120, bioAr: 'صوت متعدد الطبقات يكرر الأمر القديم: «لا تدعهم يفقدون شيئاً».', bioEn: 'Layered echo repeating: "Do not let them lose a thing."' },
    { id: 'SUHA', ar: 'سهى', en: 'Suha', roleAr: 'مسافرة موسيقية', roleEn: 'Wandering Musician', faction: 'tavern', homeMap: 'tavern', color: '#f472b6', accent: '#fce7f3', x: 560, y: 340, bioAr: 'مرحة تجمع ألحان المسافرين وتؤلف لحناً مشتركاً للعصور.', bioEn: 'Cheerful bard collecting melodies across eras.' },
    { id: 'MAZEN', ar: 'مازن', en: 'Mazen', roleAr: 'حارس بوابة سابق', roleEn: 'Former Gate Keeper', faction: 'tavern', homeMap: 'tavern', color: '#fb923c', accent: '#ffedd5', x: 560, y: 185, bioAr: 'صريح ويعرف تاريخ الحراس ويشعر بالذنب لتركه النُزل ليلة الاختفاء.', bioEn: 'Former keeper carrying guilt from the night of disappearance.' },
    { id: 'RUBA', ar: 'رُبى', en: 'Ruba', roleAr: 'عالمة نبات', roleEn: 'Botanist', faction: 'market', homeMap: 'market', color: '#4ade80', accent: '#dcfce7', x: 610, y: 370, bioAr: 'عملية وتدافع عن المعرفة العامة وتخشى احتكار العلاج.', bioEn: 'Practical botanist sharing herbal recipes publicly.' },
    { id: 'DAL', ar: 'دال', en: 'Dal', roleAr: 'درون استطلاع', roleEn: 'Scout Drone', faction: 'city', homeMap: 'future', color: '#2dd4bf', accent: '#ccfbf1', x: 430, y: 200, bioAr: 'آلي مقتضب يجمع كلمات بشرية ويخشى إعادة الضبط وفقد التجارب.', bioEn: 'Scout drone collecting human words and protecting its log.' }
  ];

  CT.DATA.getCharacter = function (id) {
    return CT.DATA.CHARACTERS.find((c) => c.id === id) || null;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.CHARACTERS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
