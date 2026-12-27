/**
 * The Chrono-Tavern | v1.1 Rich 2D Top-Down RPG Renderer & Dynamic Follow Camera
 * Layered environments, articulated character/enemy sprites, animated props & readable UI pills.
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  const floatingTexts = [];
  const particles = [];
  const ambientDust = [];
  let shakeTimer = 0;
  let flashTimer = 0;
  let lastCam = { scale: 1, cw: 960, ch: 540, vx: 480, vy: 270 };
  let camX = 480;
  let camY = 270;

  // Initialize subtle ambient floating particles (fireflies / embers / dust motes)
  for (let i = 0; i < 28; i++) {
    ambientDust.push({
      x: Math.random() * 960,
      y: Math.random() * 540,
      r: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 10,
      vy: -6 - Math.random() * 10,
      phase: Math.random() * Math.PI * 2
    });
  }

  function roundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawLabelPill(ctx, text, x, y, color, bgColor) {
    ctx.save();
    ctx.font = 'bold 11px "Segoe UI", Tahoma, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const tw = ctx.measureText(text).width;
    const pw = tw + 14;
    const ph = 18;
    // Clamp horizontally within map safe bounds
    const cx = Math.max(pw / 2 + 12, Math.min(948 - pw / 2, x));
    const cy = Math.max(ph / 2 + 10, Math.min(526 - ph / 2, y));
    ctx.fillStyle = bgColor || 'rgba(10, 14, 26, 0.72)';
    roundedRect(ctx, cx - pw / 2, cy - ph / 2, pw, ph, 6);
    ctx.fill();
    ctx.fillStyle = color || '#fef3c7';
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  function drawFloorTexture(ctx, map) {
    const W = map.width;
    const H = map.height;
    ctx.fillStyle = map.bg;
    ctx.fillRect(0, 0, W, H);

    if (map.id === 'tavern') {
      // Warm wooden plank rows
      for (let y = 32; y < H - 24; y += 22) {
        ctx.fillStyle = (Math.floor(y / 22) % 2 === 0) ? '#312118' : '#2a1c14';
        ctx.fillRect(32, y, W - 64, 21);
        ctx.strokeStyle = 'rgba(0,0,0,0.22)';
        ctx.lineWidth = 1;
        for (let x = 32 + ((y * 3) % 70); x < W - 32; x += 88) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 21); ctx.stroke();
        }
      }
    } else if (map.id === 'forest') {
      // Grassy moss patches
      for (let i = 0; i < 60; i++) {
        const px = (i * 173) % (W - 80) + 40;
        const py = (i * 97) % (H - 80) + 40;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(34, 197, 94, 0.08)' : 'rgba(16, 185, 129, 0.06)';
        ctx.beginPath(); ctx.ellipse(px, py, 26, 14, 0.2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (map.id === 'market') {
      // Warm sandstone cobbles
      for (let y = 40; y < H - 40; y += 30) {
        for (let x = 40; x < W - 40; x += 42) {
          const ox = (Math.floor(y / 30) % 2) * 20;
          ctx.fillStyle = ((x + y) % 84 === 0) ? 'rgba(245,158,11,0.06)' : 'rgba(255,255,255,0.025)';
          roundedRect(ctx, x + ox, y, 38, 26, 5);
          ctx.fill();
        }
      }
    } else if (map.id === 'future') {
      // Tech circuit grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.09)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y <= H; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.fillStyle = 'rgba(14, 165, 233, 0.08)';
      for (let i = 0; i < 16; i++) {
        ctx.fillRect((i * 140) % W, (i * 85) % H, 22, 4);
      }
    } else if (map.id === 'rift') {
      // Cosmic radial floor glow
      const g = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 480);
      g.addColorStop(0, 'rgba(168, 85, 247, 0.25)');
      g.addColorStop(0.55, 'rgba(76, 29, 149, 0.12)');
      g.addColorStop(1, 'rgba(15, 10, 30, 0.4)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
  }

  function drawRegionProps(ctx, map, state, nowSec) {
    if (map.id === 'tavern') {
      // Ornate rug in Main Hall
      ctx.fillStyle = '#6b2232';
      roundedRect(ctx, 395, 275, 170, 96, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
      ctx.lineWidth = 2;
      roundedRect(ctx, 403, 283, 154, 80, 7);
      ctx.stroke();

      // Warm central glowing compass / lantern table
      ctx.fillStyle = '#5c341d';
      roundedRect(ctx, 445, 295, 72, 42, 8);
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Glowing candle on table
      const flicker = 0.7 + 0.3 * Math.sin(nowSec * 9);
      ctx.fillStyle = `rgba(253, 224, 71, ${0.45 * flicker})`;
      ctx.beginPath(); ctx.arc(481, 316, 18 * flicker, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(481, 316, 4, 0, Math.PI * 2); ctx.fill();

      // Reception desk (moved neatly with brass register)
      ctx.fillStyle = '#4e2d1a';
      roundedRect(ctx, 310, 174, 110, 22, 6);
      ctx.fill();
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Brass bell on desk
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(365, 183, 4.5, 0, Math.PI * 2); ctx.fill();

      // Map Table scroll & compass rose
      ctx.fillStyle = '#d6c39c';
      roundedRect(ctx, 515, 145, 92, 48, 4);
      ctx.fill();
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(561, 169, 12, 0, Math.PI * 2); ctx.stroke();

      // Kitchen hearth embers
      const eGlow = 0.65 + 0.35 * Math.sin(nowSec * 6);
      ctx.fillStyle = `rgba(239, 68, 68, ${0.45 * eGlow})`;
      ctx.beginPath(); ctx.arc(135, 360, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f97316';
      roundedRect(ctx, 118, 344, 34, 24, 6); ctx.fill();

      // Nova's glowing chrono crystals
      for (let i = 0; i < 3; i++) {
        const cx = 710 + i * 52;
        const cy = 152 + Math.sin(nowSec * 3 + i) * 3;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.32)';
        ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.moveTo(cx, cy - 10); ctx.lineTo(cx + 6, cy); ctx.lineTo(cx, cy + 8); ctx.lineTo(cx - 6, cy); ctx.closePath(); ctx.fill();
      }

      // Seer's bookshelves & mystical orb
      ctx.fillStyle = '#3b2457';
      roundedRect(ctx, 700, 330, 140, 18, 4); ctx.fill();
      ctx.fillStyle = 'rgba(192, 132, 252, 0.35)';
      ctx.beginPath(); ctx.arc(825, 385, 16 + Math.sin(nowSec * 2.5) * 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d8b4fe';
      ctx.beginPath(); ctx.arc(825, 385, 7, 0, Math.PI * 2); ctx.fill();

      // Merchant crates & rugs
      ctx.fillStyle = '#78350f';
      roundedRect(ctx, 110, 145, 28, 28, 4); ctx.fill();
      roundedRect(ctx, 144, 150, 24, 24, 4); ctx.fill();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1; ctx.strokeRect(112, 147, 24, 24);

      // Balcony railings
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.35)';
      ctx.lineWidth = 3;
      ctx.strokeRect(386, 426, 188, 74);

      // Tavern warmth glow when upgraded
      const pulse = 0.5 + 0.5 * Math.sin(nowSec * 2.2);
      const grd = ctx.createRadialGradient(480, 315, 10, 480, 315, state.tavernUpgrades.hall ? 165 : 115 + pulse * 14);
      grd.addColorStop(0, state.tavernUpgrades.hall ? 'rgba(251,191,36,0.24)' : 'rgba(217,119,6,0.14)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(300, 160, 360, 310);
    } else if (map.id === 'forest') {
      // Shimmering Whispering Pool
      ctx.fillStyle = '#0e7490';
      ctx.beginPath(); ctx.ellipse(525, 165, 62, 34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(125, 211, 252, ${0.4 + 0.3 * Math.sin(nowSec * 3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(525, 165, 42 + Math.sin(nowSec * 2) * 8, 20, 0, 0, Math.PI * 2); ctx.stroke();

      // Stylized trees framing the forest
      const trees = [[120, 95], [220, 90], [120, 430], [260, 445], [610, 465], [880, 110], [870, 220], [340, 165], [590, 305]];
      trees.forEach(([tx, ty], i) => {
        const sway = Math.sin(nowSec * 1.6 + i) * 2;
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath(); ctx.ellipse(tx, ty + 14, 22, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3f2e1f';
        ctx.fillRect(tx - 5, ty, 10, 16);
        ctx.fillStyle = '#14532d';
        ctx.beginPath(); ctx.arc(tx + sway, ty - 8, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.globalAlpha = 0.28;
        ctx.beginPath(); ctx.arc(tx - 6 + sway, ty - 14, 12, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      });
    } else if (map.id === 'market') {
      // Colorful bazaar canopies
      const stalls = [[140, 195, '#b91c1c'], [220, 195, '#d97706'], [560, 340, '#15803d'], [640, 340, '#1d4ed8']];
      stalls.forEach(([sx, sy, col]) => {
        ctx.fillStyle = col;
        roundedRect(ctx, sx, sy, 60, 28, 6); ctx.fill();
        ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 1.5; ctx.stroke();
      });
      // Hanging lantern glow
      for (let i = 0; i < 6; i++) {
        const lx = 150 + i * 130;
        const ly = 72 + Math.sin(nowSec * 2 + i) * 2;
        ctx.fillStyle = 'rgba(251, 191, 36, 0.26)';
        ctx.beginPath(); ctx.arc(lx, ly, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(lx, ly, 5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (map.id === 'future') {
      // Neon conduits
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.35 + 0.25 * Math.sin(nowSec * 3)})`;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(160, 270); ctx.lineTo(820, 270); ctx.stroke();
      // Glass dome
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(615, 175, 48, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
      ctx.beginPath(); ctx.arc(615, 175, 22, 0, Math.PI * 2); ctx.fill();
    } else if (map.id === 'rift') {
      // Rotating giant clockwork ring in Clock Center
      ctx.save();
      ctx.translate(755, 368);
      ctx.rotate(nowSec * 0.35);
      ctx.strokeStyle = 'rgba(216, 180, 254, 0.45)';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 * i) / 12;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * 60, Math.sin(a) * 60); ctx.lineTo(Math.cos(a) * 80, Math.sin(a) * 80); ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawCharacterSprite(ctx, x, y, color, accent, dir, bob, isPlayer, nowSec) {
    // Contact shadow
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath(); ctx.ellipse(x, y + 15, 13, 6, 0, 0, Math.PI * 2); ctx.fill();

    // Boots / Feet
    const step = isPlayer ? Math.sin(nowSec * 12) * 2.5 : 0;
    ctx.fillStyle = '#1e1b18';
    ctx.beginPath(); ctx.arc(x - 5, y + 12 + (bob ? step * 0.4 : 0), 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y + 12 - (bob ? step * 0.4 : 0), 3.8, 0, Math.PI * 2); ctx.fill();

    // Cloak / Torso
    ctx.fillStyle = color;
    roundedRect(ctx, x - 11, y - 4 + bob, 22, 18, 7);
    ctx.fill();
    ctx.strokeStyle = accent || '#fef3c7';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Scarf / Belt sash
    ctx.fillStyle = isPlayer ? '#0ea5e9' : (accent || '#fde68a');
    ctx.fillRect(x - 9, y + 4 + bob, 18, 3.5);

    // Head
    ctx.fillStyle = '#f8dcc0';
    ctx.beginPath(); ctx.arc(x, y - 9 + bob, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3b2416';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Hair / Hood crown
    ctx.fillStyle = isPlayer ? '#27272a' : color;
    ctx.beginPath();
    ctx.arc(x, y - 11 + bob, 9.8, Math.PI, 0);
    ctx.fill();

    // Eyes oriented by direction
    const ex = dir === 'left' ? -3 : dir === 'right' ? 3 : 0;
    const ey = dir === 'up' ? -2 : 1;
    if (dir !== 'up') {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(x - 3 + ex * 0.6, y - 8 + ey + bob, 1.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 3 + ex * 0.6, y - 8 + ey + bob, 1.4, 0, Math.PI * 2); ctx.fill();
    }

    // Player hourglass emblem glow on cloak
    if (isPlayer) {
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(x, y + 2 + bob, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawEnemySprite(ctx, e, nowSec) {
    const r = e.isBoss ? 24 : 15;
    const bob = Math.sin(nowSec * (e.isBoss ? 4 : 6) + e.x * 0.04) * 2.5;
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath(); ctx.ellipse(e.x, e.y + r - 1, r, r * 0.42, 0, 0, Math.PI * 2); ctx.fill();

    ctx.save();
    ctx.translate(e.x, e.y + bob);
    if (e.isBoss && e.telegraphTimer > 0) {
      ctx.strokeStyle = `rgba(244, 63, 94, ${0.4 + 0.5 * Math.sin(nowSec * 18)})`;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 56 * (1 - e.telegraphTimer / 1.2) + r, 0, Math.PI * 2); ctx.stroke();
    }
    if (e.isBoss) {
      // Rotating aura ring for Bosses
      ctx.rotate(nowSec * 1.4);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)';
      ctx.lineWidth = 3;
      ctx.strokeRect(-r - 4, -r - 4, (r + 4) * 2, (r + 4) * 2);
      ctx.rotate(-nowSec * 1.4);
    }

    ctx.fillStyle = e.freezeTimer > 0 ? '#7dd3fc' : e.color;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = e.isBoss ? '#fef08a' : '#fecaca';
    ctx.lineWidth = e.isBoss ? 3 : 1.5;
    ctx.stroke();

    // Glowing monster eyes
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(-r * 0.32, -r * 0.15, e.isBoss ? 4 : 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.32, -r * 0.15, e.isBoss ? 4 : 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // HP bar above enemy
    const bw = e.isBoss ? 60 : 32;
    const bh = 5;
    const pct = Math.max(0, e.hp / e.maxHp);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(e.x - bw / 2, e.y - r - 14, bw, bh);
    ctx.fillStyle = e.isBoss ? '#f59e0b' : '#ef4444';
    ctx.fillRect(e.x - bw / 2, e.y - r - 14, bw * pct, bh);
  }


  function drawMiniMap(ctx, map, pl, npcs, enemies, cw, ch) {
    const mw = 104;
    const mh = 58;
    const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
    const pad = 10 * dpr;
    const x0 = pad;
    const y0 = Math.max(108 * dpr, ch - mh * dpr - 148 * dpr);
    const w = mw * dpr;
    const h = mh * dpr;

    ctx.save();
    ctx.fillStyle = 'rgba(10, 14, 26, 0.72)';
    roundedRect(ctx, x0, y0, w, h, 8 * dpr);
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.lineWidth = 1.2 * dpr;
    ctx.stroke();

    const sx = w / map.width;
    const sy = h / map.height;

    // Portals
    ctx.fillStyle = '#c084fc';
    (map.portals || []).forEach((p) => {
      ctx.fillRect(x0 + p.x * sx - 2.5 * dpr, y0 + p.y * sy - 2.5 * dpr, 5 * dpr, 5 * dpr);
    });
    // NPCs
    ctx.fillStyle = '#38bdf8';
    npcs.forEach((n) => {
      ctx.beginPath(); ctx.arc(x0 + n.x * sx, y0 + n.y * sy, 2.5 * dpr, 0, Math.PI * 2); ctx.fill();
    });
    // Enemies
    enemies.forEach((e) => {
      ctx.fillStyle = e.isBoss ? '#f59e0b' : '#ef4444';
      const er = (e.isBoss ? 3.8 : 2.2) * dpr;
      ctx.beginPath(); ctx.arc(x0 + e.x * sx, y0 + e.y * sy, er, 0, Math.PI * 2); ctx.fill();
    });
    // Player
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(x0 + pl.x * sx, y0 + pl.y * sy, 3.2 * dpr, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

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

    screenToWorld(sx, sy) {
      return { x: (sx - lastCam.cw / 2) / lastCam.scale + lastCam.vx, y: (sy - lastCam.ch / 2) / lastCam.scale + lastCam.vy };
    },

    updateEffects(dt) {
      if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
      if (flashTimer > 0) flashTimer = Math.max(0, flashTimer - dt);

      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const f = floatingTexts[i];
        f.y -= 34 * dt;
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

      ambientDust.forEach((d) => {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.y < 20) { d.y = 520; d.x = Math.random() * 960; }
        if (d.x < 20) d.x = 940;
        if (d.x > 940) d.x = 20;
      });
    },

    resizeCanvas(canvas) {
      if (!canvas || typeof window === 'undefined') return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
    },

    draw(ctx, map, state, npcs, enemies, nowSec) {
      if (!ctx || !map) return;
      const canvas = ctx.canvas;
      this.resizeCanvas(canvas);
      const cw = canvas.width;
      const ch = canvas.height;
      const lang = CT.i18n.getLang();
      const pl = state.player;

      // Dynamic follow-camera (fills portrait phones warmly with zero awkward black bars)
      const isPortrait = ch > cw;
      const baseScale = isPortrait
        ? Math.max(cw / 600, (ch * 0.72) / map.height)
        : Math.max(cw / map.width, ch / map.height) * 0.98;

      // Smooth lerp toward player
      camX += (pl.x - camX) * 0.14;
      camY += (pl.y - camY) * 0.14;

      const halfViewW = cw / (2 * baseScale);
      const halfViewH = ch / (2 * baseScale);
      let viewX = camX;
      let viewY = camY;
      if (halfViewW * 2 < map.width) {
        viewX = Math.max(halfViewW, Math.min(map.width - halfViewW, viewX));
      } else {
        viewX = map.width / 2;
      }
      if (halfViewH * 2 < map.height) {
        viewY = Math.max(halfViewH, Math.min(map.height - halfViewH, viewY));
      } else {
        viewY = map.height / 2;
      }

      ctx.save();
      // Region-matched soft backdrop instead of stark black bars
      const bgTint = { tavern: '#1b130e', forest: '#0b1812', market: '#18110b', future: '#08111c', rift: '#10091e' }[map.id] || '#0b0f1d';
      ctx.fillStyle = bgTint;
      ctx.fillRect(0, 0, cw, ch);

      ctx.translate(cw / 2, ch / 2);
      if (shakeTimer > 0) {
        const mag = shakeTimer * 24;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }
      ctx.scale(baseScale, baseScale);
      lastCam = { scale: baseScale, cw, ch, vx: viewX, vy: viewY };
      ctx.translate(-viewX, -viewY);

      // 1. Floor texture & ambient foundation
      drawFloorTexture(ctx, map);

      // 2. Named Zones with subtle rounded borders
      map.zones.forEach((z) => {
        const locked = z.lockedUntilCh && state.chapter < z.lockedUntilCh;
        ctx.fillStyle = z.color;
        ctx.globalAlpha = 0.72;
        roundedRect(ctx, z.x, z.y, z.w, z.h, 10);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = locked ? 'rgba(248,113,113,0.55)' : 'rgba(251,191,36,0.22)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      // 3. Hand-crafted environmental props per region
      drawRegionProps(ctx, map, state, nowSec);

      // 4. Outer Walls (stone/wood frame)
      map.walls.forEach((w) => {
        ctx.fillStyle = '#12172a';
        ctx.fillRect(w.x, w.y, w.w, w.h);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.28)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(w.x, w.y, w.w, w.h);
      });

      // 5. Zone labels rendered above props/walls so zero overlap ever happens
      map.zones.forEach((z) => {
        const locked = z.lockedUntilCh && state.chapter < z.lockedUntilCh;
        drawLabelPill(
          ctx,
          lang === 'en' ? z.en : z.ar,
          z.x + z.w / 2,
          z.y + 14,
          locked ? '#fca5a5' : '#fef3c7',
          'rgba(10, 14, 26, 0.68)'
        );
      });

      // 6. Portals with swirling ring & safe clamped labels
      map.portals.forEach((p) => {
        const locked = p.reqChapter && state.chapter < p.reqChapter;
        const glow = 0.55 + 0.45 * Math.sin(nowSec * 3.8);
        ctx.fillStyle = locked ? 'rgba(100,116,139,0.5)' : `rgba(168,85,247,${0.32 + glow * 0.35})`;
        roundedRect(ctx, p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, 10);
        ctx.fill();
        ctx.strokeStyle = locked ? '#94a3b8' : '#f5d0fe';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        const label = (lang === 'en' ? p.en : p.ar) + (locked ? ` (Ch ${p.reqChapter})` : '');
        const ly = p.y > 430 ? p.y - 26 : p.y + 28;
        drawLabelPill(ctx, label, p.x, ly, locked ? '#cbd5e1' : '#f5d0fe', 'rgba(15, 19, 34, 0.85)');
      });

      // 7. NPCs (articulated sprites)
      const nearNpc = CT.NPCAI ? CT.NPCAI.findNearestNPC(pl, npcs, CT.CONFIG.INTERACT_RADIUS) : null;
      npcs.forEach((npc) => {
        const bob = Math.sin(nowSec * 3 + npc.x * 0.05) * 1.5;
        drawCharacterSprite(ctx, npc.x, npc.y, npc.color, npc.accent, 'down', bob, false, nowSec);

        // Crisp floating golden quest diamond
        if (npc.hasQuest) {
          const qy = npc.y - 34 + Math.sin(nowSec * 5) * 3;
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.moveTo(npc.x, qy - 8); ctx.lineTo(npc.x + 8, qy); ctx.lineTo(npc.x, qy + 8); ctx.lineTo(npc.x - 8, qy);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('!', npc.x, qy + 0.5);
        }

        drawLabelPill(ctx, lang === 'en' ? npc.en : npc.ar, npc.x, npc.y + 29, '#fef3c7', 'rgba(10,14,26,0.68)');
      });

      // 8. Enemies & Bosses
      enemies.forEach((e) => drawEnemySprite(ctx, e, nowSec));

      // 9. Player sprite + attack slash arc + shield halo
      if (pl.attackAnimTimer > 0) {
        const arcAngle = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[pl.dir] || 0;
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.9)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(pl.x, pl.y, 44, arcAngle - 0.85, arcAngle + 0.85);
        ctx.stroke();
      }
      if (pl.shieldTimer && pl.shieldTimer > 0) {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(pl.x, pl.y, 26, 0, Math.PI * 2); ctx.stroke();
      }
      const moving = pl.invulnTimer > 0 && Math.floor(nowSec * 16) % 2 === 0;
      if (!moving) {
        drawCharacterSprite(ctx, pl.x, pl.y, '#f59e0b', '#fef3c7', pl.dir, Math.sin(nowSec * 6) * 1.2, true, nowSec);
      }

      // 9b. Interactive Tavern Props (Section 20.4)
      let nearProp = null;
      if (map.id === 'tavern' && CT.DATA.TAVERN_PROPS) {
        CT.DATA.TAVERN_PROPS.forEach((p) => {
          const pulse = 0.72 + 0.25 * Math.sin(nowSec * 3.2 + p.x * 0.02);
          ctx.save();
          ctx.fillStyle = `rgba(15,19,34,${0.55 * pulse})`;
          ctx.strokeStyle = p.color || '#fbbf24';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(p.x, p.y, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.font = '13px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.icon, p.x, p.y + 1);
          ctx.restore();
        });
        nearProp = CT.DATA.findNearestProp ? CT.DATA.findNearestProp(map.id, pl.x, pl.y, 58) : null;
      }

      // Subtle ground highlight ring under nearest interactable NPC or Prop
      if (nearNpc) {
        ctx.save();
        ctx.strokeStyle = `rgba(251, 191, 36, ${0.55 + 0.35 * Math.sin(nowSec * 5)})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(nearNpc.x, nearNpc.y + 16, 18, 8, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      } else if (nearProp) {
        ctx.save();
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.55 + 0.35 * Math.sin(nowSec * 5)})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(nearProp.x, nearProp.y, 19, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      // Context interaction prompt above nearest NPC or Portal
      if (nearNpc) {
        const promptY = nearNpc.hasQuest ? nearNpc.y - 58 : nearNpc.y - 42;
        drawLabelPill(ctx, CT.i18n.t('interact') + ' ✦', nearNpc.x, promptY, '#0f1322', '#fbbf24');
      } else if (nearProp) {
        drawLabelPill(ctx, `${nearProp.icon} ${CT.i18n.pick(nearProp)}`, nearProp.x, nearProp.y - 28, '#0f1322', nearProp.color || '#fbbf24');
      } else {
        const nearPortal = map.portals.find((p) => Math.hypot(pl.x - p.x, pl.y - p.y) < 62);
        if (nearPortal) {
          const lk = nearPortal.reqChapter && state.chapter < nearPortal.reqChapter;
          const txt = lk ? `🔒 Ch ${nearPortal.reqChapter}` : CT.i18n.t('interact') + ' ➔';
          drawLabelPill(ctx, txt, nearPortal.x, nearPortal.y - 38, '#0f1322', lk ? '#cbd5e1' : '#f5d0fe');
        }
      }

      // 10. Ambient dust / fireflies
      ambientDust.forEach((d) => {
        const alpha = 0.25 + 0.35 * Math.sin(nowSec * 2 + d.phase);
        ctx.fillStyle = map.id === 'forest' ? `rgba(110, 231, 183, ${alpha})`
          : map.id === 'future' ? `rgba(125, 211, 252, ${alpha})`
          : map.id === 'rift' ? `rgba(216, 180, 254, ${alpha})`
          : `rgba(253, 224, 71, ${alpha})`;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      });

      // 11. Particles & Floating Combat Text
      particles.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      floatingTexts.forEach((f) => {
        ctx.globalAlpha = Math.max(0, f.life);
        ctx.fillStyle = f.color;
        ctx.font = 'bold 14px "Segoe UI", Tahoma, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(f.text, f.x, f.y);
      });
      ctx.globalAlpha = 1;

      // Soft dynamic mood tint (Tavern shifts with Section 20.8 mood matrix!)
      if (map.id === 'tavern' && CT.DATA.getCurrentTavernMood) {
        const m = CT.DATA.getCurrentTavernMood(state);
        const moodTint = {
          calm: 'rgba(245, 158, 11, 0.06)',
          anxiety: 'rgba(99, 102, 241, 0.08)',
          regret: 'rgba(148, 163, 184, 0.09)',
          anger: 'rgba(220, 38, 38, 0.08)',
          hope: 'rgba(253, 224, 71, 0.08)',
          gratitude: 'rgba(52, 211, 153, 0.07)'
        }[m.id] || map.ambientColor;
        ctx.fillStyle = moodTint;
      } else {
        ctx.fillStyle = map.ambientColor;
      }
      ctx.fillRect(0, 0, map.width, map.height);
      if (flashTimer > 0) {
        ctx.fillStyle = `rgba(255,255,255,${flashTimer * 2})`;
        ctx.fillRect(0, 0, map.width, map.height);
      }

      ctx.restore();
      drawMiniMap(ctx, map, pl, npcs, enemies, cw, ch);
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Renderer;
  }
})(typeof window !== 'undefined' ? window : globalThis);
