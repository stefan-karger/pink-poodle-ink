// Version 3 "Original": echtes clippyjs (MIT, github.com/pi0/clippyjs) mit eigenem Pudel-Agent.
// Gelbe Sprechblase, frei verschiebbar, läuft zu dem Bereich hin, über den er redet.
import { initAgent } from 'clippyjs';
import { resolvePose } from '../sprite.js';
import { addCss } from '../bubble.js';

const POSE_TO_ANIM = {
  idle: 'Explain', talk: 'Explain', blink: 'Explain', judge: 'Judge', happy: 'Congratulate', wave: 'Greeting', think: 'Thinking',
  point: 'GestureRight', tattoo: 'Tattoo', sleep: 'Snooze', alert: 'Alert', raincoat: 'Raincoat',
};

// clippyjs kennt nur Einzelbild-Animationen: aus den 12 Posen werden hier Sequenzen gebaut
function buildAgent(skin, W, S) {
  const f = (pose, duration, extra) => {
    const i = skin.poses[resolvePose(skin, pose)];
    return { duration, images: [[(i % skin.cols) * W, Math.floor(i / skin.cols) * S]], ...extra };
  };
  const hold = (pose, ms = 1700) => ({ frames: [f('idle', 90), f(pose, ms), f('blink', 110), f(pose, 500), f('idle', 90)] });
  const empty = { duration: 80, images: [] };
  return {
    overlayCount: 1, framesize: [W, S], sounds: [],
    animations: {
      Show: { frames: [empty, f('alert', 260), f('blink', 110), f('happy', 420), f('idle', 100)] },
      Hide: { frames: [f('wave', 500), f('blink', 120), empty] },
      Idle1_1: { frames: [f('idle', 2600), f('blink', 130), f('idle', 3400), f('blink', 120), f('idle', 120), f('blink', 120), f('idle', 600)] },
      IdleThink: { frames: [f('idle', 1800), f('blink', 130), f('think', 1500), f('blink', 130), f('idle', 1500)] },
      IdleJudge: { frames: [f('idle', 2400), f('judge', 1300), f('blink', 130), f('idle', 1500)] },
      IdleGlance: { frames: [f('idle', 1600), f('glance', 1500), f('blink', 130), f('idle', 1900)] },
      Explain: { frames: Array.from({ length: 11 }, (_, i) => f(i % 2 ? 'talk' : 'idle', 130)) },
      Greeting: { frames: [f('wave', 280), f('idle', 160), f('wave', 280), f('idle', 160), f('wave', 700), f('idle', 90)] },
      Congratulate: hold('happy'), Thinking: hold('think'), Judge: hold('judge'), Alert: hold('alert', 900),
      Tattoo: { frames: [f('idle', 90), ...Array.from({ length: 5 }, () => [f('tattoo', 240), f('blink', 90)]).flat(), f('tattoo', 700), f('idle', 90)] },
      Raincoat: hold('raincoat', 2600), Snooze: hold('sleep', 4000),
      GestureRight: hold('point'), ClickedOn: { frames: [f('alert', 260), f('idle', 90)] },
    },
  };
}

export class ClippyRenderer {
  constructor({ skin, base, size }) {
    this.skin = skin; this.base = base;
    this.size = size || (matchMedia('(max-width:640px)').matches ? 96 : 170);
    this.w = Math.round(this.size * skin.ratio);
    this.calm = matchMedia('(prefers-reduced-motion: reduce)');
    this.jobs = [];
  }
  on(cb) { this.cb = cb; }
  async mount() {
    const url = this.base + this.skin.sheet;
    const a = await initAgent({
      agent: async () => ({ default: buildAgent(this.skin, this.w, this.size) }),
      map: async () => ({ default: url }),
      sound: async () => ({ default: {} }),
    });
    if (this.dead) return a.dispose();
    this.a = a;
    const el = a._el, b = a._balloon;
    // clippyjs hängt sich nackt an <body>. In ein Shadow DOM umziehen, sonst verformt ihn jedes Seiten-CSS.
    this.host = document.createElement('pink-poodle');
    this.root = this.host.attachShadow({ mode: 'open' });
    addCss(this.root, ':host{all:initial}[hidden]{display:none!important}:focus-visible{outline:2px solid #000080;outline-offset:2px}@media print{:host{display:none}}');
    b._balloon.className = 'bubble';
    this.root.append(el, b._balloon);
    document.documentElement.append(this.host);
    // Sheet ist 2x, clippyjs rechnet in 1x
    el.style.backgroundSize = `${this.skin.cols * this.w}px ${this.skin.rows * this.size}px`;
    el.style.zIndex = b._balloon.style.zIndex = '2147483000';
    el.style.touchAction = 'none';
    el.setAttribute('role', 'button'); el.tabIndex = 0;
    el.setAttribute('aria-label', 'Studio-Pudel: Hilfe und Infos öffnen');
    b.WORD_SPEAK_TIME = 110;
    b._content.style.fontFamily = 'Tahoma,"MS Sans Serif",Verdana,sans-serif';
    b._content.style.maxWidth = '220px';
    this.live = Object.assign(document.createElement('div'), { className: 'pink-poodle-live' });
    this.live.setAttribute('role', 'status');
    this.live.style.cssText = 'position:fixed;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)';
    this.root.append(this.live);
    // clippyjs-Blasen kennen weder Knöpfe noch Schließen: beides ergänzen
    this.actions = document.createElement('div');
    this.actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px;margin-top:8px;max-width:220px';
    this.x = Object.assign(document.createElement('button'), { type: 'button', textContent: '×' });
    this.x.setAttribute('aria-label', 'Sprechblase schließen');
    this.x.style.cssText = 'position:absolute;top:0;right:0;width:28px;height:28px;border:0;background:none;color:#000;font:16px/1 Tahoma,sans-serif;cursor:pointer';
    this.x.addEventListener('click', (e) => { e.stopPropagation(); this.cb.close(); });
    b._balloon.style.paddingRight = '28px';
    b._balloon.append(this.x, this.actions);
    for (const ev of ['pointerenter', 'focusin']) b._balloon.addEventListener(ev, () => clearTimeout(this.t));
    for (const ev of ['pointerleave', 'focusout']) b._balloon.addEventListener(ev, () => setTimeout(() => {
      if (this.showing && !b._balloon.matches(':hover, :focus-within')) this.autoHide();
    }));

    this.dot = document.createElement('span');
    this.dot.style.cssText = 'position:absolute;top:2px;right:0;width:14px;height:14px;border-radius:50%;background:#ff4f9a;border:2px solid #fff;box-sizing:border-box';
    this.dot.hidden = true;
    el.append(this.dot);
    this.bindPointer(el);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.cb.poke(); } });
    this.home();
    if (this.calm.matches) { a._hidden = false; el.style.display = 'block'; this.still('idle'); } else a.show();
    if (this.muted) this.setMuted(true);
    this.jobs.splice(0).forEach((j) => j());
  }
  // Das Ziehen von clippyjs kann nur Maus und springt nach moveTo an alte Koordinaten. Eigene Pointer-Version:
  bindPointer(el) {
    el.removeEventListener('mousedown', this.a._mouseDownHandle);
    el.removeEventListener('dblclick', this.a._dblClickHandle);
    let p = null;
    el.addEventListener('pointerdown', (e) => {
      const r = el.getBoundingClientRect();
      p = { dx: e.clientX - r.left, dy: e.clientY - r.top, x: e.clientX, y: e.clientY, moved: false };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      if (!p) return;
      if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 6) p.moved = this.parked = true;
      if (!p.moved) return;
      const c = this.a._clampXY(e.clientX - p.dx, e.clientY - p.dy);
      el.style.left = c.x + 'px'; el.style.top = c.y + 'px';
      this.a._balloon.reposition();
    });
    el.addEventListener('pointerup', () => { if (p && !p.moved) this.cb.poke(); p = null; });
    el.addEventListener('pointercancel', () => { p = null; });
  }
  home() {
    const c = this.a._clampXY(innerWidth - this.w - 24, innerHeight - this.size - 8);
    Object.assign(this.a._el.style, { left: c.x + 'px', top: c.y + 'px' });
  }
  ready(fn) { this.a ? fn() : this.jobs.push(fn); }
  setPose(pose) {
    this.ready(() => {
      if (this.showing) return;
      this.reset();
      if (this.calm.matches || pose === 'sleep') this.still(pose);
      else if (pose === 'idle') this.a._onQueueEmpty();
      else this.a.play(POSE_TO_ANIM[pose] || 'Explain');
    });
  }
  // Standbild: für Schlaf und für Menschen, die wenig Bewegung wollen
  still(pose) {
    const i = this.skin.poses[resolvePose(this.skin, pose)], { cols } = this.skin;
    this.a._el.style.backgroundPosition = `${-(i % cols) * this.w}px ${-Math.floor(i / cols) * this.size}px`;
  }
  // Eigene Laufbewegung, weil sich moveTo von clippyjs nicht abbrechen lässt
  walk(x, y, then) {
    const el = this.a._el, c = this.a._clampXY(x, y), x0 = el.offsetLeft, y0 = el.offsetTop, t0 = performance.now();
    if (Math.hypot(c.x - x0, c.y - y0) < 4) return then();
    const step = (t) => {
      const p = Math.min(1, Math.max(0, t - t0) / 700), k = .5 - Math.cos(p * Math.PI) / 2;
      el.style.left = x0 + (c.x - x0) * k + 'px'; el.style.top = y0 + (c.y - y0) * k + 'px';
      if (p < 1) this.raf = requestAnimationFrame(step); else then();
    };
    this.raf = requestAnimationFrame(step);
  }
  // Warteschlange von clippyjs wirklich leeren: stop() allein lässt eine offene Blase die Queue blockieren
  reset() {
    const { a } = this, b = a._balloon;
    clearTimeout(this.t);
    cancelAnimationFrame(this.raf);
    clearTimeout(b._loop); clearTimeout(b._hiding);
    b._active = false; b._addWord = undefined; b._hidden = true; b.hide(true);
    a._queue.clear();
    a._queue._active = false;
    a._idlePromise = null; a._idleResolve = null;
    // Auch den Bild-Timer anhalten, sonst läuft die alte Animation weiter
    const n = a._animator;
    clearTimeout(n._loop);
    n._started = false; n._currentAnimation = n._currentFrame = n._endCallback = n.currentAnimationName = undefined; n._currentFrameIndex = 0;
    a._el.style.display = 'block';
  }
  setHint(on) { this.ready(() => { this.dot.hidden = !on; }); }
  say({ text, pose, actions = [], el, announce }) {
    this.ready(() => {
      const { a } = this, b = a._balloon;
      this.reset();
      this.showing = true;
      this.live.textContent = announce ? text : '';
      this.actions.replaceChildren(...actions.map((x) => {
        const n = Object.assign(document.createElement('button'), { type: 'button', textContent: x.label });
        n.style.cssText = 'font:12px Tahoma,sans-serif;padding:5px 9px;min-height:28px;background:#d4d0c8;color:#000;border:1px solid;border-color:#fff #404040 #404040 #fff;cursor:pointer';
        n.addEventListener('click', (e) => { e.stopPropagation(); this.cb.action(x); });
        return n;
      }));
      const talk = () => {
        b.speak(() => {}, text, true);
        if (this.calm.matches) this.still(pose); else a.play(POSE_TO_ANIM[pose] || 'Explain', 3000);
      };
      if (this.calm.matches) b.WORD_SPEAK_TIME = 0;
      // Unten entlang auf die Seite laufen, wo er die Preistafel oder das Formular nicht verdeckt.
      // Nicht, wenn man ihn selbst irgendwo hingesetzt hat oder der Schirm klein ist.
      const box = (el?.querySelector?.('[data-poodle-perch]') || el)?.getBoundingClientRect();
      if (box && !this.parked && !this.calm.matches && innerWidth > 900) {
        const off = box.left + box.width / 2 - innerWidth / 2;
        this.right = Math.abs(off) > 80 ? off < 0 : !this.right;
        this.walk(this.right ? innerWidth - this.w - 24 : 24, innerHeight - this.size - 8, talk);
      } else talk();
      this.keep = 3500 + text.split(' ').length * 440 + actions.length * 1500;
      this.autoHide();
    });
  }
  autoHide() { clearTimeout(this.t); this.t = setTimeout(() => { this.hush(); this.cb.done(); }, this.keep); }
  hush() {
    this.ready(() => {
      const inside = this.a._balloon._balloon.contains(this.root.activeElement);
      this.reset();
      this.showing = false;
      this.live.textContent = '';
      this.setPose(this.muted ? 'sleep' : 'idle');
      if (inside) this.a._el.focus({ preventScroll: true });
    });
  }
  setMuted(m) {
    this.muted = m;
    this.ready(() => {
      this.a._el.style.scale = m ? '.55' : '';
      this.a._el.style.transformOrigin = '100% 100%';
      this.showing = false;
      this.setPose(m ? 'sleep' : 'idle');
    });
  }
  destroy() {
    this.dead = true; clearTimeout(this.t);
    if (this.a) { this.reset(); this.a.dispose(); this.host.remove(); }
  }
}
