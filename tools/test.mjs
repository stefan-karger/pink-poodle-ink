// Spielt die Versionen in echtem Chrome durch. Fälle laufen parallel, jeder im eigenen Kontext.
import { chromium } from 'playwright-core';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';
const shots = process.env.SHOTS || '.cache/shots';
await mkdir(shots, { recursive: true });
const FILE = 'file:///' + path.resolve('index.html').replaceAll('\\', '/');   // absichtlich file://: muss ohne Server gehen
const browser = await chromium.launch({ channel: 'chrome' });
const res = [];
const ok = (name, cond, info = '') => { res.push(!!cond); console.log(cond ? 'ok  ' : 'FEHL', name, cond ? '' : info); };
async function open(q = '', ctx = {}, init) {
  const c = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...ctx });
  const p = await c.newPage();
  p.errors = [];
  p.on('pageerror', (e) => p.errors.push(e.message));
  p.on('requestfailed', (r) => p.errors.push('Request: ' + r.url()));
  p.on('request', (r) => { if (/^https?:/.test(r.url())) p.errors.push('Fremd-Request: ' + r.url()); });
  await p.addInitScript(() => { window.__log = []; for (const t of ['say', 'silent', 'hint', 'close', 'mute', 'unmute', 'action']) document.addEventListener('poodle:' + t, (e) => window.__log.push([t, e.detail.trigger, e.detail.reason || e.detail.text])); });
  if (init) await p.addInitScript(init);
  await p.goto(FILE + q);
  return p;
}
const log = (p, t) => p.evaluate((t) => window.__log.filter((l) => l[0] === t), t);
const said = (p, trig, timeout = 6000) => p.waitForFunction((t) => window.__log.some((l) => l[0] === 'say' && l[1] === t), trig, { timeout }).then(() => true, () => false);
const jump = (p, id) => p.evaluate((i) => document.getElementById(i).scrollIntoView({ behavior: 'instant' }), id);
const bubble = (p, v) => p.evaluate((v) => {
  const b = document.querySelector('pink-poodle').shadowRoot.querySelector('.bubble'); return b.hidden || b.style.display === 'none' ? '' : b.innerText;
}, v);
// Blase muss komplett im Bild sein
const inView = (p, v) => p.evaluate((v) => {
  const b = document.querySelector('pink-poodle').shadowRoot.querySelector('.bubble');
  const r = b.getBoundingClientRect(); return r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 ? '' : JSON.stringify(r);
}, v);

const cases = {};
for (const v of ['widget', 'peek', 'clippy']) cases[v] = async () => {
  const p = await open(`?v=${v}&s=${{ widget: 'flash', peek: 'photo', clippy: 'office97' }[v]}&t=test`);
  ok(`${v}: begrüßt`, await said(p, 'welcome'));
  await p.waitForTimeout(2200);
  ok(`${v}: Blase sichtbar`, (await bubble(p, v)).length > 5);
  ok(`${v}: Blase im Bild`, !(await inView(p, v)), await inView(p, v));
  await p.screenshot({ path: `${shots}/${v}-1.png` });
  await p.evaluate(() => PinkPoodle.forget());
  await jump(p, 'preise');
  ok(`${v}: reagiert auf Preise`, await said(p, 'section:prices'));
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${shots}/${v}-2.png` });
  ok(`${v}: Blase bei Preisen im Bild`, !(await inView(p, v)), await inView(p, v));
  await p.keyboard.press('Escape');
  ok(`${v}: Escape schließt`, (await bubble(p, v)) === '' && (await log(p, 'close')).length === 1);
  await p.evaluate(() => PinkPoodle.poke());
  await p.waitForTimeout(500);
  await p.getByRole('button', { name: 'Ruhe bitte' }).click();
  ok(`${v}: Ruhe bitte wirkt`, (await log(p, 'mute')).length === 1 && await p.evaluate(() => !PinkPoodle.trigger('idle')));
  await p.evaluate(() => PinkPoodle.destroy());
  ok(`${v}: räumt restlos auf`, await p.evaluate(() => !document.querySelector('pink-poodle')));
  ok(`${v}: keine Fehler`, !p.errors.length, p.errors.join(' | '));
};
cases.regeln = async () => {
  const p = await open('?v=widget&s=flash&t=echt');
  await jump(p, 'preise');
  await p.waitForTimeout(6500);
  ok('echt: nur eine Meldung trotz Scrollen', (await log(p, 'say')).length === 1, JSON.stringify(await log(p, 'say')));
  ok('echt: Pause wird begründet', (await log(p, 'silent')).length >= 1);
  await jump(p, 'termin');
  await p.locator('input[name=name]').focus();
  ok('echt: stört beim Tippen nicht', await p.evaluate(() => !PinkPoodle.trigger('idle')));
};
cases.wegklicken = async () => {
  const p = await open('?v=widget&s=flash&t=echt', {}, () => { });
  await p.evaluate(() => { PinkPoodle.destroy(); PinkPoodle.forget(); PinkPoodle.init({ rules: { minGap: 0, gapAfterClose: 0, greetDelay: 99999, sectionDwell: 99999 } }); });
  for (const t of ['welcome', 'tab-return']) { await p.evaluate((t) => PinkPoodle.trigger(t), t); await p.waitForTimeout(100); await p.getByRole('button', { name: 'Sprechblase schließen' }).click(); }
  ok('2x weggeklickt: verabschiedet sich', await said(p, 'dismiss', 1000));
  ok('danach still', await p.evaluate(() => !PinkPoodle.trigger('idle')));
  await p.reload();
  ok('still auch nach Neuladen', await p.evaluate(() => !PinkPoodle.trigger('idle')));
};
cases.handy = async () => {
  const p = await open('?v=widget&s=paperclip&t=test', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await p.waitForFunction(() => window.__log.some((l) => l[0] === 'hint'), null, { timeout: 6000 }).catch(() => {});
  ok('Handy: nur Punkt, keine Blase', (await log(p, 'hint')).length === 1 && (await bubble(p, 'widget')) === '');
  await p.screenshot({ path: `${shots}/handy-1.png` });
  await p.getByRole('button', { name: /Studio-Pudel/ }).tap();
  await p.waitForTimeout(500);
  ok('Handy: Antippen öffnet Blase im Bild', (await bubble(p, 'widget')).length > 5 && !(await inView(p, 'widget')), await inView(p, 'widget'));
  await p.screenshot({ path: `${shots}/handy-2.png` });
  ok('Handy: kein Querscrollen', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await p.evaluate(() => document.documentElement.scrollWidth));
};
cases.blockiert = async () => {
  const p = await open('?v=widget&s=flash&t=test', { reducedMotion: 'reduce' }, () => { for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { get() { throw new Error('blockiert'); } }); });
  ok('ohne Speicher, wenig Bewegung: läuft', await said(p, 'welcome') && !p.errors.length, p.errors.join(' | '));
};
cases.einbau = async () => {
  // So wie auf einer fremden Seite: feindliches CSS, nur ein Script-Tag, Skript am Seitenende
  const c = await browser.newContext(), p = await c.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///' + path.resolve('examples/minimal.html').replaceAll('\\', '/'));
  await p.waitForTimeout(800);
  const box = await p.evaluate(() => { const s = document.querySelector('pink-poodle').shadowRoot.querySelector('.sprite'); return [s.offsetWidth, s.offsetHeight, getComputedStyle(s).backgroundImage.includes('skins/')]; });
  ok('ein Script-Tag genügt, fremdes CSS stört nicht', box[1] === 190 && box[2] && !errs.length, JSON.stringify([box, errs]));
};
cases.konzil = async () => {
  const quick = { minGap: 0, gapAfterClose: 0, greetDelay: 99999, sectionDwell: 150, maxPerSession: 99 };
  const fresh = (p, cfg) => p.evaluate((c) => { PinkPoodle.destroy(); PinkPoodle.forget(); scrollTo(0, 0); PinkPoodle.init(c); }, cfg);
  await Promise.all([
    async () => { // lange Bereiche
      const p = await open('?t=echt'); await p.evaluate(() => { document.getElementById('galerie').style.minHeight = '9000px'; });
      await fresh(p, { rules: quick, triggers: { '#galerie': 'section:gallery' } });
      await p.evaluate(() => scrollTo(0, document.getElementById('galerie').offsetTop + 4000));
      ok('sehr langer Bereich löst aus', await said(p, 'section:gallery', 2000));
    },
    async () => { // Unterseiten
      const p = await open('?t=echt'); await fresh(p, { rules: { greetDelay: 200 }, pages: { [await p.evaluate(() => location.pathname)]: 'section:prices' } });
      ok('Unterseite: passender Spruch statt Begrüßung', await said(p, 'section:prices', 2000) && !(await log(p, 'say')).some((l) => l[1] === 'welcome'));
      await p.reload(); await p.waitForTimeout(300);
      ok('Pause gilt über Seitenwechsel', await p.evaluate(() => { const r = !PinkPoodle.trigger('tab-return'); return r && window.__log.some((l) => l[2] === 'Pause'); }));
    },
    async () => { // Tastatur in peek
      const p = await open('?v=peek&t=echt');
      const act = () => p.evaluate(() => document.querySelector('pink-poodle').shadowRoot.activeElement?.className || '');
      for (let i = 0; i < 60 && (await act()) !== 'tab'; i++) await p.keyboard.press('Shift+Tab');
      await p.keyboard.press('Enter'); await p.waitForTimeout(200);
      const inBubble = await act(); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
      ok('peek: Tastaturfokus in die Blase und zurück', inBubble === 'x' && (await act()) === 'tab', inBubble + '/' + await act());
    },
    async () => { // Handy verbraucht nichts ungelesen
      const p = await open('?t=echt', { viewport: { width: 375, height: 667 }, hasTouch: true, isMobile: true }); await fresh(p, { rules: quick });
      const want = [];
      for (const [id, trig] of [['preise', 'section:prices'], ['faq', 'section:faq'], ['preise', 'section:prices']]) {
        await jump(p, id); want.push(trig);
        const n = want.filter((t) => t === trig).length;
        await p.waitForFunction(([t, n]) => window.__log.filter((l) => l[0] === 'hint' && l[1] === t).length >= n, [trig, n], { timeout: 4000 }).catch(() => {});
      }
      ok('Handy: Hinweis kommt beim Zurückscrollen wieder', (await log(p, 'hint')).filter((l) => l[1] === 'section:prices').length === 2, JSON.stringify(await log(p, 'hint')));
    },
    async () => { // Blase auf schmalem Schirm
      const p = await open('?v=peek&s=photo&t=echt', { viewport: { width: 375, height: 667 } }); const bad = [];
      for (let i = 0; i < 4; i++) { await p.evaluate(() => PinkPoodle.poke()); await p.waitForTimeout(350); const r = await inView(p, 'peek'); if (r) bad.push(r); }
      ok('peek: Blase auf 375 px immer im Bild', !bad.length, bad[0]);
    },
    async () => { // Phantom-Timer
      const p = await open('?t=echt'); await p.evaluate(() => { window.__hush = 0; document.addEventListener('poodle:hush', () => window.__hush++); });
      await p.evaluate(() => PinkPoodle.say('Kurz.', { pose: 'judge' })); await p.waitForTimeout(400);
      await p.getByRole('button', { name: 'Sprechblase schließen' }).click(); await p.waitForTimeout(4500);
      ok('kein Phantom-Timer nach dem Schließen', await p.evaluate(() => window.__hush === 0));
    },
    async () => { // Formular
      const p = await open('?t=echt'); await fresh(p, { rules: { ...quick, minGap: 35000 } });
      await jump(p, 'termin'); await said(p, 'section:booking', 2000); await p.locator('input[name=name]').focus();
      ok('Formular: Buchungsblase weicht dem Formular-Spruch', await said(p, 'form:start', 1500));
    },
    async () => { // clippy: stumm = Schlafpose, wenig Bewegung = still
      const pos = (p) => p.evaluate(() => { const e = document.querySelector('pink-poodle').shadowRoot.querySelector('[role=button]'); return e.style.backgroundPosition + '@' + e.style.left + e.style.top; });
      const p = await open('?v=clippy&s=flash&t=echt'); await p.waitForTimeout(1500); await p.evaluate(() => PinkPoodle.poke()); await p.waitForTimeout(300);
      const awake = (await pos(p)).split('@')[0];
      await p.evaluate(() => PinkPoodle.mute()); const a = await pos(p); await p.waitForTimeout(1500);
      ok('clippy: stumm schläft er sofort und bewegungslos', a === await pos(p) && !a.startsWith('0px 0px') , awake + ' ' + a + ' ' + await pos(p));
      const q = await open('?v=clippy&s=flash&t=echt', { reducedMotion: 'reduce' }); await q.waitForTimeout(500); const seen = new Set(); for (let i = 0; i < 12; i++) { seen.add(await pos(q)); await q.waitForTimeout(250); }
      ok('clippy: wenig Bewegung heißt Standbild', seen.size === 1, [...seen].join(' '));
    },
    async () => { // fremdes CSS + strenge CSP, für alle drei Versionen
      const { createServer } = await import('node:http'), { readFile } = await import('node:fs/promises');
      const srv = createServer(async (r, s) => {
        const u = new URL(r.url, 'http://x').pathname;
        if (u.startsWith('/dist/')) return s.writeHead(200, { 'content-type': u.endsWith('.js') ? 'text/javascript' : 'image/webp' }).end(await readFile('.' + u));
        if (u === '/evil.css') return s.writeHead(200, { 'content-type': 'text/css' }).end('div,button,p,span{width:20px!important;color:lime!important;transform:rotate(9deg)}');
        s.writeHead(200, { 'content-type': 'text/html', 'content-security-policy': "default-src 'self'; img-src 'self' data:" }).end('<!doctype html><link rel=stylesheet href=/evil.css><h1>Hallo</h1><script src=/dist/pink-poodle.' + u.slice(1) + '.js></script>');
      });
      await new Promise((r) => srv.listen(0, '127.0.0.1', r));
      await Promise.all(['widget', 'peek', 'clippy'].map(async (v) => {
        const c = await browser.newContext({ viewport: { width: 1280, height: 800 } }), p = await c.newPage(), errs = [];
        p.on('console', (m) => m.type() === 'error' && !/favicon/.test(m.text() + m.location().url) && errs.push(m.text())); p.on('pageerror', (e) => errs.push(e.message));
        await p.goto('http://127.0.0.1:' + srv.address().port + '/' + v); await p.waitForTimeout(1400); await p.evaluate(() => PinkPoodle.poke()); await p.waitForTimeout(700);
        const r = await p.evaluate(() => { const b = document.querySelector('pink-poodle').shadowRoot.querySelector('.bubble'), x = b.getBoundingClientRect(); return [Math.round(x.width), Math.round(x.bottom), getComputedStyle(b).color]; });
        ok(v + ': hält strenger CSP und fremdem CSS stand', r[0] > 120 && r[1] <= 800 && r[2] !== 'rgb(0, 255, 0)' && !errs.length, JSON.stringify([r, errs]));
        await c.close();
      }));
      srv.close();
    },
  ].map((f) => f()));
};
cases.bilder = async () => {
  await Promise.all(['paperclip', 'office97', 'photo'].map(async (s) => { const p = await open(`?v=widget&s=${s}&t=test`); await said(p, 'welcome'); await p.waitForTimeout(700); await p.screenshot({ path: `${shots}/skin-${s}.png`, clip: { x: 780, y: 330, width: 500, height: 470 } }); ok(`Stil ${s}: lädt`, !p.errors.length, p.errors.join()); }));
  const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto(FILE.replace('index', 'poses')); await p.screenshot({ path: `${shots}/poses.png`, fullPage: true });
  const q = await open('?v=widget&s=flash&t=echt'); await q.screenshot({ path: `${shots}/seite.png`, fullPage: true });
};
const pick = process.argv.slice(2);
await Promise.all(Object.entries(cases).filter(([n]) => !pick.length || pick.includes(n)).map(([n, f]) => f().catch((e) => ok(n + ': Abbruch', false, e.message.split('\n')[0]))));
await browser.close();
console.log(`${res.filter(Boolean).length}/${res.length} bestanden`);
process.exit(res.every(Boolean) ? 0 : 1);
