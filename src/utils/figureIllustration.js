// Original illustrated "flat sketch" figures — the kind fashion studios use on
// spec sheets — rather than stock photography. This keeps every product image
// on-brand, guarantees the figure is actually wearing the right garment, and
// avoids hotlinking third-party photos of real people.
//
// Everything here is plain SVG built from simple shapes (polygons/rects/
// ellipses), so it's cheap to generate per-product and safe to feed into the
// Three.js texture loader as a data URI.

const INK = '#211F1C';
const SKIN = '#EAD9C4';
const BASE_TOP = '#EDE7DD';
const BASE_BOTTOM = '#D9D0BF';
const BG = '#FBF9F5';

const FIGURES = {
  male: {
    hair: 'M104,34 Q130,10 156,34 Q159,47 150,52 Q130,37 110,52 Q101,47 104,34 Z',
    head: { cx: 130, cy: 46, rx: 24, ry: 26 },
    neck: { x: 118, y: 68, w: 24, h: 16 },
    torso: '58,90 202,90 190,190 70,190',
    baseTop: '50,86 210,86 196,196 64,196',
    coat: '46,84 214,84 202,262 58,262',
    lapels: 'M118,86 L130,116 L108,100 Z M142,86 L130,116 L152,100 Z',
    arms: [
      { x: 26, y: 92, w: 26, h: 118, rx: 13, rotate: '10 39 92' },
      { x: 208, y: 92, w: 26, h: 118, rx: 13, rotate: '-10 221 92' },
    ],
    legs: [
      { x: 84, y: 196, w: 38, h: 152, rx: 16 },
      { x: 138, y: 196, w: 38, h: 152, rx: 16 },
    ],
    baseTrousers: [
      { x: 80, y: 194, w: 46, h: 156, rx: 18 },
      { x: 134, y: 194, w: 46, h: 156, rx: 18 },
    ],
    dress: '64,86 196,86 206,340 54,340',
  },
  female: {
    hair: 'M98,28 Q130,4 162,28 Q170,72 158,104 L147,82 Q130,54 113,82 L102,104 Q90,72 98,28 Z',
    head: { cx: 130, cy: 44, rx: 22, ry: 25 },
    neck: { x: 120, y: 66, w: 20, h: 16 },
    torso: '68,90 192,90 182,175 78,175',
    baseTop: '60,86 200,86 190,182 70,182',
    coat: '56,84 204,84 194,252 66,252',
    lapels: 'M116,86 L130,112 L104,98 Z M144,86 L130,112 L156,98 Z',
    arms: [
      { x: 34, y: 92, w: 22, h: 110, rx: 11, rotate: '8 45 92' },
      { x: 204, y: 92, w: 22, h: 110, rx: 11, rotate: '-8 215 92' },
    ],
    legs: [
      { x: 90, y: 182, w: 34, h: 164, rx: 15 },
      { x: 136, y: 182, w: 34, h: 164, rx: 15 },
    ],
    baseTrousers: [
      { x: 86, y: 180, w: 42, h: 168, rx: 17 },
      { x: 132, y: 180, w: 42, h: 168, rx: 17 },
    ],
    dress: '64,86 196,86 208,340 52,340',
  },
};

function rectsSvg(rects, fill, extra = '') {
  return rects
    .map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${r.rx}" fill="${fill}" stroke="${INK}" stroke-width="2" ${
      r.rotate ? `transform="rotate(${r.rotate})"` : ''
    } ${extra}/>`)
    .join('');
}

export function generateFigureImage({ gender, category, accentHex, garmentName }) {
  const F = FIGURES[gender] ?? FIGURES.male;

  const base = `
    <polygon points="${F.baseTop}" fill="${BASE_TOP}" stroke="${INK}" stroke-width="2" />
    ${rectsSvg(F.baseTrousers, BASE_BOTTOM)}
  `;

  const arms = rectsSvg(F.arms, SKIN);

  let garmentLayer = '';
  if (category === 'dress') {
    garmentLayer = `<polygon points="${F.dress}" fill="${accentHex}" stroke="${INK}" stroke-width="2.5" />
      <line x1="130" y1="110" x2="130" y2="320" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 5" opacity="0.55" />`;
  } else if (category === 'outer-long') {
    garmentLayer = `<polygon points="${F.coat}" fill="${accentHex}" stroke="${INK}" stroke-width="2.5" />
      <path d="${F.lapels}" fill="${INK}" opacity="0.85" />
      <line x1="130" y1="110" x2="130" y2="250" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 5" opacity="0.5" />`;
  } else if (category === 'bottom') {
    garmentLayer = rectsSvg(F.legs.map((l) => ({ ...l, w: l.w + 6, x: l.x - 3 })), accentHex);
  } else {
    // top: shirt / sweater / jacket / blazer / turtleneck / overshirt
    garmentLayer = `<polygon points="${F.torso}" fill="${accentHex}" stroke="${INK}" stroke-width="2.5" />
      <path d="M118,90 L130,112 L142,90" fill="none" stroke="${INK}" stroke-width="2" opacity="0.7" />
      <line x1="130" y1="118" x2="130" y2="180" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 5" opacity="0.5" />`;
  }

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="260" height="400" viewBox="0 0 260 400">
  <rect width="260" height="400" fill="${BG}" />
  <ellipse cx="130" cy="384" rx="70" ry="9" fill="${INK}" opacity="0.08" />
  ${base}
  ${arms}
  <rect x="${F.neck.x}" y="${F.neck.y}" width="${F.neck.w}" height="${F.neck.h}" fill="${SKIN}" stroke="${INK}" stroke-width="2" />
  ${garmentLayer}
  <path d="${F.hair}" fill="${INK}" />
  <ellipse cx="${F.head.cx}" cy="${F.head.cy}" rx="${F.head.rx}" ry="${F.head.ry}" fill="${SKIN}" stroke="${INK}" stroke-width="2" />
  ${rectsSvg(
    [
      { x: F.legs[0].x + 2, y: 352, w: F.legs[0].w - 4, h: 16, rx: 6 },
      { x: F.legs[1].x + 2, y: 352, w: F.legs[1].w - 4, h: 16, rx: 6 },
    ],
    INK
  )}
  <text x="130" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="10" fill="${INK}" opacity="0.55">${garmentName}</text>
</svg>`.trim();

  // Base64 encoding (rather than percent-encoding) is the reliable cross-browser
  // way to hand an inline SVG to an Image()/texture loader — some engines
  // (including the WebGL texture path Three.js uses) can silently fail to
  // rasterize a `;utf8,`-style data URI even though a plain <img> tag renders
  // it fine.
  const base64 = btoa(unescape(encodeURIComponent(svg)));
  return `data:image/svg+xml;base64,${base64}`;
}
