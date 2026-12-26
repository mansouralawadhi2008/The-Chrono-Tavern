/**
 * The Chrono-Tavern | Cinematic Cutscene Sequencer (S001–S012)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  CT.Cutscene = {
    play(cutsceneId, onComplete) {
      const s = CT.State.get();
      const sc = CT.DATA.getCutscene(cutsceneId);
      if (!sc || s.seenCutscenes.includes(cutsceneId)) {
        if (onComplete) onComplete();
        return false;
      }
      s.seenCutscenes.push(cutsceneId);
      if (CT.Audio) CT.Audio.playSfx('cutscene_chime');
      if (CT.UI && CT.UI.showCutscene) {
        CT.UI.showCutscene(sc, onComplete);
      } else if (onComplete) {
        onComplete();
      }
      return true;
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Cutscene;
  }
})(typeof window !== 'undefined' ? window : globalThis);
