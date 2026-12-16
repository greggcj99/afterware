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
  // Plain glyph for the picker, list rows and the monochrome manifest icon.
  if (o.background === false) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><g transform="translate(212 218) scale(25)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${g}</g></svg>`;
  }
  const id = 'aw' + ++seq;
  // Glass glyph on a lit colour field. The glyph stays the brightest thing in the
  // icon, so iOS's dark and tinted Home Screen conversions still pick it out.
  const R = 229; // 22.37% corner, Apple's continuous-corner approximation
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs>
      <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${shade(c, 0.2)}"/><stop offset="0.55" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -0.28)}"/>
      </linearGradient>
      <radialGradient id="${id}g" cx="0.5" cy="0.5" r="0.42">
        <stop offset="0" stop-color="${shade(c, 0.45)}" stop-opacity="0.55"/><stop offset="1" stop-color="${shade(c, 0.45)}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.08"/><stop offset="1" stop-color="#fff" stop-opacity="0.22"/>
      </linearGradient>
      <linearGradient id="${id}f" gradientUnits="userSpaceOnUse" x1="0" y1="1" x2="0" y2="23">
        <stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${shade(c, 0.72)}"/>
      </linearGradient>
      <linearGradient id="${id}h" gradientUnits="userSpaceOnUse" x1="0" y1="1" x2="0" y2="16">
        <stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <filter id="${id}s" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="0.55"/></filter>
    </defs>
    <rect width="1024" height="1024" fill="url(#${id}b)"/>
    <rect width="1024" height="1024" fill="url(#${id}g)"/>
    <g transform="translate(212 218) scale(25)" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g transform="translate(0 0.75)" stroke="${shade(c, -0.6)}" stroke-width="2.7" opacity="0.45" filter="url(#${id}s)">${g}</g>
      <g stroke="#fff" stroke-width="2.7" opacity="0.5">${g}</g>
      <g stroke="url(#${id}f)" stroke-width="1.7" opacity="0.92">${g}</g>
    </g>
    <rect x="5" y="5" width="1014" height="1014" rx="${R - 4}" fill="none" stroke="url(#${id}r)" stroke-width="10"/>
  </svg>`;
}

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
  // In the builder an icon is real glass: a tinted, see-through lens over the paper,
  // with the glyph floating on it. Home Screen icons (iconPNG) stay opaque, because
  // iOS fills any transparent part of a web clip icon with black.
  const c = validColor(app.color) || ICON_COLORS[0];
  return `<span class="appicon gi ${cls}" style="--c:${c}">${iconSVG(iconName(app), c, { background: false })}</span>`;
}
