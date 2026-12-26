/**
 * The Chrono-Tavern | Unified Keyboard & Mobile Touch Input Controller
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});

  const keys = new Set();
  const touchVec = { x: 0, y: 0 };
  const actions = {
    interact: false,
    attack: false,
    dash: false,
    card1: false,
    card2: false
  };

  CT.Input = {
    init() {
      if (typeof window === 'undefined') return;

      window.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
        keys.add(e.code);
        if (e.code === 'KeyE' || e.code === 'Enter') actions.interact = true;
        if (e.code === 'Space' || e.code === 'KeyJ') actions.attack = true;
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyK') actions.dash = true;
        if (e.code === 'Digit1') actions.card1 = true;
        if (e.code === 'Digit2') actions.card2 = true;
        if (e.code === 'KeyN' || e.code === 'Tab') {
          e.preventDefault();
          if (CT.UI && CT.UI.toggleNotebook) CT.UI.toggleNotebook();
        }
        if (e.code === 'Escape') {
          if (CT.UI && CT.UI.closeTopModal) CT.UI.closeTopModal();
        }
      });

      window.addEventListener('keyup', (e) => {
        keys.delete(e.code);
      });

      this.bindVirtualPad();
    },

    bindVirtualPad() {
      const pad = document.getElementById('virtualPad');
      const knob = document.getElementById('padKnob');
      if (!pad || !knob) return;

      let activeId = null;
      const maxR = 34;

      const updatePad = (clientX, clientY) => {
        const rect = pad.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        let dx = clientX - cx;
        let dy = clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > maxR) {
          dx = (dx / dist) * maxR;
          dy = (dy / dist) * maxR;
        }
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        touchVec.x = dx / maxR;
        touchVec.y = dy / maxR;
      };

      const resetPad = () => {
        activeId = null;
        touchVec.x = 0;
        touchVec.y = 0;
        knob.style.transform = 'translate(0px, 0px)';
      };

      pad.addEventListener('pointerdown', (e) => {
        activeId = e.pointerId;
        pad.setPointerCapture(e.pointerId);
        updatePad(e.clientX, e.clientY);
      });
      pad.addEventListener('pointermove', (e) => {
        if (e.pointerId !== activeId) return;
        updatePad(e.clientX, e.clientY);
      });
      pad.addEventListener('pointerup', (e) => {
        if (e.pointerId === activeId) resetPad();
      });
      pad.addEventListener('pointercancel', resetPad);

      const bindBtn = (id, key) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          actions[key] = true;
          if (CT.Audio) CT.Audio.unlock();
        });
      };
      bindBtn('btnInteract', 'interact');
      bindBtn('btnAttack', 'attack');
      bindBtn('btnDash', 'dash');
      bindBtn('btnCard1', 'card1');
      bindBtn('btnCard2', 'card2');
    },

    getMoveVector() {
      let x = touchVec.x;
      let y = touchVec.y;
      if (keys.has('ArrowLeft') || keys.has('KeyA')) x -= 1;
      if (keys.has('ArrowRight') || keys.has('KeyD')) x += 1;
      if (keys.has('ArrowUp') || keys.has('KeyW')) y -= 1;
      if (keys.has('ArrowDown') || keys.has('KeyS')) y += 1;
      const mag = Math.hypot(x, y);
      if (mag > 1) {
        x /= mag;
        y /= mag;
      }
      return { x, y };
    },

    consumeAction(name) {
      const val = actions[name];
      actions[name] = false;
      return val;
    },

    triggerAction(name) {
      if (actions[name] !== undefined) actions[name] = true;
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.Input;
  }
})(typeof window !== 'undefined' ? window : globalThis);
