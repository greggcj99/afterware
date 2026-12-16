// App icons. No emoji: every icon is a white line glyph on a full-bleed colour field
// with a soft top light, drawn for iOS 26's Home Screen.
//
// Why this shape: Home Screen web apps get one flat image (apple-touch-icon); iOS makes
// the dark, clear and tinted looks from it automatically, mostly from its brightness.
// A single bright glyph on a mid-dark colour keeps strong contrast in every look,
// with no text, no transparency (iOS fills it with black) and no fine detail.
import { GLYPHS } from './glyphs.js';

export const ICON_NAMES = Object.keys(GLYPHS);

// Mid-dark, saturated colours: a white glyph keeps at least 3:1 contrast on each.
export const ICON_COLORS = [
  '#e4532c', // ember
  '#d93f4c', // red
  '#c2417a', // rose
  '#a63fc9', // violet
  '#6550e8', // indigo
  '#2f6fe4', // blue
  '#0e7490', // ocean
  '#0f8a7e', // teal
  '#178a4e', // green
  '#b45309', // amber
  '#8a5a2b', // walnut
  '#3f3f46', // graphite
];

// Apps made before icons replaced emoji keep a sensible icon.
const FROM_EMOJI = {
  '💧': 'droplet', '🧾': 'receipt', '✅': 'list-checks', '🔥': 'flame', '⏳': 'hourglass',
  '🍅': 'timer', '💸': 'wallet', '🔢': 'hash', '📝': 'notebook-pen', '🪙': 'coins', '✦': 'sparkles',
};

export function iconName(app) {
  if (app?.icon && GLYPHS[app.icon]) return app.icon;
  return FROM_EMOJI[app?.emoji] || 'sparkles';
}
export const validIcon = (n) => (typeof n === 'string' && GLYPHS[n] ? n : null);
export const validColor = (c) => (typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c) ? c : null);

function shade(hex, amt) {
  // amt > 0 mixes toward white, < 0 toward black
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) =>
    Math.round(amt >= 0 ? c + (255 - c) * amt : c * (1 + amt)),
  );
  return '#' + ch.map((c) => c.toString(16).padStart(2, '0')).join('');
}

let seq = 0;
/**
 * The icon as an SVG string, square and full bleed (iOS rounds the corners itself).
 * @param {string} name   glyph name
 * @param {string} color  background colour
 * @param {{glyph?: boolean, background?: boolean}} [o] monochrome = glyph only
 */
export function iconSVG(name, color, o = {}) {
  const g = GLYPHS[name] || GLYPHS.sparkles;
  const c = validColor(color) || ICON_COLORS[0];
  const id = 'aw' + ++seq;
  const bg = o.background === false ? '' : `
    <defs>
      <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${shade(c, 0.1)}"/><stop offset="1" stop-color="${shade(c, -0.1)}"/>
      </linearGradient>
      <radialGradient id="${id}s" cx="0.5" cy="-0.05" r="0.85">
        <stop offset="0" stop-color="#fff" stop-opacity="0.16"/><stop offset="0.7" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1024" height="1024" fill="url(#${id}b)"/>
    <rect width="1024" height="1024" fill="url(#${id}s)"/>`;
  // 24-unit glyph scaled to 600 px: about 59% of the canvas, inside Apple's icon grid.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">${bg}
    <g transform="translate(212 218) scale(25)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${g}</g>
  </svg>`;
}

/** The icon as a PNG data URL, for apple-touch-icon and manifests. */
export function iconPNG(name, color, size = 180, o = {}) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas');
      cv.width = cv.height = size;
      cv.getContext('2d').drawImage(img, 0, 0, size, size);
      resolve(cv.toDataURL('image/png'));
    };
    img.onerror = reject;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSVG(name, color, o));
  });
}

/** Inline HTML for the UI. The CSS class rounds the corners like iOS does. */
export function iconHTML(app, cls = '') {
  return `<span class="appicon ${cls}">${iconSVG(iconName(app), app.color)}</span>`;
}
