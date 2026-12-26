/**
 * The Chrono-Tavern | Memory-Aware Dialogue Engine
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  CT.Dialogue = {
    getNodeForCharacter(charId) {
      const s = CT.State.get();
      const bank = CT.DATA.DIALOGUES[charId];
      if (!bank || bank.length === 0) return null;
      // Prefer memory-conditioned node if flag matches and unseen
      const conditional = bank.find((d) => d.requiresFlag && s.memory.flags[d.requiresFlag] && !s.seenDialogues[d.id]);
      if (conditional) return conditional;
      const unseen = bank.find((d) => !d.requiresFlag && !s.seenDialogues[d.id]);
      return unseen || bank[bank.length - 1];
    },

    applyChoice(charId, node, choice) {
      const s = CT.State.get();
      if (node && node.id) s.seenDialogues[node.id] = true;
      if (choice.flag) CT.State.setFlag(choice.flag, true);
      if (choice.rel) CT.State.adjustRelation(charId, choice.rel);
      if (choice.align) CT.State.addAlignment(choice.align, 3);
      if (choice.fact) {
        CT.State.addFact(choice.fact.id, choice.fact.ar, choice.fact.en);
        if (CT.Audio) CT.Audio.playSfx('memory_write');
      }
      // Advance any active 'talk' quest targeting this character
      if (CT.Quest) CT.Quest.onTalk(charId);
      if (CT.Save) CT.Save.save();
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Dialogue;
  }
})(typeof window !== 'undefined' ? window : globalThis);
