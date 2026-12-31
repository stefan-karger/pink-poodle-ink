// Bündelt jede Version zu EINER klassischen JS-Datei (läuft auch ohne Modul-Support der Plattform und per file://)
import { build } from 'esbuild';
import { stat, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
const names = ['widget', 'peek', 'clippy', 'all'];
await Promise.all(names.map((n) => build({
  entryPoints: [`src/entries/${n}.js`], outfile: `dist/pink-poodle.${n}.js`, bundle: true, minify: true, format: 'iife', target: 'es2021', charset: 'utf8',
  banner: { js: n === 'clippy' || n === 'all' ? '/* Pink Poodle Ink Studio-Pudel. Enthält clippyjs (MIT, github.com/pi0/clippyjs) */' : '/* Pink Poodle Ink Studio-Pudel */' },
})));
// Posen-Übersicht
const skins = JSON.parse(readFileSync('src/skins.gen.json', 'utf8')), label = { 'office-flach': 'Office-Haltung, flach, ganz schwarz', 'office-flach-spange': 'Office-Haltung, flach, pinke Haarspange', 'office-flach-pink': 'Office-Haltung, flach, ganz pink', 'fido-spange': 'Fido, schwarz mit pinker Haarspange', 'fido-tuch': 'Fido, schwarz mit pinkem Halstuch', 'fido-pink': 'Fido, ganz pink', 'wolke-pink': 'Wolke, ganz pink', 'wolke-akzent': 'Wolke, schwarz mit Haarspange', 'strich-akzent': 'Strich, hell mit pinken Haaren', 'strich-schwarz': 'Strich, schwarz mit pinken Haaren', 'form-pink': 'Form, ganz pink', 'form-akzent': 'Form, schwarz mit pinken Haaren', 'neon-pink': 'Neon, ganz pink', 'neon-akzent': 'Neon, schwarz mit Akzent', 'office97-seitenblick': 'Office 97, schlank mit Seitenblick', flash: 'Flash', paperclip: 'Büroklammer', office97: 'Office 97', 'office97-halsband': 'Office 97 mit Halsband (Backup)', photo: 'Foto' };
const origin = { generiert: 'Nano Banana', vektor: 'gezeichnet', bearbeitet: 'bearbeitete Grundfigur', rig: 'aus Grundfigur gebaut', foto: 'echtes Foto' };
await writeFile('poses.html', `<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Alle Posen · Studio-Pudel</title><link rel="stylesheet" href="demo/demo.css">
<style>main{padding:32px var(--gut) 80px}h2{margin:56px 0 18px;font-size:40px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:22px 12px}figure{margin:0;text-align:center;font-size:15px;line-height:1.3}figure i{display:block;margin:0 auto 8px;background-repeat:no-repeat}small{display:block;color:#5d5048}</style>
<main><p><a href="index.html">Zurück zur Testseite</a></p>${Object.entries(skins).map(([id, s]) => { const h = 190, w = Math.round(h * s.ratio); return `<h2>${label[id]}</h2><div class="g">${Object.entries(s.poses).map(([p, i]) => `<figure><i style="width:${w}px;height:${h}px;background-image:url(dist/${s.sheet});background-size:${s.cols * w}px ${s.rows * h}px;background-position:${-(i % s.cols) * w}px ${-Math.floor(i / s.cols) * h}px"></i>${p}<small>${origin[s.from[p]]}</small></figure>`).join('')}</div>`; }).join('')}</main></html>`);
for (const n of names) { const f = `dist/pink-poodle.${n}.js`; console.log(f, Math.round((await stat(f)).size / 1024) + ' KB,', Math.round(gzipSync(readFileSync(f)).length / 1024) + ' KB gzip'); }
await import('./build-vergleich.mjs');
