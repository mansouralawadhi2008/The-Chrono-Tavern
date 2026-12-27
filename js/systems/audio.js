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
    currentVoice: null,
    voiceIndex: {
      D_ARTHUR_C1_INTRO_001: './assets/voices/D_ARTHUR_C1_INTRO_001.mp3',
      D_ARTHUR_C2_MEM_002: './assets/voices/D_ARTHUR_C2_MEM_002.mp3',
      D_ARTHUR_DAILY_02: './assets/voices/PACK_001.mp3',
      D_ARTHUR_FAIL_04: './assets/voices/PACK_002.mp3',
      D_ARTHUR_FINAL_10: './assets/voices/PACK_003.mp3',
      D_ARTHUR_HELP_07: './assets/voices/PACK_000.mp3',
      D_ARTHUR_HURT_06: './assets/voices/PACK_003.mp3',
      D_ARTHUR_INTRO_01: './assets/voices/PACK_000.mp3',
      D_ARTHUR_PERSONAL_09: './assets/voices/PACK_003.mp3',
      D_ARTHUR_REFUSE_08: './assets/voices/PACK_002.mp3',
      D_ARTHUR_SUCCESS_03: './assets/voices/PACK_001.mp3',
      D_ARTHUR_TRUST_05: './assets/voices/PACK_001.mp3',
      D_DAL_C3_DRN_001: './assets/voices/D_DAL_C3_DRN_001.mp3',
      D_DAL_DAILY_02: './assets/voices/PACK_077.mp3',
      D_DAL_FAIL_04: './assets/voices/PACK_078.mp3',
      D_DAL_FINAL_10: './assets/voices/PACK_079.mp3',
      D_DAL_HELP_07: './assets/voices/PACK_076.mp3',
      D_DAL_HURT_06: './assets/voices/PACK_079.mp3',
      D_DAL_INTRO_01: './assets/voices/PACK_076.mp3',
      D_DAL_PERSONAL_09: './assets/voices/PACK_079.mp3',
      D_DAL_REFUSE_08: './assets/voices/PACK_078.mp3',
      D_DAL_SUCCESS_03: './assets/voices/PACK_077.mp3',
      D_DAL_TRUST_05: './assets/voices/PACK_077.mp3',
      D_ECHO_C5_CORE_001: './assets/voices/D_ECHO_C5_CORE_001.mp3',
      D_ECHO_DAILY_02: './assets/voices/PACK_061.mp3',
      D_ECHO_FAIL_04: './assets/voices/PACK_062.mp3',
      D_ECHO_FINAL_10: './assets/voices/PACK_063.mp3',
      D_ECHO_HELP_07: './assets/voices/PACK_060.mp3',
      D_ECHO_HURT_06: './assets/voices/PACK_063.mp3',
      D_ECHO_INTRO_01: './assets/voices/PACK_060.mp3',
      D_ECHO_PERSONAL_09: './assets/voices/PACK_063.mp3',
      D_ECHO_REFUSE_08: './assets/voices/PACK_062.mp3',
      D_ECHO_SUCCESS_03: './assets/voices/PACK_061.mp3',
      D_ECHO_TRUST_05: './assets/voices/PACK_061.mp3',
      D_ELYARA_C4_HALL_001: './assets/voices/D_ELYARA_C4_HALL_001.mp3',
      D_ELYARA_DAILY_02: './assets/voices/PACK_057.mp3',
      D_ELYARA_FAIL_04: './assets/voices/PACK_058.mp3',
      D_ELYARA_FINAL_10: './assets/voices/PACK_059.mp3',
      D_ELYARA_HELP_07: './assets/voices/PACK_056.mp3',
      D_ELYARA_HURT_06: './assets/voices/PACK_059.mp3',
      D_ELYARA_INTRO_01: './assets/voices/PACK_056.mp3',
      D_ELYARA_PERSONAL_09: './assets/voices/PACK_059.mp3',
      D_ELYARA_REFUSE_08: './assets/voices/PACK_058.mp3',
      D_ELYARA_SUCCESS_03: './assets/voices/PACK_057.mp3',
      D_ELYARA_TRUST_05: './assets/voices/PACK_057.mp3',
      D_FAHR_C2_REG_001: './assets/voices/D_FAHR_C2_REG_001.mp3',
      D_FAHR_DAILY_02: './assets/voices/PACK_045.mp3',
      D_FAHR_FAIL_04: './assets/voices/PACK_046.mp3',
      D_FAHR_FINAL_10: './assets/voices/PACK_047.mp3',
      D_FAHR_HELP_07: './assets/voices/PACK_044.mp3',
      D_FAHR_HURT_06: './assets/voices/PACK_047.mp3',
      D_FAHR_INTRO_01: './assets/voices/PACK_044.mp3',
      D_FAHR_PERSONAL_09: './assets/voices/PACK_047.mp3',
      D_FAHR_REFUSE_08: './assets/voices/PACK_046.mp3',
      D_FAHR_SUCCESS_03: './assets/voices/PACK_045.mp3',
      D_FAHR_TRUST_05: './assets/voices/PACK_045.mp3',
      D_ILEN_C2_SEED_001: './assets/voices/D_ILEN_C2_SEED_001.mp3',
      D_ILEN_DAILY_02: './assets/voices/PACK_037.mp3',
      D_ILEN_FAIL_04: './assets/voices/PACK_038.mp3',
      D_ILEN_FINAL_10: './assets/voices/PACK_039.mp3',
      D_ILEN_HELP_07: './assets/voices/PACK_036.mp3',
      D_ILEN_HURT_06: './assets/voices/PACK_039.mp3',
      D_ILEN_INTRO_01: './assets/voices/PACK_036.mp3',
      D_ILEN_PERSONAL_09: './assets/voices/PACK_039.mp3',
      D_ILEN_REFUSE_08: './assets/voices/PACK_038.mp3',
      D_ILEN_SUCCESS_03: './assets/voices/PACK_037.mp3',
      D_ILEN_TRUST_05: './assets/voices/PACK_037.mp3',
      D_KIAN_C2_MKT_001: './assets/voices/D_KIAN_C2_MKT_001.mp3',
      D_KIAN_DAILY_02: './assets/voices/PACK_033.mp3',
      D_KIAN_FAIL_04: './assets/voices/PACK_034.mp3',
      D_KIAN_FINAL_10: './assets/voices/PACK_035.mp3',
      D_KIAN_HELP_07: './assets/voices/PACK_032.mp3',
      D_KIAN_HURT_06: './assets/voices/PACK_035.mp3',
      D_KIAN_INTRO_01: './assets/voices/PACK_032.mp3',
      D_KIAN_PERSONAL_09: './assets/voices/PACK_035.mp3',
      D_KIAN_REFUSE_08: './assets/voices/PACK_034.mp3',
      D_KIAN_SUCCESS_03: './assets/voices/PACK_033.mp3',
      D_KIAN_TRUST_05: './assets/voices/PACK_033.mp3',
      D_LIAN_C1_OBS_001: './assets/voices/D_LIAN_C1_OBS_001.mp3',
      D_LIAN_DAILY_02: './assets/voices/PACK_025.mp3',
      D_LIAN_FAIL_04: './assets/voices/PACK_026.mp3',
      D_LIAN_FINAL_10: './assets/voices/PACK_027.mp3',
      D_LIAN_HELP_07: './assets/voices/PACK_024.mp3',
      D_LIAN_HURT_06: './assets/voices/PACK_027.mp3',
      D_LIAN_INTRO_01: './assets/voices/PACK_024.mp3',
      D_LIAN_PERSONAL_09: './assets/voices/PACK_027.mp3',
      D_LIAN_REFUSE_08: './assets/voices/PACK_026.mp3',
      D_LIAN_SUCCESS_03: './assets/voices/PACK_025.mp3',
      D_LIAN_TRUST_05: './assets/voices/PACK_025.mp3',
      D_MASKED_C2_SPY_001: './assets/voices/D_MASKED_C2_SPY_001.mp3',
      D_MASKED_DAILY_02: './assets/voices/PACK_041.mp3',
      D_MASKED_FAIL_04: './assets/voices/PACK_042.mp3',
      D_MASKED_FINAL_10: './assets/voices/PACK_043.mp3',
      D_MASKED_HELP_07: './assets/voices/PACK_040.mp3',
      D_MASKED_HURT_06: './assets/voices/PACK_043.mp3',
      D_MASKED_INTRO_01: './assets/voices/PACK_040.mp3',
      D_MASKED_PERSONAL_09: './assets/voices/PACK_043.mp3',
      D_MASKED_REFUSE_08: './assets/voices/PACK_042.mp3',
      D_MASKED_SUCCESS_03: './assets/voices/PACK_041.mp3',
      D_MASKED_TRUST_05: './assets/voices/PACK_041.mp3',
      D_MAZEN_C2_COUR_001: './assets/voices/D_MAZEN_C2_COUR_001.mp3',
      D_MAZEN_DAILY_02: './assets/voices/PACK_069.mp3',
      D_MAZEN_FAIL_04: './assets/voices/PACK_070.mp3',
      D_MAZEN_FINAL_10: './assets/voices/PACK_071.mp3',
      D_MAZEN_HELP_07: './assets/voices/PACK_068.mp3',
      D_MAZEN_HURT_06: './assets/voices/PACK_071.mp3',
      D_MAZEN_INTRO_01: './assets/voices/PACK_068.mp3',
      D_MAZEN_PERSONAL_09: './assets/voices/PACK_071.mp3',
      D_MAZEN_REFUSE_08: './assets/voices/PACK_070.mp3',
      D_MAZEN_SUCCESS_03: './assets/voices/PACK_069.mp3',
      D_MAZEN_TRUST_05: './assets/voices/PACK_069.mp3',
      D_MIRA_C1_SHOP_001: './assets/voices/D_MIRA_C1_SHOP_001.mp3',
      D_MIRA_DAILY_02: './assets/voices/PACK_017.mp3',
      D_MIRA_FAIL_04: './assets/voices/PACK_018.mp3',
      D_MIRA_FINAL_10: './assets/voices/PACK_019.mp3',
      D_MIRA_HELP_07: './assets/voices/PACK_016.mp3',
      D_MIRA_HURT_06: './assets/voices/PACK_019.mp3',
      D_MIRA_INTRO_01: './assets/voices/PACK_016.mp3',
      D_MIRA_PERSONAL_09: './assets/voices/PACK_019.mp3',
      D_MIRA_REFUSE_08: './assets/voices/PACK_018.mp3',
      D_MIRA_SUCCESS_03: './assets/voices/PACK_017.mp3',
      D_MIRA_TRUST_05: './assets/voices/PACK_017.mp3',
      D_NIBRAS_C3_GAR_001: './assets/voices/D_NIBRAS_C3_GAR_001.mp3',
      D_NIBRAS_DAILY_02: './assets/voices/PACK_053.mp3',
      D_NIBRAS_FAIL_04: './assets/voices/PACK_054.mp3',
      D_NIBRAS_FINAL_10: './assets/voices/PACK_055.mp3',
      D_NIBRAS_HELP_07: './assets/voices/PACK_052.mp3',
      D_NIBRAS_HURT_06: './assets/voices/PACK_055.mp3',
      D_NIBRAS_INTRO_01: './assets/voices/PACK_052.mp3',
      D_NIBRAS_PERSONAL_09: './assets/voices/PACK_055.mp3',
      D_NIBRAS_REFUSE_08: './assets/voices/PACK_054.mp3',
      D_NIBRAS_SUCCESS_03: './assets/voices/PACK_053.mp3',
      D_NIBRAS_TRUST_05: './assets/voices/PACK_053.mp3',
      D_NOVA_C1_LAB_001: './assets/voices/D_NOVA_C1_LAB_001.mp3',
      D_NOVA_C2_MEM_002: './assets/voices/D_NOVA_C2_MEM_002.mp3',
      D_NOVA_DAILY_02: './assets/voices/PACK_005.mp3',
      D_NOVA_FAIL_04: './assets/voices/PACK_006.mp3',
      D_NOVA_FINAL_10: './assets/voices/PACK_007.mp3',
      D_NOVA_HELP_07: './assets/voices/PACK_004.mp3',
      D_NOVA_HURT_06: './assets/voices/PACK_007.mp3',
      D_NOVA_INTRO_01: './assets/voices/PACK_004.mp3',
      D_NOVA_PERSONAL_09: './assets/voices/PACK_007.mp3',
      D_NOVA_REFUSE_08: './assets/voices/PACK_006.mp3',
      D_NOVA_SUCCESS_03: './assets/voices/PACK_005.mp3',
      D_NOVA_TRUST_05: './assets/voices/PACK_005.mp3',
      D_RIFQ_C1_TEA_001: './assets/voices/D_RIFQ_C1_TEA_001.mp3',
      D_RIFQ_DAILY_02: './assets/voices/PACK_013.mp3',
      D_RIFQ_FAIL_04: './assets/voices/PACK_014.mp3',
      D_RIFQ_FINAL_10: './assets/voices/PACK_015.mp3',
      D_RIFQ_HELP_07: './assets/voices/PACK_012.mp3',
      D_RIFQ_HURT_06: './assets/voices/PACK_015.mp3',
      D_RIFQ_INTRO_01: './assets/voices/PACK_012.mp3',
      D_RIFQ_PERSONAL_09: './assets/voices/PACK_015.mp3',
      D_RIFQ_REFUSE_08: './assets/voices/PACK_014.mp3',
      D_RIFQ_SUCCESS_03: './assets/voices/PACK_013.mp3',
      D_RIFQ_TRUST_05: './assets/voices/PACK_013.mp3',
      D_RUBA_C3_ARC_001: './assets/voices/D_RUBA_C3_ARC_001.mp3',
      D_RUBA_DAILY_02: './assets/voices/PACK_073.mp3',
      D_RUBA_FAIL_04: './assets/voices/PACK_074.mp3',
      D_RUBA_FINAL_10: './assets/voices/PACK_075.mp3',
      D_RUBA_HELP_07: './assets/voices/PACK_072.mp3',
      D_RUBA_HURT_06: './assets/voices/PACK_075.mp3',
      D_RUBA_INTRO_01: './assets/voices/PACK_072.mp3',
      D_RUBA_PERSONAL_09: './assets/voices/PACK_075.mp3',
      D_RUBA_REFUSE_08: './assets/voices/PACK_074.mp3',
      D_RUBA_SUCCESS_03: './assets/voices/PACK_073.mp3',
      D_RUBA_TRUST_05: './assets/voices/PACK_073.mp3',
      D_SALEM_C1_YARD_001: './assets/voices/D_SALEM_C1_YARD_001.mp3',
      D_SALEM_DAILY_02: './assets/voices/PACK_029.mp3',
      D_SALEM_FAIL_04: './assets/voices/PACK_030.mp3',
      D_SALEM_FINAL_10: './assets/voices/PACK_031.mp3',
      D_SALEM_HELP_07: './assets/voices/PACK_028.mp3',
      D_SALEM_HURT_06: './assets/voices/PACK_031.mp3',
      D_SALEM_INTRO_01: './assets/voices/PACK_028.mp3',
      D_SALEM_PERSONAL_09: './assets/voices/PACK_031.mp3',
      D_SALEM_REFUSE_08: './assets/voices/PACK_030.mp3',
      D_SALEM_SUCCESS_03: './assets/voices/PACK_029.mp3',
      D_SALEM_TRUST_05: './assets/voices/PACK_029.mp3',
      D_SEER_C1_ARCH_001: './assets/voices/D_SEER_C1_ARCH_001.mp3',
      D_SEER_C2_MEM_002: './assets/voices/D_SEER_C2_MEM_002.mp3',
      D_SEER_DAILY_02: './assets/voices/PACK_009.mp3',
      D_SEER_FAIL_04: './assets/voices/PACK_010.mp3',
      D_SEER_FINAL_10: './assets/voices/PACK_011.mp3',
      D_SEER_HELP_07: './assets/voices/PACK_008.mp3',
      D_SEER_HURT_06: './assets/voices/PACK_011.mp3',
      D_SEER_INTRO_01: './assets/voices/PACK_008.mp3',
      D_SEER_PERSONAL_09: './assets/voices/PACK_011.mp3',
      D_SEER_REFUSE_08: './assets/voices/PACK_010.mp3',
      D_SEER_SUCCESS_03: './assets/voices/PACK_009.mp3',
      D_SEER_TRUST_05: './assets/voices/PACK_009.mp3',
      D_SUHA_C1_HALL_001: './assets/voices/D_SUHA_C1_HALL_001.mp3',
      D_SUHA_DAILY_02: './assets/voices/PACK_065.mp3',
      D_SUHA_FAIL_04: './assets/voices/PACK_066.mp3',
      D_SUHA_FINAL_10: './assets/voices/PACK_067.mp3',
      D_SUHA_HELP_07: './assets/voices/PACK_064.mp3',
      D_SUHA_HURT_06: './assets/voices/PACK_067.mp3',
      D_SUHA_INTRO_01: './assets/voices/PACK_064.mp3',
      D_SUHA_PERSONAL_09: './assets/voices/PACK_067.mp3',
      D_SUHA_REFUSE_08: './assets/voices/PACK_066.mp3',
      D_SUHA_SUCCESS_03: './assets/voices/PACK_065.mp3',
      D_SUHA_TRUST_05: './assets/voices/PACK_065.mp3',
      D_YAMEN_C1_FOREST_001: './assets/voices/D_YAMEN_C1_FOREST_001.mp3',
      D_YAMEN_C2_MEM_002: './assets/voices/D_YAMEN_C2_MEM_002.mp3',
      D_YAMEN_DAILY_02: './assets/voices/PACK_021.mp3',
      D_YAMEN_FAIL_04: './assets/voices/PACK_022.mp3',
      D_YAMEN_FINAL_10: './assets/voices/PACK_023.mp3',
      D_YAMEN_HELP_07: './assets/voices/PACK_020.mp3',
      D_YAMEN_HURT_06: './assets/voices/PACK_023.mp3',
      D_YAMEN_INTRO_01: './assets/voices/PACK_020.mp3',
      D_YAMEN_PERSONAL_09: './assets/voices/PACK_023.mp3',
      D_YAMEN_REFUSE_08: './assets/voices/PACK_022.mp3',
      D_YAMEN_SUCCESS_03: './assets/voices/PACK_021.mp3',
      D_YAMEN_TRUST_05: './assets/voices/PACK_021.mp3',
      D_YARA_C3_HUB_001: './assets/voices/D_YARA_C3_HUB_001.mp3',
      D_YARA_DAILY_02: './assets/voices/PACK_049.mp3',
      D_YARA_FAIL_04: './assets/voices/PACK_050.mp3',
      D_YARA_FINAL_10: './assets/voices/PACK_051.mp3',
      D_YARA_HELP_07: './assets/voices/PACK_048.mp3',
      D_YARA_HURT_06: './assets/voices/PACK_051.mp3',
      D_YARA_INTRO_01: './assets/voices/PACK_048.mp3',
      D_YARA_PERSONAL_09: './assets/voices/PACK_051.mp3',
      D_YARA_REFUSE_08: './assets/voices/PACK_050.mp3',
      D_YARA_SUCCESS_03: './assets/voices/PACK_049.mp3',
      D_YARA_TRUST_05: './assets/voices/PACK_049.mp3',
      S001_L0: './assets/voices/S001_L0.mp3',
      S001_L1: './assets/voices/S001_L1.mp3',
      S001_L2: './assets/voices/S001_L2.mp3',
      S001_L3: './assets/voices/S001_L3.mp3',
      S002_L0: './assets/voices/S002_L0.mp3',
      S002_L1: './assets/voices/S002_L1.mp3',
      S003_L0: './assets/voices/S003_L0.mp3',
      S003_L1: './assets/voices/S003_L1.mp3',
      S004_L0: './assets/voices/S004_L0.mp3',
      S005_L0: './assets/voices/S005_L0.mp3',
      S006_L0: './assets/voices/S006_L0.mp3',
      S007_L0: './assets/voices/S007_L0.mp3',
      S008_L0: './assets/voices/S008_L0.mp3',
      S009_L0: './assets/voices/S009_L0.mp3',
      S010_L0: './assets/voices/S010_L0.mp3',
      S011_L0: './assets/voices/S011_L0.mp3',
      S011_L1: './assets/voices/S011_L1.mp3',
      S012_L0: './assets/voices/S012_L0.mp3'
    },

    playVoice(nodeId) {
      this.stopVoice();
      if (typeof Audio === 'undefined') return false;
      const s = CT.State.get();
      if (!s.settings.sfx || s.settings.lang === 'en') return false;
      const src = this.voiceIndex[nodeId];
      if (!src) return false;
      try {
        const audio = new Audio(src);
        audio.volume = 0.92;
        this.currentVoice = audio;
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
        return true;
      } catch (e) {
        return false;
      }
    },

    stopVoice() {
      if (this.currentVoice) {
        try {
          this.currentVoice.pause();
          this.currentVoice.currentTime = 0;
        } catch (e) {}
        this.currentVoice = null;
      }
    },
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
