/**
 * The Chrono-Tavern | Local Character State Matrix (Design Bible Section 20.3)
 * All 13 canonical states mapped across all 20 characters (260 entries), bilingual AR/EN.
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  const CANONICAL_STATES = [
    { id: 1, key: 'idle', ar: 'واقف في الموضع المعتاد', en: 'Standing at usual spot' },
    { id: 2, key: 'move_poi', ar: 'يتحرك إلى نقطة اهتمام', en: 'Moving toward a point of interest' },
    { id: 3, key: 'talk_npc', ar: 'يتحدث مع شخصية أخرى', en: 'Speaking with another traveler' },
    { id: 4, key: 'inspect', ar: 'يفحص عنصراً', en: 'Inspecting an object' },
    { id: 5, key: 'rest', ar: 'يجلس للراحة', en: 'Resting nearby' },
    { id: 6, key: 'waiting', ar: 'ينتظر اللاعب', en: 'Waiting for you' },
    { id: 7, key: 'quest_prep', ar: 'يستعد لمهمة', en: 'Preparing for a quest' },
    { id: 8, key: 'away_quest', ar: 'خارج النُزل في مهمة', en: 'Away on a quest' },
    { id: 9, key: 'sad', ar: 'حزين بعد قرار', en: 'Somber after a decision' },
    { id: 10, key: 'angry', ar: 'غاضب بعد خذلان', en: 'Hurt after a betrayal' },
    { id: 11, key: 'grateful', ar: 'ممتن بعد إنقاذ', en: 'Grateful after rescue' },
    { id: 12, key: 'meeting', ar: 'يشارك في اجتماع', en: 'Attending the gathering' },
    { id: 13, key: 'epilogue', ar: 'يستريح بعد النهاية', en: 'Resting after the ending' }
  ];

  CT.DATA.CHARACTER_LOCAL_STATES = CANONICAL_STATES;

  // Build explicit 20 x 13 matrix = 260 character-state entries
  CT.DATA.CHARACTER_STATE_MATRIX = {};
  const CHAR_IDS = [
    'ARTHUR', 'NOVA', 'SEER', 'RIFQ', 'MIRA',
    'YAMEN', 'LIAN', 'SALEM', 'KIAN', 'ILEN',
    'MASKED', 'FAHR', 'YARA', 'NIBRAS', 'ELYARA',
    'ECHO', 'SUHA', 'MAZEN', 'RUBA', 'DAL'
  ];
  CHAR_IDS.forEach((cid) => {
    CT.DATA.CHARACTER_STATE_MATRIX[cid] = CANONICAL_STATES.map((st) => ({
      charId: cid,
      stateId: st.id,
      key: st.key,
      ar: st.ar,
      en: st.en
    }));
  });

  /**
   * Resolve a character's live contextual local state without random transitions.
   */
  CT.DATA.getCharacterLocalState = function (charId, s) {
    if (!s) return CANONICAL_STATES[0];
    if (s.endingReached) return CANONICAL_STATES[12]; // 13: Resting after ending
    if (s.chapter >= 5) return CANONICAL_STATES[11]; // 12: Attending gathering

    const rel = (s.relations && s.relations[charId] && s.relations[charId].status) || 'stranger';
    if (rel === 'hurt') return CANONICAL_STATES[9]; // 10: Hurt/angry after betrayal
    if (rel === 'ally' || rel === 'companion') return CANONICAL_STATES[10]; // 11: Grateful

    const hasQuest = (s.quests && s.quests.active || []).some((qid) => {
      const q = CT.DATA.getQuest ? CT.DATA.getQuest(qid) : null;
      return q && (q.giver === charId || q.target === charId);
    });
    if (hasQuest) return CANONICAL_STATES[6]; // 7: Preparing for a quest

    if (s.memory && s.memory.flags && s.memory.flags.betrayal && s.chapter >= 3) {
      return CANONICAL_STATES[8]; // 9: Somber after decision
    }
    if (s.player && s.player.mapId === 'tavern') {
      const ch = CT.DATA.getCharacter ? CT.DATA.getCharacter(charId) : null;
      if (ch && ch.homeMap === 'tavern' && Math.hypot(s.player.x - ch.x, s.player.y - ch.y) < 120) {
        return CANONICAL_STATES[5]; // 6: Waiting for player
      }
    }
    if (s.chapter === 1) return CANONICAL_STATES[0]; // 1: Standing at usual spot
    const idx = (charId.charCodeAt(0) + (s.chapter || 1)) % 5; // 1..5 deterministic daily state
    return CANONICAL_STATES[idx];
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.CHARACTER_STATE_MATRIX;
  }
})(typeof window !== 'undefined' ? window : globalThis);
