// Sprechblase für widget und peek. Der Satz steht sofort lesbar da, nur das Maul bewegt sich ein bisschen.
// (Wort-für-Wort wie früher gibt es in der clippy-Version.)
export class Bubble {
  constructor(cb) {
    this.cb = cb;
    this.el = document.createElement('div');
    this.el.className = 'bubble';
    this.el.hidden = true;
    this.el.innerHTML = `<button class="x" type="button" aria-label="Sprechblase schließen">×</button>
      <p class="text"></p><div class="actions"></div>`;
    this.live = document.createElement('div');
    this.live.className = 'sr';
    this.live.setAttribute('role', 'status');
    this.text = this.el.querySelector('.text');
    this.actions = this.el.querySelector('.actions');
    this.el.querySelector('.x').addEventListener('click', () => cb.close());
    // Wer liest oder tabbt, dem klappt nichts weg
    for (const ev of ['pointerenter', 'focusin']) this.el.addEventListener(ev, () => clearTimeout(this.t));
    for (const ev of ['pointerleave', 'focusout']) this.el.addEventListener(ev, () => {
      // focusout feuert, bevor der Fokus am neuen Ziel ist, und auch beim Schließen selbst
      setTimeout(() => { if (this.typed && !this.el.hidden && !this.el.matches(':hover, :focus-within')) this.autoHide(); });
    });
  }
  open({ text, actions = [], announce }, { onTyped }) {
    this.stop();
    const words = text.split(' ').length;
    this.live.textContent = announce ? text : '';
    this.text.textContent = text;
    this.actions.replaceChildren(...actions.map((a) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = a.label;
      if (a.do === 'mute') b.className = 'mute';
      b.addEventListener('click', () => this.cb.action(a));
      return b;
    }));
    this.el.hidden = false;
    this.typed = false;
    this.keep = 3500 + words * 330 + actions.length * 1500;
    const done = () => { this.typed = true; onTyped?.(); if (!this.el.matches(':hover, :focus-within')) this.autoHide(); };
    this.talkT = setTimeout(done, Math.min(2600, words * 130));
  }
  autoHide() { clearTimeout(this.t); this.t = setTimeout(() => this.cb.timeout(), this.keep); }
  stop() { clearTimeout(this.t); clearTimeout(this.talkT); }
  close() { this.stop(); this.typed = false; this.el.hidden = true; this.live.textContent = ''; }
}

export const BUBBLE_CSS = `
.bubble{position:relative;box-sizing:border-box;width:max-content;max-width:min(270px,calc(100vw - 32px));padding:14px 34px 14px 16px;
  background:var(--b-bg);color:var(--b-ink);border:var(--b-line) solid var(--b-edge);border-radius:var(--b-radius);
  font:var(--b-font);text-align:left;box-shadow:var(--b-shadow)}
.bubble[hidden]{display:none}
.bubble .text{margin:0;overflow-wrap:break-word}
.bubble .x{position:absolute;top:2px;right:2px;width:32px;height:32px;border:0;background:none;color:inherit;font:20px/1 system-ui;cursor:pointer}
.bubble .actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;margin-right:-18px}
.bubble .actions:empty{display:none}
.bubble .actions button{min-height:32px;padding:5px 11px;border:var(--b-btn-line) solid var(--b-edge);border-radius:var(--b-btn-radius);
  background:var(--b-btn);color:var(--b-btn-ink);font:inherit;font-weight:700;cursor:pointer}
.bubble .actions .mute{background:transparent;color:inherit;font-weight:400;border-style:dashed}
.bubble button:focus-visible{outline:3px solid var(--b-focus);outline-offset:2px}
.bubble .actions button:hover{filter:brightness(.94)}
@keyframes dot{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
.dot{position:absolute;width:14px;height:14px;border-radius:50%;background:#ff4f9a;border:2px solid #fff;box-sizing:border-box;animation:dot 1.4s ease-in-out 3}
.dot[hidden]{display:none}
@media (prefers-reduced-motion:reduce){.dot{animation:none}}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (pointer:coarse){.bubble .x{width:44px;height:44px;top:0;right:0}.bubble{padding-right:46px}.bubble .actions button{min-height:44px;padding:8px 14px}}
`;

// Blasen-Optik je Skin
export const THEMES = {
  office97: { bg: '#ffffcc', ink: '#000', edge: '#000', line: '1px', radius: '6px', font: '13px/1.4 Tahoma,"MS Sans Serif",Verdana,sans-serif', shadow: '2px 2px 0 rgba(0,0,0,.35)', btn: '#d4d0c8', 'btn-ink': '#000', 'btn-radius': '0', 'btn-line': '1px', focus: '#000080' },
  flash: { bg: '#fbf1dc', ink: '#17120f', edge: '#17120f', line: '3px', radius: '14px', font: '15px/1.45 inherit', shadow: '0 6px 0 rgba(23,18,15,.18)', btn: '#ff4f9a', 'btn-ink': '#17120f', 'btn-radius': '8px', 'btn-line': '2px', focus: '#0b7f86' },
  paperclip: { bg: '#fff', ink: '#1b1216', edge: '#e02a78', line: '2px', radius: '18px', font: '15px/1.45 inherit', shadow: '0 8px 24px rgba(80,10,45,.2)', btn: '#ffe0ed', 'btn-ink': '#7d0b3c', 'btn-radius': '99px', 'btn-line': '1px', focus: '#1b1216' },
  photo: { bg: '#fff', ink: '#111', edge: '#fff', line: '4px', radius: '16px', font: '15px/1.45 inherit', shadow: '0 4px 18px rgba(0,0,0,.35)', btn: '#111', 'btn-ink': '#fff', 'btn-radius': '8px', 'btn-line': '0px', focus: '#ff4f9a' },
};
export function setTheme(host, id) {
  for (const [k, v] of Object.entries(THEMES[id] || (id.startsWith('office97') ? THEMES.office97 : THEMES.flash)))
    // "font: 15px inherit" ist ungültig, darum wird die Schrift der Seite explizit durchgereicht
    host.style.setProperty('--b-' + k, String(v).replace(' inherit', ' var(--page-font, system-ui, sans-serif)'));
}

// Constructable Stylesheets laufen auch bei strenger Content-Security-Policy, <style> nicht. Ältere Safaris: <style>.
export function addCss(root, css) {
  try { const s = new CSSStyleSheet(); s.replaceSync(css); root.adoptedStyleSheets = [s]; }
  catch { const s = document.createElement('style'); s.textContent = css; root.prepend(s); }
}
