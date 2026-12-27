/**
 * The Chrono-Tavern | Memory-Aware Dialogue Engine
 * Integrates core story dialogues, all 200 canonical situational packs (Section 12.3),
 * and collectible Character Letters (Section 20.1).
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  function pickSituationalPack(charId, s) {
    const packs = CT.DATA.DIALOGUE_PACKS && CT.DATA.DIALOGUE_PACKS[charId];
    if (!packs || packs.length === 0) return null;

    const rel = CT.State.getRelation(charId);
    const unseen = packs.filter((p) => !s.seenDialogues[p.id]);
    const pool = unseen.length > 0 ? unseen : packs;

    const preferredOrder = [];
    if (s.chapter >= 5) preferredOrder.push('final');
    if (rel === 'hurt') preferredOrder.push('hurt');
    if (rel === 'trusted' || rel === 'ally' || rel === 'companion') preferredOrder.push('trust', 'personal');
    if ((s.quests.completed || []).length > 0) preferredOrder.push('success');
    if ((s.quests.active || []).some((qid) => {
      const q = CT.DATA.getQuest(qid);
      return q && (q.giver === charId || q.target === charId);
    })) {
      preferredOrder.push('help');
    }
    preferredOrder.push('daily', 'intro', 'personal', 'success', 'fail', 'refuse', 'trust', 'hurt', 'final');

    for (const sit of preferredOrder) {
      const found = pool.find((p) => p.situation === sit);
      if (found) return found;
    }
    return pool[0];
  }

  CT.Dialogue = {
    getNodeForCharacter(charId) {
      const s = CT.State.get();
      const bank = CT.DATA.DIALOGUES && CT.DATA.DIALOGUES[charId];
      if (bank && bank.length > 0) {
        // 1. Prefer memory-conditioned core node if flag matches and unseen
        const conditional = bank.find((d) => d.requiresFlag && s.memory.flags[d.requiresFlag] && !s.seenDialogues[d.id]);
        if (conditional) return conditional;
        // 2. Unseen core story node
        const unseen = bank.find((d) => !d.requiresFlag && !s.seenDialogues[d.id]);
        if (unseen) return unseen;
      }
      // 3. Draw from the 200 canonical situational dialogue packs
      const pack = pickSituationalPack(charId, s);
      if (pack) return pack;
      return (bank && bank[bank.length - 1]) || null;
    },

    applyChoice(charId, node, choice) {
      const s = CT.State.get();
      if (node && node.id) s.seenDialogues[node.id] = true;
      if (choice.flag) CT.State.setFlag(choice.flag, true);
      if (choice.rel) {
        const beforeRel = CT.State.getRelation(charId);
        CT.State.adjustRelation(charId, choice.rel);
        const afterRel = CT.State.getRelation(charId);
        if (afterRel !== beforeRel && CT.UI && CT.UI.toast) {
          const chObj = CT.DATA.getCharacter(charId);
          const cname = chObj ? CT.i18n.pick(chObj) : charId;
          CT.UI.toast(CT.i18n.getLang() === 'en'
            ? `Relation shifted with ${cname}`
            : `تغير علاقة: تحدّثتَ مع ${cname}`);
        }
      }
      if (choice.align) CT.State.addAlignment(choice.align, 3);
      if (choice.fact) {
        CT.State.addFact(choice.fact.id, choice.fact.ar, choice.fact.en);
        if (CT.Audio) CT.Audio.playSfx('memory_write');
        if (CT.UI && CT.UI.toast) CT.UI.toast('✦ ' + CT.i18n.pick(choice.fact));
      }
      // Auto-unlock character letter if this character has one (Section 20.1)
      if (CT.DATA.getLetterByChar) {
        const letter = CT.DATA.getLetterByChar(charId);
        if (letter && CT.State.unlockLetter(letter.id)) {
          if (CT.Audio) CT.Audio.playSfx('relic');
          if (CT.UI && CT.UI.toast) {
            CT.UI.toast(`${letter.icon} ${CT.i18n.t('letterUnlocked')} ${CT.i18n.pick(letter)}`);
          }
        }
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
