/**
 * The Chrono-Tavern | Local Web Audio API Procedural Synthesizer
 * Provides 31 SFX events & 10 regional/ending ambient tracks offline with zero missing .ogg files.
 * Preserves .ogg voice index map for optional future voice asset drops.
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  const TRACK_SCALES = {
    tavern: [261.63, 293.66, 329.63, 392.0, 440.0],
    forest: [220.0, 261.63, 293.66, 329.63, 392.0],
    market: [293.66, 311.13, 369.99, 392.0, 440.0],
    future: [196.0, 246.94, 293.66, 329.63, 493.88],
    rift: [174.61, 207.65, 246.94, 261.63, 311.13],
    boss: [146.83, 155.56, 220.0, 233.08, 293.66],
    ending_balance: [261.63, 329.63, 392.0, 523.25],
    ending_iron: [146.83, 220.0, 293.66, 329.63],
    ending_magic: [293.66, 369.99, 440.0, 587.33],
    title: [220.0, 261.63, 329.63, 392.0]
  };

  let ctx = null;
  let musicTimer = null;
  let currentTrack = null;

  function ensureCtx() {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type, gainVal, slideTo) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal || 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const SFX_MAP = {
    ui_click: () => playTone(620, 0.06, 'triangle', 0.05),
    ui_open: () => { playTone(380, 0.09, 'sine', 0.05); setTimeout(() => playTone(560, 0.1, 'sine', 0.05), 50); },
    ui_close: () => playTone(320, 0.08, 'sine', 0.04, 210),
    footstep: () => playTone(120 + Math.random() * 25, 0.04, 'triangle', 0.02),
    door_bell: () => { playTone(880, 0.35, 'sine', 0.06); setTimeout(() => playTone(1174, 0.4, 'sine', 0.04), 90); },
    attack: () => playTone(260, 0.11, 'sawtooth', 0.06, 95),
    hit: () => playTone(140, 0.12, 'square', 0.07, 55),
    player_hurt: () => playTone(180, 0.18, 'sawtooth', 0.08, 70),
    dash: () => playTone(420, 0.14, 'triangle', 0.05, 160),
    card_cast: () => { playTone(520, 0.18, 'sine', 0.07, 880); setTimeout(() => playTone(780, 0.2, 'triangle', 0.05), 60); },
    heal: () => { playTone(440, 0.18, 'sine', 0.06); setTimeout(() => playTone(660, 0.22, 'sine', 0.06), 70); },
    shield: () => playTone(330, 0.22, 'triangle', 0.07, 440),
    freeze: () => playTone(980, 0.25, 'sine', 0.06, 540),
    quest_accept: () => { playTone(440, 0.12, 'triangle', 0.06); setTimeout(() => playTone(554, 0.16, 'triangle', 0.06), 80); },
    quest_done: () => { playTone(523, 0.15, 'sine', 0.07); setTimeout(() => playTone(659, 0.15, 'sine', 0.07), 90); setTimeout(() => playTone(784, 0.26, 'sine', 0.07), 180); },
    boss_roar: () => playTone(95, 0.45, 'sawtooth', 0.09, 48),
    portal: () => playTone(300, 0.35, 'sine', 0.07, 740),
    save: () => { playTone(520, 0.1, 'sine', 0.05); setTimeout(() => playTone(740, 0.14, 'sine', 0.05), 70); },
    buy: () => { playTone(720, 0.08, 'triangle', 0.06); setTimeout(() => playTone(980, 0.12, 'triangle', 0.05), 60); },
    upgrade: () => { playTone(400, 0.12, 'triangle', 0.06); setTimeout(() => playTone(600, 0.12, 'triangle', 0.06), 80); setTimeout(() => playTone(800, 0.22, 'triangle', 0.06), 160); },
    seal_break: () => { playTone(220, 0.3, 'sawtooth', 0.07, 440); setTimeout(() => playTone(880, 0.3, 'sine', 0.06), 150); },
    dialogue_beep: () => playTone(480 + Math.random() * 80, 0.04, 'sine', 0.025),
    enemy_die: () => playTone(220, 0.18, 'square', 0.06, 65),
    error: () => playTone(160, 0.16, 'sawtooth', 0.06, 120),
    relic: () => { playTone(660, 0.16, 'sine', 0.07); setTimeout(() => playTone(880, 0.24, 'sine', 0.06), 100); },
    level_up: () => { playTone(523, 0.12, 'triangle', 0.06); setTimeout(() => playTone(659, 0.12, 'triangle', 0.06), 70); setTimeout(() => playTone(1046, 0.3, 'sine', 0.07), 140); },
    clock_tick: () => playTone(1100, 0.025, 'square', 0.02),
    victory: () => { playTone(523, 0.2, 'triangle', 0.07); setTimeout(() => playTone(659, 0.2, 'triangle', 0.07), 120); setTimeout(() => playTone(784, 0.2, 'triangle', 0.07), 240); setTimeout(() => playTone(1046, 0.45, 'sine', 0.08), 360); },
    defeat: () => { playTone(260, 0.25, 'sawtooth', 0.07, 190); setTimeout(() => playTone(190, 0.4, 'sawtooth', 0.07, 110), 220); },
    memory_write: () => playTone(700, 0.14, 'sine', 0.04, 920),
    cutscene_chime: () => playTone(392, 0.5, 'sine', 0.06, 523)
  };

  CT.Audio = {
    voiceIndex: {}, // reserved for future optional local .ogg voice assets
    sfxList: Object.keys(SFX_MAP),
    trackList: Object.keys(TRACK_SCALES),

    unlock() {
      ensureCtx();
    },

    playSfx(name) {
      const s = CT.State.get();
      if (!s.settings.sfx) return;
      if (SFX_MAP[name]) SFX_MAP[name]();
    },

    playTrack(name) {
      if (currentTrack === name) return;
      currentTrack = name;
      this.stopMusic();
      const s = CT.State.get();
      if (!s.settings.music || !TRACK_SCALES[name]) return;
      const scale = TRACK_SCALES[name];
      let step = 0;
      const playNote = () => {
        if (!CT.State.get().settings.music) return;
        const note = scale[step % scale.length];
        step++;
        playTone(note, 0.9, name === 'boss' ? 'sawtooth' : 'sine', 0.022);
      };
      if (typeof setInterval !== 'undefined') {
        musicTimer = setInterval(playNote, name === 'boss' ? 550 : 1250);
      }
    },

    stopMusic() {
      if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
      }
    },

    refreshMusicSetting() {
      const s = CT.State.get();
      if (!s.settings.music) {
        this.stopMusic();
      } else if (currentTrack) {
        const t = currentTrack;
        currentTrack = null;
        this.playTrack(t);
      }
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Audio;
  }
})(typeof window !== 'undefined' ? window : globalThis);
