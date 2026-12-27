/**
 * The Chrono-Tavern | UI Manager (HUD, Dialogue, Cutscenes, Ending & Keeper's Notebook)
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  let activeTab = 'quests';
  let toastTimer = null;

  function el(id) { return document.getElementById(id); }

  function relLabel(statusId) {
    const obj = CT.CONFIG.RELATION_LEVELS.find((r) => r.id === statusId) || CT.CONFIG.RELATION_LEVELS[0];
    return { text: CT.i18n.pick(obj), color: obj.color };
  }

  CT.UI = {
    isModalOpen() {
      return !el('notebookModal').classList.contains('hidden') ||
             !el('dialogueModal').classList.contains('hidden') ||
             !el('cutsceneModal').classList.contains('hidden') ||
             !el('endingModal').classList.contains('hidden');
    },

    closeTopModal() {
      if (!el('dialogueModal').classList.contains('hidden')) { el('dialogueModal').classList.add('hidden'); if (CT.Audio && CT.Audio.stopVoice) CT.Audio.stopVoice(); return; }
      if (!el('notebookModal').classList.contains('hidden')) { el('notebookModal').classList.add('hidden'); return; }
    },

    toast(msg) {
      const box = el('toastBox');
      if (!box) return;
      box.textContent = msg;
      box.classList.remove('hidden');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => box.classList.add('hidden'), 2600);
    },

    refreshStaticTexts() {
      document.querySelectorAll('[data-i18n]').forEach((node) => {
        const key = node.getAttribute('data-i18n');
        node.textContent = CT.i18n.t(key);
      });
      document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
        const key = node.getAttribute('data-i18n-aria');
        const label = CT.i18n.t(key);
        node.setAttribute('aria-label', label);
        node.setAttribute('title', label);
      });
      const lang = CT.i18n.getLang();
      const s = CT.State.get();
      document.body.classList.toggle('text-sm', s.settings.textSize === 'sm');
      document.body.classList.toggle('text-lg', s.settings.textSize === 'lg');
      const titleEl = el('hudLangBtn');
      if (titleEl) titleEl.textContent = lang === 'ar' ? 'EN' : 'عربي';
    },

    updateHUD() {
      const s = CT.State.get();
      const pl = s.player;
      const map = CT.DATA.MAPS[pl.mapId];
      if (!map) return;

      const hpPct = Math.max(0, Math.min(100, (pl.hp / pl.maxHp) * 100));
      const pulsePct = Math.max(0, Math.min(100, (pl.pulse / pl.maxPulse) * 100));

      if (el('hpBarFill')) el('hpBarFill').style.width = `${hpPct}%`;
      if (el('hpText')) el('hpText').textContent = `${Math.round(pl.hp)}/${pl.maxHp}`;
      if (el('pulseBarFill')) el('pulseBarFill').style.width = `${pulsePct}%`;
      if (el('pulseText')) el('pulseText').textContent = `${Math.round(pl.pulse)}/${pl.maxPulse}`;
      if (el('shardsText')) el('shardsText').textContent = `${s.currencies.shards}`;
      if (el('mapNameText')) {
        let label = CT.i18n.pick(map);
        if (map.id === 'tavern' && CT.DATA.getCurrentTavernMood) {
          const mood = CT.DATA.getCurrentTavernMood(s);
          label += ` • ${mood.icon}`;
        }
        el('mapNameText').textContent = label;
      }
      if (el('chapterBadge')) el('chapterBadge').textContent = `${CT.i18n.t('chapterLabel')} ${s.chapter}`;

      // Update equipped card buttons
      const cds = CT.Combat ? CT.Combat.getCardCooldowns() : [0, 0];
      [0, 1].forEach((idx) => {
        const btn = el(`btnCard${idx + 1}`);
        if (!btn) return;
        const cid = s.cards.equipped[idx];
        const card = cid ? CT.DATA.getCard(cid) : null;
        if (!card) {
          btn.textContent = '—';
          btn.disabled = true;
        } else {
          btn.disabled = cds[idx] > 0 || pl.pulse < card.cost;
          btn.innerHTML = cds[idx] > 0
            ? `${Math.ceil(cds[idx])}s`
            : `${card.icon}<span class="card-cost-badge">${card.cost}</span>`;
          btn.title = `${CT.i18n.pick(card)} (${card.cost})`;
        }
      });


      // Active Quest Tracker Pill
      const qtWrap = el('questTrackerHud');
      if (qtWrap) {
        const firstId = s.quests.active && s.quests.active[0];
        const q = firstId ? CT.DATA.getQuest(firstId) : null;
        if (q && s.started && s.settings.showQuestTracker !== false) {
          qtWrap.classList.remove('hidden');
          const prog = s.quests.progress[q.id] || 0;
          el('qtBadge').textContent = q.id;
          el('qtText').textContent = `${CT.i18n.pick(q)} (${prog}/${q.goal})`;
          qtWrap.onclick = () => this.toggleNotebook('quests');
        } else {
          qtWrap.classList.add('hidden');
        }
      }

      // Active Boss Bar
      const boss = CT.Combat && CT.Combat.enemies.find((e) => e.isBoss);
      const bossWrap = el('bossBarWrap');
      if (bossWrap) {
        if (boss) {
          bossWrap.classList.remove('hidden');
          el('bossName').textContent = CT.i18n.pick(boss);
          el('bossBarFill').style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
        } else {
          bossWrap.classList.add('hidden');
        }
      }
    },

    openDialogue(charId) {
      const char = CT.DATA.getCharacter(charId);
      if (!char) return;
      const node = CT.Dialogue.getNodeForCharacter(charId);
      if (!node) return;
      if (CT.Audio) { CT.Audio.playSfx('ui_open'); CT.Audio.playVoice(node.id); }

      const rel = relLabel(CT.State.getRelation(charId));
      el('dlgSpeaker').textContent = CT.i18n.pick(char);
      const locSt = CT.DATA.getCharacterLocalState ? CT.DATA.getCharacterLocalState(charId, CT.State.get()) : null;
      const roleStr = CT.i18n.getLang() === 'en' ? char.roleEn : char.roleAr;
      el('dlgRole').textContent = locSt ? `${roleStr} • ${CT.i18n.pick(locSt)}` : roleStr;
      const relEl = el('dlgRelBadge');
      relEl.textContent = rel.text;
      relEl.style.background = rel.color;
      el('dlgText').textContent = CT.i18n.getLang() === 'en' ? node.textEn : node.textAr;

      const chBox = el('dlgChoices');
      chBox.innerHTML = '';
      (node.choices || []).forEach((ch) => {
        const b = document.createElement('button');
        b.className = 'dlg-choice-btn';
        b.textContent = CT.i18n.pick(ch);
        b.onclick = () => {
          CT.Dialogue.applyChoice(charId, node, ch);
          el('dlgText').textContent = CT.i18n.getLang() === 'en' ? (ch.replyEn || ch.replyAr) : ch.replyAr;
          chBox.innerHTML = '';
          const closeB = document.createElement('button');
          closeB.className = 'btn-primary';
          closeB.textContent = CT.i18n.t('close');
          closeB.onclick = () => {
            el('dialogueModal').classList.add('hidden');
            if (CT.Audio) { CT.Audio.stopVoice(); CT.Audio.playSfx('ui_close'); }
          };
          chBox.appendChild(closeB);
        };
        chBox.appendChild(b);
      });

      if (CT.i18n.getLang() === 'en' && typeof window !== 'undefined' && 'speechSynthesis' in window && CT.State.get().settings.sfx) {
        const vbEn = document.createElement('button');
        vbEn.className = 'btn-muted';
        vbEn.textContent = '🔊 Read Aloud (EN)';
        vbEn.onclick = () => {
          try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(node.textEn || '');
            u.lang = 'en-US';
            window.speechSynthesis.speak(u);
          } catch (e) {}
        };
        chBox.appendChild(vbEn);
      }
      if (CT.Audio && CT.Audio.voiceIndex && CT.Audio.voiceIndex[node.id] && CT.i18n.getLang() !== 'en') {
        const vb = document.createElement('button');
        vb.className = 'btn-muted';
        vb.textContent = '🔊 إعادة الصوت';
        vb.onclick = () => CT.Audio.playVoice(node.id);
        chBox.appendChild(vb);
      }
      el('dialogueModal').classList.remove('hidden');
    },

    openPropModal(prop) {
      if (!prop) return;
      const s = CT.State.get();
      const res = prop.interact(s);
      const sfxName = typeof prop.sfx === 'function' ? prop.sfx(s) : (prop.sfx || 'ui_open');
      if (CT.Audio) CT.Audio.playSfx(sfxName);
      if (res.fact && CT.State.addFact(res.fact.id, res.fact.ar, res.fact.en)) {
        if (CT.UI && CT.UI.toast) CT.UI.toast('✦ ' + CT.i18n.pick(res.fact));
      }
      if (CT.Save) CT.Save.save();
      const lang = CT.i18n.getLang();
      el('dlgSpeaker').textContent = `${prop.icon} ${lang === 'en' ? res.titleEn : res.titleAr}`;
      el('dlgRole').textContent = lang === 'en' ? res.roleEn : res.roleAr;
      const relEl = el('dlgRelBadge');
      relEl.textContent = lang === 'en' ? 'Tavern' : 'النُزل';
      relEl.style.background = prop.color || '#fbbf24';
      el('dlgText').textContent = lang === 'en' ? res.textEn : res.textAr;
      const chBox = el('dlgChoices');
      chBox.innerHTML = '';
      if (res.openNotebookTab) {
        const openNb = document.createElement('button');
        openNb.className = 'btn-gold';
        openNb.textContent = lang === 'en' ? 'Open Keeper’s Notebook' : 'فتح دفتر الحارس';
        openNb.onclick = () => {
          el('dialogueModal').classList.add('hidden');
          this.toggleNotebook(res.openNotebookTab);
        };
        chBox.appendChild(openNb);
      }
      const closeB = document.createElement('button');
      closeB.className = 'btn-primary';
      closeB.textContent = CT.i18n.t('close');
      closeB.onclick = () => {
        el('dialogueModal').classList.add('hidden');
        if (CT.Audio) CT.Audio.playSfx('ui_close');
      };
      chBox.appendChild(closeB);
      el('dialogueModal').classList.remove('hidden');
    },

    showCutscene(sc, onComplete) {
      const modal = el('cutsceneModal');
      let lineIdx = 0;
      const render = () => {
        const line = sc.lines[lineIdx];
        el('csTitle').textContent = CT.i18n.getLang() === 'en' ? sc.titleEn : sc.titleAr;
        el('csSpeaker').textContent = CT.i18n.getLang() === 'en' ? line.speakerEn : line.speakerAr;
        el('csText').textContent = CT.i18n.pick(line);
        if (CT.Audio && CT.Audio.playVoice) CT.Audio.playVoice(`${sc.id}_L${lineIdx}`);
      };
      render();
      modal.classList.remove('hidden');

      const finish = () => {
        modal.classList.add('hidden');
        if (CT.Audio && CT.Audio.stopVoice) CT.Audio.stopVoice();
        if (onComplete) onComplete();
      };

      el('csNextBtn').onclick = () => {
        lineIdx++;
        if (lineIdx >= sc.lines.length) finish();
        else render();
      };
      el('csSkipBtn').onclick = finish;
    },

    showEnding(endingId) {
      const end = CT.CONFIG.ENDINGS[endingId] || CT.CONFIG.ENDINGS.balance;
      if (CT.Audio) CT.Audio.playTrack(`ending_${endingId}`);
      const isEn = CT.i18n.getLang() === 'en';
      el('endTitle').textContent = CT.i18n.pick(end);
      el('endDesc').textContent = isEn ? end.descEn : end.descAr;
      const epTitle = el('endEpilogueTitle');
      const epList = el('endEpilogueList');
      if (epTitle) epTitle.textContent = isEn ? 'Post-Ending Scenes (10)' : 'مشاهد ما بعد النهاية (10)';
      if (epList && CT.DATA.POST_ENDING_SCENES) {
        epList.innerHTML = CT.DATA.POST_ENDING_SCENES.map((sc) =>
          `<div class="epilogue-item"><span>${sc.icon}</span><span>${isEn ? sc.en : sc.ar}</span></div>`
        ).join('');
      }
      el('endingModal').classList.remove('hidden');
      el('endReplayBtn').onclick = () => {
        el('endingModal').classList.add('hidden');
        CT.State.get().player.mapId = 'tavern';
        CT.State.get().player.x = 480;
        CT.State.get().player.y = 372;
        if (CT.Combat) CT.Combat.enemies = [];
        if (CT.Audio) CT.Audio.playTrack('tavern');
      };
    },

    toggleNotebook(tab) {
      const modal = el('notebookModal');
      if (tab) activeTab = tab;
      if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        if (CT.Audio) CT.Audio.playSfx('ui_open');
        this.renderNotebookTab(activeTab);
      } else if (tab) {
        this.renderNotebookTab(activeTab);
      } else {
        modal.classList.add('hidden');
        if (CT.Audio) CT.Audio.playSfx('ui_close');
      }
    },

    renderNotebookTab(tab) {
      tab = tab || activeTab;
      activeTab = tab;
      document.querySelectorAll('.nb-tab-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-tab') === tab);
      });
      const body = el('nbBody');
      if (!body) return;
      const s = CT.State.get();
      const lang = CT.i18n.getLang();
      body.innerHTML = '';

      if (tab === 'quests') {
        const list = CT.DATA.QUESTS;
        list.forEach((q) => {
          const isDone = s.quests.completed.includes(q.id);
          const isActive = s.quests.active.includes(q.id);
          const prog = s.quests.progress[q.id] || 0;
          const card = document.createElement('div');
          card.className = `nb-card ${isDone ? 'done' : isActive ? 'active' : 'locked'}`;
          card.innerHTML = `
            <div class="nb-card-head">
              <strong>${q.id} — ${CT.i18n.pick(q)}</strong>
              <span class="badge">${isDone ? CT.i18n.t('questDone') : isActive ? `${prog}/${q.goal}` : CT.i18n.t('questLocked')}</span>
            </div>
            <p>${lang === 'en' ? q.descEn : q.descAr}</p>
          `;
          body.appendChild(card);
        });
      } else if (tab === 'chars') {
        CT.DATA.CHARACTERS.forEach((c) => {
          const rel = relLabel(CT.State.getRelation(c.id));
          const card = document.createElement('div');
          card.className = 'nb-card';
          card.innerHTML = `
            <div class="nb-card-head">
              <strong><span class="dot" style="background:${c.color}"></span>${CT.i18n.pick(c)}</strong>
              <span class="badge" style="background:${rel.color};color:#0f172a">${rel.text}</span>
            </div>
            <p>${lang === 'en' ? c.bioEn : c.bioAr}</p>
          `;
          body.appendChild(card);
        });
      } else if (tab === 'cards') {
        CT.DATA.CARDS.forEach((c) => {
          const unlocked = s.cards.unlocked.includes(c.id);
          const equipped = s.cards.equipped.includes(c.id);
          const lvl = s.cards.levels[c.id] || 1;
          const nextCost = lvl < 3 ? c.upgradeCost[lvl] : null;
          const card = document.createElement('div');
          card.className = `nb-card ${equipped ? 'active' : unlocked ? '' : 'locked'}`;
          card.innerHTML = `
            <div class="nb-card-head">
              <strong>${c.icon} ${CT.i18n.pick(c)} (Lv ${lvl}/3)</strong>
              <span class="badge">${c.cost} ${CT.i18n.t('pulse')}</span>
            </div>
            <p>${lang === 'en' ? c.descEn : c.descAr}</p>
            <div class="nb-actions"></div>
          `;
          const act = card.querySelector('.nb-actions');
          if (unlocked) {
            const eqB = document.createElement('button');
            eqB.className = equipped ? 'btn-muted' : 'btn-primary';
            eqB.textContent = equipped ? CT.i18n.t('equipped') : CT.i18n.t('equip');
            eqB.onclick = () => {
              if (!equipped) {
                if (s.cards.equipped.length >= CT.CONFIG.EQUIPPED_CARDS_MAX) s.cards.equipped.shift();
                s.cards.equipped.push(c.id);
                if (CT.Audio) CT.Audio.playSfx('ui_click');
                this.renderNotebookTab('cards');
              }
            };
            act.appendChild(eqB);
            if (nextCost !== null) {
              const upB = document.createElement('button');
              upB.className = 'btn-gold';
              upB.textContent = `${CT.i18n.t('upgrade')} (${nextCost} ✦)`;
              upB.disabled = s.currencies.shards < nextCost;
              upB.onclick = () => {
                if (s.currencies.shards >= nextCost) {
                  s.currencies.shards -= nextCost;
                  s.cards.levels[c.id] = lvl + 1;
                  if (CT.Audio) CT.Audio.playSfx('upgrade');
                  this.renderNotebookTab('cards');
                }
              };
              act.appendChild(upB);
            }
          }
          body.appendChild(card);
        });
      } else if (tab === 'inventory') {
        const resBar = document.createElement('div');
        resBar.className = 'nb-stats-row';
        resBar.innerHTML = `
          <span>✦ ${CT.i18n.t('shards')}: <strong>${s.currencies.shards}</strong></span>
          <span>💮 ${CT.i18n.t('seals')}: <strong>${s.currencies.seals}/3</strong></span>
          <span>🎫 ${CT.i18n.t('tickets')}: <strong>${s.currencies.tickets}</strong></span>
        `;
        body.appendChild(resBar);

        CT.DATA.CONSUMABLES.forEach((it) => {
          const qty = s.inventory.items[it.id] || 0;
          const card = document.createElement('div');
          card.className = 'nb-card';
          card.innerHTML = `
            <div class="nb-card-head">
              <strong>${it.icon} ${CT.i18n.pick(it)} (×${qty})</strong>
              <span class="badge">${it.costShards} ✦</span>
            </div>
            <p>${lang === 'en' ? it.descEn : it.descAr}</p>
            <div class="nb-actions"></div>
          `;
          const act = card.querySelector('.nb-actions');
          const useB = document.createElement('button');
          useB.className = 'btn-primary';
          useB.textContent = CT.i18n.t('use');
          useB.disabled = qty <= 0;
          useB.onclick = () => {
            if ((s.inventory.items[it.id] || 0) <= 0) return;
            s.inventory.items[it.id] -= 1;
            const bonus = it.id === 'potion_tea' && s.tavernUpgrades.kitchen ? 20 : 0;
            if (it.effect === 'heal' || it.effect === 'both') s.player.hp = Math.min(s.player.maxHp, s.player.hp + it.value + bonus);
            if (it.effect === 'pulse' || it.effect === 'both') s.player.pulse = Math.min(s.player.maxPulse, s.player.pulse + it.value);
            if (CT.Audio) CT.Audio.playSfx('heal');
            this.renderNotebookTab('inventory');
          };
          const buyB = document.createElement('button');
          buyB.className = 'btn-gold';
          buyB.textContent = `${CT.i18n.t('buy')} (${it.costShards} ✦)`;
          buyB.disabled = s.currencies.shards < it.costShards;
          buyB.onclick = () => {
            if (s.currencies.shards >= it.costShards) {
              s.currencies.shards -= it.costShards;
              s.inventory.items[it.id] = (s.inventory.items[it.id] || 0) + 1;
              if (CT.Audio) CT.Audio.playSfx('buy');
              this.renderNotebookTab('inventory');
            }
          };
          act.appendChild(useB);
          act.appendChild(buyB);
          body.appendChild(card);
        });

        const matH = document.createElement('h4');
        matH.className = 'nb-sec-title';
        matH.textContent = CT.i18n.t('materialsTitle');
        body.appendChild(matH);
        const matGrid = document.createElement('div');
        matGrid.className = 'nb-stats-row';
        CT.DATA.MATERIALS.forEach((m) => {
          matGrid.innerHTML += `<span>${m.icon} ${CT.i18n.pick(m)}: <strong>${s.materials[m.id] || 0}</strong></span>`;
        });
        body.appendChild(matGrid);

        const relH = document.createElement('h4');
        relH.className = 'nb-sec-title';
        relH.textContent = `${CT.i18n.t('relicsTitle')} (${s.inventory.relics.length}/10)`;
        body.appendChild(relH);
        CT.DATA.RELICS.forEach((r) => {
          const own = s.inventory.relics.includes(r.id);
          const d = document.createElement('div');
          d.className = `nb-card ${own ? 'done' : 'locked'}`;
          d.innerHTML = `<strong>${own ? r.icon : '🔒'} ${CT.i18n.pick(r)}</strong><p>${own ? (lang === 'en' ? r.descEn : r.descAr) : '—'}</p>`;
          body.appendChild(d);
        });
      } else if (tab === 'memory') {
        const fH = document.createElement('h4');
        fH.className = 'nb-sec-title';
        fH.textContent = CT.i18n.t('memoryFacts');
        body.appendChild(fH);
        if (s.memory.facts.length === 0) {
          body.innerHTML += `<p class="muted">—</p>`;
        } else {
          s.memory.facts.forEach((f) => {
            const c = document.createElement('div');
            c.className = 'nb-card';
            c.textContent = lang === 'en' ? f.textEn : f.textAr;
            body.appendChild(c);
          });
        }
        const rH = document.createElement('h4');
        rH.className = 'nb-sec-title';
        rH.textContent = CT.i18n.t('memoryRegions');
        body.appendChild(rH);
        Object.keys(s.memory.regions).forEach((rid) => {
          const reg = s.memory.regions[rid];
          const map = CT.DATA.MAPS[rid];
          const c = document.createElement('div');
          c.className = 'nb-card';
          c.innerHTML = `<strong>${CT.i18n.pick(map)}</strong> — ${reg.stability}%`;
          body.appendChild(c);
        });
        const letters = (CT.DATA.LETTERS || []);
        const unlockedLetters = (s.inventory && s.inventory.letters) ? s.inventory.letters : [];
        const lH = document.createElement('h4');
        lH.className = 'nb-sec-title';
        lH.textContent = `${CT.i18n.t('lettersTitle')} (${unlockedLetters.length}/${letters.length})`;
        body.appendChild(lH);
        letters.forEach((lt) => {
          const own = unlockedLetters.includes(lt.id);
          const card = document.createElement('div');
          card.className = `nb-card ${own ? 'done' : 'locked'}`;
          card.innerHTML = `
            <div class="nb-card-head">
              <strong>${own ? lt.icon : '🔒'} ${CT.i18n.pick(lt)}</strong>
              <span class="badge">${own ? '✓' : '—'}</span>
            </div>
            <p>${own ? (lang === 'en' ? lt.textEn : lt.textAr) : (lang === 'en' ? lt.locationEn : lt.locationAr)}</p>
          `;
          body.appendChild(card);
        });
      } else if (tab === 'tavern') {
        CT.DATA.TAVERN_UPGRADES.forEach((u) => {
          const owned = Boolean(s.tavernUpgrades[u.id]);
          const matObj = CT.DATA.MATERIALS.find((m) => m.id === u.mat);
          const canBuy = !owned && s.currencies.shards >= u.costShards && (s.materials[u.mat] || 0) >= u.matCost;
          const card = document.createElement('div');
          card.className = `nb-card ${owned ? 'done' : ''}`;
          card.innerHTML = `
            <div class="nb-card-head">
              <strong>${CT.i18n.pick(u)}</strong>
              <span class="badge">${owned ? '✓' : `${u.costShards} ✦ + ${u.matCost} ${matObj ? matObj.icon : ''}`}</span>
            </div>
            <p>${lang === 'en' ? u.bonusEn : u.bonusAr}</p>
          `;
          if (!owned) {
            const b = document.createElement('button');
            b.className = 'btn-gold';
            b.textContent = CT.i18n.t('upgrade');
            b.disabled = !canBuy;
            b.onclick = () => {
              if (!canBuy) return;
              s.currencies.shards -= u.costShards;
              s.materials[u.mat] -= u.matCost;
              s.tavernUpgrades[u.id] = true;
              if (u.id === 'hall') { s.player.maxHp += 15; s.player.hp += 15; }
              if (u.id === 'balcony') { s.player.maxHp += 20; s.player.hp += 20; }
              if (u.id === 'nova_lab') { s.player.maxPulse += 25; s.player.pulse += 25; }
              if (u.id === 'kitchen') { s.inventory.items.potion_tea = (s.inventory.items.potion_tea || 0) + 2; }
              if (u.id === 'seer_archive') CT.State.addAlignment('balance', 4);
              if (CT.Audio) CT.Audio.playSfx('upgrade');
              if (CT.Save) CT.Save.save();
              this.renderNotebookTab('tavern');
            };
            card.appendChild(b);
          }
          body.appendChild(card);
        });
      } else if (tab === 'map') {
        Object.values(CT.DATA.MAPS).forEach((m) => {
          const reqCh = { tavern: 1, forest: 1, market: 2, future: 3, rift: 4 }[m.id] || 1;
          const locked = s.chapter < reqCh;
          const card = document.createElement('div');
          card.className = `nb-card ${locked ? 'locked' : s.player.mapId === m.id ? 'active' : ''}`;
          card.innerHTML = `<div class="nb-card-head"><strong>${CT.i18n.pick(m)}</strong><span class="badge">${locked ? `Ch ${reqCh}` : CT.i18n.t('travel')}</span></div>`;
          if (!locked && s.player.mapId !== m.id) {
            const b = document.createElement('button');
            b.className = 'btn-primary';
            b.textContent = CT.i18n.t('travel');
            b.onclick = () => {
              if (CT.Main && CT.Main.travelTo) CT.Main.travelTo(m.id, 130, 270);
              el('notebookModal').classList.add('hidden');
            };
            card.appendChild(b);
          }
          body.appendChild(card);
        });
      } else if (tab === 'settings') {
        const wrap = document.createElement('div');
        wrap.className = 'settings-grid';
        wrap.innerHTML = `
          <label>${CT.i18n.t('diffLabel')}
            <select id="setDiff">
              <option value="story" ${s.settings.difficulty === 'story' ? 'selected' : ''}>${CT.i18n.t('diffStory')}</option>
              <option value="balanced" ${s.settings.difficulty === 'balanced' ? 'selected' : ''}>${CT.i18n.t('diffBalanced')}</option>
              <option value="challenge" ${s.settings.difficulty === 'challenge' ? 'selected' : ''}>${CT.i18n.t('diffChallenge')}</option>
            </select>
          </label>
          <label><input type="checkbox" id="setMusic" ${s.settings.music ? 'checked' : ''}> ${CT.i18n.t('musicToggle')}</label>
          <label><input type="checkbox" id="setSfx" ${s.settings.sfx ? 'checked' : ''}> ${CT.i18n.t('sfxToggle')}</label>
          <label><input type="checkbox" id="setShake" ${s.settings.shake ? 'checked' : ''}> ${CT.i18n.t('shakeToggle')}</label>
          <label><input type="checkbox" id="setFlash" ${s.settings.reducedFlashes ? 'checked' : ''}> ${CT.i18n.t('flashToggle')}</label>
          <label><input type="checkbox" id="setTracker" ${s.settings.showQuestTracker !== false ? 'checked' : ''}> ${lang === 'en' ? 'Show Quest Tracker' : 'إظهار مؤشر المهمة'}</label>
          <label>${CT.i18n.t('textSize')}
            <select id="setTextSize">
              <option value="sm" ${s.settings.textSize === 'sm' ? 'selected' : ''}>Small</option>
              <option value="md" ${s.settings.textSize === 'md' ? 'selected' : ''}>Medium</option>
              <option value="lg" ${s.settings.textSize === 'lg' ? 'selected' : ''}>Large</option>
            </select>
          </label>
          <div class="nb-actions">
            <button id="btnSaveNow" class="btn-primary">${CT.i18n.t('save')}</button>
            <button id="btnLoadNow" class="btn-gold">${CT.i18n.t('load')}</button>
            <button id="btnResetHints" class="btn-muted">${CT.i18n.t('resetHints')}</button>
          </div>
        `;
        body.appendChild(wrap);
        el('setDiff').onchange = (e) => { s.settings.difficulty = e.target.value; CT.Save.save(); };
        el('setMusic').onchange = (e) => { s.settings.music = e.target.checked; CT.Audio.refreshMusicSetting(); CT.Save.save(); };
        el('setSfx').onchange = (e) => { s.settings.sfx = e.target.checked; CT.Save.save(); };
        el('setShake').onchange = (e) => { s.settings.shake = e.target.checked; CT.Save.save(); };
        el('setFlash').onchange = (e) => { s.settings.reducedFlashes = e.target.checked; CT.Save.save(); };
        el('setTracker').onchange = (e) => { s.settings.showQuestTracker = e.target.checked; this.updateHUD(); CT.Save.save(); };
        el('setTextSize').onchange = (e) => { s.settings.textSize = e.target.value; this.refreshStaticTexts(); CT.Save.save(); };
        if (el('btnResetHints')) el('btnResetHints').onclick = () => {
          if (CT.Hints) CT.Hints.reset();
          this.toast(lang === 'en' ? 'Guidance hints reset.' : 'أُعيد تفعيل الإرشادات المتدرّجة.');
        };
        el('btnSaveNow').onclick = () => {
          const r = CT.Save.save();
          if (CT.Audio) CT.Audio.playSfx('save');
          this.toast(r.ok ? CT.i18n.t('savedOk') : r.reason);
        };
        el('btnLoadNow').onclick = () => {
          const r = CT.Save.load();
          this.refreshStaticTexts();
          this.toast(r.ok ? CT.i18n.t('loadedOk') : CT.i18n.t('noSave'));
        };
      }
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.UI;
  }
})(typeof window !== 'undefined' ? window : globalThis);
