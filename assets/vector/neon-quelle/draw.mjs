// Generates the 24 SVGs for Pink Poodle Ink (neon-akzent & neon-pink).
// Style: Mid-Century Editorial Ink / Linocut-Sticker Silhouette (crisp tufted curls,
// single-weight calligraphic interior cuts, slender aristocratic royal poodle in 3/4 left view).
// Run: node assets/vector/neon-quelle/draw.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VECTOR_DIR = path.resolve(__dirname, '..');

const COL = {
  black: '#17120f',
  pink: '#ff4f9a',
  cream: '#f7ecd4',
  coat: '#ffd000',
};

const POSES = [
  'idle',
  'blink',
  'talk',
  'judge',
  'happy',
  'wave',
  'think',
  'point',
  'tattoo',
  'sleep',
  'alert',
  'raincoat',
];

const THEMES = {
  'neon-akzent': {
    id: 'neon-akzent',
    fur: COL.black,
    ink: COL.cream,      // crisp woodcut interior lines on black fur
    outline: COL.black,
    halo: COL.cream,     // thin cream outer contour for black & pink backgrounds
    haloW: 7.4,          // 3.7u visible cream rim
    inkW: 3.8,
    allPink: false,
    clipFill: COL.pink,  // ONE signature neon-pink element (Photo 04 snap-hairclip!)
    clipStroke: COL.black,
    clipDot: COL.cream,
    mouthFill: COL.cream,
  },
  'neon-pink': {
    id: 'neon-pink',
    fur: COL.pink,
    ink: COL.black,      // crisp tattoo-black interior lines on pink fur
    outline: COL.black,
    outlineW: 8.0,       // 4.0u visible black ink outline
    halo: COL.cream,     // thin cream outer contour outside the black ink
    haloW: 14.8,         // 3.4u visible cream rim outside the black ink
    inkW: 3.8,
    allPink: true,
    clipFill: COL.pink,  // tone-on-tone pink clip outlined in black -> truly all-pink!
    clipStroke: COL.black,
    clipDot: COL.black,
    mouthFill: COL.black,
  },
};

const P = (d, attrs = '') => `<path d="${d}"${attrs ? ' ' + attrs : ''}/>`;
const C = (cx, cy, r, attrs = '') => `<circle cx="${cx}" cy="${cy}" r="${r}"${attrs ? ' ' + attrs : ''}/>`;
const E = (cx, cy, rx, ry, attrs = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${attrs ? ' ' + attrs : ''}/>`;
const G = (inner, attrs = '') => `<g${attrs ? ' ' + attrs : ''}>${inner}</g>`;

// ============================================================================
// CORE ANATOMY (viewBox 0 0 240 320, standline y = 308)
// ============================================================================

function tailPath(pose) {
  if (pose === 'sleep') {
    // Relaxed bushy tail resting low and cozy beside the haunch on y=308
    return (
      'M 173 266 C 194 265 212 278 208 295 ' +
      'C 205 305 188 309 169 307 ' +
      'L 170 293 C 181 292 184 282 175 273 Z'
    );
  }
  if (pose === 'happy') {
    // Perky wagging bushy plume with lively tufted curl-tips (Photo 05!)
    return (
      'M 172 252 C 185 241 193 226 193 209 ' +
      'L 188 202 C 194 196 197 188 203 183 ' +
      'C 208 176 217 177 219 187 ' +
      'L 227 190 C 226 198 223 205 217 209 ' +
      'L 223 217 C 219 227 212 234 203 237 ' +
      'C 198 250 186 262 171 268 Z'
    );
  }
  if (pose === 'alert') {
    // Perked straight up in surprise!
    return (
      'M 171 254 C 183 239 189 220 188 199 ' +
      'L 183 191 C 189 184 193 176 199 172 ' +
      'C 205 166 214 170 215 180 ' +
      'L 222 185 C 221 194 218 202 211 206 ' +
      'L 216 215 C 211 226 204 233 196 238 ' +
      'C 191 250 183 262 170 269 Z'
    );
  }
  // Standard regal tufted curly plume
  return (
    'M 173 254 C 185 246 194 233 195 217 ' +
    'L 190 210 C 196 204 200 196 206 192 ' +
    'C 212 186 221 189 221 199 ' +
    'L 228 203 C 227 212 223 219 216 223 ' +
    'L 221 231 C 216 241 209 246 200 248 ' +
    'C 195 258 184 267 171 270 Z'
  );
}

// Slender seated body, proud chest, tucked flank, long thin legs on y = 308.
// Even in `sleep` ("im Sitzen eingenickt"), the seated body stays at the exact
// same size and position so the figure never jumps vertically between poses!
function bodyPaths(pose) {
  const armRaised = pose === 'wave' || pose === 'think' || pose === 'point' || pose === 'tattoo';

  const chestBottom = armRaised
    ? 'C 116 250 115 232 108 214 C 98 198 97 180 104 162 C 107 150 108 138 107 124 Z'
    : 'C 116 248 115 230 113 218 L 102 214 C 95 198 96 180 103 162 C 107 150 108 138 107 124 Z';

  // In sleep, shoulders hunch very slightly forward/down for a relaxed seated doze
  const neckTopY = pose === 'sleep' ? 138 : 124;

  const torsoAndRightLegs =
    `M 107 ${neckTopY} ` +
    `L 131 ${neckTopY} ` +
    'C 132 150 136 162 146 176 ' +
    'C 162 200 176 226 181 256 ' +
    'C 185 277 180 296 168 304 ' +
    'C 163 307 157 308 148 308 ' +
    'L 139 308 ' +
    'C 133 308 133 300 139 296 ' +
    'L 148 293 ' +
    'C 146 276 143 258 136 242 ' +
    'C 133 260 132 278 133 297 ' +
    'C 133 304 131 308 124 308 ' +
    'L 112 308 ' +
    'C 106 308 105 301 110 297 ' +
    'L 117 294 ' +
    'C 117 276 117 262 116 250 ' +
    chestBottom.replace('107 124 Z', `107 ${neckTopY} Z`);

  let leftArm;
  if (pose === 'wave') {
    // Swept generously OUTWARD to the left with clear daylight below the snout!
    leftArm =
      'M 106 188 C 88 189 67 183 54 170 ' +
      'C 44 160 39 147 42 137 ' +
      'C 45 129 56 130 58 139 ' +
      'C 60 147 62 155 69 162 ' +
      'C 79 170 94 173 110 172 L 112 196 Z';
  } else if (pose === 'think') {
    // Sleek bent foreleg rising from shoulder, paw tucked thoughtfully under chin
    leftArm =
      'M 107 190 C 93 185 83 172 80 154 ' +
      'C 78 142 79 130 82 121 ' +
      'C 85 114 95 116 95 124 ' +
      'C 95 133 94 144 97 152 ' +
      'C 100 162 106 169 113 174 L 112 196 Z';
  } else if (pose === 'point') {
    // Lively, slightly upward-angled slender foreleg pointing decisively left with neat paw-tip!
    leftArm =
      'M 109 174 C 90 176 66 174 36 169 ' +
      'C 25 167 18 171 19 177 ' +
      'C 20 183 28 184 38 184 ' +
      'C 62 184 87 188 110 194 L 113 176 Z';
  } else if (pose === 'tattoo') {
    // Foreleg raised forward-left gripping the tattoo machine handle
    leftArm =
      'M 108 188 C 93 186 78 180 67 170 ' +
      'C 59 163 58 153 64 149 ' +
      'C 70 146 77 151 82 157 ' +
      'C 90 166 100 171 111 172 L 112 196 Z';
  } else {
    // Long, straight, slender front leg on y=308 (crisp open daylight gap x=100..116!)
    leftArm =
      'M 99 188 ' +
      'C 97 216 97 254 96 294 ' +
      'L 87 297 C 81 301 82 308 89 308 ' +
      'L 101 308 C 107 308 109 303 108 296 ' +
      'C 108 264 109 232 111 198 Z';
  }

  return [tailPath(pose), torsoAndRightLegs, leftArm];
}

// ============================================================================
// HEAD GEOMETRY (local coords, anchored at neck joint (118, 126))
// Big wild round tufted Schopf (Photo 03), lush wide near ear, clean high-framed
// far ear, long slim noble snout (Photo 02!).
// ============================================================================

function headSilhouettePaths(pose) {
  // 1. Far ear (left): frames upper-left crown behind left eye, never dangles under chin
  let farEar;
  if (pose === 'alert') {
    farEar =
      'M 78 62 C 61 48 47 53 46 68 L 40 75 C 44 83 50 88 60 88 L 76 80 Z';
  } else if (pose === 'sleep') {
    farEar =
      'M 78 64 C 65 68 59 79 60 91 L 76 86 Z';
  } else {
    farEar =
      'M 77 62 C 63 66 57 78 58 90 L 53 95 C 60 100 68 101 76 96 L 82 76 Z';
  }

  // 2. Near ear (right): broad, lush, shaggy hanging poodle ear flowing directly from Schopf!
  let nearEar;
  if (pose === 'alert') {
    nearEar =
      'M 140 58 C 160 48 180 54 186 70 ' +
      'L 195 76 C 193 88 188 96 179 101 ' +
      'L 184 111 C 176 121 166 125 156 123 ' +
      'L 153 132 C 144 133 137 128 134 118 ' +
      'C 132 102 132 82 140 58 Z';
  } else if (pose === 'sleep') {
    // Softly draped forward/down along cheek as he nods off
    nearEar =
      'M 140 64 C 158 72 170 92 169 116 ' +
      'L 174 126 C 170 139 164 148 154 154 ' +
      'L 153 165 C 144 170 134 166 130 156 ' +
      'C 127 142 128 122 132 98 C 134 84 136 72 140 64 Z';
  } else {
    nearEar =
      'M 142 60 C 161 66 174 84 173 104 ' +
      'L 180 113 C 177 126 172 135 164 141 ' +
      'L 168 151 C 161 162 153 167 144 167 ' +
      'L 140 175 C 131 173 127 164 128 152 ' +
      'C 129 136 131 114 134 90 C 136 76 138 66 142 60 Z';
  }

  // 3. Big round shaggy crown + long narrow snout (Photo 02 + Photo 03)
  let snoutClockwise;
  if (pose === 'happy') {
    // Wide cheerful smiling open jaw for Photo 05 lolling tongue!
    snoutClockwise =
      'C 112 127 100 129 86 131 ' +
      'C 64 139 47 136 43 127 ' +
      'L 78 113 ' +
      'L 42 114 ' +
      'C 32 114 27 107 29 99 ' +
      'C 31 93 39 91 49 91 ' +
      'C 64 88 73 84 78 76 Z';
  } else if (pose === 'talk') {
    snoutClockwise =
      'C 112 126 98 126 86 125 ' +
      'C 67 130 51 128 47 121 ' +
      'L 74 113 ' +
      'L 42 113 ' +
      'C 32 113 27 107 29 99 ' +
      'C 31 93 39 91 49 91 ' +
      'C 64 88 73 84 78 76 Z';
  } else if (pose === 'alert-offen') { // Maul zu: der kleine Spalt sah wie ein Fleck aus
    snoutClockwise =
      'C 112 125 98 124 86 123 ' +
      'C 68 125 54 124 50 118 ' +
      'L 64 112 ' +
      'L 42 113 ' +
      'C 32 113 27 107 29 99 ' +
      'C 31 93 39 91 49 91 ' +
      'C 64 88 73 84 78 76 Z';
  } else {
    snoutClockwise =
      'C 112 127 104 127 96 123 ' +
      'C 88 125 78 123 72 120 ' +
      'L 66 122 C 57 120 49 118 41 116 ' +
      'C 31 114 26 106 29 98 ' +
      'C 31 93 39 91 49 91 ' +
      'C 64 88 73 84 78 76 Z';
  }

  // Big wild calligraphic Schopf — generous fluffy round crown with pointed shaggy lock-tips!
  const headMain =
    'M 78 76 ' +
    'C 68 69 65 58 70 49 ' +
    'L 63 42 C 69 31 78 25 88 24 ' +
    'L 92 15 C 103 11 113 13 121 19 ' +
    'L 130 12 C 141 14 150 20 153 29 ' +
    'L 163 32 C 168 41 168 51 162 60 ' +
    'L 169 68 C 165 77 157 83 148 85 ' +
    'C 143 102 135 120 120 126 ' +
    snoutClockwise;

  return [farEar, nearEar, headMain];
}

// Pose-specific head transform (pivots naturally at top of neck (118, 126))
function headTransform(pose) {
  switch (pose) {
    case 'judge':
      return 'translate(-2, 4) rotate(-5 118 126)';
    case 'happy':
      return 'translate(1, -2) rotate(5 118 126)';
    case 'think':
      return 'translate(2, 2) rotate(9 118 126)';
    case 'alert':
      // Seated recoil/perk — NO giraffe neck!
      return 'translate(2, 4) rotate(4 118 126)';
    case 'point':
      return 'translate(-4, 2) rotate(-3 118 126)';
    case 'sleep':
      // Nodded peacefully forward onto his chest while sitting ("im Sitzen eingenickt")!
      // Keeps exact same silhouette height & position as idle!
      return 'translate(-6, 26) rotate(-26 118 126)';
    default:
      return '';
  }
}

// ============================================================================
// FACIAL DETAILS: Tapered Retro Snap-Hairclip (Photo 04!), Cheeky Almond Eyes,
// Sculptural Black Nose, Expressive Mouth & Tongue
// ============================================================================
function renderHeadDetails(pose, theme) {
  const parts = [];
  const iw = theme.inkW;

  // 1. Calligraphic curl-cuts inside the big wild Schopf (linocut texture!)
  parts.push(
    P(
      'M 80 39 C 86 30 97 26 108 29',
      `fill="none" stroke="${theme.ink}" stroke-width="3.0" stroke-linecap="round"`
    )
  );
  parts.push(
    P(
      'M 144 50 C 153 52 157 60 153 68',
      `fill="none" stroke="${theme.ink}" stroke-width="3.0" stroke-linecap="round"`
    )
  );

  // 2. SIGNATURE SNAP-HAIRCLIP (Haarspange from Photo 04!):
  //    Tapered teardrop/triangle-snap barrette nestled jauntily on the right-front side
  //    of his wild Schopf (NEVER looks like a symmetric band-aid!).
  //    - neon-akzent: vivid #ff4f9a (the ONE pink element on the jet-black poodle!)
  //    - neon-pink:   same pink #ff4f9a with crisp black ink outline -> truly all-pink!
  const clipPath =
    'M -19 1 C -19 -2 -4 -8 14 -8 C 20 -8 23 -4 23 1 C 23 6 19 9 13 8 C -4 7 -19 4 -19 1 Z';
  const clipSlot = 'M -8 1 L 8 1';
  const clipTf = 'transform="translate(124, 39) rotate(-22)"';

  if (!theme.allPink) {
    // Crisp thin cream rim behind the pink snap-clip so it pops on black & pink backgrounds too!
    parts.push(
      G(
        P(clipPath, `fill="none" stroke="${COL.cream}" stroke-width="6.0" stroke-linejoin="round"`),
        clipTf
      )
    );
  }
  parts.push(
    G(
      P(
        clipPath,
        `fill="${theme.clipFill}" stroke="${theme.clipStroke}" stroke-width="3.2" stroke-linejoin="round"`
      ) +
        (theme.allPink
          ? P(clipSlot, `fill="none" stroke="${COL.black}" stroke-width="2.6" stroke-linecap="round"`)
          : C(11, -1.5, 2.3, `fill="${theme.clipDot}"`) +
            C(3, 1.5, 2.1, `fill="${theme.clipDot}"`) +
            P('M -11 1 L -4 1', `fill="none" stroke="${COL.cream}" stroke-width="2.2" stroke-linecap="round"`)),
      clipTf
    )
  );

  // 3. Crisp shaggy ear-separation & curl-cut lines (keeps cheek & slim neck sharp at 90 px!)
  if (pose === 'alert') {
    parts.push(
      P(
        'M 139 72 C 145 90 144 108 139 124',
        `fill="none" stroke="${theme.ink}" stroke-width="${iw}" stroke-linecap="round"`
      )
    );
    parts.push(
      P(
        'M 162 76 C 171 80 174 90 168 98',
        `fill="none" stroke="${theme.ink}" stroke-width="3.0" stroke-linecap="round"`
      )
    );
  } else {
    parts.push(
      P(
        'M 138 78 C 135 104 133 130 135 156',
        `fill="none" stroke="${theme.ink}" stroke-width="${iw}" stroke-linecap="round"`
      )
    );
    parts.push(
      P(
        'M 157 104 C 162 114 159 126 151 132',
        `fill="none" stroke="${theme.ink}" stroke-width="3.2" stroke-linecap="round"`
      )
    );
    parts.push(
      P(
        'M 153 138 C 156 146 153 154 146 158',
        `fill="none" stroke="${theme.ink}" stroke-width="2.8" stroke-linecap="round"`
      )
    );
  }

  // Snout-bridge contour line (emphasizes Photo 02's long slim snout!)
  parts.push(
    P(
      'M 52 96 C 67 94 78 92 87 89',
      `fill="none" stroke="${theme.ink}" stroke-width="2.8" stroke-linecap="round"`
    )
  );

  // 4. Sculptural broad black poodle nose + curved cream highlight
  const nosePath = 'M 26 99 C 26 92 37 90 44 95 C 47 99 44 108 36 109 C 29 109 25 104 26 99 Z';
  parts.push(
    P(
      nosePath,
      `fill="${COL.black}" stroke="${theme.allPink ? COL.black : COL.cream}" stroke-width="${theme.allPink ? 2.4 : 2.5}" stroke-linejoin="round"`
    )
  );
  parts.push(
    P(
      'M 31 96 C 34 94 38 94 41 96',
      `fill="none" stroke="${COL.cream}" stroke-width="2.3" stroke-linecap="round"`
    )
  );

  // 5. Mouth & Tongue
  if (pose === 'happy') {
    // Deep open grin + lush joyful tongue (Photo 05!)
    parts.push(
      P(
        'M 43 113 L 78 113 L 49 128 C 43 125 41 118 43 113 Z',
        `fill="${theme.allPink ? COL.black : COL.cream}"`
      )
    );
    const tongueStroke = theme.allPink ? COL.black : COL.cream;
    parts.push(
      P(
        'M 55 115 C 44 128 40 147 47 156 C 54 163 67 155 70 139 C 72 128 70 119 67 114 Z',
        `fill="${COL.pink}" stroke="${tongueStroke}" stroke-width="3.4" stroke-linejoin="round"`
      )
    );
    parts.push(
      P(
        'M 61 121 C 57 131 55 140 55 147',
        `fill="none" stroke="${COL.black}" stroke-width="2.4" stroke-linecap="round"`
      )
    );
    if (theme.allPink) {
      // Subtle cream shine along tongue edge so pink tongue pops against pink fur!
      parts.push(
        P(
          'M 51 131 C 48 139 48 146 51 150',
          `fill="none" stroke="${COL.cream}" stroke-width="2.2" stroke-linecap="round"`
        )
      );
    }
  } else if (pose === 'talk') {
    parts.push(
      P(
        'M 44 113 L 74 113 L 49 123 C 44 121 42 116 44 113 Z',
        `fill="${theme.mouthFill}" stroke="${theme.allPink ? COL.black : COL.cream}" stroke-width="2.0" stroke-linejoin="round"`
      )
    );
  } else if (pose === 'alert') {
    parts.push(
      E(
        52,
        117,
        6,
        4.6,
        `fill="${theme.mouthFill}" stroke="${theme.allPink ? COL.black : COL.cream}" stroke-width="2.2"`
      )
    );
  } else if (pose === 'judge' || pose === 'raincoat') {
    parts.push(
      P(
        'M 39 113 C 54 113 68 113 82 112',
        `fill="none" stroke="${theme.ink}" stroke-width="3.0" stroke-linecap="round"`
      )
    );
  } else if (pose === 'sleep') {
    parts.push(
      P(
        'M 42 113 C 52 114 64 114 73 112',
        `fill="none" stroke="${theme.ink}" stroke-width="2.6" stroke-linecap="round"`
      )
    );
  } else {
    parts.push(
      P(
        'M 40 113 C 56 115 71 115 84 109',
        `fill="none" stroke="${theme.ink}" stroke-width="3.0" stroke-linecap="round"`
      )
    );
  }

  // 6. Eyes & Brows — SHARP, CHEEKY ALMOND SIDE-EYE (NEVER sad!)
  const eyeOutline = theme.allPink ? ` stroke="${COL.black}" stroke-width="2.8" stroke-linejoin="round"` : '';

  if (pose === 'blink') {
    parts.push(P('M 76 80 C 80 75 88 75 93 79', `fill="none" stroke="${theme.ink}" stroke-width="4.0" stroke-linecap="round"`));
    parts.push(P('M 103 81 C 109 75 119 75 125 80', `fill="none" stroke="${theme.ink}" stroke-width="4.0" stroke-linecap="round"`));
  } else if (pose === 'sleep') {
    parts.push(P('M 76 79 C 80 85 88 85 93 79', `fill="none" stroke="${theme.ink}" stroke-width="3.8" stroke-linecap="round"`));
    parts.push(P('M 103 80 C 109 87 119 87 125 80', `fill="none" stroke="${theme.ink}" stroke-width="3.8" stroke-linecap="round"`));
  } else if (pose === 'happy') {
    parts.push(P('M 76 82 C 80 72 88 72 93 81', `fill="none" stroke="${theme.ink}" stroke-width="4.4" stroke-linecap="round"`));
    parts.push(P('M 103 83 C 109 72 119 72 125 82', `fill="none" stroke="${theme.ink}" stroke-width="4.4" stroke-linecap="round"`));
  } else if (pose === 'judge' || pose === 'raincoat') {
    // LEGENDARY PHOTO 02 SIDE-EYE: crisp heavy flat upper lid + bold glowing cream sclera!
    parts.push(P('M 75 76 L 94 76 C 94 84 89 88 83 88 C 77 88 75 83 75 76 Z', `fill="${COL.cream}"${eyeOutline}`));
    parts.push(C(81.0, 80.2, 4.3, `fill="${COL.black}"`));
    parts.push(C(79.7, 78.8, 1.5, `fill="${COL.cream}"`));

    parts.push(P('M 102 76 L 126 75 C 126 85 120 89 113 89 C 106 89 102 84 102 76 Z', `fill="${COL.cream}"${eyeOutline}`));
    parts.push(C(108.5, 80.2, 4.8, `fill="${COL.black}"`));
    parts.push(C(107.0, 78.7, 1.6, `fill="${COL.cream}"`));

    parts.push(P('M 74 74 L 95 75', `fill="none" stroke="${theme.ink}" stroke-width="3.4" stroke-linecap="round"`));
    parts.push(P('M 101 75 L 127 72', `fill="none" stroke="${theme.ink}" stroke-width="3.4" stroke-linecap="round"`));
  } else if (pose === 'alert') {
    parts.push(P('M 75 79 C 77 69 91 69 94 79 C 91 89 77 89 75 79 Z', `fill="${COL.cream}"${eyeOutline}`));
    parts.push(C(82.0, 79.0, 4.0, `fill="${COL.black}"`));
    parts.push(C(80.8, 77.5, 1.5, `fill="${COL.cream}"`));

    parts.push(P('M 102 80 C 105 68 122 68 126 80 C 122 91 105 91 102 80 Z', `fill="${COL.cream}"${eyeOutline}`));
    parts.push(C(110.5, 80.0, 4.5, `fill="${COL.black}"`));
    parts.push(C(109.0, 78.4, 1.6, `fill="${COL.cream}"`));

    parts.push(P('M 76 64 C 81 60 89 60 94 64', `fill="none" stroke="${theme.ink}" stroke-width="3.2" stroke-linecap="round"`));
    parts.push(P('M 104 64 C 110 59 119 59 125 64', `fill="none" stroke="${theme.ink}" stroke-width="3.2" stroke-linecap="round"`));
  } else if (pose === 'think') {
    parts.push(P('M 75 79 C 78 71 91 71 94 79 C 91 87 78 87 75 79 Z', `fill="${COL.cream}"${eyeOutline}`));
    parts.push(C(81.5, 76.2, 4.2, `fill="${COL.black}"`));
    parts.push(C(80.2, 74.8, 1.4, `fill="${COL.cream}"`));

    parts.push(P('M 102 80 C 106 71 122 71 126 80 C 122 89 106 89 102 80 Z', `fill="${COL.cream}"${eyeOutline}`));
    parts.push(C(110.0, 76.6, 4.8, `fill="${COL.black}"`));
    parts.push(C(108.5, 75.1, 1.6, `fill="${COL.cream}"`));

    parts.push(P('M 75 68 L 93 69', `fill="none" stroke="${theme.ink}" stroke-width="3.2" stroke-linecap="round"`));
    parts.push(P('M 103 66 C 110 60 119 60 126 65', `fill="none" stroke="${theme.ink}" stroke-width="3.2" stroke-linecap="round"`));
  } else {
    // Cheeky, alert, slightly wry almond side-eye (idle, talk, wave, point, tattoo)
    const dx = pose === 'point' || pose === 'tattoo' ? -4.4 : -3.6;
    const dy = pose === 'tattoo' ? 1.6 : 0.4;

    parts.push(P('M 75 76 C 80 73 90 73 94 77 C 93 85 88 88 83 88 C 77 88 74 82 75 76 Z', `fill="${COL.cream}"${eyeOutline}`));
    parts.push(C(84.5 + dx * 0.9, 80.2 + dy, 4.3, `fill="${COL.black}"`));
    parts.push(C(83.2 + dx * 0.9, 78.7 + dy, 1.5, `fill="${COL.cream}"`));

    parts.push(P('M 102 77 C 108 73 121 73 126 77 C 125 86 119 89 113 89 C 105 89 101 84 102 77 Z', `fill="${COL.cream}"${eyeOutline}`));
    parts.push(C(114.0 + dx, 80.6 + dy, 4.8, `fill="${COL.black}"`));
    parts.push(C(112.5 + dx, 79.0 + dy, 1.6, `fill="${COL.cream}"`));

    parts.push(P('M 75 69 C 80 68 87 68 92 70', `fill="none" stroke="${theme.ink}" stroke-width="3.2" stroke-linecap="round"`));
    parts.push(P('M 103 70 C 110 68 118 66 126 67', `fill="none" stroke="${theme.ink}" stroke-width="3.2" stroke-linecap="round"`));
  }

  return parts.join('');
}

// ============================================================================
// BODY INTERIOR LINES & PROPS
// ============================================================================

// Yellow raincoat from Photo 02 — separated into coat body + foreground striped V-collar!
const RAINCOAT_BODY =
  'M 102 150 ' +
  'C 90 160 83 186 86 218 ' +
  'C 91 236 106 247 126 250 ' +
  'C 150 253 176 245 184 224 ' +
  'C 182 199 167 172 146 152 ' +
  'C 138 146 134 147 129 152 ' +
  'C 122 165 110 165 102 150 Z';

const RAINCOAT_COLLAR_LEFT =
  'M 104 156 C 85 150 75 138 80 126 C 89 128 100 138 112 158 Z';

const RAINCOAT_COLLAR_RIGHT =
  'M 126 158 C 138 144 152 135 162 139 C 160 152 148 164 132 166 Z';

function renderBodyDetails(pose, theme) {
  const parts = [];
  const iw = theme.inkW;

  if (pose !== 'raincoat') {
    parts.push(
      P(
        'M 111 174 C 110 190 112 206 116 218',
        `fill="none" stroke="${theme.ink}" stroke-width="3.2" stroke-linecap="round"`
      )
    );
    parts.push(
      P(
        'M 142 228 C 156 244 160 270 150 292',
        `fill="none" stroke="${theme.ink}" stroke-width="${iw}" stroke-linecap="round"`
      )
    );
    if (pose !== 'sleep') {
      parts.push(
        P(
          'M 200 210 C 209 213 211 224 205 232',
          `fill="none" stroke="${theme.ink}" stroke-width="3.0" stroke-linecap="round"`
        )
      );
    }
  } else {
    // Bright yellow raincoat body (collar rendered cleanly in foreground layer so stripes are unmistakable!)
    parts.push(
      P(RAINCOAT_BODY, `fill="${COL.coat}" stroke="${COL.black}" stroke-width="4.2" stroke-linejoin="round"`)
    );
    parts.push(
      P('M 114 164 C 113 192 116 220 122 248', `fill="none" stroke="${COL.black}" stroke-width="3.6" stroke-linecap="round"`)
    );
    parts.push(
      P('M 138 208 C 149 212 161 211 169 205', `fill="none" stroke="${COL.black}" stroke-width="3.4" stroke-linecap="round"`)
    );
    parts.push(
      P('M 200 210 C 209 213 211 224 205 232', `fill="none" stroke="${theme.ink}" stroke-width="3.0" stroke-linecap="round"`)
    );
  }

  // Subtle paw toe ticks on planted paws
  if (pose !== 'wave' && pose !== 'think' && pose !== 'point' && pose !== 'tattoo') {
    parts.push(P('M 91 301 L 91 307', `fill="none" stroke="${theme.ink}" stroke-width="2.5" stroke-linecap="round"`));
  }
  parts.push(P('M 117 301 L 117 307', `fill="none" stroke="${theme.ink}" stroke-width="2.5" stroke-linecap="round"`));
  parts.push(P('M 145 301 L 145 307', `fill="none" stroke="${theme.ink}" stroke-width="2.5" stroke-linecap="round"`));

  // Pose-specific graphic accents
  if (pose === 'wave') {
    const mStroke = theme.allPink ? COL.black : COL.cream;
    const mHalo = theme.allPink ? COL.cream : COL.black;
    for (const m of ['M 31 130 C 25 140 26 151 32 160', 'M 21 137 C 17 145 18 153 23 160']) {
      parts.push(P(m, `fill="none" stroke="${mHalo}" stroke-width="7.6" stroke-linecap="round"`));
      parts.push(P(m, `fill="none" stroke="${mStroke}" stroke-width="3.5" stroke-linecap="round"`));
    }
  }

  if (pose === 'sleep') {
    // Crisp floating Z strokes rising from the snoozing head (pure <path>, no <text>)
    const zStroke = theme.allPink ? COL.black : COL.cream;
    const zHalo = theme.allPink ? COL.cream : COL.black;
    const zs = [
      'M 164 114 L 178 114 L 164 130 L 178 130',
      'M 184 86 L 202 86 L 184 106 L 202 106',
      'M 206 60 L 220 60 L 206 76 L 220 76',
    ];
    for (const z of zs) {
      parts.push(P(z, `fill="none" stroke="${zHalo}" stroke-width="8.2" stroke-linejoin="round" stroke-linecap="round"`));
      parts.push(P(z, `fill="none" stroke="${zStroke}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"`));
    }
  }

  if (pose === 'alert') {
    const sStroke = theme.allPink ? COL.black : COL.cream;
    const sHalo = theme.allPink ? COL.cream : COL.black;
    for (const s of ['M 50 28 L 38 18', 'M 73 12 L 69 3', 'M 164 18 L 176 8']) {
      parts.push(P(s, `fill="none" stroke="${sHalo}" stroke-width="7.8" stroke-linecap="round"`));
      parts.push(P(s, `fill="none" stroke="${sStroke}" stroke-width="3.6" stroke-linecap="round"`));
    }
  }

  if (pose === 'tattoo') {
    // Classic coil tattoo machine gripped cleanly in the raised paw
    const machineFrame = 'M 32 138 L 65 128 L 71 146 L 57 151 L 62 168 L 50 172 L 43 152 L 35 154 Z';
    const gripTube = 'M 49 152 L 61 148 L 70 176 L 58 180 Z';
    const needleTip = 'M 33 145 L 14 151';
    const coilA = 'M 41 131 L 51 128 L 54 139 L 44 142 Z';
    const coilB = 'M 54 127 L 63 124 L 66 135 L 57 138 Z';
    const cord = 'M 65 178 C 73 198 55 214 38 206 C 28 201 28 190 36 186';

    const mHaloAttr = `fill="${COL.cream}" stroke="${COL.cream}" stroke-width="10.2" stroke-linejoin="round" stroke-linecap="round"`;
    parts.push(
      G(
        [machineFrame, gripTube, coilA, coilB].map((d) => P(d)).join('') +
          P(needleTip, 'fill="none"') +
          P(cord, 'fill="none"'),
        mHaloAttr
      )
    );
    parts.push(P(cord, `fill="none" stroke="${COL.black}" stroke-width="3.6" stroke-linecap="round"`));
    parts.push(P(machineFrame, `fill="${COL.cream}" stroke="${COL.black}" stroke-width="3.8" stroke-linejoin="round"`));
    parts.push(P(coilA, `fill="${COL.black}" stroke="${COL.black}" stroke-width="2.6" stroke-linejoin="round"`));
    parts.push(P(coilB, `fill="${COL.black}" stroke="${COL.black}" stroke-width="2.6" stroke-linejoin="round"`));
    parts.push(P(gripTube, `fill="${COL.black}" stroke="${COL.black}" stroke-width="3.4" stroke-linejoin="round"`));
    parts.push(P('M 54 160 L 64 157 M 57 168 L 67 165', `fill="none" stroke="${COL.cream}" stroke-width="2.4" stroke-linecap="round"`));
    parts.push(P(needleTip, `fill="none" stroke="${COL.black}" stroke-width="3.8" stroke-linecap="round"`));

    const sparks = 'M 13 140 L 18 145 M 8 152 L 12 152 M 13 162 L 18 157';
    parts.push(P(sparks, `fill="none" stroke="${COL.cream}" stroke-width="7.0" stroke-linecap="round"`));
    parts.push(P(sparks, `fill="none" stroke="${COL.black}" stroke-width="3.0" stroke-linecap="round"`));
  }

  return parts.join('');
}

// Striped open upturned raincoat collar (Photo 02!) rendered cleanly around the neck
function renderRaincoatCollar() {
  const parts = [];
  // Left upturned lapel with bold black-and-cream stripes + yellow outer rim!
  parts.push(
    P(RAINCOAT_COLLAR_LEFT, `fill="${COL.cream}" stroke="${COL.black}" stroke-width="3.8" stroke-linejoin="round"`)
  );
  parts.push(
    P('M 80 135 L 98 141 M 83 143 L 103 149 M 89 150 L 107 156', `fill="none" stroke="${COL.black}" stroke-width="3.2" stroke-linecap="round"`)
  );
  // Right upturned lapel visible cleanly along the front-right of the neck!
  parts.push(
    P(RAINCOAT_COLLAR_RIGHT, `fill="${COL.cream}" stroke="${COL.black}" stroke-width="3.8" stroke-linejoin="round"`)
  );
  parts.push(
    P('M 140 147 L 159 145 M 134 155 L 154 153 M 131 162 L 146 161', `fill="none" stroke="${COL.black}" stroke-width="3.2" stroke-linecap="round"`)
  );
  // Crisp yellow neckline edge closing cleanly over the collar base
  parts.push(
    P('M 103 155 C 111 166 123 166 134 157', `fill="none" stroke="${COL.coat}" stroke-width="5.0" stroke-linecap="round"`)
  );
  parts.push(
    P('M 103 155 C 111 166 123 166 134 157', `fill="none" stroke="${COL.black}" stroke-width="3.4" stroke-linecap="round"`)
  );
  return parts.join('');
}

// ============================================================================
// COMPOSE FULL SVG FOR ONE POSE & ONE THEME
// ============================================================================
function buildSvg(pose, theme) {
  const bPaths = bodyPaths(pose);
  const hPaths = headSilhouettePaths(pose);
  const hTf = headTransform(pose);
  const hAttr = hTf ? `transform="${hTf}"` : '';

  const extraHalo =
    pose === 'raincoat' ? [RAINCOAT_COLLAR_LEFT, RAINCOAT_COLLAR_RIGHT, RAINCOAT_BODY] : [];

  // Layer 1: Unified cream outer sticker contour (body + head + raincoat)
  const haloAttr = `fill="${theme.halo}" stroke="${theme.halo}" stroke-width="${theme.haloW}" stroke-linejoin="round" stroke-linecap="round"`;
  const bodyHalo = G([...bPaths, ...extraHalo].map((d) => P(d)).join(''), haloAttr);
  const headHalo = G(hPaths.map((d) => P(d)).join(''), `${haloAttr}${hAttr ? ' ' + hAttr : ''}`);

  // Layer 2 (neon-pink only): Unified crisp black ink outer contour
  let blackOutlines = '';
  if (theme.allPink) {
    const outAttr = `fill="${theme.outline}" stroke="${theme.outline}" stroke-width="${theme.outlineW}" stroke-linejoin="round" stroke-linecap="round"`;
    const bodyOut = G(bPaths.map((d) => P(d)).join(''), outAttr);
    const headOut = G(hPaths.map((d) => P(d)).join(''), `${outAttr}${hAttr ? ' ' + hAttr : ''}`);
    blackOutlines = bodyOut + headOut;
  }

  // Layer 3: Solid fur fills + interior details
  const bodyFillPaths = pose === 'think' ? bPaths.slice(0, 2) : bPaths;
  const thinkArmPath = pose === 'think' ? bPaths[2] : null;

  const bodyFill = G(bodyFillPaths.map((d) => P(d)).join(''), `fill="${theme.fur}"`);
  const bodyDetails = renderBodyDetails(pose, theme);

  // In raincoat pose, draw the striped collar cleanly ABOVE the hanging ear's lower neck area?
  // Wait: draw head first, then raincoat's front striped collar rim neatly around the neck,
  // OR draw collar BEFORE head so ear drapes over back half of right collar while left striped lapel pops clearly!
  // Let's draw collar AFTER headFill/headDetails? No — the hanging ear stops around y=175 on x=134..170,
  // while the open V-collar sits at x=75..158, y=126..166. Drawing collar AFTER head makes the
  // Photo 02 striped V-collar 100% readable right under his snout & cheeks (just like Photo 02!).
  // Lücke zwischen Hals, Wange und Ohr schließen
  const headFill = G([...hPaths, 'M 114 104 L 136 104 L 136 128 L 114 128 Z'].map((d) => P(d)).join(''), `fill="${theme.fur}"${hAttr ? ' ' + hAttr : ''}`);
  const headDetails = G(renderHeadDetails(pose, theme), hAttr);

  const raincoatCollarFg = pose === 'raincoat' ? renderRaincoatCollar() : '';

  let thinkArmForeground = '';
  if (thinkArmPath) {
    const sep = theme.allPink ? COL.black : COL.cream;
    thinkArmForeground =
      P(thinkArmPath, `fill="${theme.fur}" stroke="${sep}" stroke-width="3.6" stroke-linejoin="round"`) +
      P(thinkArmPath, `fill="${theme.fur}"`);
  }

  let tattooPawWrap = '';
  if (pose === 'tattoo') {
    const sep = theme.allPink ? COL.black : COL.cream;
    const pawWrap = 'M 59 156 C 63 151 73 153 75 160 C 77 167 71 174 63 172 C 57 170 55 161 59 156 Z';
    tattooPawWrap = P(pawWrap, `fill="${theme.fur}" stroke="${sep}" stroke-width="3.0" stroke-linejoin="round"`);
  }

  const content =
    bodyHalo +
    headHalo +
    blackOutlines +
    bodyFill +
    bodyDetails +
    headFill +
    headDetails +
    raincoatCollarFg +
    thinkArmForeground +
    tattooPawWrap;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320">${content}</svg>\n`;
}

// ============================================================================
// GENERATE ALL 24 SVGs + SELF-VALIDATE
// ============================================================================
const ALLOWED_TAGS = new Set(['svg', 'g', 'path', 'circle', 'ellipse']);

let maxBytes = 0;
let totalFiles = 0;

for (const theme of Object.values(THEMES)) {
  const outDir = path.join(VECTOR_DIR, theme.id);
  mkdirSync(outDir, { recursive: true });

  for (const pose of POSES) {
    const svg = buildSvg(pose, theme);
    const bytes = Buffer.byteLength(svg, 'utf8');
    if (bytes > maxBytes) maxBytes = bytes;
    if (bytes >= 12 * 1024) {
      throw new Error(`${theme.id}/${pose}.svg exceeds 12 KB (${bytes} B)`);
    }
    const tags = [...svg.matchAll(/<([a-zA-Z0-9:-]+)/g)].map((m) => m[1]);
    for (const tag of tags) {
      if (!ALLOWED_TAGS.has(tag)) {
        throw new Error(`Forbidden SVG tag <${tag}> in ${theme.id}/${pose}.svg`);
      }
    }
    writeFileSync(path.join(outDir, `${pose}.svg`), svg, 'utf8');
    totalFiles++;
  }
}

console.log(`Generated ${totalFiles} SVGs cleanly (max size: ${maxBytes} B / 12288 B).`);
