/**
 * The Chrono-Tavern | Main Game Loop, Physics, Portals & PWA Install Manager
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  let canvas = null;
  let ctx = null;
  let lastTime = 0;
  let deferredInstallPrompt = null;
  let running = false;
  let stepTimer = 0;
  let compTimer = 18;
  let compSeen = {};

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
           window.navigator.standalone === true;
  }

  function detectInstallHint() {
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) return CT.i18n.t('installIOS');
    if (/Android/i.test(ua)) return CT.i18n.t('installAndroid');
    return CT.i18n.t('installDesktop');
  }

  function rectOverlap(px, py, r, rect) {
    const closestX = Math.max(rect.x, Math.min(px, rect.x + rect.w));
    const closestY = Math.max(rect.y, Math.min(py, rect.y + rect.h));
    const dx = px - closestX;
    const dy = py - closestY;
    return (dx * dx + dy * dy) < (r * r);
  }

  
  function ensurePlayerNotStuck(map, pl) {
    if (!map || !map.walls) return;
    const r = 14;
    const isHit = (px, py) => map.walls.some((w) => rectOverlap(px, py, r, w));
    if (!isHit(pl.x, pl.y)) return;
    // Search outward in rings for nearest clear position
    for (let dist = 8; dist <= 160; dist += 8) {
      const dirs = [[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]];
      for (const [dx, dy] of dirs) {
        const tx = Math.max(48, Math.min(912, pl.x + dx * dist));
        const ty = Math.max(48, Math.min(492, pl.y + dy * dist));
        if (!isHit(tx, ty)) {
          pl.x = tx;
          pl.y = ty;
          return;
        }
      }
    }
  }

  CT.Main = {
    init() {
      CT.State.init();
      canvas = document.getElementById('gameCanvas');
      ctx = canvas ? canvas.getContext('2d') : null;
      if (CT.Input) CT.Input.init();
      this.setupPWA();
      this.bindButtons();
      CT.UI.refreshStaticTexts();

      if (CT.Save.hasSave()) {
        const contBtn = document.getElementById('btnContinue');
        if (contBtn) contBtn.classList.remove('hidden');
      }

      if (CT.Audio) CT.Audio.playTrack('title');
      requestAnimationFrame((t) => this.loop(t));
    },

    setupPWA() {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }

      const gate = document.getElementById('pwaGate');
      const hudBtn = document.getElementById('installHudBtn');
      const hintEl = document.getElementById('pwaHintText');
      const installBtn = document.getElementById('pwaInstallNowBtn');
      const skipBtn = document.getElementById('pwaSkipBtn');

      if (isStandalone()) {
        if (gate) gate.classList.add('hidden');
        if (hudBtn) hudBtn.classList.add('hidden');
        return;
      }

      if (hintEl) hintEl.textContent = detectInstallHint();
      if (hudBtn) hudBtn.classList.remove('hidden');

      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        if (installBtn) installBtn.classList.remove('hidden');
      });

      window.addEventListener('appinstalled', () => {
        if (gate) gate.classList.add('hidden');
        if (hudBtn) hudBtn.classList.add('hidden');
        deferredInstallPrompt = null;
      });

      const triggerInstall = async () => {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          await deferredInstallPrompt.userChoice;
          deferredInstallPrompt = null;
        } else {
          CT.UI.toast(detectInstallHint());
        }
      };

      if (installBtn) installBtn.onclick = triggerInstall;
      if (hudBtn) hudBtn.onclick = triggerInstall;
      if (skipBtn) skipBtn.onclick = () => { if (gate) gate.classList.add('hidden'); };
    },

    bindButtons() {
      const startNew = () => {
        CT.Audio.unlock();
        CT.State.reset();
        CT.State.get().started = true;
        document.getElementById('titleScreen').classList.add('hidden');
        this.travelTo('tavern', 480, 372);
        CT.Cutscene.play('S001');
        running = true;
      };

      const startCont = () => {
        CT.Audio.unlock();
        const r = CT.Save.load();
        if (r.ok) {
          CT.State.get().started = true;
          document.getElementById('titleScreen').classList.add('hidden');
          const pl = CT.State.get().player;
          this.travelTo(pl.mapId, pl.x, pl.y);
          CT.UI.refreshStaticTexts();
          running = true;
        } else {
          startNew();
        }
      };

      document.getElementById('btnNewGame').onclick = startNew;
      document.getElementById('btnContinue').onclick = startCont;
      document.getElementById('hudNotebookBtn').onclick = () => CT.UI.toggleNotebook();
      document.getElementById('nbCloseBtn').onclick = () => document.getElementById('notebookModal').classList.add('hidden');
      document.getElementById('hudSaveBtn').onclick = () => {
        const res = CT.Save.save();
        CT.Audio.playSfx('save');
        CT.UI.toast(res.ok ? CT.i18n.t('savedOk') : res.reason);
      };
      const toggleLang = () => {
        const next = CT.i18n.toggle();
        CT.State.get().settings.lang = next;
        CT.UI.refreshStaticTexts();
        const hintEl = document.getElementById('pwaHintText');
        if (hintEl) hintEl.textContent = detectInstallHint();
        if (!document.getElementById('notebookModal').classList.contains('hidden')) {
          CT.UI.renderNotebookTab();
        }
      };
      document.getElementById('hudLangBtn').onclick = toggleLang;
      document.getElementById('titleLangBtn').onclick = toggleLang;
      const tsBtn = document.getElementById('titleSettingsBtn');
      if (tsBtn) tsBtn.onclick = () => CT.UI.toggleNotebook('settings');

      document.querySelectorAll('.nb-tab-btn').forEach((btn) => {
        btn.onclick = () => CT.UI.renderNotebookTab(btn.getAttribute('data-tab'));
      });
    },

    travelTo(mapId, x, y) {
      const map = CT.DATA.MAPS[mapId];
      if (!map) return;
      const s = CT.State.get();
      s.player.mapId = mapId;
      s.player.x = x;
      s.player.y = y;
      ensurePlayerNotStuck(map, s.player);
      CT.State.addRegionNote(mapId, `زرتَ ${map.ar}.`, `Visited ${map.en}.`);
      CT.Combat.spawnForMap(map);
      if (CT.Audio) {
        CT.Audio.playSfx('portal');
        CT.Audio.playTrack(mapId);
      }
      if (CT.Save) CT.Save.save();
      compSeen = {}; compTimer = 12;
      if (mapId === 'forest') CT.Cutscene.play('S002');
      if (mapId === 'market') CT.Cutscene.play('S004');
      if (mapId === 'future') CT.Cutscene.play('S006');
      if (mapId === 'rift') CT.Cutscene.play('S009');
    },

    update(dt) {
      const s = CT.State.get();
      if (!running || CT.UI.isModalOpen()) return;
      s.playTimeSec += dt;

      const map = CT.DATA.MAPS[s.player.mapId];
      if (!map) return;
      ensurePlayerNotStuck(map, s.player);

      const pl = s.player;
      const mv = CT.Input.getMoveVector();

      // Dash
      if (CT.Input.consumeAction('dash') && pl.dashCooldown <= 0) {
        pl.dashTimer = CT.CONFIG.PLAYER_DASH_TIME;
        pl.dashCooldown = CT.CONFIG.PLAYER_DASH_COOLDOWN;
        CT.Audio.playSfx('dash'); if (CT.Hints) CT.Hints.markMastered('dash');
        if (CT.Renderer) CT.Renderer.spawnBurst(pl.x, pl.y + 10, '#fde68a', 6);
      }

      const spd = pl.dashTimer > 0 ? CT.CONFIG.PLAYER_DASH_SPEED : CT.CONFIG.PLAYER_SPEED;
      const nx = pl.x + mv.x * spd * dt;
      const ny = pl.y + mv.y * spd * dt;

      if (Math.hypot(mv.x, mv.y) > 0.25) {
        stepTimer -= dt;
        if (stepTimer <= 0) { CT.Audio.playSfx('footstep'); stepTimer = 0.28; if (CT.Hints) CT.Hints.markMastered('move'); }
      }
      if (Math.abs(mv.x) > Math.abs(mv.y) && Math.abs(mv.x) > 0.1) pl.dir = mv.x > 0 ? 'right' : 'left';
      else if (Math.abs(mv.y) > 0.1) pl.dir = mv.y > 0 ? 'down' : 'up';

      // Wall collision (separate axes for smooth sliding)
      const r = 14;
      if (!map.walls.some((w) => rectOverlap(nx, pl.y, r, w))) pl.x = Math.max(48, Math.min(912, nx));
      if (!map.walls.some((w) => rectOverlap(pl.x, ny, r, w))) pl.y = Math.max(48, Math.min(492, ny));

      // Attack & Summon Cards
      if (CT.Input.consumeAction('attack')) { CT.Combat.playerAttack(); if (CT.Hints) CT.Hints.markMastered('attack'); }
      if (CT.Input.consumeAction('card1')) CT.Combat.castCard(0);
      if (CT.Input.consumeAction('card2')) CT.Combat.castCard(1);

      // NPC interaction & Portal check
      const npcs = CT.NPCAI.getNPCsForMap(map.id);
      if (CT.Input.consumeAction('interact')) {
        const near = CT.NPCAI.findNearestNPC(pl, npcs, CT.CONFIG.INTERACT_RADIUS);
        if (near) {
          CT.UI.openDialogue(near.id); if (CT.Hints) CT.Hints.markMastered('interact');
        } else {
          const nearProp = CT.DATA.findNearestProp ? CT.DATA.findNearestProp(map.id, pl.x, pl.y, 60) : null;
          if (nearProp) {
            CT.UI.openPropModal(nearProp);
            return;
          }
          // Check portal under player
          const port = map.portals.find((p) => Math.hypot(pl.x - p.x, pl.y - p.y) < 52);
          if (port) {
            if (port.reqChapter && s.chapter < port.reqChapter) {
              CT.Audio.playSfx('error');
              CT.UI.toast(`🔒 ${CT.i18n.pick(port)} — Ch ${port.reqChapter}`);
            } else {
              this.travelTo(port.toMap, port.targetX, port.targetY);
            }
          }
        }
      }

      // Auto-trigger unlocked portal when standing directly inside
      for (const p of map.portals) {
        if (Math.hypot(pl.x - p.x, pl.y - p.y) < 26) {
          if (!p.reqChapter || s.chapter >= p.reqChapter) {
            this.travelTo(p.toMap, p.targetX, p.targetY);
            break;
          }
        }
      }

      // Ambient companion exploration chatter (Section 20.5)
      if (map.id !== 'tavern' && CT.DATA.COMPANION_LINES) {
        compTimer -= dt;
        if (compTimer <= 0) {
          compTimer = 26;
          const pool = [];
          Object.keys(CT.DATA.COMPANION_LINES).forEach((cid) => {
            const c = CT.DATA.COMPANION_LINES[cid];
            c.lines.forEach((ln, idx) => {
              const k = cid + '_' + idx;
              if (!compSeen[k]) pool.push({ k, name: CT.i18n.getLang() === 'en' ? c.nameEn : c.nameAr, text: CT.i18n.pick(ln) });
            });
          });
          if (pool.length) {
            const pick = pool[Math.floor(Math.random() * pool.length)];
            compSeen[pick.k] = true;
            CT.UI.toast(`💬 ${pick.name}: ${pick.text}`);
          }
        }
      }

      if (CT.Hints) CT.Hints.tick(dt, s);
      CT.Combat.update(dt);
      CT.Renderer.updateEffects(dt);
      CT.UI.updateHUD();
    },

    loop(now) {
      const dt = Math.min(0.05, (now - (lastTime || now)) / 1000);
      lastTime = now;

      this.update(dt);
      const s = CT.State.get();
      const map = CT.DATA.MAPS[s.player.mapId];
      if (ctx && map) {
        const npcs = CT.NPCAI.getNPCsForMap(map.id);
        CT.Renderer.draw(ctx, map, s, npcs, CT.Combat.enemies, now / 1000);
      }
      requestAnimationFrame((t) => this.loop(t));
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => CT.Main.init());
  }
})(typeof window !== 'undefined' ? window : globalThis);
