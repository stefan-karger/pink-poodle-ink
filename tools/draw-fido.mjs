// Fido, flach und Ton in Ton (Wunsch des Inhabers vom 31.12.2026): ohne Konturen, runde Locken,
// schmaler Körper, lange glatte Schnauze, gut sichtbare Augen, Blick zur Seite.
// Ergebnis: assets/vector/fido-*/<pose>.svg
import { mkdirSync, writeFileSync } from 'node:fs';
const PINK = '#ff4f9a', INK = '#17120f', CREAM = '#f7ecd4', YEL = '#ffc913';
const f = (n) => +n.toFixed(1);
function cloud(cx, cy, rx, ry, n, rot = 0, bulge = 1.1) {
  const pt = (i) => { const a = (i / n) * 2 * Math.PI + rot; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
  let d = `M${pt(0).map(f)}`;
  for (let i = 1; i <= n; i++) { const [x, y] = pt(i), [u, v] = pt(i - 1), r = Math.hypot(x - u, y - v) / 2 * bulge; d += `A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y)}`; }
  return d + 'Z';
}
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
const THINK = 'M108 198C92 212 78 208 82 186C83 176 86 168 89 160';

const POSES = {
  idle: { gaze: [-.5, .05] }, glance: { gaze: [.55, .02], rot: 3 }, blink: { closed: 1 }, talk: { gaze: [-.5, .05], open: 7 },
  judge: { gaze: [.58, -.05], lid: .4, rot: -4 },
  happy: { smile: 1, open: 10, tongue: 1, rot: 5, tail: 14 },
  wave: { gaze: [-.5, 0], arm: 'M108 198C88 212 64 206 54 174', open: 6, tail: 10, rot: 3 },
  think: { gaze: [-.35, -.5], rot: 6, arm: THINK },
  point: { gaze: [-.58, .1], arm: 'M108 196C84 206 58 200 36 188' },
  tattoo: { gaze: [-.45, .5], rot: 5, arm: 'M108 198C96 216 76 216 58 208', machine: 1 },
  sleep: { closed: 1, rot: 13, drop: 9, z: 1 },
  alert: { gaze: [-.3, 0], big: 1.2, open: 5, ears: 1, drop: -4 },
  raincoat: { gaze: [.5, -.4], lid: .26, rot: -3, coat: 1 },
};

function draw(c, o) {
  const out = [];
  const A = (d, fill) => out.push(`<path d="${d}" fill="${fill}" stroke="none" stroke-width="0"/>`);
  const L = (d, col, w) => out.push(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`);
  const curls = (ds, w = 2.4) => ds.forEach((d) => L(d, c.hi, w));
  const paw = (x, col) => A(`M${x - 13} 304C${x - 14} 295 ${x - 7} 291 ${x} 291C${x + 7} 291 ${x + 9} 296 ${x + 9} 304Z`, col);

  const arm = (d) => { L(d, c.mid, 13); const [x, y] = d.match(/(-?\d+) (-?\d+)$/).slice(1).map(Number); A(oval(x, y, 7.8, 7.8), c.mid); };

  // Rute: dünn, mit buschigem Ende
  out.push(`<g transform="rotate(${o.tail || 0} 170 286)">`);
  L('M164 292C186 290 194 274 194 256', c.lo, 7); A(cloud(195, 240, 11, 17, 9, .3), c.lo); curls(['M191 236c2-5 8-5 10-1', 'M189 247c2-5 8-5 10-1']);
  out.push('</g>');
  // hinteres Vorderbein
  L('M126 200L126 294', c.lo, 10.5); paw(125, c.lo);
  // Hinterpfote, Rumpf, Keule
  A('M102 122C101 146 90 164 89 190C88 212 96 232 112 246L146 290C174 286 176 252 166 226C156 200 137 172 133 122Z', c.base);
  A('M133 262C133 240 146 230 157 232C174 236 180 262 175 284C172 298 164 304 152 304L140 304C134 292 133 278 133 262Z', c.mid);
  paw(146, c.mid);
  if (!o.coat) curls(['M98 182c3-5 9-5 11 0', 'M112 194c3-5 9-5 11 0', 'M146 250c3-5 9-5 11 0', 'M157 264c3-5 9-5 11 0', 'M144 274c3-5 9-5 11 0', 'M130 180c3-5 9-5 11 0', 'M137 206c3-5 9-5 11 0']);
  if (!o.arm) { L('M106 200L104 294', c.base, 11.5); paw(103, c.base); }
  if (o.arm && o.arm !== THINK) arm(o.arm);
  // Schatten unterm Kopf
  if (!o.coat) A('M102 126C101 141 98 150 95 158C108 168 128 166 137 152C134 143 133 134 133 126Z', c.lo);
  if (o.coat) {
    A('M97 150C89 172 80 190 76 222C98 240 146 242 176 228C170 194 154 168 143 150Z', YEL);
    L('M112 160C108 184 107 208 108 232', '#d79f00', 2.4);
    for (const y of [176, 198, 220]) out.push(`<circle cx="${f(100 - (y - 176) * .06)}" cy="${y}" r="3" fill="${INK}" stroke="none" stroke-width="0"/>`);
    A('M100 128C98 140 97 146 95 150C108 162 130 162 141 150C137 142 134 136 134 126Z', c.lo);
    A('M95 138C104 156 132 158 142 138L150 154C140 174 100 174 87 154Z', CREAM);
    for (const d of ['M94 146L91 158', 'M103 153L100 166', 'M114 156L114 169', 'M126 155L129 167', 'M136 149L142 161']) L(d, INK, 3);
  }
  if (c.scarf && !o.coat) {
    A('M98 146C108 156 127 156 136 146L141 157C132 162 124 165 120 167L109 192C103 184 97 172 93 158Z', PINK);
    L('M96 157C108 166 130 166 139 156', '#c9286f', 2.2);
    for (const [x, y] of [[104, 170], [112, 174], [108, 182]]) out.push(`<circle cx="${x}" cy="${y}" r="1.7" fill="${CREAM}" stroke="none" stroke-width="0"/>`);
  }

  // Kopf
  out.push(`<g transform="translate(0 ${o.drop || 0}) rotate(${o.rot || 0} 114 124)">`);
  const er = o.ears ? 1 : 0;
  out.push(`<g transform="rotate(${er * 20} 90 66)">`); A(cloud(83, 96, 10, 32, 11, .2), c.lo); out.push('</g>');
  A('M112 110L140 100L140 132L122 134Z', c.lo);
  A('M84 78C84 58 136 58 138 80C139 100 130 116 122 128L92 126C86 112 84 96 84 78Z', c.base);
  const op = o.open || 0;
  if (op) { // Unterkiefer
    A(`M91 134C91 ${f(146 + op)} 97 ${f(150 + op)} 104 ${f(150 + op)}C112 ${f(150 + op)} 118 ${f(145 + op)} 118 132Z`, c.base);
    A(`M94 134C94 ${f(143 + op)} 99 ${f(146 + op)} 104 ${f(146 + op)}C110 ${f(146 + op)} 115 ${f(142 + op)} 115 132Z`, '#6d1530');
    if (o.tongue) { A('M98 142C97 156 97 168 104 169C112 169 113 156 112 142Z', c.tongue); L('M105 148L105 160', '#c9286f', 1.8); }
  }
  // lange, glatte Schnauze
  A('M103 76C101 98 85 110 83 126C82 139 91 146 102 146C114 146 121 137 120 123C119 108 114 94 114 76Z', c.mid);
  if (!op) L('M95 133C95 140 105 142 114 134', c.line, 2.4);
  A('M84 121C84 115 90 112 96 113C102 113 105 117 104 122C103 128 97 132 93 131C88 130 84 126 84 121Z', c.nose);
  L('M88 118C90 116 93 115.500 96 116', c.shine, 2);
  // vorderes Ohr
  out.push(`<g transform="rotate(${er * -16} 134 66)">`);
  A(cloud(142, 101, 13, 37, 12, .1), c.ear);
  curls(['M136 84c3-5 9-5 11 0', 'M139 98c3-5 9-5 11 0', 'M135 112c3-5 9-5 11 0', 'M139 125c3-4 8-4 10 0']);
  out.push('</g>');
  // hoher Schopf
  A(cloud(111, 42, 36, 28, 13, .15), c.top); A(cloud(112, 60, 31, 9, 11, .1), c.top);
  curls(['M84 40c3-6 11-6 13 0', 'M102 24c3-6 11-6 13 0', 'M106 42c3-6 11-6 13 0', 'M126 34c3-6 11-6 13 0', 'M94 57c3-6 11-6 13 0', 'M122 54c3-6 11-6 13 0'].filter((d) => !(c.clip && /^M(84 40|106 42|94 57)/.test(d))));

  // Augen: hell und groß genug für 90 px
  const k = o.big || 1;
  for (const [ex, ey, r] of [[93, 83, 7.4], [122, 83, 8.8]]) {
    if (o.closed) { L(`M${ex - r} ${ey}Q${ex} ${ey + r} ${ex + r} ${ey}`, c.lash, 2.8); continue; }
    if (o.smile) { L(`M${ex - r} ${ey + 2}Q${ex} ${ey - r * 1.2} ${ex + r} ${ey + 2}`, c.lash, 2.8); continue; }
    const R = r * k, [gx, gy] = o.gaze, id = `e${ex}`, ry = R * .94, lid = o.lid ?? .14;
    out.push(`<clipPath id="${id}"><ellipse cx="${ex}" cy="${ey}" rx="${f(R)}" ry="${f(ry)}"/></clipPath><g clip-path="url(#${id})">`);
    out.push(`<ellipse cx="${ex}" cy="${ey}" rx="${f(R)}" ry="${f(ry)}" fill="#fffaf0" stroke="none" stroke-width="0"/>`);
    out.push(`<circle cx="${f(ex + gx * R)}" cy="${f(ey + gy * R)}" r="${f(r * .6)}" fill="${INK}" stroke="none" stroke-width="0"/><circle cx="${f(ex + gx * R - 1.4)}" cy="${f(ey + gy * R - 1.7)}" r="1.4" fill="#fff" stroke="none" stroke-width="0"/>`);
    A(`M${ex - 12} ${ey - 14}h24V${f(ey - ry + ry * 2 * lid)}h-24Z`, c.base);
    out.push('</g>');
  }
  if (!o.closed) { L(o.lid ? 'M86 71L99 72' : 'M86 71Q92 66 99 70', c.brow, 2.6); L(o.lid > .3 ? 'M114 70Q123 63 132 69' : 'M114 69Q123 62 132 69', c.brow, 2.6); }
  if (c.clip) { out.push('<g transform="translate(-2 4) rotate(-14 100 44)">'); L('M86 44h28', INK, 10.5); L('M86 44h28', PINK, 7); for (const x of [84, 116]) out.push(`<circle cx="${x}" cy="44" r="6.5" fill="${PINK}" stroke="${INK}" stroke-width="1.8"/>`); out.push('</g>'); }
  out.push('</g>');

  if (o.arm === THINK) arm(o.arm);
  if (o.machine) {
    L('M20 252L34 230', '#c9ced6', 2.6); L('M34 230L46 211', '#c9ced6', 10);
    const fr = c.pink ? INK : PINK;
    L('M46 208L30 170L62 157L72 186', fr, 5.5); L('M50 198L43 180', '#8d95a3', 9); L('M64 192L57 174', '#8d95a3', 9);
    arm(o.arm);
  }
  if (o.arm?.includes('54 174')) for (const d of ['M34 166Q28 158 32 150', 'M24 176Q14 170 14 160']) { L(d, CREAM, 8); L(d, INK, 3.4); }
  if (o.z) for (const [x, y, s] of [[34, 74, 9], [16, 48, 13]]) { const d = `M${x} ${y}h${s}l${-s} ${s}h${s}`; L(d, CREAM, 8); L(d, INK, 3.4); }

  const body = out.join('');
  // heller Rand, nur auf dunklem Grund zu sehen
  const under = body.replace(/<clipPath.*?<\/clipPath>/g, '').replace(/ clip-path="[^"]*"/g, '').replace(/fill="(?!none)[^"]*"/g, `fill="${CREAM}"`)
    .replace(/stroke="[^"]*"/g, `stroke="${CREAM}"`)
    .replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${f(+w + 6)}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -20 240 332"><g stroke-linejoin="round">${under}</g>${body}</svg>`;
}

const BLACK = { base: '#232026', mid: '#2f2b33', lo: '#0f0d11', top: '#2a262e', ear: '#17141a', hi: '#56505e', line: '#8b8494', nose: '#050406', shine: '#77707f', lash: CREAM, brow: '#8b8494', tongue: '#ff7fb0' };
const STYLES = {
  'fido-spange': { ...BLACK, clip: 1 },
  'fido-tuch': { ...BLACK, scarf: 1 },
  'fido-pink': { base: '#ff5fa3', mid: '#ff78b3', lo: '#d42e78', top: '#ff6cab', ear: '#ec3f8b', hi: '#ffb3d3', line: '#8f1650', nose: INK, shine: '#8a7f85', lash: INK, brow: '#8f1650', tongue: '#ffd0e2', pink: 1 },
};
for (const [id, c] of Object.entries(STYLES)) {
  mkdirSync(`assets/vector/${id}`, { recursive: true });
  for (const [p, o] of Object.entries(POSES)) writeFileSync(`assets/vector/${id}/${p}.svg`, draw(c, o));
}
console.log(Object.keys(STYLES).length, 'Fido-Stile,', Object.keys(POSES).length, 'Posen');
