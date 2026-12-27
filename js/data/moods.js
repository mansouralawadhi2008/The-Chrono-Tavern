/**
 * The Chrono-Tavern | Tavern Mood Matrix (Design Bible Section 20.8)
 * 6 canonical emotional states reflecting chapter & relationship state.
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.TAVERN_MOODS = [
    {
      id: 'calm', icon: '🕯️',
      ar: 'الطمأنينة', en: 'Calm',
      lineAr: '«هنا نستطيع التقاط أنفاسنا.»',
      lineEn: '"Here we can catch our breath."'
    },
    {
      id: 'anxiety', icon: '🌫️',
      ar: 'القلق', en: 'Unease',
      lineAr: '«أشعر أن الطريق لم ينته.»',
      lineEn: '"I feel the road is not yet over."'
    },
    {
      id: 'regret', icon: '🍂',
      ar: 'الندم', en: 'Regret',
      lineAr: '«كان يجب أن أقول ذلك مبكراً.»',
      lineEn: '"I should have said that sooner."'
    },
    {
      id: 'anger', icon: '⚡',
      ar: 'الغضب', en: 'Tension',
      lineAr: '«لا أستطيع التظاهر أن الأمر لم يحدث.»',
      lineEn: '"I cannot pretend it never happened."'
    },
    {
      id: 'hope', icon: '🌅',
      ar: 'الأمل', en: 'Hope',
      lineAr: '«ربما نستطيع المحاولة مرة أخرى.»',
      lineEn: '"Maybe we can try once more."'
    },
    {
      id: 'gratitude', icon: '✨',
      ar: 'الامتنان', en: 'Gratitude',
      lineAr: '«لم أنس ما فعلته.»',
      lineEn: '"I have not forgotten what you did."'
    }
  ];

  CT.DATA.getCurrentTavernMood = function (s) {
    if (!s) return CT.DATA.TAVERN_MOODS[0];
    const rels = Object.values(s.relations || {});
    if (rels.some((r) => r.status === 'hurt')) return CT.DATA.TAVERN_MOODS[3]; // anger/tension
    if (s.endingReached) return CT.DATA.TAVERN_MOODS[4]; // hope
    if (s.chapter >= 4) return CT.DATA.TAVERN_MOODS[1]; // anxiety
    if ((s.quests && s.quests.completed && s.quests.completed.length) >= 6) return CT.DATA.TAVERN_MOODS[5]; // gratitude
    if (s.chapter === 3) return CT.DATA.TAVERN_MOODS[2]; // regret
    return CT.DATA.TAVERN_MOODS[0]; // calm
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.TAVERN_MOODS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
