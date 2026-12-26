/**
 * The Chrono-Tavern | All 16 Enemies & Region Bosses
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.ENEMIES = [
    // Forest (4)
    { id: 'echo_wolf', region: 'forest', isBoss: false, ar: 'ذئب الصدى', en: 'Echo Wolf', hp: 52, dmg: 10, speed: 95, color: '#34d399', rewardShards: 12, mat: 'root_wood' },
    { id: 'root_bug', region: 'forest', isBoss: false, ar: 'حشرة الجذر', en: 'Root Beetle', hp: 40, dmg: 8, speed: 75, color: '#65a30d', rewardShards: 9, mat: 'root_wood' },
    { id: 'bark_guard', region: 'forest', isBoss: false, ar: 'حارس اللحاء', en: 'Bark Sentinel', hp: 74, dmg: 13, speed: 62, color: '#854d0e', rewardShards: 16, mat: 'root_wood' },
    { id: 'boss_root_warden', region: 'forest', isBoss: true, ar: 'زعيم حارس الجذر', en: 'Root Warden Boss', hp: 220, dmg: 18, speed: 68, color: '#047857', rewardShards: 55, mat: 'root_wood', relic: 'observatory_key', card: 'root_guardian' },

    // Market (4)
    { id: 'shadow_thief', region: 'market', isBoss: false, ar: 'لص الظل', en: 'Shadow Thief', hp: 62, dmg: 13, speed: 112, color: '#475569', rewardShards: 15, mat: 'market_brass' },
    { id: 'contract_guard', region: 'market', isBoss: false, ar: 'حارس العقد', en: 'Contract Guard', hp: 85, dmg: 14, speed: 70, color: '#b45309', rewardShards: 18, mat: 'market_brass' },
    { id: 'year_watcher', region: 'market', isBoss: false, ar: 'مراقب السنوات', en: 'Year Watcher', hp: 78, dmg: 16, speed: 80, color: '#d97706', rewardShards: 20, mat: 'market_brass' },
    { id: 'boss_market_mayor', region: 'market', isBoss: true, ar: 'عمدة السوق', en: 'Market Mayor Boss', hp: 265, dmg: 21, speed: 78, color: '#92400e', rewardShards: 65, mat: 'market_brass', relic: 'market_bell', card: 'market_shadow' },

    // Future Ruins (4)
    { id: 'sentry_drone', region: 'future', isBoss: false, ar: 'درون الحراسة', en: 'Sentry Drone', hp: 75, dmg: 15, speed: 105, color: '#06b6d4', rewardShards: 19, mat: 'energy_core' },
    { id: 'rogue_bot', region: 'future', isBoss: false, ar: 'روبوت مضطرب', en: 'Rogue Bot', hp: 98, dmg: 17, speed: 76, color: '#3b82f6', rewardShards: 22, mat: 'energy_core' },
    { id: 'command_turret', region: 'future', isBoss: false, ar: 'برج الأوامر', en: 'Command Turret', hp: 110, dmg: 18, speed: 35, color: '#6366f1', rewardShards: 25, mat: 'energy_core' },
    { id: 'boss_protocol_warden', region: 'future', isBoss: true, ar: 'زعيم حارسة البروتوكول', en: 'Protocol Warden Boss', hp: 310, dmg: 24, speed: 82, color: '#0284c7', rewardShards: 80, mat: 'energy_core', relic: 'audio_tape', card: 'nova_tower' },

    // Rift Gate (4)
    { id: 'traveler_echo', region: 'rift', isBoss: false, ar: 'صدى المسافر', en: 'Traveler Echo', hp: 92, dmg: 18, speed: 95, color: '#a855f7', rewardShards: 24, mat: 'echo_dust' },
    { id: 'council_phantom', region: 'rift', isBoss: false, ar: 'شبح المجلس', en: 'Council Phantom', hp: 108, dmg: 20, speed: 85, color: '#9333ea', rewardShards: 28, mat: 'echo_dust' },
    { id: 'moment_keeper', region: 'rift', isBoss: false, ar: 'حارس اللحظة', en: 'Moment Keeper', hp: 126, dmg: 22, speed: 76, color: '#c026d3', rewardShards: 32, mat: 'echo_dust' },
    { id: 'boss_first_echo', region: 'rift', isBoss: true, ar: 'الصدى الأول', en: 'The First Echo', hp: 390, dmg: 27, speed: 86, color: '#e11d48', rewardShards: 120, mat: 'echo_dust', relic: 'elyara_page', card: 'clock_flash' }
  ];

  CT.DATA.getEnemy = function (id) {
    return CT.DATA.ENEMIES.find((e) => e.id === id) || null;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.ENEMIES;
  }
})(typeof window !== 'undefined' ? window : globalThis);
