// Compact builders for the later shelves: every app in one call, bound to its shelf.
// L = list or log (records), N = number log, G = guide (ref), C = checklist, P = picker, K = calculator.
// Search tags come from the name, blurb and about when none are given.
import { records, checklist, numlog, ref, picker } from './engines.js';
import { shelfOf, calc } from './kit.js';

export function kit(doc, cat) {
  const { list, A: A0 } = shelfOf(doc);
  const A = (k, n, i, c, b, a, p, t) =>
    A0(k, cat, n, i, c, b, a, t || (n + ' ' + b + ' ' + a).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(), p);
  const L = (k, n, i, c, b, a, fields, x = {}) =>
    A(k, n, i, c, b, a, records({ key: k, title: n, fields, empty: 'Nothing here yet. Add the first one below.', seed: [], ...x }));
  const N = (k, n, i, c, b, a, x) =>
    A(k, n, i, c, b, a, numlog({ key: k, title: n, placeholder: 'Number', seed: [], ...x }));
  const G = (k, n, i, c, b, a, sub, sections, note) =>
    A(k, n, i, c, b, a, ref({ title: n, sub, sections, note }));
  const C = (k, n, i, c, b, a, sub, sections) =>
    A(k, n, i, c, b, a, checklist({ key: k, title: n, sub, sections }));
  const P = (k, n, i, c, b, a, sub, button, items, placeholder) =>
    A(k, n, i, c, b, a, picker({ key: k, title: n, sub, button, items, placeholder }));
  const K = (k, n, i, c, b, a, sub, fields, out, js, css) =>
    A(k, n, i, c, b, a, calc(k, n, sub, fields, out, js, css));
  return { list, A, L, N, G, C, P, K };
}

// The shelf palette.
export const Z = { g: '#3f7d3a', p: '#c2417a', o: '#ea7a24', r: '#d93f4c', t: '#0e7490', y: '#ca8a04', i: '#4338ca', b: '#2f6fe4', br: '#7c5a3a', v: '#6550e8', te: '#0f8a7e', k: '#23201b', am: '#b45309' };
