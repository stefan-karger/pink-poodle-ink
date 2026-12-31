import { Brain, DEFAULT_RULES } from './brain.js';
import messages from './content/messages.de.json';
import SKINS from './skins.gen.js';

export function createApi(RENDERERS) {
  // Bilder liegen neben dem Script, egal auf welcher Domain eingebunden wird
  const script = typeof document !== 'undefined' ? document.currentScript : null;
  const home = script?.src ? new URL('.', script.src).href : './';
  let live = null;

  function init(cfg = {}) {
    live?.destroy();
    const names = Object.keys(RENDERERS);
    const rId = cfg.renderer in RENDERERS ? cfg.renderer : names[0];
    const skinId = cfg.skin in SKINS ? cfg.skin : Object.keys(SKINS)[0];
    let base = cfg.assets || home;
    if (!base.endsWith('/')) base += '/';
    const renderer = new RENDERERS[rId]({ skin: SKINS[skinId], skinId, base, side: cfg.side, size: cfg.size });
    const brain = new Brain({
      renderer, tone: /pink$|^strich|^form/.test(skinId) ? 'pink' : 'schwarz',
      messages: cfg.replaceMessages ? cfg.messages : [...messages, ...(cfg.messages || [])],
      rules: cfg.rules, triggers: cfg.triggers, pages: cfg.pages, links: cfg.links, vars: cfg.vars, menu: cfg.menu,
    });
    brain.start();
    renderer.mount();
    live = brain;
    return api;
  }

  const api = {
    init,
    say: (text, o = {}) => live?.speak({ text, ...o }, { trigger: 'api', el: o.el }),
    pose: (p) => live?.r.setPose(p),
    trigger: (t, el) => live?.trigger(t, el),
    poke: () => live?.poke(),
    mute: () => live?.mute(),
    unmute: () => live?.unmute(),
    forget: () => { if (live) return live.forget(); for (const k of ['sessionStorage', 'localStorage']) try { window[k].removeItem('pink-poodle'); } catch { /* blockiert */ } },
    destroy: () => { live?.destroy(); live = null; },
    renderers: Object.keys(RENDERERS), skins: Object.keys(SKINS), defaults: DEFAULT_RULES,
  };

  // <script src="pink-poodle.widget.js" data-skin="flash"> reicht. Mehr Kontrolle: data-manual und PinkPoodle.init({...})
  if (script && !('manual' in script.dataset)) {
    const go = () => init({ ...script.dataset, size: +script.dataset.size || undefined, rules: script.dataset.mode ? { mode: script.dataset.mode } : undefined, ...(window.PinkPoodleConfig || {}) });
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
  }
  return api;
}
