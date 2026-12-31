// Office-Fido, flach: Haltung und Umriss der Office-97-Figur (assets/masters/office97/idle.png, gleiches
// 1024er-Raster), Machart flach und Ton in Ton ohne Konturen. Ergebnis: assets/vector/office-flach*/<pose>.svg
import { mkdirSync, writeFileSync } from 'node:fs';
const PINK = '#ff4f9a', INK = '#17120f', CREAM = '#f7ecd4', YEL = '#ffc913', RIM = 18;
const f = (n) => +n.toFixed(1);
function cloud(cx, cy, rx, ry, n, rot = 0, bulge = 1.08) {
  const pt = (i) => { const a = (i / n) * 2 * Math.PI + rot; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
  let d = `M${pt(0).map(f)}`;
  for (let i = 1; i <= n; i++) { const [x, y] = pt(i), [u, v] = pt(i - 1), r = Math.hypot(x - u, y - v) / 2 * bulge; d += `A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y)}`; }
  return d + 'Z';
}
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
// Pfad an der Mittelachse spiegeln (nur absolute M/L/C/Q/Z)
const flip = (d) => { let i = 0; return d.replace(/-?[\d.]+/g, (n) => i++ % 2 ? n : f(1024 - n)); };
const THINK = 'M446 640C372 700 356 560 440 456';

const POSES = {
  idle: { gaze: [-.42, .05] }, glance: { gaze: [.5, .02], rot: 3 }, blink: { closed: 1 }, talk: { gaze: [-.42, .05], open: 20 },
  judge: { gaze: [.5, -.05], lid: .38, rot: -4 },
  happy: { gaze: [-.3, -.1], open: 26, tongue: 1, rot: 5 },
  wave: { gaze: [-.42, 0], open: 18, rot: 4, arm: 'M446 640C350 700 286 620 276 500' },
  think: { gaze: [.3, -.5], rot: 6, arm: THINK },
  point: { gaze: [-.52, .1], rot: -4, arm: 'M446 630C370 668 290 640 212 588' },
  tattoo: { gaze: [-.42, .46], rot: -5, arm: 'M446 640C390 708 330 700 286 664', machine: 1 },
  sleep: { closed: 1, rot: -9, drop: 26, z: 1 },
  alert: { gaze: [-.25, 0], big: 1.18, open: 16, ears: 1, drop: -12 },
  raincoat: { gaze: [.42, -.4], lid: .22, rot: -4, coat: 1 },
};

function draw(c, o) {
  const out = [];
  const A = (d, fill) => out.push(`<path d="${d}" fill="${fill}" stroke="none" stroke-width="0"/>`);
  const L = (d, col, w) => out.push(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`);
  const both = (d, fill) => { A(d, fill); A(flip(d), fill); };
  const arm = (d) => { L(d, c.base, 60); const [x, y] = d.match(/(-?\d+) (-?\d+)$/).slice(1).map(Number); A(oval(x, y, 38, 36), c.mid); };

  // Keulen und Hinterpfoten
  both('M424 690C372 690 344 740 344 796C344 846 362 880 396 892L440 892Z', c.lo);
  both('M336 900C330 872 352 858 384 860C414 862 426 880 424 912L352 914C342 914 338 908 336 900Z', c.lo);
  // Bauch im Schatten, Rumpf
  A(o.arm ? 'M410 640L584 640L580 888L436 888C414 884 402 850 402 800Z' : 'M440 640L584 640L580 888L444 888Z', c.deep);
  A('M436 380C434 450 404 500 398 566C394 620 400 660 410 700C440 716 470 700 488 672C502 690 522 690 536 672C554 700 584 716 614 700C624 660 630 620 626 566C620 500 590 450 588 380Z', c.base);
  // Vorderbeine mit Pfoten
  const leg = 'M404 640C404 740 410 820 412 906L472 906C476 820 488 740 490 660Z', paw = 'M394 942C392 912 410 900 438 900C466 900 482 914 480 942C479 956 470 962 458 962L414 962C402 962 395 956 394 942Z';
  for (const m of o.arm ? [flip] : [(d) => d, flip]) {
    A(m(leg), c.base); A(m(paw), c.mid);
    L(m('M424 942L424 960'), c.lo, 6); L(m('M450 942L450 960'), c.lo, 6);
  }
  if (o.coat) {
    A('M432 440C396 500 366 580 352 690C420 736 604 736 672 690C658 580 628 500 592 440Z', YEL);
    L('M512 500L512 720', '#d79f00', 8);
    for (const y of [560, 622, 684]) A(oval(488, y, 9, 9), INK);
  }
  // Schatten unterm Kopf
  A('M436 380C434 430 424 458 414 484C452 526 572 526 610 484C600 458 590 430 588 380Z', c.lo);
  if (o.coat) {
    A('M424 424C456 474 568 474 600 424L640 478C600 542 424 542 384 478Z', CREAM);
    for (const d of ['M420 444L400 484', 'M446 462L432 508', 'M478 470L472 520']) { L(d, INK, 11); L(flip(d), INK, 11); }
  }
  if (o.arm && o.arm !== THINK) arm(o.arm);

  // Kopf
  out.push(`<g transform="translate(0 ${o.drop || 0}) rotate(${o.rot || 0} 512 400)">`);
  // Hängeohren, unten breiter
  const ear = cloud(0, 0, 47, 104, 13, .1);
  for (const s of [-1, 1]) { out.push(`<g transform="translate(${512 + s * 128} 306) rotate(${s * (-7 - (o.ears ? 22 : 0))})">`); A(ear, c.ear); A(cloud(s * 6, 48, 50, 58, 10, .2), c.ear); out.push('</g>'); }
  // Gesicht
  A('M410 226C410 160 614 160 614 226C616 290 602 340 584 376L440 376C422 340 408 290 410 226Z', c.base);
  const op = o.open || 0;
  if (op) {
    A(`M452 384C454 ${428 + op} 486 ${436 + op} 512 ${436 + op}C538 ${436 + op} 570 ${428 + op} 572 384Z`, c.base);
    A(`M474 392C476 ${416 + op} 494 ${424 + op} 512 ${424 + op}C530 ${424 + op} 548 ${416 + op} 550 392Z`, '#6d1530');
    if (o.tongue) { A('M488 410C486 446 484 492 512 494C540 492 538 446 536 410Z', c.tongue); L('M512 424L512 466', '#c9286f', 5); }
  }
  // Schnauze: schmaler Rücken, runder Bart
  A('M486 226C480 290 436 306 434 358C432 404 470 424 512 424C554 424 592 404 590 358C588 306 544 290 538 226Z', c.mid);
  if (!op) L('M470 388C480 406 502 406 512 392C522 406 544 406 554 388', c.line, 7);
  else L('M512 372L512 394', c.line, 7);
  A('M474 340C474 322 492 318 512 318C532 318 550 322 550 340C550 360 530 376 512 376C494 376 474 360 474 340Z', c.nose);
  L('M492 332Q512 326 526 331', c.shine, 6);
  // Schopf
  A(cloud(512, 154, 120, 74, 16, .1), c.top); A(cloud(512, 192, 116, 30, 15, .1), c.top);

  // Augen
  const k = o.big || 1;
  for (const [ex, ey, r] of [[458, 254, 23], [566, 254, 23]]) {
    const R = r * k, id = `o${ex}`, ry = R * .96, lid = o.lid ?? .1;
    if (o.closed) { L(`M${ex - r} ${ey}Q${ex} ${ey + r} ${ex + r} ${ey}`, c.lash, 8); continue; }
    if (o.smile) { L(`M${ex - r} ${ey + 8}Q${ex} ${ey - r * 1.2} ${ex + r} ${ey + 8}`, c.lash, 8); continue; }
    const px = f(ex + o.gaze[0] * R), py = f(ey + o.gaze[1] * R);
    out.push(`<clipPath id="${id}"><ellipse cx="${ex}" cy="${ey}" rx="${f(R)}" ry="${f(ry)}"/></clipPath><g clip-path="url(#${id})">`);
    A(oval(ex, ey, f(R), f(ry)), '#fffaf0');
    out.push(`<circle cx="${px}" cy="${py}" r="${f(r * .66)}" fill="#8a4a20" stroke="none" stroke-width="0"/><circle cx="${px}" cy="${py}" r="${f(r * .43)}" fill="${INK}" stroke="none" stroke-width="0"/><circle cx="${f(px - 5)}" cy="${f(py - 6)}" r="4.6" fill="#fff" stroke="none" stroke-width="0"/>`);
    A(`M${ex - 40} ${ey - 50}h80V${f(ey - ry + ry * 2 * lid)}h-80Z`, c.base);
    out.push('</g>');
  }
  // Brauen wie im Original: eine flach, eine hoch
  if (!o.closed) { L(o.lid ? 'M430 219L482 223' : 'M430 220Q454 204 482 214', c.brow, 9); L('M542 208Q568 186 594 210', c.brow, 9); }
  if (c.clip) { out.push('<g transform="translate(10 6) rotate(-13 470 146)">'); L('M430 146h80', INK, 32); L('M430 146h80', PINK, 21); for (const x of [424, 516]) { A(oval(x, 146, 23, 23), INK); A(oval(x, 146, 18, 18), PINK); } out.push('</g>'); }
  out.push('</g>');

  if (o.arm === THINK) arm(o.arm);
  if (o.machine) {
    const T = (d) => { let i = 0; return d.replace(/-?[\d.]+/g, (n) => f(i++ % 2 ? 664 + (n - 206) * 2.8 : 290 + (n - 58) * 2.8)); };
    L(T('M20 252L34 230'), '#c9ced6', 8); L(T('M34 230L46 211'), '#c9ced6', 28);
    L(T('M46 208L30 170L62 157L72 186'), c.pink ? INK : PINK, 16); L(T('M50 198L43 180'), '#8d95a3', 26); L(T('M64 192L57 174'), '#8d95a3', 26);
    A(oval(286, 664, 38, 36), c.mid);
  }
  if (o.arm?.endsWith('276 500')) for (const d of ['M226 484Q208 458 220 428', 'M196 508Q168 486 170 452']) { L(d, CREAM, 24); L(d, INK, 10); }
  if (o.z) for (const [x, y, s] of [[270, 210, 28], [212, 130, 40]]) { const d = `M${x} ${y}h${s}l${-s} ${s}h${s}`; L(d, CREAM, 24); L(d, INK, 10); }

  const body = out.join('');
  // heller Rand, nur auf dunklem Grund zu sehen
  const under = body.replace(/<clipPath.*?<\/clipPath>/g, '').replace(/ clip-path="[^"]*"/g, '').replace(/fill="(?!none)[^"]*"/g, `fill="${CREAM}"`)
    .replace(/stroke="[^"]*"/g, `stroke="${CREAM}"`).replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${f(+w + RIM)}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="360" viewBox="150 30 646 950"><g stroke-linejoin="round">${under}</g>${body}</svg>`;
}

const BLACK = { base: '#26232a', mid: '#322e37', lo: '#121014', deep: '#0b090c', top: '#2f2b34', ear: '#141116', line: '#857e8e', nose: '#050406', shine: '#77707f', lash: CREAM, brow: '#857e8e', tongue: '#ff7fb0' };
const STYLES = {
  'office-flach': BLACK,
  'office-flach-spange': { ...BLACK, clip: 1 },
  'office-flach-pink': { base: '#ff5fa3', mid: '#ff7db6', lo: '#d42e78', deep: '#b51f62', top: '#ff70ae', ear: '#e23a86', line: '#8f1650', nose: INK, shine: '#8a7f85', lash: INK, brow: '#8f1650', tongue: '#ffd0e2', pink: 1 },
};
for (const [id, c] of Object.entries(STYLES)) {
  mkdirSync(`assets/vector/${id}`, { recursive: true });
  for (const [p, o] of Object.entries(POSES)) writeFileSync(`assets/vector/${id}/${p}.svg`, draw(c, o));
}
console.log(Object.keys(STYLES).length, 'Office-Flach-Stile,', Object.keys(POSES).length, 'Posen');
