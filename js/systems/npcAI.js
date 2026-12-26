/**
 * The Chrono-Tavern | NPC AI & Routine Manager
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  CT.NPCAI = {
    getNPCsForMap(mapId) {
      const s = CT.State.get();
      const activeQuests = s.quests.active || [];
      return CT.DATA.CHARACTERS.filter((c) => c.homeMap === mapId).map((c) => {
        const hasQuest = activeQuests.some((qid) => {
          const q = CT.DATA.getQuest(qid);
          return q && (q.giver === c.id || (q.targetType === 'talk' && q.target === c.id));
        });
        return Object.assign({}, c, { hasQuest });
      });
    },

    findNearestNPC(player, npcs, radius) {
      let best = null;
      let bestD = radius || CT.CONFIG.INTERACT_RADIUS;
      for (const npc of npcs) {
        const d = Math.hypot(player.x - npc.x, player.y - npc.y);
        if (d < bestD) {
          bestD = d;
          best = npc;
        }
      }
      return best;
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.NPCAI;
  }
})(typeof window !== 'undefined' ? window : globalThis);
