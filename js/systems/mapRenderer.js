/**
 * The Chrono-Tavern | HTML5 2D Canvas Top-Down Map, Entity & FX Renderer
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  const floatingTexts = [];
  const particles = [];
  let shakeTimer = 0;
  let flashTimer = 0;

  CT.Renderer = {
    addFloatingText(x, y, text, color) {
      floatingTexts.push({ x, y, text, color: color || '#fde68a', life: 1.0 });
    },

    spawnBurst(x, y, color, count) {
      for (let i = 0; i < (count || 8); i++) {
        const ang = (Math.PI * 2 * i) / (count || 8) + Math.random() * 0.4;
        const spd = 45 + Math.random() * 75;
        particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color: color || '#fbbf24',
          size: 2.5 + Math.random() * 3,
          life: 0.45 + Math.random() * 0.25
        });
      }
    },

    triggerShake(dur) {
      if (CT.State.get().settings.shake) shakeTimer = Math.max(shakeTimer, dur || 0.16);
    },

    triggerFlash(dur) {
      if (!CT.State.get().settings.reducedFlashes) flashTimer = Math.max(flashTimer, dur || 0.12);
    },

    updateEffects(dt) {
      if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
      if (flashTimer > 0) flashTimer = Math.max(0, flashTimer - dt);

      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const f = floatingTexts[i];
        f.y -= 32 * dt;
        f.life -= dt;
        if (f.life <= 0) floatingTexts.splice(i, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
    },

    draw(ctx, map, state, npcs, enemies, nowSec) {
      if (!ctx || !map) return;
      const W = CT.CONFIG.VIEW_WIDTH;
      const H = CT.CONFIG.VIEW_HEIGHT;
      const lang = CT.i18n.getLang();

      ctx.save();
      if (shakeTimer > 0) {
        const mag = shakeTimer * 28;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      // Base background
      ctx.fillStyle = map.bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle architectural tile grid
      ctx.strokeStyle = map.gridColor;
      ctx.lineWidth = 1;
      const ts = CT.CONFIG.TILE_SIZE;
      for (let x = 0; x <= W; x += ts) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y <= H; y += ts) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Named Zones
      map.zones.forEach((z) => {
        const locked = z.lockedUntilCh && state.chapter < z.lockedUntilCh;
        ctx.fillStyle = z.color;
        ctx.fillRect(z.x, z.y, z.w, z.h);
        ctx.strokeStyle = locked ? 'rgba(248,113,113,0.45)' : 'rgba(255,255,255,0.14)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(z.x, z.y, z.w, z.h);

        ctx.fillStyle = locked ? 'rgba(252,165,165,0.85)' : 'rgba(254,243,199,0.72)';
        ctx.font = 'bold 12px "Segoe UI", Tahoma, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lang === 'en' ? z.en : z.ar, z.x + z.w / 2, z.y + 18);
      });

      // Tavern decorative fireplace / clock glow when upgraded
      if (map.id === 'tavern') {
        const pulse = 0.5 + 0.5 * Math.sin(nowSec * 2.2);
        const grd = ctx.createRadialGradient(480, 315, 10, 480, 315, 120 + pulse * 18);
        grd.addColorStop(0, state.tavernUpgrades.hall ? 'rgba(251,191,36,0.22)' : 'rgba(217,119,6,0.13)');
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grd;
        ctx.fillRect(320, 180, 320, 260);
      }

      // Walls / Obstacles
      map.walls.forEach((w) => {
        ctx.fillStyle = '#0f1320';
        ctx.fillRect(w.x, w.y, w.w, w.h);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(w.x, w.y, w.w, w.h);
      });

      // Portals
      map.portals.forEach((p) => {
        const locked = p.reqChapter && state.chapter < p.reqChapter;
        const glow = 0.55 + 0.45 * Math.sin(nowSec * 3.5);
        ctx.fillStyle = locked ? 'rgba(100,116,139,0.5)' : `rgba(168,85,247,${0.35 + glow * 0.35})`;
        ctx.fillRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h);
        ctx.strokeStyle = locked ? '#64748b' : '#f5d0fe';
        ctx.lineWidth = 2;
        ctx.strokeRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h);

        ctx.fillStyle = locked ? '#cbd5e1' : '#fef3c7';
        ctx.font = 'bold 11px "Segoe UI", Tahoma, sans-serif';
        ctx.textAlign = 'center';
        const label = (lang === 'en' ? p.en : p.ar) + (locked ? ` (Ch ${p.reqChapter})` : '');
        ctx.fillText(label, p.x, p.y + (p.y > 450 ? -18 : 26));
      });

      // NPCs
      npcs.forEach((npc) => {
        const bob = Math.sin(nowSec * 3 + npc.x * 0.05) * 2;
        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath(); ctx.ellipse(npc.x, npc.y + 14, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
        // Body
        ctx.fillStyle = npc.color;
        ctx.beginPath(); ctx.arc(npc.x, npc.y + bob, 14, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = npc.accent || '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Quest indicator exclamation
        if (npc.hasQuest) {
          ctx.fillStyle = '#fbbf24';
          ctx.font = 'bold 16px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('!', npc.x, npc.y - 22 + bob);
        }

        // Name tag
        ctx.fillStyle = '#fff8eb';
        ctx.font = 'bold 11px "Segoe UI", Tahoma, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lang === 'en' ? npc.en : npc.ar, npc.x, npc.y + 29);
      });

      // Enemies
      enemies.forEach((e) => {
        const r = e.isBoss ? 24 : 14;
        const bob = Math.sin(nowSec * 5 + e.x * 0.03) * 2;
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.beginPath(); ctx.ellipse(e.x, e.y + r - 2, r, r * 0.45, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = e.freezeTimer > 0 ? '#7dd3fc' : e.color;
        ctx.beginPath(); ctx.arc(e.x, e.y + bob, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = e.isBoss ? '#fbbf24' : '#fecaca';
        ctx.lineWidth = e.isBoss ? 3 : 1.5;
        ctx.stroke();

        // HP bar
        const bw = e.isBoss ? 56 : 30;
        const bh = 5;
        const pct = Math.max(0, e.hp / e.maxHp);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(e.x - bw / 2, e.y - r - 12, bw, bh);
        ctx.fillStyle = e.isBoss ? '#f59e0b' : '#ef4444';
        ctx.fillRect(e.x - bw / 2, e.y - r - 12, bw * pct, bh);
      });

      // Player
      const pl = state.player;
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath(); ctx.ellipse(pl.x, pl.y + 15, 14, 6.5, 0, 0, Math.PI * 2); ctx.fill();

      // Attack slash arc
      if (pl.attackAnimTimer > 0) {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(pl.x, pl.y, 44, -0.8, 0.8);
        ctx.stroke();
      }

      // Shield halo
      if (pl.shieldTimer && pl.shieldTimer > 0) {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.8)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(pl.x, pl.y, 24, 0, Math.PI * 2); ctx.stroke();
      }

      ctx.fillStyle = pl.invulnTimer > 0 && Math.floor(nowSec * 16) % 2 === 0 ? '#fecaca' : '#fbbf24';
      ctx.beginPath(); ctx.arc(pl.x, pl.y, 15, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0f1322';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Compass visor dot showing direction
      const dirOff = { up: [0, -7], down: [0, 7], left: [-7, 0], right: [7, 0] }[pl.dir] || [0, 7];
      ctx.fillStyle = '#0f1322';
      ctx.beginPath(); ctx.arc(pl.x + dirOff[0], pl.y + dirOff[1], 3.5, 0, Math.PI * 2); ctx.fill();

      // Particles
      particles.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Floating Texts
      floatingTexts.forEach((f) => {
        ctx.globalAlpha = Math.max(0, f.life);
        ctx.fillStyle = f.color;
        ctx.font = 'bold 13px "Segoe UI", Tahoma, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(f.text, f.x, f.y);
      });
      ctx.globalAlpha = 1;

      // Soft ambient tint & flash
      ctx.fillStyle = map.ambientColor;
      ctx.fillRect(0, 0, W, H);
      if (flashTimer > 0) {
        ctx.fillStyle = `rgba(255,255,255,${flashTimer * 2})`;
        ctx.fillRect(0, 0, W, H);
      }

      ctx.restore();
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Renderer;
  }
})(typeof window !== 'undefined' ? window : globalThis);
