/**
 * The Chrono-Tavern | Offline Save System (LocalStorage + Safe Backup)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  function getStorage() {
    try {
      if (typeof localStorage !== 'undefined') return localStorage;
    } catch (_) { /* ignore */ }
    return null;
  }

  CT.Save = {
    hasSave() {
      const st = getStorage();
      if (!st) return false;
      return Boolean(st.getItem(CT.CONFIG.SAVE_KEY) || st.getItem(CT.CONFIG.BACKUP_KEY));
    },

    save() {
      const st = getStorage();
      if (!st) return { ok: false, reason: 'storage_unavailable' };
      try {
        const current = st.getItem(CT.CONFIG.SAVE_KEY);
        if (current) st.setItem(CT.CONFIG.BACKUP_KEY, current);
        const payload = JSON.stringify({
          savedAt: new Date().toISOString(),
          version: CT.CONFIG.VERSION,
          state: CT.State.get()
        });
        st.setItem(CT.CONFIG.SAVE_KEY, payload);
        return { ok: true, savedAt: payload.length };
      } catch (err) {
        return { ok: false, reason: String(err) };
      }
    },

    load() {
      const st = getStorage();
      if (!st) return { ok: false, reason: 'storage_unavailable' };
      try {
        const raw = st.getItem(CT.CONFIG.SAVE_KEY) || st.getItem(CT.CONFIG.BACKUP_KEY);
        if (!raw) return { ok: false, reason: 'no_save' };
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.state) return { ok: false, reason: 'corrupt' };
        CT.State.loadRaw(parsed.state);
        if (CT.i18n && parsed.state.settings && parsed.state.settings.lang) {
          CT.i18n.setLang(parsed.state.settings.lang);
        }
        return { ok: true, savedAt: parsed.savedAt };
      } catch (err) {
        // Attempt backup recovery
        try {
          const bak = st.getItem(CT.CONFIG.BACKUP_KEY);
          if (bak) {
            const parsed = JSON.parse(bak);
            CT.State.loadRaw(parsed.state);
            return { ok: true, recovered: true, savedAt: parsed.savedAt };
          }
        } catch (_) { /* ignore */ }
        return { ok: false, reason: String(err) };
      }
    },

    clear() {
      const st = getStorage();
      if (!st) return;
      st.removeItem(CT.CONFIG.SAVE_KEY);
      st.removeItem(CT.CONFIG.BACKUP_KEY);
    },

    exportJSON() {
      return JSON.stringify({
        exportedAt: new Date().toISOString(),
        version: CT.CONFIG.VERSION,
        state: CT.State.get()
      }, null, 2);
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Save;
  }
})(typeof window !== 'undefined' ? window : globalThis);
