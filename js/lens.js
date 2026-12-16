// Glass buttons that work like a magnifying glass over the paper.
//
// The page's dot grid is drawn again inside each glass button, larger, and lined up
// so the dots under the button's centre stay put. The result reads as a lens resting
// on the paper. It is plain CSS backgrounds, so it works in Safari too (Safari can't
// use SVG filters as a backdrop-filter).

export const GRID = 22; // must match --grid in styles.css
export const MAG = 1.6; // must match --mag in styles.css
const SELECTOR = '.glass, .send, .primary, .ghost, .pill, .icon, .text-btn, .seg button.on, #sheetClose, .appicon.gi';

// The element whose background carries the dots under `el`, and where that
// background's origin is on screen right now.
function paperOrigin(el) {
  const sheet = el.closest('dialog');
  if (sheet) {
    const r = sheet.getBoundingClientRect();
    return { x: r.left - sheet.scrollLeft, y: r.top - sheet.scrollTop };
  }
  return { x: -scrollX, y: -scrollY };
}

function place(el) {
  const r = el.getBoundingClientRect();
  if (!r.width) return;
  const o = paperOrigin(el);
  // Centre of the button, in the paper's own coordinates.
  const cx = r.left - o.x + r.width / 2;
  const cy = r.top - o.y + r.height / 2;
  // Scale the grid about that centre, then express its origin inside the button.
  const p = GRID * MAG;
  const lx = ((r.width / 2 - cx * MAG) % p + p) % p;
  const ly = ((r.height / 2 - cy * MAG) % p + p) % p;
  el.style.setProperty('--lx', lx.toFixed(1) + 'px');
  el.style.setProperty('--ly', ly.toFixed(1) + 'px');
}

let queued = false;
export function refreshLenses() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    document.querySelectorAll(SELECTOR).forEach(place);
  });
}

export function startLenses() {
  addEventListener('scroll', refreshLenses, { passive: true, capture: true });
  addEventListener('resize', refreshLenses);
  new MutationObserver(refreshLenses).observe(document.body, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden', 'open'],
  });
  refreshLenses();
}
