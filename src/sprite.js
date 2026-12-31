// Zeigt eine Pose aus dem Sprite-Sheet. Gemeinsam genutzt von widget und peek.
const FALLBACK = {
  glance: 'idle', blink: 'idle', talk: 'idle', judge: 'idle', happy: 'idle', wave: 'happy', think: 'judge',
  point: 'idle', tattoo: 'idle', sleep: 'blink', alert: 'idle', raincoat: 'judge',
};

export function resolvePose(skin, pose) {
  const seen = new Set();
  while (!(pose in skin.poses) && !seen.has(pose)) { seen.add(pose); pose = FALLBACK[pose] || 'idle'; }
  return pose in skin.poses ? pose : 'idle';
}

export class Sprite {
  constructor(skin, base, size) {
    this.skin = skin;
    this.el = document.createElement('div');
    this.el.className = 'sprite';
    this.el.style.backgroundImage = `url("${base}${skin.sheet}")`;
    this.pose = 'idle';
    this.setSize(size);
  }
  setSize(size) {
    this.size = size;
    const { cols, rows, ratio } = this.skin;
    this.w = Math.round(size * ratio);
    Object.assign(this.el.style, {
      width: this.w + 'px', height: size + 'px', backgroundRepeat: 'no-repeat',
      backgroundSize: `${cols * this.w}px ${rows * size}px`,
    });
    this.draw(this.pose);
  }
  draw(pose) {
    const i = this.skin.poses[resolvePose(this.skin, pose)];
    const { cols } = this.skin;
    this.el.style.backgroundPosition = `${-(i % cols) * this.w}px ${-Math.floor(i / cols) * this.size}px`;
  }
  set(pose) {
    this.stopLoops();
    this.pose = pose;
    this.draw(pose);
    if (pose === 'idle') this.blinkLoop();
  }
  blinkLoop() {
    this.t = setTimeout(() => {
      // Ab und zu wandert der Blick kurz zur anderen Seite
      if ('glance' in this.skin.poses && Math.random() < .35) {
        this.draw('glance');
        this.t = setTimeout(() => { this.draw('idle'); this.blinkLoop(); }, 1400 + Math.random() * 1200);
        return;
      }
      this.draw('blink');
      this.t = setTimeout(() => { this.draw('idle'); this.blinkLoop(); }, 140);
    }, 2600 + Math.random() * 3800);
  }
  talkLoop() {
    this.stopLoops();
    let open = false;
    const step = () => { open = !open; this.draw(open ? 'talk' : 'idle'); this.t = setTimeout(step, 110 + Math.random() * 90); };
    step();
  }
  stopLoops() { clearTimeout(this.t); }
}
