/**
 * The Chrono-Tavern | Post-Ending Scenes (Design Bible Section 20.2)
 * 10 canonical epilogue moments shown in the Ending Modal & after completion.
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.POST_ENDING_SCENES = [
    { id: 1, icon: '⚔️', ar: 'آرثر يتدرب مع شخصية من عصر آخر.', en: 'Arthur trains with a traveler from another era.' },
    { id: 2, icon: '⚙️', ar: 'نوفا تشرح للوحدات نظام قرار محلي.', en: 'Nova explains a local decision system to the units.' },
    { id: 3, icon: '🍲', ar: 'ميرا تقدم وجبة من مكونات العصور الأربعة.', en: 'Mira serves a meal blending ingredients from four eras.' },
    { id: 4, icon: '🎁', ar: 'رفق يعيد مقتنى لصاحبه.', en: 'Rifq returns a keepsake to its rightful owner.' },
    { id: 5, icon: '🌱', ar: 'يامن يزرع شجرة قرب بوابة المستقبل.', en: 'Yamen plants a tree near the Future gate.' },
    { id: 6, icon: '📜', ar: 'ليان تفتح الأرشيف للناس.', en: 'Lian opens the archive to the public.' },
    { id: 7, icon: '✒️', ar: 'سليم يكتب اسمه في دفتر النُزل.', en: 'Salim writes his name in the tavern ledger.' },
    { id: 8, icon: '🎵', ar: 'سهى تسجل اللحن المشترك.', en: 'Suha records the shared melody.' },
    { id: 9, icon: '🌅', ar: 'نبراس يودع النُزل ويبدأ طريقه.', en: 'Nibras bids farewell to the tavern and begins his path.' },
    { id: 10, icon: '🚪', ar: 'اللاعب يفتح الباب لضيف جديد.', en: 'The keeper opens the door to a new guest.' }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.POST_ENDING_SCENES;
  }
})(typeof window !== 'undefined' ? window : globalThis);
