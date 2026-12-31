// Vergleichstabelle zum Weitergeben: eine Zeile je Stil, eine Spalte je Pose. Ergebnis: vergleich.html
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
const URL_ = 'https://stefan-karger.github.io/pink-poodle-ink/';
const skins = JSON.parse(readFileSync('src/skins.gen.json', 'utf8'));
const OLD = 'assets/backup/office97-v1-braun-mit-halsband/sheet.webp', m = await sharp(OLD).metadata();
skins.alt = { file: OLD, cols: 4, rows: 3, ratio: (m.width / 4) / (m.height / 3), poses: skins.office97.poses };

const POSES = { idle: 'Ruhig', glance: 'Blick nach rechts', blink: 'Blinzeln', talk: 'Reden', judge: 'Vorwurfsvoll', happy: 'Fröhlich', wave: 'Winken', think: 'Nachdenken', point: 'Zeigen', tattoo: 'Tätowieren', sleep: 'Schlafen', alert: 'Überrascht', raincoat: 'Regenmantel' };
const GROUPS = [
  ['Halbprofil, flach und schmal', [['fido-spange', 'Schwarz, pinke Haarspange'], ['fido-tuch', 'Schwarz, pinkes Halstuch'], ['fido-pink', 'Ganz pink']]],
  ['Office-97-Haltung, flach gezeichnet', [['office-flach', 'Ganz schwarz'], ['office-flach-spange', 'Schwarz, pinke Haarspange'], ['office-flach-pink', 'Ganz pink']]],
  ['Office 97, detailliert', [['office97-seitenblick', 'Schlanker, Blick zur Seite'], ['office97', 'Frontal'], ['office97-halsband', 'Frontal, mit Halsband'], ['alt', 'Erste Fassung, braune Schnauze']]],
  ['Wolke: Comic mit Lockenwolken', [['wolke-akzent', 'Schwarz, pinke Haarspange'], ['wolke-pink', 'Ganz pink']]],
  ['Strich: Comic mit Kringellocken', [['strich-schwarz', 'Schwarz, pinke Haare'], ['strich-akzent', 'Hell, pinke Haare']]],
  ['Form: nur glatte Formen', [['form-akzent', 'Schwarz, pinke Haare'], ['form-pink', 'Ganz pink']]],
  ['Linolschnitt, von Neon', [['neon-akzent', 'Schwarz, pinke Haarspange'], ['neon-pink', 'Ganz pink']]],
  ['Andere Ideen', [['flash', 'Old-School-Tattoo'], ['paperclip', 'Büroklammer'], ['photo', 'Echte Fotos']]],
];
const listed = GROUPS.flatMap(([, r]) => r.map(([id]) => id)), missing = Object.keys(skins).filter((id) => !listed.includes(id));
if (missing.length) throw new Error('Stile fehlen in der Vergleichstabelle: ' + missing);

const keys = Object.keys(POSES);
const cell = (id, name, p) => {
  const s = skins[id], i = s.poses[p];
  if (i === undefined) return '<td class="no"><span aria-label="gibt es nicht">–</span></td>';
  const x = i % s.cols, y = Math.floor(i / s.cols), pct = (a, n) => n > 1 ? +(a / (n - 1) * 100).toFixed(3) : 0;
  return `<td><i role="img" aria-label="${name}: ${POSES[p]}" style="width:calc(var(--h)*${+s.ratio.toFixed(4)});background-image:url(${s.file || `dist/skins/${id}.webp`});background-size:${s.cols * 100}% ${s.rows * 100}%;background-position:${pct(x, s.cols)}% ${pct(y, s.rows)}%"></i></td>`;
};
let n = 0;
const body = GROUPS.map(([g, rows]) => `<tbody><tr class="grp"><th colspan="${keys.length + 1}" scope="rowgroup"><span>${g}</span></th></tr>${rows.map(([id, name]) => {
  n++;
  return `<tr><th scope="row"><b>${n}</b><span>${name}${id === 'alt' ? '' : `<a href="index.html?s=${id}">Ausprobieren</a>`}</span></th>${keys.map((p) => cell(id, `${g}, ${name}`, p)).join('')}</tr>`;
}).join('')}</tbody>`).join('');

writeFileSync('vergleich.html', `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Alle Pudel im Vergleich · Pink Poodle Ink</title><meta name="robots" content="noindex">
<meta name="description" content="${n} Fassungen des Studio-Pudels mit allen Posen nebeneinander.">
<meta property="og:title" content="Alle Pudel im Vergleich"><meta property="og:description" content="${n} Fassungen des Studio-Pudels mit allen Posen nebeneinander.">
<meta property="og:image" content="${URL_}demo/vorschau.png"><meta property="og:url" content="${URL_}vergleich.html"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="demo/demo.css">
<style>
:root{--gut:clamp(14px,2vw,40px);--h:clamp(104px,calc((100vw - 300px)/10.4),190px);--first:190px;--bg:var(--paper);--fg:var(--ink);--line:#17120f2e}
html{scroll-padding:0}
body{background:var(--bg);color:var(--fg);transition:background .2s}
body[data-bg=pink]{--bg:var(--pink)}body[data-bg=schwarz]{--bg:#17120f;--fg:#f7ecd4;--line:#f7ecd43d}
header{padding:36px var(--gut) 24px;display:grid;gap:14px}
h1{font-size:clamp(34px,5vw,60px)}
.ctl{display:flex;flex-wrap:wrap;gap:10px 28px;margin-top:6px}
.ctl fieldset{border:0;padding:0;margin:0;display:flex;align-items:center;gap:10px}
.ctl legend{float:left;padding:0;font-size:16px}
.seg{display:flex;border:2px solid var(--fg);border-radius:8px;overflow:hidden}
.seg label{position:relative;padding:8px 14px;font-size:16px;line-height:1.3;cursor:pointer}
.seg label+label{border-left:2px solid var(--fg)}
.seg input{position:absolute;inset:0;opacity:0;cursor:pointer}
.seg label:has(:checked){background:var(--fg);color:var(--bg);font-weight:700}
.seg label:has(:focus-visible){outline:3px solid var(--teal);outline-offset:-3px}
.wrap{overflow:auto;height:calc(100vh - 20px);height:calc(100dvh - 20px);border-top:2px solid var(--fg)}
table{border-collapse:separate;border-spacing:0;font-size:16px;line-height:1.3;min-width:100%}
thead th{position:sticky;top:0;z-index:2;background:var(--bg);padding:12px 3px;font-size:14px;font-weight:700;border-bottom:2px solid var(--fg);vertical-align:bottom}
thead th:first-child,tr:not(.grp)>th[scope=row]{position:sticky;left:0;background:var(--bg);text-align:left;width:var(--first);min-width:var(--first);max-width:var(--first);padding-left:var(--gut);box-sizing:content-box}
thead th:first-child{z-index:3}
th[scope=row]{z-index:1;font-weight:400;border-bottom:1px solid var(--line);vertical-align:middle}
th[scope=row] b{float:left;font:400 26px/1 Ultra,serif;width:44px}
th[scope=row] span{display:block;margin-left:46px;padding-right:12px}
th[scope=row] a{display:block;width:max-content;margin-top:4px;padding:4px 0;font-size:15px}
.grp th{text-align:left;padding:34px 0 8px var(--gut);font:400 22px/1.2 Ultra,serif;border-bottom:1px solid var(--line)}
.grp span{position:sticky;left:var(--gut)}
td{padding:12px 3px;text-align:center;border-bottom:1px solid var(--line)}
td i{display:block;height:var(--h);margin:auto;background-repeat:no-repeat}
.no{opacity:.55}
footer{padding:32px var(--gut) 56px;display:grid;gap:10px;background:none;color:inherit;border-top:2px solid var(--fg)}
footer ul{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px 28px}
footer li a{display:inline-block;padding:6px 0}
@media(max-width:700px){:root{--first:96px;--gut:14px;--h:104px}header{padding-top:24px}.ctl legend{float:none;display:contents}
th[scope=row] b{float:none;display:block;font-size:22px}th[scope=row] span{margin:4px 0 0;padding-right:8px;font-size:14px}th[scope=row] a{font-size:14px}.grp th{font-size:19px}.grp span{display:inline-block;max-width:calc(100vw - 28px)}thead th{font-size:14px}}
</style></head>
<body data-bg="creme">
<header><h1>Alle Pudel im Vergleich</h1>
<p>${n} Fassungen, ${keys.length} Posen. Jede Zeile hat eine Nummer. „Nummer 4, Winken“ reicht als Rückmeldung.</p>
<div class="ctl"><fieldset><legend>Hintergrund</legend><div class="seg">${['creme', 'pink', 'schwarz'].map((b, i) => `<label><input type="radio" name="bg" value="${b}"${i ? '' : ' checked'}>${b[0].toUpperCase() + b.slice(1)}</label>`).join('')}</div></fieldset></div></header>
<div class="wrap" tabindex="0" role="region" aria-label="Vergleichstabelle, seitlich scrollbar"><table>
<thead><tr><th scope="col">Fassung</th>${keys.map((p) => `<th scope="col">${POSES[p]}</th>`).join('')}</tr></thead>
${body}
</table></div>
<footer><p>Ein Strich heißt: Diese Pose gibt es in dieser Fassung noch nicht.</p>
<p>So verhält er sich auf der Website, dreimal anders gelöst:</p>
<ul><li><a href="index.html?v=widget">Sitzt in der Ecke</a></li><li><a href="index.html?v=peek">Lugt hervor</a></li><li><a href="index.html?v=clippy">Wie das Original-Clippy</a></li></ul></footer>
<script>document.querySelectorAll('input[name=bg]').forEach(function(r){r.addEventListener('change',function(){document.body.dataset.bg=r.value})});var c=document.querySelector('input[name=bg]:checked');if(c)document.body.dataset.bg=c.value</script>
</body></html>
`);

// Vorschaubild für Messenger
const V = 'assets/vector/', P = 'assets/processed/';
const pick = [V + 'fido-spange/idle.svg', P + 'office97-seitenblick/idle.png', V + 'office-flach-spange/idle.svg', P + 'office97/happy.png', V + 'fido-pink/judge.svg'];
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ff8fbf' } }).composite(await Promise.all(pick.map(async (p, i) => {
  const input = await sharp(p, { density: 200 }).trim().resize({ height: 470 }).extend({ left: 150, right: 150, background: '#0000' }).png().toBuffer();
  const w = (await sharp(input).metadata()).width, x = Math.floor((w - 232) / 2);
  return { input: await sharp(input).extract({ left: x, top: 0, width: 232, height: 470 }).png().toBuffer(), left: 20 + i * 232, top: 90 };
}))).png({ palette: true }).toFile('demo/vorschau.png');
console.log('vergleich.html', n, 'Fassungen');
