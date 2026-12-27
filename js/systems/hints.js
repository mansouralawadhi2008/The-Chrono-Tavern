/**
 * The Chrono-Tavern | Progressive Guidance System (Design Bible Section 15.4)
 * - Shows one brief sentence at a time on first use
 * - Escalates smoothly from Hint 1 -> clearer Hint 2 if stuck
 * - Hides automatically after mastery or 3 ignores; replayable from Settings
 * - Non-blaming wording ("That path didn't work")
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  const STEPS = [
    {
      id: 'move',
      ar1: 'تحرّك عبر عصا التحكم أو الأسهم لاستكشاف النُزل.',
      ar2: 'اسحب الدائرة الذهبية أسفل اليسار أو استخدم WASD للتحرك.',
      en1: 'Move with the joystick or arrow keys to explore the tavern.',
      en2: 'Drag the gold thumbstick on the bottom-left or press WASD to move.'
    },
    {
      id: 'interact',
      ar1: 'اقترب من آرثر أو أي غرض متوهج واضغط زر التفاعل.',
      ar2: 'لم ينجح هذا الطريق؟ اضغط أيقونة المحادثة الصفراء قرب الشخصية.',
      en1: 'Approach Arthur or any glowing object and press Interact.',
      en2: 'Didn’t work? Tap the gold chat icon while standing close.'
    },
    {
      id: 'attack',
      ar1: 'في مناطق القتال اضغط أيقونة السيف لمواجهة الأعداء.',
      ar2: 'استخدم الزر الأحمر أسفل اليمين أو مفتاح Space للهجوم.',
      en1: 'In danger zones, press the sword icon to engage enemies.',
      en2: 'Tap the red button bottom-right or press Space to strike.'
    },
    {
      id: 'dash',
      ar1: 'استخدم الاندفاع لتفادي الضربات السريعة.',
      ar2: 'اضغط أيقونة الريح الزرقاء أو Shift للاندفاع بعيداً.',
      en1: 'Use Dash to evade incoming strikes quickly.',
      en2: 'Tap the blue wind icon or press Shift to dodge.'
    }
  ];

  let mastered = {};
  let shownCount = {};
  let cooldown = 4;

  CT.Hints = {
    reset() {
      mastered = {};
      shownCount = {};
      cooldown = 2;
    },

    markMastered(stepId) {
      mastered[stepId] = true;
    },

    tick(dt, s) {
      if (!s || !s.started) return;
      if (CT.UI && CT.UI.isModalOpen()) return;
      cooldown -= dt;
      if (cooldown > 0) return;

      const isCombatMap = s.player && s.player.mapId !== 'tavern';
      const next = STEPS.find((st) => {
        if (mastered[st.id]) return false;
        if ((shownCount[st.id] || 0) >= 3) return false;
        if ((st.id === 'attack' || st.id === 'dash') && !isCombatMap) return false;
        return true;
      });
      if (!next) { cooldown = 30; return; }

      const count = (shownCount[next.id] || 0) + 1;
      shownCount[next.id] = count;
      cooldown = 16;

      const isEn = CT.i18n.getLang() === 'en';
      const msg = count === 1
        ? (isEn ? next.en1 : next.ar1)
        : (isEn ? next.en2 : next.ar2);
      if (CT.UI && CT.UI.toast) CT.UI.toast('💡 ' + msg);
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Hints;
  }
})(typeof window !== 'undefined' ? window : globalThis);
