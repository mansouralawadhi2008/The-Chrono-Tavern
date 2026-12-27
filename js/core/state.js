/**
 * The Chrono-Tavern | Core Game State & 3-Layer Memory Engine
 * Memory layers: Facts (سجل الوقائع), Relationships (سجل العلاقات), Regions (سجل المناطق)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  function createInitialState() {
    const relations = {};
    const relationScores = {};
    const charList = (CT.DATA && CT.DATA.CHARACTERS) ? CT.DATA.CHARACTERS : [];
    charList.forEach((c) => {
      relations[c.id] = 'stranger';
      relationScores[c.id] = 0;
    });
    // Core tavern staff start acquainted
    ['ARTHUR', 'NOVA', 'SEER', 'RIFQ'].forEach((id) => {
      if (relations[id] !== undefined) {
        relations[id] = 'acquainted';
        relationScores[id] = 15;
      }
    });

    return {
      version: CT.CONFIG.VERSION,
      started: false,
      chapter: 1,
      endingReached: null,
      playTimeSec: 0,

      // Player spatial & combat state
      player: {
        mapId: 'tavern',
        x: 480,
        y: 372,
        dir: 'down',
        hp: CT.CONFIG.BASE_PLAYER_HP,
        maxHp: CT.CONFIG.BASE_PLAYER_HP,
        pulse: CT.CONFIG.BASE_PLAYER_PULSE,
        maxPulse: CT.CONFIG.BASE_PLAYER_PULSE,
        invulnTimer: 0,
        dashTimer: 0,
        dashCooldown: 0,
        attackCooldown: 0,
        attackAnimTimer: 0
      },

      // Currencies & Regional Materials
      currencies: {
        shards: 40,       // شظايا الزمن
        seals: 0,         // أختام الضيوف
        tickets: 1        // تذاكر الذكرى
      },
      materials: {
        root_wood: 2,     // خشب الجذر
        market_brass: 0,  // نحاس السوق
        energy_core: 0,   // نواة الطاقة
        echo_dust: 0      // غبار الصدى
      },

      // Inventory & Relics
      inventory: {
        items: {
          potion_tea: 3,
          potion_amber: 1
        },
        relics: [],
        letters: []
      },

      // Summon Cards (max 2 equipped)
      cards: {
        unlocked: ['arthur_shield', 'pool_breeze'],
        equipped: ['arthur_shield', 'pool_breeze'],
        levels: {
          arthur_shield: 1,
          pool_breeze: 1
        }
      },

      // 8 Tavern Upgrades
      tavernUpgrades: {
        hall: false,
        kitchen: false,
        map_table: false,
        arthur_room: false,
        nova_lab: false,
        seer_archive: false,
        balcony: false,
        basement: false
      },

      // Basement 3-seal lock (unlocked in Ch 4)
      basementSeals: 0,

      // 3-Layer Memory System
      memory: {
        facts: [], // { id, textAr, textEn, chapter, ts }
        relationships: relations, // charId -> stranger|acquainted|trusted|ally|companion|hurt|reconciled
        relationScores: relationScores, // hidden internal score (never shown raw!)
        regions: {
          tavern: { visited: true, stability: 85, notes: [] },
          forest: { visited: false, stability: 45, notes: [] },
          market: { visited: false, stability: 50, notes: [] },
          future: { visited: false, stability: 35, notes: [] },
          rift: { visited: false, stability: 15, notes: [] }
        },
        flags: {} // promise, loyalty, betrayal, rescue, clue, reveal, monopoly, balance, mercy, sacrifice
      },

      // Faction standings (internal)
      factions: {
        roots: 0,
        market: 0,
        city: 0,
        tavern: 20,
        council: 0
      },

      // Ending alignment scores
      alignment: {
        balance: 0,
        iron: 0,
        magic: 0
      },

      // Quests tracking (46 quests)
      quests: {
        active: ['F01'],
        completed: [],
        progress: {} // questId -> numeric step
      },

      // Seen dialogues & cutscenes
      seenDialogues: {},
      seenCutscenes: [],

      // Defeated bosses & enemies stats
      bossesDefeated: [],
      enemiesDefeated: 0,

      // Settings & Accessibility
      settings: {
        lang: 'ar',
        difficulty: 'balanced',
        music: true,
        sfx: true,
        shake: true,
        reducedFlashes: false,
        textSize: 'md' // sm, md, lg
      }
    };
  }

  CT.State = {
    data: null,

    init() {
      this.data = createInitialState();
      return this.data;
    },

    reset() {
      this.data = createInitialState();
      return this.data;
    },

    get() {
      if (!this.data) this.init();
      return this.data;
    },

    loadRaw(obj) {
      const base = createInitialState();
      if (!obj || typeof obj !== 'object') {
        this.data = base;
        return this.data;
      }
      this.data = deepMerge(base, obj);
      return this.data;
    },

    addFact(id, textAr, textEn) {
      const s = this.get();
      if (s.memory.facts.some((f) => f.id === id)) return false;
      s.memory.facts.push({ id, textAr, textEn: textEn || textAr, chapter: s.chapter, ts: Date.now() });
      return true;
    },

    setFlag(flagId, value = true) {
      const s = this.get();
      s.memory.flags[flagId] = (s.memory.flags[flagId] || 0) + (value ? 1 : 0);
    },

    hasFlag(flagId) {
      const s = this.get();
      return (s.memory.flags[flagId] || 0) > 0;
    },

    adjustRelation(charId, delta, forcedStatus) {
      const s = this.get();
      if (s.memory.relationScores[charId] === undefined) s.memory.relationScores[charId] = 0;
      s.memory.relationScores[charId] += delta;
      const score = s.memory.relationScores[charId];
      if (forcedStatus) {
        s.memory.relationships[charId] = forcedStatus;
      } else {
        const current = s.memory.relationships[charId];
        if (current === 'hurt' && delta > 0 && score >= 10) {
          s.memory.relationships[charId] = 'reconciled';
        } else if (delta < -10 || score <= -15) {
          s.memory.relationships[charId] = 'hurt';
        } else if (score >= 85) {
          s.memory.relationships[charId] = 'companion';
        } else if (score >= 55) {
          s.memory.relationships[charId] = 'ally';
        } else if (score >= 30) {
          s.memory.relationships[charId] = 'trusted';
        } else if (score >= 10) {
          s.memory.relationships[charId] = 'acquainted';
        } else {
          s.memory.relationships[charId] = 'stranger';
        }
      }
      return s.memory.relationships[charId];
    },

    getRelation(charId) {
      const s = this.get();
      return s.memory.relationships[charId] || 'stranger';
    },

    addAlignment(type, amount) {
      const s = this.get();
      if (s.alignment[type] !== undefined) {
        s.alignment[type] += amount;
      }
    },

    addRegionNote(regionId, noteAr, noteEn) {
      const s = this.get();
      const reg = s.memory.regions[regionId];
      if (!reg) return;
      reg.visited = true;
      if (!reg.notes.some((n) => n.ar === noteAr)) {
        reg.notes.push({ ar: noteAr, en: noteEn || noteAr });
      }
    },

    adjustRegionStability(regionId, delta) {
      const s = this.get();
      const reg = s.memory.regions[regionId];
      if (!reg) return;
      reg.stability = Math.max(0, Math.min(100, reg.stability + delta));
    },

    determineEnding() {
      const s = this.get();
      const { balance, iron, magic } = s.alignment;
      const flags = s.memory.flags;
      const bScore = balance + (flags.balance || 0) * 3 + (flags.mercy || 0) * 2 + (flags.rescue || 0) * 1;
      const iScore = iron + (flags.monopoly || 0) * 3 + (flags.betrayal || 0) * 1;
      const mScore = magic + (flags.reveal || 0) * 2 + (flags.sacrifice || 0) * 2 + (flags.promise || 0) * 1;
      if (iScore > bScore && iScore >= mScore) return 'iron';
      if (mScore > bScore && mScore > iScore) return 'magic';
      return 'balance';
    },

    unlockRelic(relicId) {
      const s = this.get();
      if (!s.inventory.relics.includes(relicId)) {
        s.inventory.relics.push(relicId);
        return true;
      }
      return false;
    },

    unlockLetter(letterId) {
      const s = this.get();
      if (!s.inventory.letters) s.inventory.letters = [];
      if (!s.inventory.letters.includes(letterId)) {
        s.inventory.letters.push(letterId);
        return true;
      }
      return false;
    },

    unlockCard(cardId) {
      const s = this.get();
      if (!s.cards.unlocked.includes(cardId)) {
        s.cards.unlocked.push(cardId);
        s.cards.levels[cardId] = 1;
        return true;
      }
      return false;
    }
  };

  function deepMerge(target, source) {
    const out = Object.assign({}, target);
    for (const k of Object.keys(source)) {
      if (source[k] && typeof source[k] === 'object' && !Array.isArray(source[k]) &&
          target[k] && typeof target[k] === 'object' && !Array.isArray(target[k])) {
        out[k] = deepMerge(target[k], source[k]);
      } else {
        out[k] = source[k];
      }
    }
    return out;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.State;
  }
})(typeof window !== 'undefined' ? window : globalThis);
