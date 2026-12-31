// Version 1 "Sitzt": Pudel sitzt fest unten in der Ecke, wie Clippy, aber modern.
// Web Component mit Shadow DOM: Seiten-CSS kann ihn nicht zerlegen und er die Seite nicht.
import { Sprite } from '../sprite.js';
import { Bubble, BUBBLE_CSS, setTheme, addCss } from '../bubble.js';

const CSS = `
:host{all:initial;position:fixed;z-index:2147483000;bottom:max(8px,env(safe-area-inset-bottom));right:12px;pointer-events:none}
:host([side=left]){right:auto;left:12px}
.wrap{display:flex;flex-direction:column;align-items:flex-end;gap:12px}
:host([side=left]) .wrap{align-items:flex-start}
.bubble,.dog{pointer-events:auto}
.bubble{margin-right:var(--m);transform-origin:85% 100%;animation:in .22s cubic-bezier(.2,1.4,.4,1)}
:host([side=left]) .bubble{margin:0 0 0 var(--m);transform-origin:15% 100%}
.bubble::before,.bubble::after{content:"";position:absolute;right:var(--tip);top:100%;border:solid transparent;border-width:14px 0 0 18px;border-top-color:var(--b-edge)}
.bubble::after{border-width:10px 0 0 13px;right:calc(var(--tip) + var(--b-line));border-top-color:var(--b-bg);margin-top:-1px}
:host([side=left]) .bubble::before{right:auto;left:var(--tip);border-width:14px 18px 0 0}
:host([side=left]) .bubble::after{right:auto;left:calc(var(--tip) + var(--b-line));border-width:10px 13px 0 0}
.dog{all:unset;position:relative;pointer-events:auto;cursor:grab;touch-action:none;display:block;border-radius:16px;-webkit-tap-highlight-color:transparent}
.dog:active{cursor:grabbing}
.dog:focus-visible{outline:3px solid #ff4f9a;outline-offset:-4px}
.sprite{transform-origin:50% 100%;animation:breathe 3.6s ease-in-out infinite}
.pop .sprite{animation:pop .28s ease-out}
.enter .sprite{animation:enter .55s cubic-bezier(.2,1.3,.4,1)}
@keyframes breathe{50%{transform:scale(1.006,.988)}}
@keyframes pop{0%{transform:scale(1.05,.93)}55%{transform:scale(.98,1.03)}}
@keyframes enter{0%{transform:translateY(110%)}}
@keyframes in{0%{transform:scale(.6);opacity:0}}
@media (prefers-reduced-motion:reduce){.sprite,.pop .sprite,.enter .sprite,.bubble{animation:none}}
@media print{:host{display:none}}
`;

export class WidgetRenderer {
  constructor({ skin, skinId, base, side, size }) {
    this.host = document.createElement('pink-poodle');
    this.host.setAttribute('side', side || 'right');
    setTheme(this.host, skinId);
    const root = this.host.attachShadow({ mode: 'open' });
    this.bubble = new Bubble({
      close: () => this.cb.close(),
      action: (a) => this.cb.action(a),
      timeout: () => { this.hush(); this.cb.done(); },
    });
    const small = matchMedia('(max-width:640px)').matches;
    this.size = size || (small ? 96 : 190);
    this.sprite = new Sprite(skin, base, this.size);
    this.dog = document.createElement('button');
    this.dog.className = 'dog enter';
    this.dog.type = 'button';
    this.dog.setAttribute('aria-label', 'Studio-Pudel: Hilfe und Infos öffnen');
    this.dot = Object.assign(document.createElement('span'), { className: 'dot', hidden: true });
    this.dot.style.cssText = 'top:4px;right:0';
    this.dog.append(this.sprite.el, this.dot);
    this.wrap = document.createElement('div');
    this.wrap.className = 'wrap';
    this.wrap.append(this.bubble.el, this.dog);
    root.append(this.wrap, this.bubble.live);
    addCss(root, CSS + BUBBLE_CSS);
    this.fit();
    this.calm = matchMedia('(prefers-reduced-motion: reduce)');
  }
  on(cb) { this.cb = cb; }
  // Blasenspitze zeigt auf die Mitte des Hundes, egal wie schmal er ist
  fit() {
    const mid = this.sprite.w / 2, m = Math.max(0, mid - 34);
    this.host.style.setProperty('--m', m + 'px');
    this.host.style.setProperty('--tip', Math.max(18, mid - m) + 'px');
  }
  mount() {
    this.host.style.setProperty('--page-font', getComputedStyle(document.body).fontFamily);
    document.body.append(this.host);
    this.setPose('idle');
    this.dog.addEventListener('animationend', () => this.dog.classList.remove('pop', 'enter'));
    this.drag();
  }
  // Ziehen wechselt die Seite, Antippen ist ein Klick
  drag() {
    let x0 = null, moved = false;
    this.dog.addEventListener('pointerdown', (e) => { x0 = e.clientX; moved = false; this.dog.setPointerCapture(e.pointerId); });
    this.dog.addEventListener('pointermove', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 8) moved = true;
      if (moved) this.host.style.transform = `translateX(${dx}px)`;
    });
    const end = (e) => {
      if (x0 === null) return;
      x0 = null;
      this.host.style.transform = '';
      if (moved) this.host.setAttribute('side', e.clientX < innerWidth / 2 ? 'left' : 'right');
    };
    this.dog.addEventListener('pointerup', end);
    this.dog.addEventListener('pointercancel', end);
    this.dog.addEventListener('click', () => { if (!moved) this.cb.poke(); moved = false; });
  }
  setPose(pose) {
    if (this.muted) pose = 'sleep';
    if (this.sprite.pose !== pose) { this.dog.classList.remove('pop'); void this.dog.offsetWidth; this.dog.classList.add('pop'); }
    this.sprite.set(pose);
    if (this.calm.matches) this.sprite.stopLoops();
  }
  setHint(on) { this.dot.hidden = !on; if (on) this.setPose('alert'); else this.setPose('idle'); }
  say({ text, pose, actions, announce }) {
    const chatty = pose === 'talk' || pose === 'idle';
    this.setPose(chatty ? 'idle' : pose);
    if (chatty && !this.calm.matches) this.sprite.talkLoop();
    this.bubble.open({ text, actions, announce }, { onTyped: () => chatty && this.setPose('idle') });
  }
  hush() {
    // Lag der Tastaturfokus in der Blase, zurück zum Hund statt ins Nichts
    const inside = this.host.shadowRoot.activeElement && this.bubble.el.contains(this.host.shadowRoot.activeElement);
    this.bubble.close();
    this.setPose('idle');
    if (inside) this.dog.focus({ preventScroll: true });
  }
  setMuted(m) { this.muted = m; this.sprite.setSize(m ? Math.round(this.size * .5) : this.size); this.fit(); this.setPose(m ? 'sleep' : 'idle'); }
  destroy() { this.sprite.stopLoops(); this.bubble.stop(); this.host.remove(); }
}
