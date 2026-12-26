/**
 * The Chrono-Tavern | All 10 Summon Cards (3 upgrades each, cost: نبض الزمن / Time Pulse)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.CARDS = [
    {
      id: 'arthur_shield', ar: 'درع آرثر', en: "Arthur's Shield",
      cost: 28, cooldown: 5.5, type: 'defense', color: '#d97706', icon: '🛡️',
      power: [28, 42, 60],
      upgradeCost: [0, 35, 70],
      descAr: 'يمنح درعاً يحميك من الضرر ويدفع الأعداء للخلف.',
      descEn: 'Grants a protective shield and pushes nearby enemies back.'
    },
    {
      id: 'root_guardian', ar: 'حارس الجذر', en: 'Root Guardian',
      cost: 42, cooldown: 8, type: 'aoe', color: '#10b981', icon: '🌿',
      power: [34, 52, 74],
      upgradeCost: [0, 45, 85],
      descAr: 'يضرب الأرض بجذور قديمة تلحق ضرراً واسعاً وتبطئ الأعداء.',
      descEn: 'Slams ancient roots dealing area damage and slowing foes.'
    },
    {
      id: 'dal_drone', ar: 'درون دال', en: "Dal's Drone",
      cost: 35, cooldown: 6.5, type: 'bolt', color: '#2dd4bf', icon: '🤖',
      power: [30, 46, 65],
      upgradeCost: [0, 40, 80],
      descAr: 'يطلق نبضة ليزر دقيقة تستهدف أقرب عدو في المنطقة.',
      descEn: 'Fires a precise pulse beam at the nearest enemy.'
    },
    {
      id: 'nova_tower', ar: 'برج نوفا', en: "Nova's Tower",
      cost: 45, cooldown: 9, type: 'aoe', color: '#0ea5e9', icon: '⚡',
      power: [40, 60, 88],
      upgradeCost: [0, 50, 95],
      descAr: 'يفجّر طاقة كهرومغناطيسية تزلزل الأعداء والآلات.',
      descEn: 'Discharges an electromagnetic burst damaging foes and machines.'
    },
    {
      id: 'pool_breeze', ar: 'نسيم البركة', en: 'Pool Breeze',
      cost: 24, cooldown: 5, type: 'heal', color: '#38bdf8', icon: '💧',
      power: [26, 40, 58],
      upgradeCost: [0, 30, 65],
      descAr: 'يعيد جزءاً من الصحة ويهدئ اضطراب النبض.',
      descEn: 'Restores health and calms pulse instability.'
    },
    {
      id: 'market_shadow', ar: 'ظل السوق', en: 'Market Shadow',
      cost: 32, cooldown: 6, type: 'dash_strike', color: '#64748b', icon: '🗡️',
      power: [32, 48, 70],
      upgradeCost: [0, 40, 75],
      descAr: 'ضربة سريعة مباغتة تخترق صفوف الأعداء.',
      descEn: 'A swift ambush strike slicing through nearby enemies.'
    },
    {
      id: 'clock_flash', ar: 'وميض الساعة', en: 'Clock Flash',
      cost: 38, cooldown: 7.5, type: 'freeze', color: '#a855f7', icon: '⏳',
      power: [22, 34, 48],
      upgradeCost: [0, 45, 90],
      descAr: 'يجمد حركة الأعداء حولك للحظات قصيرة.',
      descEn: 'Briefly freezes nearby enemies in time.'
    },
    {
      id: 'ilen_seed', ar: 'بذرة إيلين', en: "Ilen's Seed",
      cost: 30, cooldown: 7, type: 'heal', color: '#22c55e', icon: '🌱',
      power: [35, 52, 72],
      upgradeCost: [0, 35, 70],
      descAr: 'نبتة زمنية تشفيك وتستعيد جزءاً من نبض الزمن.',
      descEn: 'A chrono-bloom that heals you and restores some Time Pulse.'
    },
    {
      id: 'salem_hammer', ar: 'مطرقة سالم', en: "Salem's Hammer",
      cost: 40, cooldown: 7, type: 'aoe', color: '#b45309', icon: '🔨',
      power: [44, 66, 94],
      upgradeCost: [0, 50, 95],
      descAr: 'ضربة ثقيلة تحطّم دروع الأعداء وتخلخل توازنهم.',
      descEn: 'A heavy smash that shatters armor and staggers foes.'
    },
    {
      id: 'suha_melody', ar: 'لحن سهى', en: "Suha's Melody",
      cost: 28, cooldown: 6.5, type: 'buff', color: '#ec4899', icon: '🎶',
      power: [24, 38, 55],
      upgradeCost: [0, 35, 70],
      descAr: 'لحن دافئ يشفيك قليلاً ويضعف هجوم الأعداء المحيطين.',
      descEn: 'A warm melody that heals slightly and weakens nearby enemies.'
    }
  ];

  CT.DATA.getCard = function (id) {
    return CT.DATA.CARDS.find((c) => c.id === id) || null;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.CARDS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
