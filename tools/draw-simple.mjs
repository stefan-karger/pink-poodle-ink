// Zeichnet die simplen Vektor-Pudel. Eine Puppe, drei Formensprachen, je zwei Farbfassungen.
// Ergebnis: assets/vector/<stil>/<pose>.svg, daraus macht build-skins.mjs die Sprite-Sheets.
import { mkdirSync, writeFileSync } from 'node:fs';
const PINK = '#ff4f9a', INK = '#17120f', CREAM = '#f7ecd4', YEL = '#ffc913';
const f = (n) => +n.toFixed(1);

// Lockenform: geschlossener Ring aus Bögen
function cloud(cx, cy, rx, ry, n, rot = 0, bulge = 1.12) {
  const pt = (i) => { const a = (i / n) * 2 * Math.PI + rot; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
  let d = `M${pt(0).map(f)}`;
  for (let i = 1; i <= n; i++) { const [x, y] = pt(i), [u, v] = pt(i - 1), r = Math.hypot(x - u, y - v) / 2 * bulge; d += `A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y)}`; }
  return d + 'Z';
}
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;

const POSES = {
  idle: { gaze: [-.55, .05] }, glance: { gaze: [.6, .02], rot: -2 }, blink: { closed: 1 }, talk: { gaze: [-.55, .05], open: 9 },
  judge: { gaze: [.62, -.12], lid: .42, rot: -3 },
  happy: { gaze: [-.45, -.1], open: 12, tongue: 1, rot: 5, tail: 14 },
  wave: { gaze: [-.55, 0], arm: 'M108 192L72 204L50 176', open: 7, tail: 10 },
  think: { gaze: [-.3, -.6], rot: 7, arm: 'M108 194L84 206L82 156' },
  point: { gaze: [-.65, .1], arm: 'M108 192L74 200L36 184' },
  tattoo: { gaze: [-.5, .55], rot: -3, arm: 'M108 192L84 212L56 208', machine: 1 },
  sleep: { closed: 1, rot: -11, drop: 9, z: 1 },
  alert: { gaze: [-.35, 0], big: 1.22, open: 6, ears: 1, drop: -5 },
  raincoat: { gaze: [.6, -.35], lid: .3, rot: -3, coat: 1 },
};

function draw(st, o) {
  const { F, S, lw, H = F, round, rim, eyeW = '#fff', tailH = H } = st;
  const out = [];
  const A = (d, fill, stroke = S, w = lw) => out.push(`<path d="${d}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''}/>`);
  // mehrere Formen zu einer verschmelzen: erst alle Konturen, dann alle Füllungen
  const fuse = (ds, fill) => { ds.forEach((d) => A(d, fill, S, lw * 2)); ds.forEach((d) => A(d, fill, null)); };
  // Gliedmaßen als dicke Linie mit Kontur
  const limb = (d, w = 15, c = F) => { for (const [k, q] of [[S, w + lw * 2], [c, w]]) out.push(`<path d="${d}" fill="none" stroke="${k}" stroke-width="${q}" stroke-linejoin="round" stroke-linecap="round"/>`); };
  const line = (d, c = S, w = lw) => out.push(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`);
  const puff = (cx, cy, rx, ry, n, rot) => round ? oval(cx, cy, rx * 1.04, ry * 1.04) : cloud(cx, cy, rx, ry, n, rot);

  // Rute
  out.push(`<g transform="rotate(${o.tail || 0} 172 288)">`);
  limb('M166 288C196 284 204 262 202 240', 9);
  fuse([puff(203, 222, 14, 17, 8, .3)], tailH);
  out.push('</g>');
  // hinteres Vorderbein, Körper, Keule
  const far = 'M99 196L95 297L85 300', near = 'M116 196L114 299L103 302';
  limb(far, 13);
  const torso = 'M106 98C102 142 90 160 88 192C87 216 96 238 108 250L150 300C178 300 184 262 170 226C158 196 141 172 137 98Z';
  fuse([torso, oval(154, 268, 29, 36)], F);
  if (!o.coat) line('M131 262C131 242 146 232 160 236', S);
  limb('M160 301L128 302', 13);
  if (o.arm) { /* gehobene Pfote kommt vor den Kopf */ } else limb(near, 14);
  if (o.coat) {
    A('M100 128C88 160 78 184 74 218C96 236 150 240 184 226C176 186 154 160 146 124Z', YEL);
    A('M99 128C101 142 140 144 146 126L152 140C146 158 104 160 94 144Z', YEL);
    line('M112 157C108 180 106 204 107 226');
    for (const y of [168, 192, 215]) out.push(`<circle cx="${f(100 - (y - 168) * .06)}" cy="${y}" r="3.4" fill="${S}"/>`);
  }
  if (o.arm && !['M108 194L84 206L82 156'].includes(o.arm)) limb(o.arm, 14);

  // Kopf
  out.push(`<g transform="translate(0 ${o.drop || 0}) rotate(${o.rot || 0} 120 118)">`);
  const er = o.ears ? 1 : 0;
  out.push(`<g transform="rotate(${er * 24} 90 62)">`); fuse([puff(84, 74, 12, 20, 8, .2)], H); out.push('</g>');
  const open = o.open || 0;
  if (open) { // Unterkiefer
    out.push(`<g transform="rotate(${-open} 92 118)">`); fuse(['M98 104L62 128C54 134 58 143 68 141L104 126Z'], F); out.push('</g>');
    A(`M94 116L58 129L${f(62 + open * .4)} ${f(134 + open * .9)}L98 124Z`, '#6d1530', null);
    if (o.tongue) A('M66 129C58 140 52 152 56 160C61 168 73 164 74 154C75 146 78 138 84 130Z', st.tongue || '#ff8fb4');
  }
  // Schädel und lange schmale Schnauze
  fuse([oval(107, 91, 35, 29), 'M80 88C72 100 56 108 46 117C38 125 43 136 54 136C74 136 104 124 122 108Z'], F);
  if (!open) line('M56 136C70 135 84 130 93 121C96 118 98 114 98 110', S);
  A('M37 117C36 109 46 105 53 109C58 113 55 121 48 124C42 126 38 123 37 117Z', st.nose || INK, S, lw * .8);
  // Ohr und Schopf, Locken jeweils im selben Teil
  const curls = (loops, arcs) => { if (st.loops) loops.forEach((d) => line(d)); else if (!round) arcs.filter((d) => !(st.clip && d.startsWith('M106'))).forEach((d) => line(d, S, lw * .8)); };
  out.push(`<g transform="rotate(${er * -13} 146 70)">`);
  fuse([round ? oval(153, 106, 18, 42) : cloud(153, 104, 20, 41, 12, .1)], H);
  curls(['M147 90c0-8 11-8 12-1c0 6-8 6-8 1', 'M150 112c0-8 11-8 12-1c0 6-8 6-8 1', 'M144 132c0-8 11-8 12-1c0 6-8 6-8 1'], ['M145 88c4-6 12-5 14 2', 'M147 109c4-5 11-4 13 2', 'M144 129c4-4 10-3 12 2']);
  out.push('</g>');
  fuse(round ? [oval(118, 32, 43, 35), oval(142, 58, 20, 20)] : [cloud(117, 32, 45, 32, 12, .15), cloud(143, 58, 17, 17, 8, 0)], H);
  curls(['M86 36c-2-10 12-13 14-4c1 7-8 8-9 2', 'M110 20c-1-10 13-12 15-3c1 7-9 8-9 1', 'M112 49c0-9 13-10 14-2c0 6-8 7-9 1', 'M136 38c0-9 13-10 14-2c0 6-8 7-9 1'], ['M88 34c3-8 13-9 17-2', 'M112 17c5-7 14-5 16 3', 'M106 46c5-7 14-5 16 2', 'M134 37c4-7 13-6 15 2']);
  // Augen: immer zur Seite
  const k = o.big || 1;
  for (const [ex, ey, r] of [[86, 91, 7.4], [108, 90, 9]]) {
    if (o.closed) { line(`M${ex - r} ${ey}Q${ex} ${ey + r * .95} ${ex + r} ${ey}`, st.lash || S, lw * 1.1); continue; }
    const R = r * k, [gx, gy] = o.gaze, id = `c${ex}`;
    out.push(`<clipPath id="${id}"><ellipse cx="${ex}" cy="${ey}" rx="${f(R)}" ry="${f(R * 1.15)}"/></clipPath><ellipse cx="${ex}" cy="${ey}" rx="${f(R)}" ry="${f(R * 1.15)}" fill="${eyeW}" stroke="${st.eyeS || S}" stroke-width="${lw * .8}"/>`);
    out.push(`<g clip-path="url(#${id})"><circle cx="${f(ex + gx * R)}" cy="${f(ey + gy * R)}" r="${f(r * .62)}" fill="${INK}"/><circle cx="${f(ex + gx * R - 1.6)}" cy="${f(ey + gy * R - 2)}" r="1.5" fill="#fff"/>`);
    if (o.lid) out.push(`<path d="M${ex - 14} ${ey - 14}h28v${f(14 - R * 1.15 + R * 2.3 * o.lid + 1)}l-28 ${-2}Z" fill="${F}" stroke="${st.lash || S}" stroke-width="${lw * .8}"/>`);
    out.push('</g>');
  }
  // Brauen: eine hoch, frech statt traurig
  if (!o.closed) { line(o.lid ? 'M77 79L93 81' : 'M78 78Q84 73 92 77', st.brow || S, lw * 1.15); line('M100 75Q110 65 121 73', st.brow || S, lw * 1.15); }
  if (st.clip) { out.push(`<g transform="rotate(-16 100 58) translate(2 -4)"><path d="M84 58h30" stroke="${S}" stroke-width="13" stroke-linecap="round"/><path d="M84 58h30" stroke="${PINK}" stroke-width="7.5" stroke-linecap="round"/><circle cx="82" cy="58" r="8" fill="${PINK}" stroke="${S}" stroke-width="3"/></g>`); }
  out.push('</g>');

  if (o.arm === 'M108 194L84 206L82 156') limb(o.arm, 14);
  if (o.machine) {
    const metal = '#c9ced6', frame = F === PINK ? INK : PINK;
    limb('M20 252L34 230', 2.6, metal); limb('M34 230L46 211', 10, metal);
    limb('M46 208L30 170L62 157L72 186', 5.5, frame);
    limb('M50 198L43 180', 9, '#8d95a3'); limb('M64 192L57 174', 9, '#8d95a3');
    limb('M108 192L84 212L56 208', 14);
  }
  if (o.arm?.includes('50 176')) { for (const d of ['M34 168Q28 160 32 152', 'M24 178Q14 172 14 162']) { line(d, CREAM, 8); line(d, INK, 3.6); } }
  if (o.z) for (const [x, y, s] of [[34, 78, 9], [16, 52, 13]]) { const d = `M${x} ${y}h${s}l${-s} ${s}h${s}`; line(d, CREAM, 8); line(d, INK, 3.6); }
  const body = out.join('');
  // heller Außenrand für dunkle Seitenbereiche: dieselben Formen dicker darunter
  const under = rim ? `<g style="paint-order:stroke">${body.replace(/<clipPath.*?<\/clipPath>/g, '').replace(/ clip-path="[^"]*"/g, '').replace(/fill="(?!none)[^"]*"/g, `fill="${rim}"`).replace(/stroke="[^"]*"/g, `stroke="${rim}"`).replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${f(+w + 6)}"`)}</g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -20 240 332">${under}${body}</svg>`;
}

const STYLES = {
  // Wolke: flache Lockenwolken
  'wolke-akzent': { F: INK, S: CREAM, lw: 2.6, H: INK, clip: 1, eyeS: INK, nose: '#000' },
  'wolke-pink': { F: PINK, S: INK, lw: 3.4, rim: CREAM },
  // Strich: Comic-Linie, nur die Haare sind farbig
  'strich-akzent': { F: '#fffaf0', H: PINK, S: INK, lw: 3.6, loops: 1, rim: CREAM },
  'strich-schwarz': { F: INK, H: PINK, S: CREAM, lw: 2.6, loops: 1, nose: '#000', eyeS: INK },
  // Form: nur Kreise und Kapseln
  'form-akzent': { F: INK, H: PINK, tailH: PINK, S: CREAM, lw: 2.8, round: 1, eyeS: INK, nose: '#000' },
  'form-pink': { F: PINK, H: '#e23384', S: CREAM, lw: 2.8, round: 1, brow: INK, lash: INK, eyeS: INK },
};
for (const [id, st] of Object.entries(STYLES)) {
  mkdirSync(`assets/vector/${id}`, { recursive: true });
  for (const [p, o] of Object.entries(POSES)) writeFileSync(`assets/vector/${id}/${p}.svg`, draw(st, o));
}
console.log(Object.keys(STYLES).length, 'Stile,', Object.keys(POSES).length, 'Posen');
