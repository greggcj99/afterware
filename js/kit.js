// Shared pieces for the later shelf files: the shelf-file adder, and the calculator kit
// (fields that remember their values, with a go() that runs on every change).
import { H } from './more-apps.js';
import { money, fieldCss, result, sel } from './engines.js';

export const D = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

export function shelfOf(doc) {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });
  return { list, A };
}

// A field: a number input by default; opts is the raw attribute string, or <option>s for a select.
export const f = (id, label, value = '', opts = 'type="number" step="any" min="0" inputmode="decimal"', wide = false) =>
  `<label${wide ? ' class="w"' : ''}>${label}${opts.startsWith('<option') ? `<select id="${id}">${opts}</select>` : `<input id="${id}" ${opts} value="${value}">`}</label>`;
export const o = (pairs) => pairs.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
export const R = (id, label) => `<div><span>${label}</span><b id="${id}"></b></div>`;
export const M = (id, label) => `<div class="main"><span>${label}</span><b id="${id}"></b></div>`;
export const W = 'type="number" step="any" min="0" inputmode="decimal"';
export const DATE = 'type="date"';
export const TXT = 'type="text"';

export const calc = (key, title, sub, fields, out, js, css = '') => ({
  css: fieldCss + result + sel + css,
  body: `<h1>${title}</h1>${sub ? `<div class="mute">${sub}</div>` : ''}<div class="fl">${fields}</div><div class="card res" id="res">${out}</div>`,
  js: money + `const v = (id) => parseFloat($(id).value) || 0;
const sv = load('${key}', {});
document.querySelectorAll('.fl input,.fl select').forEach((e) => { if (sv[e.id] != null) e.value = sv[e.id]; const h = () => { sv[e.id] = e.value; keep('${key}', sv); go(); }; e.addEventListener('input', h); e.addEventListener('change', h); });
const put = (id, t) => ($(id).textContent = t);
const num = (n, d = 1) => (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toLocaleString();
` + js + `
go();`,
});
