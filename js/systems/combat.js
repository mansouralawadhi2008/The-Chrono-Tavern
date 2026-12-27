/**
 * The Chrono-Tavern | Real-Time Action Combat, Enemies, Bosses & Summon Cards
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  let cardCooldowns = [0, 0];

  CT.Combat = {
    enemies: [],

    spawnForMap(map) {
      this.enemies = [];
      if (!map || !map.enemySpawns) return;
      const s = CT.State.get();
      const diff = CT.CONFIG.DIFFICULTY[s.settings.difficulty] || CT.CONFIG.DIFFICULTY.balanced;
      map.enemySpawns.forEach((sp, idx) => {
        const tpl = CT.DATA.getEnemy(sp.id);
        if (!tpl) return;
        if (tpl.isBoss && s.bossesDefeated.includes(tpl.id)) return;
        const maxHp = Math.round(tpl.hp * diff.enemyHp);
        this.enemies.push({
          uid: `${tpl.id}_${idx}`,
          id: tpl.id,
          ar: tpl.ar,
          en: tpl.en,
          isBoss: tpl.isBoss,
          x: sp.x,
          y: sp.y,
          homeX: sp.x,
          homeY: sp.y,
          hp: maxHp,
          maxHp,
          dmg: Math.round(tpl.dmg * diff.enemyDmg),
          speed: tpl.speed,
          color: tpl.color,
          rewardShards: tpl.rewardShards,
          mat: tpl.mat,
          relic: tpl.relic,
          card: tpl.card,
          freezeTimer: 0,
          hitCooldown: 0,
          telegraphTimer: 0,
          shockCooldown: 4.5
        });
      });
    },

    getCardCooldowns() {
      return cardCooldowns;
    },

    playerAttack() {
      const s = CT.State.get();
      const pl = s.player;
      if (pl.attackCooldown > 0) return false;
      pl.attackCooldown = CT.CONFIG.BASE_ATTACK_COOLDOWN;
      pl.attackAnimTimer = 0.16;
      const dmg = CT.CONFIG.BASE_ATTACK_DMG + (s.tavernUpgrades.arthur_room ? 6 : 0);
      if (CT.Audio) CT.Audio.playSfx('attack');

      let hitAny = false;
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        const dist = Math.hypot(e.x - pl.x, e.y - pl.y);
        if (dist <= CT.CONFIG.ATTACK_RANGE + (e.isBoss ? 18 : 6)) {
          this.damageEnemy(i, dmg);
          hitAny = true;
        }
      }
      if (hitAny && CT.Renderer) CT.Renderer.triggerShake(0.09);
      return hitAny;
    },

    damageEnemy(index, dmg) {
      const e = this.enemies[index];
      if (!e) return;
      e.hp -= dmg;
      if (CT.Audio) CT.Audio.playSfx('hit');
      if (CT.Renderer) {
        CT.Renderer.addFloatingText(e.x, e.y - 22, `-${dmg}`, '#fef08a');
        CT.Renderer.spawnBurst(e.x, e.y, e.color, 6);
      }
      if (e.hp <= 0) {
        this.handleEnemyDefeat(index);
      }
    },

    handleEnemyDefeat(index) {
      const e = this.enemies[index];
      if (!e) return;
      const s = CT.State.get();
      const diff = CT.CONFIG.DIFFICULTY[s.settings.difficulty] || CT.CONFIG.DIFFICULTY.balanced;
      this.enemies.splice(index, 1);

      s.enemiesDefeated += 1;
      s.currencies.shards += Math.round(e.rewardShards * diff.rewardMult);
      if (e.mat) s.materials[e.mat] = (s.materials[e.mat] || 0) + 1;
      if (e.isBoss) {
        if (!s.bossesDefeated.includes(e.id)) s.bossesDefeated.push(e.id);
        if (e.relic) CT.State.unlockRelic(e.relic);
        if (e.card) CT.State.unlockCard(e.card);
        CT.State.adjustRegionStability(s.player.mapId, 30);
        if (CT.Audio) CT.Audio.playSfx('victory');
      } else {
        if (CT.Audio) CT.Audio.playSfx('enemy_die');
      }
      if (CT.Renderer) {
        CT.Renderer.spawnBurst(e.x, e.y, '#fbbf24', e.isBoss ? 18 : 10);
        CT.Renderer.addFloatingText(e.x, e.y - 28, `+${e.rewardShards} ✦`, '#fde047');
      }
      if (CT.Quest) CT.Quest.onKill(e.id, e.isBoss);
    },

    castCard(slotIndex) {
      const s = CT.State.get();
      const cardId = s.cards.equipped[slotIndex];
      if (!cardId) return false;
      const card = CT.DATA.getCard(cardId);
      if (!card) return false;
      if (cardCooldowns[slotIndex] > 0) return false;
      if (s.player.pulse < card.cost) {
        if (CT.Audio) CT.Audio.playSfx('error');
        return false;
      }

      const lvl = Math.min(3, Math.max(1, s.cards.levels[cardId] || 1));
      const power = card.power[lvl - 1];
      s.player.pulse -= card.cost;
      cardCooldowns[slotIndex] = card.cooldown;

      if (card.type === 'heal') {
        s.player.hp = Math.min(s.player.maxHp, s.player.hp + power);
        if (card.id === 'ilen_seed') s.player.pulse = Math.min(s.player.maxPulse, s.player.pulse + 18);
        if (CT.Audio) CT.Audio.playSfx('heal');
        if (CT.Renderer) CT.Renderer.addFloatingText(s.player.x, s.player.y - 24, `+${power} HP`, '#4ade80');
      } else if (card.type === 'defense') {
        s.player.shieldTimer = 4.0;
        s.player.hp = Math.min(s.player.maxHp, s.player.hp + Math.round(power * 0.4));
        if (CT.Audio) CT.Audio.playSfx('shield');
        this.enemies.forEach((e) => {
          const dx = e.x - s.player.x;
          const dy = e.y - s.player.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 130) {
            e.x += (dx / d) * 45;
            e.y += (dy / d) * 45;
          }
        });
      } else if (card.type === 'freeze') {
        if (CT.Audio) CT.Audio.playSfx('freeze');
        this.enemies.forEach((e) => {
          if (Math.hypot(e.x - s.player.x, e.y - s.player.y) < 190) {
            e.freezeTimer = 3.2;
          }
        });
        for (let i = this.enemies.length - 1; i >= 0; i--) {
          if (Math.hypot(this.enemies[i].x - s.player.x, this.enemies[i].y - s.player.y) < 190) {
            this.damageEnemy(i, power);
          }
        }
      } else if (card.type === 'buff') {
        s.player.hp = Math.min(s.player.maxHp, s.player.hp + Math.round(power * 0.6));
        if (CT.Audio) CT.Audio.playSfx('card_cast');
        this.enemies.forEach((e) => {
          if (Math.hypot(e.x - s.player.x, e.y - s.player.y) < 160) e.freezeTimer = 1.4;
        });
      } else {
        // aoe, bolt, dash_strike
        if (CT.Audio) CT.Audio.playSfx('card_cast');
        if (CT.Renderer) {
          CT.Renderer.spawnBurst(s.player.x, s.player.y, card.color, 14);
          CT.Renderer.triggerShake(0.14);
          CT.Renderer.triggerFlash(0.08);
        }
        const range = card.type === 'bolt' ? 280 : 145;
        for (let i = this.enemies.length - 1; i >= 0; i--) {
          const e = this.enemies[i];
          if (Math.hypot(e.x - s.player.x, e.y - s.player.y) <= range) {
            this.damageEnemy(i, power);
            if (card.type === 'bolt') break;
          }
        }
      }
      return true;
    },

    update(dt) {
      const s = CT.State.get();
      const pl = s.player;
      const diff = CT.CONFIG.DIFFICULTY[s.settings.difficulty] || CT.CONFIG.DIFFICULTY.balanced;

      // Cooldowns & Time Pulse regeneration
      cardCooldowns = cardCooldowns.map((c) => Math.max(0, c - dt));
      const regen = CT.CONFIG.PULSE_REGEN_PER_SEC * diff.pulseRegen * (s.tavernUpgrades.nova_lab ? 1.35 : 1);
      pl.pulse = Math.min(pl.maxPulse, pl.pulse + regen * dt);
      if (pl.attackCooldown > 0) pl.attackCooldown = Math.max(0, pl.attackCooldown - dt);
      if (pl.attackAnimTimer > 0) pl.attackAnimTimer = Math.max(0, pl.attackAnimTimer - dt);
      if (pl.invulnTimer > 0) pl.invulnTimer = Math.max(0, pl.invulnTimer - dt);
      if (pl.dashCooldown > 0) pl.dashCooldown = Math.max(0, pl.dashCooldown - dt);
      if (pl.dashTimer > 0) pl.dashTimer = Math.max(0, pl.dashTimer - dt);
      if (pl.shieldTimer && pl.shieldTimer > 0) pl.shieldTimer = Math.max(0, pl.shieldTimer - dt);

      // Enemy AI movement & contact damage
      for (const e of this.enemies) {
        if (e.freezeTimer > 0) {
          e.freezeTimer = Math.max(0, e.freezeTimer - dt);
          continue;
        }
        const dx = pl.x - e.x;
        const dy = pl.y - e.y;
        const dist = Math.hypot(dx, dy);
        if (e.isBoss && dist < 240) {
          e.shockCooldown = (e.shockCooldown || 4.5) - dt;
          if (e.shockCooldown <= 0 && (!e.telegraphTimer || e.telegraphTimer <= 0)) {
            e.telegraphTimer = 1.2;
            if (CT.Audio) CT.Audio.playSfx('boss_roar');
          }
          if (e.telegraphTimer > 0) {
            e.telegraphTimer -= dt;
            if (e.telegraphTimer <= 0) {
              e.shockCooldown = 5.0;
              if (CT.Renderer) {
                CT.Renderer.spawnBurst(e.x, e.y, '#f43f5e', 16);
                CT.Renderer.triggerShake(0.2);
              }
              if (dist < 88 && pl.invulnTimer <= 0) {
                const shockDmg = Math.round(e.dmg * 1.25);
                pl.hp = Math.max(0, pl.hp - shockDmg);
                pl.invulnTimer = CT.CONFIG.INVULN_TIME;
                if (CT.Audio) CT.Audio.playSfx('player_hurt');
                if (CT.Renderer) CT.Renderer.addFloatingText(pl.x, pl.y - 24, `-${shockDmg}`, '#fb7185');
              }
            }
            continue;
          }
        }

        if (dist < (e.isBoss ? 280 : 210) && dist > 18) {
          e.x += (dx / dist) * e.speed * dt;
          e.y += (dy / dist) * e.speed * dt;
        }
        if (dist < (e.isBoss ? 34 : 26) && pl.invulnTimer <= 0) {
          const reduced = pl.shieldTimer > 0 ? Math.round(e.dmg * 0.35) : e.dmg;
          pl.hp = Math.max(0, pl.hp - reduced);
          pl.invulnTimer = CT.CONFIG.INVULN_TIME;
          if (CT.Audio) CT.Audio.playSfx('player_hurt');
          if (CT.Renderer) {
            CT.Renderer.addFloatingText(pl.x, pl.y - 24, `-${reduced}`, '#f87171');
            CT.Renderer.triggerShake(0.18);
          }
          if (pl.hp <= 0) {
            this.handlePlayerDefeat();
            break;
          }
        }
      }
    },

    handlePlayerDefeat() {
      const s = CT.State.get();
      if (CT.Audio) CT.Audio.playSfx('defeat');
      if (CT.UI && CT.UI.toast) CT.UI.toast(CT.i18n.t('defeated'));
      s.player.hp = s.player.maxHp;
      s.player.pulse = s.player.maxPulse;
      s.player.mapId = 'tavern';
      s.player.x = 480;
      s.player.y = 372;
      this.enemies = [];
      if (CT.Audio) CT.Audio.playTrack('tavern');
      if (CT.Save) CT.Save.save();
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Combat;
  }
})(typeof window !== 'undefined' ? window : globalThis);
