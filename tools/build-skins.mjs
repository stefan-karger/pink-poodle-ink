// Rohbilder -> freigestellte Posen (assets/processed) -> Sprite-Sheets (dist/skins) + src/skins.gen.js
// Reihenfolge je Pose: echtes generiertes Bild, sonst aus dem Master abgeleitet (Rig).
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ORDER = ['idle', 'glance', 'blink', 'talk', 'judge', 'happy', 'wave', 'think', 'point', 'tattoo', 'sleep', 'alert', 'raincoat'];
const CELL = 380, COLS = 4; // CELL = Höhe in px, also scharf bis 190 px auf Retina
const only = process.argv.slice(2);
const data = async (f) => 'data:image/png;base64,' + (await readFile(f)).toString('base64');
const buf = (u) => Buffer.from(u.slice(u.indexOf(',') + 1), 'base64');

const browser = await chromium.launch({ channel: 'chrome' });
async function page() {
  const p = await browser.newPage();
  p.on('pageerror', (e) => console.error('Rig:', e.message));
  await p.goto('file:///' + path.resolve('tools/rig.html').replaceAll('\\', '/'));
  return p;
}

// Bearbeitete Grundfiguren: Office 97 in ganz schwarz, ohne und mit Halsband. Das Original bleibt in assets/raw.
async function masters() {
  const p = await page(), m = await p.evaluate((s) => prepOffice97(s), await data('assets/raw/generated/office97/idle.png'));
  await p.close();
  await Promise.all(['office97', 'office97-halsband'].map((d) => mkdir('assets/masters/' + d, { recursive: true })));
  await Promise.all([['office97/idle', m.idle], ['office97/body', m.body], ['office97/idle-green', m.green], ['office97-halsband/idle', m.halsband]].map(([f, u]) => writeFile(`assets/masters/${f}.png`, buf(u))));
}
// Ordner für echte generierte Posen. Die neue Office-Figur hat einen eigenen, damit nichts mit der braunen Fassung vermischt wird.
const RAW = { office97: 'office97-v2', 'office97-seitenblick': 'office97-seitenblick', 'office97-halsband': 'office97-halsband-v2' };

async function drawn(id) {
  const p = await page(), dir = `assets/raw/generated/${RAW[id] || id}`, poses = {}, from = {}, own = `assets/masters/${id === 'office97-seitenblick' ? 'office97' : id}`;
  const master = existsSync(own + '/idle.png') ? own : dir, body = existsSync(own + '/body.png') ? await data(own + '/body.png') : null;
  for (const [k, v] of Object.entries(await p.evaluate(([i, s, b]) => rig(i, s, b), [id, await data(`${master}/idle.png`), body]))) { poses[k] = buf(v); from[k] = k !== 'idle' ? 'rig' : master === own ? 'bearbeitet' : 'generiert'; }
  for (const k of ORDER) if (k !== 'idle' && existsSync(`${dir}/${k}.png`)) { poses[k] = buf(await p.evaluate((s) => keyOnly(s), await data(`${dir}/${k}.png`))); from[k] = 'generiert'; }
  await p.close();
  return { poses, from };
}
// Simple Stile: fertig gezeichnete SVGs, eins je Pose
async function vectors(id) {
  const poses = {}, from = {};
  await Promise.all(ORDER.map(async (n) => {
    const f = `assets/vector/${id}/${n}.svg`;
    if (existsSync(f)) { poses[n] = await sharp(f, { density: 300 }).resize({ height: 1024 }).png().toBuffer(); from[n] = 'vektor'; }
  }));
  return { poses, from };
}
async function photos() {
  const p = await page(), poses = {}, from = {};
  for (const [k, f] of Object.entries(await p.evaluate(() => Object.fromEntries(Object.entries(PHOTO).map(([a, b]) => [a, b.f]))))) {
    poses[k] = buf(await p.evaluate(([a, s]) => photo(a, s), [k, await data(`assets/processed/photo-cutouts/${f}`)])); from[k] = 'foto';
  }
  await p.close();
  return { poses, from };
}

async function pack(id, { poses, from }) {
  const dir = `assets/processed/${id}`;
  await mkdir(dir, { recursive: true });
  const names = ORDER.filter((n) => poses[n]);
  await Promise.all(names.map((n) => writeFile(`${dir}/${n}.png`, poses[n])));
  if (RAW[id]) { // nur im Sheet, die Einzelbilder bleiben ohne Rand
    const p = await page();
    for (const n of names) poses[n] = buf(await p.evaluate((s) => rim(s), 'data:image/png;base64,' + poses[n].toString('base64')));
    await p.close();
  }
  // Alle Posen mit demselben Ausschnitt: sonst springt die Figur beim Posenwechsel
  const boxes = await Promise.all(names.map(async (n) => {
    const { data: d, info: { width: w, height: h } } = await sharp(poses[n]).extractChannel(3).raw().toBuffer({ resolveWithObject: true });
    let a = w, b = h, c = 0, e = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[y * w + x] > 24) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > e) e = y; }
    return [a, b, c, e];
  }));
  const x0 = Math.min(...boxes.map((b) => b[0])), y0 = Math.min(...boxes.map((b) => b[1])), x1 = Math.max(...boxes.map((b) => b[2])), y1 = Math.max(...boxes.map((b) => b[3]));
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1, W = Math.ceil(bw / bh * (CELL - 4)) + 4;
  const cells = await Promise.all(names.map(async (n, i) => {
    const input = await sharp(poses[n]).extract({ left: x0, top: y0, width: bw, height: bh }).resize(W - 4, CELL - 4, { fit: 'fill' }).toBuffer();
    return { input, left: (i % COLS) * W + 2, top: Math.floor(i / COLS) * CELL + 4 };
  }));
  const rows = Math.ceil(names.length / COLS);
  await mkdir('dist/skins', { recursive: true });
  const info = await sharp({ create: { width: COLS * W, height: rows * CELL, channels: 4, background: '#0000' } }).composite(cells).webp({ quality: 86, alphaQuality: 92, effort: 5 }).toFile(`dist/skins/${id}.webp`);
  console.log(id.padEnd(10), names.length, 'Posen', Math.round(info.size / 1024) + ' KB', JSON.stringify(from));
  return { sheet: `skins/${id}.webp`, cols: COLS, rows, ratio: +(W / CELL).toFixed(4), poses: Object.fromEntries(names.map((n, i) => [n, i])), from };
}

const SIMPLE = ['fido-spange', 'fido-tuch', 'fido-pink', 'office-flach', 'office-flach-spange', 'office-flach-pink', 'wolke-pink', 'wolke-akzent', 'strich-akzent', 'strich-schwarz', 'form-pink', 'form-akzent', 'neon-pink', 'neon-akzent'].filter((d) => existsSync(`assets/vector/${d}/idle.svg`));
const ids = [...SIMPLE, 'office97-seitenblick', 'office97', 'office97-halsband', 'flash', 'paperclip', 'photo'];
await masters();
const old = existsSync('src/skins.gen.json') ? JSON.parse(await readFile('src/skins.gen.json', 'utf8')) : {};
const built = await Promise.all(ids.map(async (id) => [id, only.length && !only.includes(id) && old[id] ? old[id] : await pack(id, await (id === 'photo' ? photos() : SIMPLE.includes(id) ? vectors(id) : drawn(id)))]));
await browser.close();
const all = Object.fromEntries(built);
await writeFile('src/skins.gen.json', JSON.stringify(all, null, 1));
await writeFile('src/skins.gen.js', '// Erzeugt von tools/build-skins.mjs, nicht von Hand ändern\nexport default ' + JSON.stringify(Object.fromEntries(built.map(([k, { from, ...v }]) => [k, v])), null, 1) + ';\n');
