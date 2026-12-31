// Das Hirn: entscheidet WANN der Pudel WAS sagt. Kennt weder Bilder noch DOM des Pudels.
// Der Renderer (widget | clippy | peek) entscheidet nur, WIE das aussieht.

export const DEFAULT_RULES = {
  greetDelay: 3500,        // ms bis zur Begrüßung
  minGap: 35000,           // ms Ruhe nach jeder ungefragten Meldung
  gapAfterClose: 60000,    // ms Ruhe, nachdem jemand weggeklickt hat
  maxPerSession: 4,        // ungefragte Meldungen beim ersten Besuch
  maxReturning: 2,         // ... und bei Wiederkehrern, die wissen meist, was sie suchen
  maxHover: 1,             // Stil-Sprüche beim Verweilen, alle zusammen
  mode: 'normal',          // 'quiet' = spricht nur auf Klick
  mobile: 'pull',          // Handy: nur ein pinker Punkt statt Blase, Text kommt beim Antippen. 'push' = wie Desktop
  sectionDwell: 1800,      // so lange muss ein Bereich im Blick sein
  hoverDwell: 900,         // so lange muss man auf einem Element verweilen
  idleAfter: 75000,        // ms ohne Eingabe, dann schläft er
  tabAwayMin: 30000,       // so lange muss der Tab weg gewesen sein
  closesUntilQuiet: 2,     // so oft wegklicken, dann ist Ruhe für diesen Besuch
  muteDays: 30,            // "Ruhe bitte" gilt so lange
  returningAfter: 6 * 3600e3, // ab wann jemand "wieder da" ist
};

const KEY = 'pink-poodle';

function store(kind) {
  // Safari privat, blockierte Cookies, sandboxed iframes: dann eben ohne Gedächtnis
  let mem = {};
  const area = () => { try { return window[kind]; } catch { return null; } };
  return {
    read() { try { return JSON.parse(area().getItem(KEY)) || {}; } catch { return mem; } },
    write(patch) {
      mem = { ...this.read(), ...patch };
      try { area().setItem(KEY, JSON.stringify(mem)); } catch { /* egal */ }
    },
    clear() { mem = {}; try { area().removeItem(KEY); } catch { /* egal */ } },
  };
}

const isField = (el) => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || ''));

export class Brain {
  constructor({ renderer, tone, messages, rules, triggers, links, vars, menu, pages }) {
    this.r = renderer;
    this.tone = tone;
    this.messages = messages;
    this.rules = { ...DEFAULT_RULES, ...rules };
    this.triggers = triggers || {};
    this.pages = pages || {};
    this.links = links || {};
    this.vars = vars || {};
    this.menu = menu || [];
    this.session = store('sessionStorage');
    this.local = store('localStorage');
    this.off = [];
    this.timers = new Set();
    this.watched = new Map();   // Element -> Trigger
    this.visible = new Map();   // Element -> Dwell-Timer
    this.showing = null;
    this.pending = null;
    this.hint = null;
    this.pokes = 0;
    this.awake = true;
  }

  // ---------- Lebenszyklus ----------
  start() {
    this.r.on({
      poke: () => this.poke(),
      close: () => this.closed(),
      action: (a) => this.act(a),
      done: () => { this.showing = null; this.settle(); this.emit('hush'); },
    });
    this.scan();
    // Seiten von Baukästen und SPAs ändern sich nachträglich
    this.mo = new MutationObserver(() => { clearTimeout(this.scanT); this.scanT = setTimeout(() => this.scan(), 300); });
    this.mo.observe(document.body, { childList: true, subtree: true });

    const look = () => { if (!this.lookT) this.lookT = setTimeout(() => { this.lookT = 0; this.look(); }, 120); };
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); this.off.push(() => t.removeEventListener(ev, fn, o)); };
    on(document, 'scroll', look, { passive: true, capture: true });
    on(window, 'resize', look);
    on(document, 'pointerover', (e) => this.hover(e), { passive: true });
    on(document, 'focusin', (e) => this.focus(e));
    on(document, 'keydown', (e) => { if (e.key === 'Escape' && this.showing) this.closed(); });
    for (const ev of ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart'])
      on(window, ev, () => this.activity(), { passive: true });
    on(document, 'visibilitychange', () => {
      if (document.hidden) { this.leftAt = Date.now(); return; }
      if (this.leftAt && Date.now() - this.leftAt > this.rules.tabAwayMin) this.trigger('tab-return');
      this.leftAt = 0;
    });
    this.activity();

    if (this.muted) { this.r.setMuted(true); return; }
    const last = this.local.read().lastVisit || 0;
    const greeted = this.session.read().greeted;
    this.local.write({ lastVisit: Date.now() });
    const page = Object.keys(this.pages).find((p) => location.pathname.replace(/\/$/, '') === p.replace(/\/$/, ''));
    if (this.quiet) this.r.setPose('sleep');
    if (!greeted) {
      const back = last && Date.now() - last > this.rules.returningAfter;
      if (back) this.session.write({ returning: 1 });
      this.later(() => {
        // Als begrüßt gilt man erst, wenn die Begrüßung wirklich lief
        if ((page && this.trigger(this.pages[page])) || this.trigger(back ? 'returning' : 'welcome')) this.session.write({ greeted: 1 });
      }, this.rules.greetDelay);
    }
    if (page && greeted) this.later(() => this.trigger(this.pages[page]), this.rules.greetDelay);
  }

  destroy() {
    this.off.forEach((f) => f());
    this.timers.forEach(clearTimeout);
    this.visible.forEach(clearTimeout);
    [this.scanT, this.idleT, this.hoverT, this.pendT, this.lookT].forEach(clearTimeout);
    this.mo?.disconnect();
    this.r.destroy();
  }

  later(fn, ms) { const t = setTimeout(() => { this.timers.delete(t); fn(); }, ms); this.timers.add(t); return t; }
  emit(type, detail = {}) { document.dispatchEvent(new CustomEvent('poodle:' + type, { detail })); }

  // ---------- Auslöser einsammeln ----------
  // Zwei Wege: data-poodle="section:prices" im HTML oder { '#preise': 'section:prices' } in der Konfiguration
  scan() {
    const add = (el, trig) => {
      if (this.watched.has(el)) return;
      this.watched.set(el, trig);
    };
    document.querySelectorAll('[data-poodle]').forEach((el) => add(el, el.getAttribute('data-poodle')));
    for (const [sel, trig] of Object.entries(this.triggers)) {
      try { document.querySelectorAll(sel).forEach((el) => add(el, trig)); }
      catch { console.warn('[pink-poodle] ungültiger Selektor:', sel); }
    }
    for (const el of this.watched.keys()) if (!el.isConnected) {
      clearTimeout(this.visible.get(el)); this.visible.delete(el); this.watched.delete(el);
    }
    this.look();
  }

  // "Im Blick" heißt: halb sichtbar ODER der Bereich füllt den halben Bildschirm, egal wie lang er ist
  look() {
    for (const [el, trig] of this.watched) {
      if (!trig.startsWith('section:')) continue;
      const r = el.getBoundingClientRect();
      const shown = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      const inView = r.height > 0 && r.width > 0 && shown >= Math.min(r.height, innerHeight) * .5;
      if (trig === 'section:hero') {
        // Oben begrüßt schon 'welcome'. 'section:hero' kommt erst, wenn jemand unten war und zurückkehrt
        if (shown <= 0) this.leftHero = true;
        if (!this.leftHero) continue;
      }
      if (inView && !this.visible.has(el)) {
        this.visible.set(el, setTimeout(() => this.trigger(trig, el), this.rules.sectionDwell));
      } else if (!inView && this.visible.has(el)) {
        clearTimeout(this.visible.get(el));
        this.visible.delete(el);
        if (this.pending?.el === el) this.pending = null;
      }
    }
  }

  hover(e) {
    if (e.pointerType === 'touch') return;
    let el = e.target;
    while (el && !(this.watched.get(el) || '').startsWith('hover:')) el = el.parentElement;
    if (el === this.hoverEl) return;
    this.hoverEl = el;
    clearTimeout(this.hoverT);
    if (el) this.hoverT = setTimeout(() => this.trigger(this.watched.get(el), el), this.rules.hoverDwell);
  }

  focus(e) {
    if (!isField(e.target)) return;
    if (this.showing && this.showing !== 'form:start') { this.showing = null; this.r.hush(); this.settle(); }
    const form = e.target.closest('form');
    if (!this.pull && form && this.watched.get(form) === 'form:start') this.trigger('form:start', form, { duringForm: true });
  }

  activity() {
    if (!this.awake) { this.awake = true; if (!this.showing && !this.muted && !this.quiet) this.r.setPose('idle'); }
    clearTimeout(this.idleT);
    this.idleT = setTimeout(() => {
      this.awake = false;
      this.trigger('idle');
      if (!this.showing && !this.muted) this.r.setPose('sleep');
    }, this.rules.idleAfter);
  }

  // ---------- Entscheiden ----------
  get muted() { return (this.local.read().mutedUntil || 0) > Date.now(); }
  get quiet() { return !!this.session.read().quiet; }

  // Steht im sessionStorage: die Pause gilt auch über Seitenwechsel hinweg
  wait() { const s = this.session.read(); return Math.max((s.spoke || 0) + this.rules.minGap, s.gapUntil || 0) - Date.now(); }
  get pull() { return this.rules.mobile === 'pull' && matchMedia('(max-width:640px)').matches; }

  why(trig, opts = {}) {
    // Gibt den Grund zurück, warum er jetzt schweigt. null = darf reden.
    const s = this.session.read();
    if (this.muted) return 'stumm geschaltet';
    if (this.rules.mode === 'quiet') return 'Modus: nur auf Klick';
    if (this.quiet) return 'zu oft weggeklickt';
    if (document.hidden) return 'Tab nicht sichtbar';
    if ((s.seen || []).includes(trig)) return 'schon gesagt';
    if ((s.count || 0) >= (s.returning ? this.rules.maxReturning : this.rules.maxPerSession)) return 'Limit pro Besuch erreicht';
    if (trig.startsWith('hover:') && (s.seen || []).filter((t) => t.startsWith('hover:')).length >= this.rules.maxHover) return 'Stil-Spruch schon verbraucht';
    if (document.querySelector('dialog[open],[aria-modal="true"]')) return 'Dialog offen';
    if (!opts.duringForm && isField(document.activeElement)) return 'jemand tippt';
    if (this.showing) return 'redet gerade';
    if (!opts.duringForm && this.wait() > 0) return 'Pause';
    return null;
  }

  trigger(trig, el, opts = {}) {
    if (!trig) return false;
    const reason = this.why(trig, opts);
    if (reason) {
      this.emit('silent', { trigger: trig, reason });
      // Bereich noch im Blick, wenn die Pause um ist? Dann nachholen. Nur der jeweils neueste zählt.
      if ((reason === 'Pause' || reason === 'redet gerade') && trig.startsWith('section:')) this.defer(trig, el);
      return false;
    }
    const own = el?.getAttribute?.('data-poodle-say');
    const msg = own ? { text: own, pose: el.getAttribute('data-poodle-pose') || 'talk' } : this.pick(trig);
    if (!msg) return false;
    const s = this.session.read();
    if (this.pull) {
      // Handy: nichts verdecken. Punkt am Hund, der Spruch zum Bereich wartet auf den Antipper.
      if (this.hint?.trigger === trig) return false;
      this.hint = { msg, trigger: trig };
      this.r.setHint(true);
      this.emit('hint', { trigger: trig });
      return true;
    }
    this.session.write({ seen: [...(s.seen || []), trig], count: (s.count || 0) + 1 });
    this.speak(msg, { trigger: trig, el });
    return true;
  }

  defer(trig, el) {
    this.pending = { trig, el };
    clearTimeout(this.pendT);
    const wait = this.showing ? 1500 : Math.max(500, this.wait() + 50);
    this.pendT = setTimeout(() => {
      const p = this.pending;
      this.pending = null;
      if (p && (!p.el || this.visible.has(p.el))) this.trigger(p.trig, p.el);
    }, wait);
  }

  pick(trig) {
    const fits = this.messages.filter((m) => m.trigger === trig && this.fill(m.text) !== null && !(m.after > this.pokes) && (!m.tone || m.tone === this.tone));
    if (!fits.length) return null;
    // Nicht zweimal hintereinander denselben Spruch, auch nicht beim nächsten Besuch
    const last = (this.local.read().last || {})[trig];
    const pool = fits.length > 1 ? fits.filter((m) => m.id !== last) : fits;
    const m = pool[Math.floor(Math.random() * pool.length)];
    this.local.write({ last: { ...(this.local.read().last || {}), [trig]: m.id } });
    return m;
  }

  // {{platzhalter}} füllen. Fehlt ein Wert, fällt der ganze Spruch weg, statt Unsinn zu zeigen.
  fill(text) {
    let ok = true;
    const out = text.replace(/\{\{\s*([\w-]+)\s*\}\}/g, (_, k) => (k in this.vars ? this.vars[k] : ((ok = false), '')));
    return ok ? out : null;
  }

  speak(msg, ctx = {}) {
    const actions = (msg.actions || [])
      .map((a) => ({ ...a, href: a.href || this.links[a.to] }))
      .filter((a) => a.href || a.do);
    this.showing = ctx.trigger || 'api';
    this.session.write({ spoke: Date.now() });
    this.r.say({ text: this.fill(msg.text) ?? msg.text, pose: msg.pose || 'talk', actions, el: ctx.el,
      // Screenreader nur ansprechen, wenn jemand den Hund selbst gerufen hat. Sonst redet er beim Vorlesen dazwischen.
      announce: ['poke', 'dismiss', 'api'].includes(ctx.trigger) });
    this.emit('say', { trigger: ctx.trigger, id: msg.id, text: msg.text, pose: msg.pose });
  }

  // Nach jeder Blase: liegt er eigentlich gerade? Dann wieder hinlegen.
  settle() { if (!this.muted && (this.quiet || !this.awake)) this.r.setPose('sleep'); }

  // ---------- Reaktionen des Menschen ----------
  poke() {
    // Klick auf den Hund ist ausdrücklich erwünscht: kein Limit, immer mit Menü
    if (this.muted) this.unmute();
    this.pokes++;
    const m = this.hint?.msg || this.pick('poke') || { text: 'Wuff.', pose: 'talk' };
    if (this.hint) {
      this.session.write({ seen: [...(this.session.read().seen || []), this.hint.trigger] });
      this.hint = null; this.r.setHint(false);
    }
    // Knöpfe des Spruchs zuerst, dann das Studio-Menü, nichts doppelt
    const own = m.actions || [], rest = this.menu.filter((x) => !own.some((o) => o.to ? o.to === x.to : o.href === x.href));
    this.speak({ ...m, actions: [...own, ...rest, { label: 'Ruhe bitte', do: 'mute' }] }, { trigger: 'poke' });
  }

  closed() {
    const trig = this.showing;
    this.showing = null;
    this.pending = null;
    this.r.hush();
    this.settle();
    this.emit('close', { trigger: trig });
    if (!trig || trig === 'poke' || trig === 'dismiss' || trig === 'api') return;
    const closes = (this.session.read().closes || 0) + 1;
    this.session.write({ closes });
    this.session.write({ gapUntil: Date.now() + this.rules.gapAfterClose });
    if (closes >= this.rules.closesUntilQuiet && !this.quiet) {
      this.session.write({ quiet: 1 });
      const m = this.pick('dismiss');
      if (m) this.speak(m, { trigger: 'dismiss' });
    }
  }

  act(a) {
    this.emit('action', a);
    if (a.do === 'mute') return this.mute();
    this.showing = null;
    this.r.hush();
    if (a.href) {
      const target = a.href.startsWith('#') && document.querySelector(a.href);
      if (target) {
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
        history.replaceState(null, '', a.href);
      } else location.href = a.href;
    }
  }

  mute() {
    this.local.write({ mutedUntil: Date.now() + this.rules.muteDays * 864e5 });
    this.showing = null; this.pending = null; this.hint = null;
    this.r.setHint(false); this.r.hush(); this.r.setMuted(true);
    this.emit('mute');
  }
  unmute() {
    this.local.write({ mutedUntil: 0 });
    this.session.write({ quiet: 0, closes: 0 });
    this.r.setMuted(false);
    this.emit('unmute');
  }
  forget() { this.session.clear(); this.local.clear(); this.pokes = 0; this.leftHero = false; this.hint = null; this.r.setHint(false); this.showing = null; this.r.hush(); this.r.setMuted(false); }
}
