// Version 2 "Lugt": Der Pudel ist normalerweise NICHT da. Er schiebt sich hinter einer Kante hoch
// (Oberkante eines Elements mit data-poodle-perch, sonst Bildschirmunterkante), sagt etwas, verschwindet wieder.
// Dazwischen bleibt nur eine kleine Pfoten-Lasche zum Rufen.
import { Sprite } from '../sprite.js';
import { Bubble, BUBBLE_CSS, setTheme, addCss } from '../bubble.js';

const PAW = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><g fill="currentColor"><ellipse cx="7" cy="14" rx="3.2" ry="4.2" transform="rotate(-24 7 14)"/><ellipse cx="13" cy="8.5" rx="3.3" ry="4.6" transform="rotate(-8 13 8.5)"/><ellipse cx="19.500" cy="8.500" rx="3.3" ry="4.6" transform="rotate(8 19.500 8.500)"/><ellipse cx="25.500" cy="14" rx="3.2" ry="4.2" transform="rotate(24 25.500 14)"/><path d="M16.200 15.500c-4.200 0-8 4.300-8 7.800 0 2.700 2 3.900 4.200 3.500 1.500-.2 2.500-.7 3.800-.7s2.300.5 3.800.7c2.200.4 4.200-.8 4.200-3.500 0-3.500-3.800-7.800-8-7.800z"/></g></svg>';

const CSS = `
:host{all:initial;position:absolute;inset:0 auto auto 0;width:0;height:0;z-index:2147483000}
.stage{position:fixed;pointer-events:none;overflow:hidden;visibility:hidden}
.stage.perched{position:absolute}
.stage.up{visibility:visible}
.sprite{transform:translateY(105%) rotate(0);transition:transform .32s cubic-bezier(.5,0,.8,.4)}
.up .sprite{transform:translateY(var(--sink)) rotate(var(--tilt));transition:transform .55s cubic-bezier(.2,1.35,.4,1)}
.dog{all:unset;display:block;pointer-events:auto;cursor:pointer}
.talk{position:fixed;pointer-events:none}
.talk.perched{position:absolute}
.bubble{pointer-events:auto;animation:in .2s ease-out .25s backwards}
.bubble::after{content:"";position:absolute;bottom:22px;width:14px;height:14px;background:var(--b-bg);border:solid var(--b-edge);border-width:0 var(--b-line) var(--b-line) 0}
.talk.lefty .bubble::after{right:calc(-8px - var(--b-line)/2);transform:rotate(-45deg)}
.talk.righty .bubble::after{left:calc(-8px - var(--b-line)/2);transform:rotate(135deg)}
.talk.top .bubble::after{display:none}
.tab{all:unset;box-sizing:border-box;position:fixed;right:14px;bottom:max(14px,env(safe-area-inset-bottom));width:48px;height:48px;display:grid;place-items:center;border-radius:50%;
  background:#17120f;color:#ff4f9a;border:2px solid #fff;cursor:pointer;transition:transform .2s}
.tab:hover{transform:translateY(-3px) rotate(-8deg)}
.tab:focus-visible,.dog:focus-visible{outline:3px solid #ff4f9a;outline-offset:3px}
.tab.muted{opacity:.55}
@keyframes in{0%{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.sprite,.up .sprite{transition:none}.bubble{animation:none}}
@media print{:host{display:none}}
`;

export class PeekRenderer {
  constructor({ skin, skinId, base, size }) {
    this.host = document.createElement('pink-poodle');
    setTheme(this.host, skinId);
    const root = this.host.attachShadow({ mode: 'open' });
    root.innerHTML = `<div class="stage"><button class="dog" type="button" tabindex="-1" aria-label="Studio-Pudel"></button></div>
      <div class="talk"></div><button class="tab" type="button" aria-label="Studio-Pudel rufen: Hilfe und Infos">${PAW}</button>`;
    addCss(root, CSS + BUBBLE_CSS);
    this.stage = root.querySelector('.stage');
    this.dog = root.querySelector('.dog');
    this.talk = root.querySelector('.talk');
    this.tab = root.querySelector('.tab');
    this.size = size || (matchMedia('(max-width:640px)').matches ? 130 : 200);
    this.sprite = new Sprite(skin, base, this.size);
    this.dog.append(this.sprite.el);
    this.dot = Object.assign(document.createElement('span'), { className: 'dot', hidden: true });
    this.dot.style.cssText = 'top:-2px;right:-2px';
    this.tab.append(this.dot);
    this.bubble = new Bubble({
      close: () => this.cb.close(),
      action: (a) => this.cb.action(a),
      timeout: () => { this.hush(); this.cb.done(); },
    });
    this.talk.append(this.bubble.el);
    root.append(this.bubble.live);
    this.calm = matchMedia('(prefers-reduced-motion: reduce)');
    this.flip = false;
  }
  on(cb) { this.cb = cb; }
  mount() {
    this.host.style.setProperty('--page-font', getComputedStyle(document.body).fontFamily);
    // An <html> statt <body>: so stimmen die Dokument-Koordinaten auch bei body-Margin oder position:relative
    document.documentElement.append(this.host);
    this.tab.addEventListener('click', () => this.cb.poke());
    this.dog.addEventListener('click', () => this.cb.poke());
  }
  place(el) {
    const s = this.size, w = this.sprite.w, m = 12, vw = document.documentElement.clientWidth;
    const perch = el?.closest?.('[data-poodle-perch]') || el?.querySelector?.('[data-poodle-perch]');
    const r = perch?.getBoundingClientRect();
    // Nur aufsitzen, wenn über der Kante genug Platz im Bild ist
    const ok = r && r.top > s * .85 && r.top < innerHeight - 40 && r.width > w;
    this.flip = !this.flip;
    let x, line;
    if (ok) { x = this.flip ? r.right - w - 16 : r.left + 16; line = r.top; }
    else { x = this.flip ? vw - w - 76 : 24; line = innerHeight; }
    x = Math.max(m, Math.min(x, vw - w - m));
    const sx = ok ? scrollX : 0, sy = ok ? scrollY : 0;
    for (const n of [this.stage, this.talk]) n.classList.toggle('perched', !!ok);
    const sink = ok ? .3 : .12;   // Anteil, der hinter der Kante bleibt
    Object.assign(this.stage.style, { left: x + sx + 'px', top: line - s + sy + 'px', width: w + 'px', height: s + 'px' });
    this.stage.style.setProperty('--sink', sink * 100 + '%');
    this.stage.style.setProperty('--tilt', (this.flip ? -4 : 4) + 'deg');
    // Blase neben den Kopf, auf die Seite mit mehr Platz. Auf schmalen Schirmen darüber.
    const lefty = x + w / 2 > vw / 2;
    const room = lefty ? x - m : vw - (x + w) - m;
    this.talk.className = 'talk';
    const bw = Math.min(this.bubble.el.offsetWidth, vw - 2 * m), bh = this.bubble.el.offsetHeight;
    const above = room < bw + 8;
    this.talk.className = `talk ${ok ? 'perched' : ''} ${above ? 'top' : lefty ? 'lefty' : 'righty'}`;
    const bx = above ? Math.max(m, Math.min(x, vw - bw - m)) : lefty ? x - bw - 4 : x + w + 4;
    const dogTop = line - s * (1 - sink);
    let by = above ? dogTop - bh - 10 : dogTop + s * .42 - bh + 30;
    by = Math.max(m, Math.min(by, innerHeight - bh - m));
    Object.assign(this.talk.style, { left: bx + sx + 'px', top: by + sy + 'px' });
  }
  setPose(pose) { if (this.up) { this.sprite.set(pose); if (this.calm.matches) this.sprite.stopLoops(); } }
  setHint(on) { this.dot.hidden = !on; }
  say({ text, pose, actions, el, announce }) {
    const chatty = pose === 'talk' || pose === 'idle';
    const active = this.host.shadowRoot.activeElement;
    // Die Lasche verschwindet gleich und mit ihr der Fokus: per Tastatur in die Blase mitnehmen
    const byKey = active === this.tab && this.tab.matches(':focus-visible');
    if (active) this.back = true;
    this.up = true;
    this.setPose(chatty ? 'idle' : pose);
    if (chatty && !this.calm.matches) this.sprite.talkLoop();
    this.bubble.open({ text, actions, announce }, { onTyped: () => chatty && this.setPose('idle') });
    this.stage.classList.remove('up');
    this.place(el);
    void this.stage.offsetWidth;
    this.stage.classList.add('up');
    this.tab.style.visibility = 'hidden';
    if (byKey) this.bubble.el.querySelector('.x').focus({ preventScroll: true });
  }
  hush() {
    // Nur zurückholen, wenn inzwischen niemand etwas anderes fokussiert hat
    const inside = this.host.shadowRoot.activeElement || (this.back && document.activeElement === document.body);
    this.back = false;
    this.bubble.close();
    this.up = false;
    this.sprite.stopLoops();
    this.stage.classList.remove('up');
    this.tab.style.visibility = '';
    if (inside) this.tab.focus({ preventScroll: true });
  }
  setMuted(m) { this.tab.classList.toggle('muted', m); }
  destroy() { this.sprite.stopLoops(); this.bubble.stop(); this.host.remove(); }
}
