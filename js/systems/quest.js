/**
 * The Chrono-Tavern | Quest Progression & Reward Engine (46 Quests)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  function grantReward(q) {
    const s = CT.State.get();
    const diff = CT.CONFIG.DIFFICULTY[s.settings.difficulty] || CT.CONFIG.DIFFICULTY.balanced;
    if (q.rewardShards) s.currencies.shards += Math.round(q.rewardShards * diff.rewardMult);
    if (q.rewardMat && q.rewardMatQty) {
      s.materials[q.rewardMat] = (s.materials[q.rewardMat] || 0) + q.rewardMatQty;
    }
    if (q.rewardSeal) {
      s.currencies.seals += q.rewardSeal;
      s.basementSeals = Math.min(3, s.basementSeals + q.rewardSeal);
    }
    if (q.rewardItem) {
      s.inventory.items[q.rewardItem] = (s.inventory.items[q.rewardItem] || 0) + 1;
    }
    if (q.rewardRelic) {
      CT.State.unlockRelic(q.rewardRelic);
      if (CT.Audio) CT.Audio.playSfx('relic');
    }
    if (q.rewardCard) {
      CT.State.unlockCard(q.rewardCard);
    }
    if (q.advanceChapter && s.chapter < q.advanceChapter) {
      s.chapter = q.advanceChapter;
      const chNoteAr = q.advanceChapter === 2 ? 'منطقة مفتوحة: ظهرت علامة في خريطة السوق.'
        : q.advanceChapter === 3 ? 'منطقة مفتوحة: استقرت بوابة المستقبل.'
        : q.advanceChapter === 4 ? 'منطقة مفتوحة: القبو جاهز لكشف سر المجلس.'
        : q.advanceChapter === 5 ? 'نهاية قريبة: تغيرت خريطة النُزل؛ حان اجتماع الضيوف.'
        : `تقدّمتَ إلى الفصل ${q.advanceChapter}.`;
      const chNoteEn = q.advanceChapter === 2 ? 'Region Unlocked: Old Market is now open.'
        : q.advanceChapter === 3 ? 'Region Unlocked: Future Ruins gate stabilized.'
        : q.advanceChapter === 4 ? 'Region Unlocked: The Basement Rift is open.'
        : q.advanceChapter === 5 ? 'Finale Near: Guests gather at the Tavern.'
        : `Advanced to Chapter ${q.advanceChapter}.`;
      CT.State.addFact(`ch_${q.advanceChapter}`, chNoteAr, chNoteEn);
      if (CT.UI && CT.UI.toast) CT.UI.toast('✦ ' + (CT.i18n.getLang() === 'en' ? chNoteEn : chNoteAr));
    }
    // Auto-unlock next quest in the same region
    const idx = CT.DATA.QUESTS.findIndex((item) => item.id === q.id);
    const next = CT.DATA.QUESTS[idx + 1];
    if (next && !s.quests.active.includes(next.id) && !s.quests.completed.includes(next.id)) {
      s.quests.active.push(next.id);
    }
    if (CT.Audio) CT.Audio.playSfx('quest_done');
    if (CT.UI && CT.UI.toast) {
      CT.UI.toast(`✓ ${CT.i18n.pick(q)}`);
    }
    if (q.triggerEnding && CT.Cutscene) {
      const endingId = CT.State.determineEnding();
      s.endingReached = endingId;
      CT.UI.showEnding(endingId);
    }
    if (CT.Save) CT.Save.save();
  }

  CT.Quest = {
    accept(questId) {
      const s = CT.State.get();
      if (!s.quests.active.includes(questId) && !s.quests.completed.includes(questId)) {
        s.quests.active.push(questId);
        if (CT.Audio) CT.Audio.playSfx('quest_accept');
        return true;
      }
      return false;
    },

    progress(questId, amount) {
      const s = CT.State.get();
      const q = CT.DATA.getQuest(questId);
      if (!q || !s.quests.active.includes(questId)) return false;
      const nextVal = (s.quests.progress[questId] || 0) + (amount || 1);
      s.quests.progress[questId] = nextVal;
      if (nextVal >= q.goal) {
        s.quests.active = s.quests.active.filter((id) => id !== questId);
        if (!s.quests.completed.includes(questId)) s.quests.completed.push(questId);
        grantReward(q);
        return true;
      }
      return false;
    },

    onTalk(charId) {
      const s = CT.State.get();
      [...s.quests.active].forEach((qid) => {
        const q = CT.DATA.getQuest(qid);
        if (q && q.targetType === 'talk' && q.target === charId) {
          this.progress(qid, 1);
        }
      });
    },

    onKill(enemyId, isBoss) {
      const s = CT.State.get();
      [...s.quests.active].forEach((qid) => {
        const q = CT.DATA.getQuest(qid);
        if (q && ((q.targetType === 'kill' && q.target === enemyId) || (q.targetType === 'boss' && isBoss && q.target === enemyId))) {
          this.progress(qid, 1);
        }
      });
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Quest;
  }
})(typeof window !== 'undefined' ? window : globalThis);
