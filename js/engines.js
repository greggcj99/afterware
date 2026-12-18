// Small app engines shared by the later shelf apps. Each returns { css, body, js } for one
// self-contained app; the config is baked into the app as JSON, so the app still runs on its own.
// Copy inside app code uses ’ so the template strings stay simple.

const J = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

export const money = `const $$ = (n) => { n = Math.round((+n || 0) * 100) / 100; return (n < 0 ? '−$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
`;
export const timing = `const beep = () => { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination); o.frequency.value = 880; g.gain.value = 0.2; o.start(); o.stop(a.currentTime + 0.5); } catch {} };
const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const hm = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
`;
export const big = '.big{text-align:center;padding:24px 16px;margin-top:18px}.big b{display:block;font:600 46px/1.1 var(--serif);margin:6px 0}';
export const sel = 'select{font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule)}';
export const seg = '.seg{display:flex;gap:6px;margin-top:14px}.seg button{flex:1;min-height:42px;padding:8px}.seg button.on{background:var(--accent);color:#fff}';
export const fieldCss = '.fl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.fl label{font-size:13px;color:var(--mute)}.fl input,.fl select{margin-top:4px;width:100%}.fl .w{grid-column:1/-1}';
export const result = '.res{padding:18px;margin-top:18px}.res div{display:flex;justify-content:space-between;padding:5px 0;gap:10px}.res .main{font:600 30px var(--serif);border-top:1px solid var(--rule);margin-top:8px;padding-top:12px}';

/* Records: a list of entries with a few fields, an optional toggle (paid, done, sent)
   and an optional total. Fields are [key, placeholder, type, suffix]; the first is the title.
   Types: text, number, money, date, time, tel, stars. */
export function records(c) {
  return {
    css: `.done{opacity:.55}.done b{text-decoration:line-through}.amt{font-weight:600;white-space:nowrap}.st{color:#ca8a04;letter-spacing:1px}.tot{margin-top:6px}
.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}.add input.w{flex:1 1 100%}.past{opacity:.55}h2.g{font:600 18px var(--serif);margin:22px 0 0}.item a{color:var(--accent);font-weight:600;text-decoration:none}${c.css || ''}`,
    body: `<h1>${c.title}</h1><div class="mute tot" id="tot">${c.sub || ''}</div><div id="list"></div>
<form class="add" id="f">${c.fields.map(([k, p, t], i) => `<input id="f_${k}" placeholder="${p}"${t === 'number' || t === 'money' || t === 'stars' ? ` type="number" step="any" min="${t === 'stars' ? 1 : 0}"${t === 'stars' ? ' max="5"' : ''}` : t === 'date' ? ' type="date"' : t === 'time' ? ' type="time"' : t === 'tel' ? ' type="tel"' : ''}${t === 'date' || t === 'time' ? ` aria-label="${p}"` : ''}${i === 0 && c.fields.length > 2 ? ' class="w"' : ''}>`).join('')}<button class="primary">${c.addLabel || 'Add'}</button></form>`,
    js: money + `const C = ${J(c)};
let s = load(C.key, C.seed);
const F = C.fields, T0 = F[0][0];
const fmt = (f, v) => { if (v == null || v === '') return ''; const t = f[2];
  if (t === 'date') return toDate(v).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: toDate(v).getFullYear() === new Date().getFullYear() ? undefined : 'numeric' });
  if (t === 'time') { const [h, m] = String(v).split(':'); const d = new Date(); d.setHours(+h, +m); return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
  if (t === 'money') return $$(v);
  if (t === 'stars') return '<span class="st">' + '★'.repeat(Math.min(5, +v)) + '☆'.repeat(Math.max(0, 5 - +v)) + '</span>';
  if (t === 'tel') return '<a href="tel:' + String(v).replace(/[^0-9+]/g, '') + '">' + esc(v) + '</a>';
  return esc(v) + (f[3] || ''); };
function row(x, i) {
  const tg = C.toggle, on = tg && x[tg.k];
  const past = C.pastFade && x[C.pastFade] && daysBetween(new Date(), x[C.pastFade]) < 0;
  const bits = F.slice(1).filter((f) => f[0] !== C.right && f[0] !== C.group).map((f) => fmt(f, x[f[0]])).filter(Boolean);
  if (C.dueIn && x[C.dueIn] && !on) { const d = daysBetween(new Date(), x[C.dueIn]); bits.unshift(d < 0 ? '<span style="color:#b8441f;font-weight:600">' + dd(-d) + ' ago</span>' : d === 0 ? '<b style="display:inline;color:var(--accent)">Today</b>' : 'in ' + dd(d)); }
  if (on && tg.note) bits.unshift(tg.note);
  return '<div class="card item' + (on ? ' done' : '') + (past ? ' past' : '') + '"><div class="t"><b>' + (F[0][2] === 'date' ? fmt(F[0], x[T0]) : esc(x[T0])) + '</b>' + (bits.length ? '<small>' + bits.join(' · ') + '</small>' : '') + '</div>' + (C.right && x[C.right] !== '' && x[C.right] != null ? '<span class="amt">' + fmt(F.find((f) => f[0] === C.right), x[C.right]) + '</span>' : '') + (tg ? '<button data-t="' + i + '">' + (on ? 'Undo' : tg.on) + '</button>' : '') + '<button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>';
}
function render() {
  if (C.sort) s.sort((a, b) => { const k = C.sort.k, A = a[k] == null ? '' : a[k], B = b[k] == null ? '' : b[k]; const r = typeof A === 'number' && typeof B === 'number' ? A - B : String(A).localeCompare(String(B)); return C.sort.desc ? -r : r; });
  if (C.toggle) s.sort((a, b) => !!a[C.toggle.k] - !!b[C.toggle.k]);
  if (C.pastFade) { const past = (x) => (x[C.pastFade] && daysBetween(new Date(), x[C.pastFade]) < 0 ? 1 : 0); s.sort((a, b) => past(a) - past(b)); }
  const all = s.map((x, i) => [x, i]);
  let h = '';
  if (C.group) { const gs = [...new Set(s.map((x) => x[C.group] || 'Other'))]; h = gs.map((g) => '<h2 class="g">' + esc(g) + '</h2><div class="list">' + all.filter(([x]) => (x[C.group] || 'Other') === g).map(([x, i]) => row(x, i)).join('') + '</div>').join(''); }
  else h = '<div class="list">' + all.map(([x, i]) => row(x, i)).join('') + '</div>';
  $('list').innerHTML = s.length ? h : '<p class="empty">' + (C.empty || 'Nothing here yet.') + '</p>';
  if (C.total) { const open = s.filter((x) => !(C.total.open && C.toggle && x[C.toggle.k])); $('tot').textContent = C.total.label.replace('#', open.length).replace('$', () => $$(open.reduce((a, x) => a + (+x[C.total.k] || 0), 0))); }
  else if (C.count) $('tot').textContent = C.count.replace('#', s.length).replace('%', C.toggle ? s.filter((x) => x[C.toggle.k]).length : 0);
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.t && s[d.t]) { const k = C.toggle.k; s[d.t][k] = s[d.t][k] ? 0 : C.toggle.stamp ? Date.now() : 1; } if (d.x && confirm('Remove ' + s[d.x][T0] + '?')) s.splice(d.x, 1); keep(C.key, s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const x = {}; F.forEach(([k, , t]) => { const v = $('f_' + k).value.trim(); x[k] = (t === 'number' || t === 'money' || t === 'stars') ? (v === '' ? '' : +v) : v; }); if (!x[T0]) return; if (C.stamp) x[C.stamp] = Date.now(); s.push(x); F.forEach(([k]) => ($('f_' + k).value = '')); keep(C.key, s); render(); };
render();`,
  };
}

/* Checklist: items in named sections, with progress and an uncheck-all button. */
export function checklist(c) {
  return {
    css: `.sec{padding:14px 16px;margin-top:14px}.sec h2{font:600 19px var(--serif);margin:0 0 4px;display:flex;justify-content:space-between}.sec h2 small{font:500 14px -apple-system,system-ui,sans-serif;color:var(--mute)}
.c{display:flex;align-items:center;gap:12px;padding:9px 0;border-top:1px solid var(--rule)}.c input{width:24px;height:24px;accent-color:var(--accent);flex:none}.c span{flex:1}.c.done span{text-decoration:line-through;color:var(--mute)}.c .x{min-height:30px}
.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:14px 0 4px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}${sel}.add select{width:120px;flex:none}.add input{min-width:0}`,
    body: `<h1>${c.title}</h1><div class="mute">${c.sub}</div><div class="bar"><i id="bar"></i></div><div class="mute" id="pr" style="font-size:14px"></div><div id="list"></div>
<form class="add" id="f"><input id="t" placeholder="Add an item"><select id="sec"></select><button class="primary">Add</button></form><button id="reset" style="width:100%;margin-top:10px">Uncheck everything</button>`,
    js: `const C = ${J(c)};
let s = load(C.key, C.sections.map(([n, items]) => ({ n, items: items.map((t) => ({ t, done: false })) })));
function render() {
  const all = s.flatMap((x) => x.items), dn = all.filter((x) => x.done).length;
  $('bar').style.width = (all.length ? (dn / all.length) * 100 : 0) + '%'; $('pr').textContent = dn + ' of ' + all.length + ' done';
  $('list').innerHTML = s.map((sec, a) => '<div class="card sec"><h2>' + esc(sec.n) + '<small>' + sec.items.filter((x) => x.done).length + '/' + sec.items.length + '</small></h2>' + sec.items.map((x, b) => '<label class="c' + (x.done ? ' done' : '') + '"><input type="checkbox" data-a="' + a + '" data-b="' + b + '"' + (x.done ? ' checked' : '') + '><span>' + esc(x.t) + '</span><button type="button" class="x" data-xa="' + a + '" data-xb="' + b + '" aria-label="Remove">✕</button></label>').join('') + '</div>').join('');
  $('sec').innerHTML = s.map((x, i) => '<option value="' + i + '">' + esc(x.n) + '</option>').join('');
}
$('list').onchange = (e) => { const d = e.target.dataset; if (d.a) { s[d.a].items[d.b].done = e.target.checked; keep(C.key, s); render(); } };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.xa) { e.preventDefault(); s[d.xa].items.splice(d.xb, 1); keep(C.key, s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const t = $('t').value.trim(); if (!t) return; s[$('sec').value].items.push({ t, done: false }); $('t').value = ''; keep(C.key, s); render(); };
$('reset').onclick = () => { if (confirm('Uncheck every item?')) { s.forEach((x) => x.items.forEach((i) => (i.done = false))); keep(C.key, s); render(); } };
render();`,
  };
}

/* Number log: one reading at a time, with the latest, an average, a trend line and an optional note. */
export function numlog(c) {
  return {
    css: `${big}svg{width:100%;height:110px;margin-top:12px}.add input{min-width:0}.add .v{flex:0 0 120px}.goal{font-weight:600}`,
    body: `<h1>${c.title}</h1><div class="card big"><span class="mute">${c.latest || 'Latest'}</span><b id="now"></b><span class="mute" id="avg"></span><svg id="g" viewBox="0 0 300 100" preserveAspectRatio="none"></svg></div>
<form class="add" id="f"><input class="v" id="v" type="number" step="any" placeholder="${c.placeholder}">${c.note ? `<input id="n" placeholder="${c.note}">` : ''}<button class="primary">Log</button></form><div class="list" id="list"></div>`,
    js: `const C = ${J(c)};
const hm = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
let s = load(C.key, C.seed.map(([d, v, n]) => ({ at: Date.now() - d * 864e5, v, n: n || '' })));
const u = (v) => (Math.round(v * 10) / 10).toLocaleString() + (C.unit ? ' ' + C.unit : '');
function render() {
  s.sort((a, b) => a.at - b.at); const last = s[s.length - 1];
  $('now').textContent = last ? u(last.v) : '–';
  const wk = s.filter((x) => Date.now() - x.at < (C.days || 7) * 864e5), av = wk.length ? wk.reduce((a, x) => a + x.v, 0) / wk.length : 0;
  $('avg').innerHTML = (wk.length ? (C.days || 7) + '-day average ' + u(av) : 'Nothing logged this week') + (C.goal ? ' · <span class="goal">goal ' + u(C.goal) + '</span>' : '');
  const pts = s.slice(-20);
  if (pts.length > 1) { const vs = pts.map((x) => x.v).concat(C.goal ? [C.goal] : []), lo = Math.min(...vs), hi = Math.max(...vs), r = hi - lo || 1, y = (v) => 92 - ((v - lo) / r) * 84;
    $('g').innerHTML = (C.goal ? '<line x1="0" x2="300" y1="' + y(C.goal) + '" y2="' + y(C.goal) + '" stroke="var(--mute)" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>' : '') + '<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke" points="' + pts.map((x, i) => (i / (pts.length - 1)) * 300 + ',' + y(x.v)).join(' ') + '"/>'; } else $('g').innerHTML = '';
  $('list').innerHTML = s.slice().reverse().slice(0, 30).map((x) => '<div class="card item"><div class="t"><b>' + u(x.v) + '</b><small>' + short(x.at) + ', ' + hm(x.at) + (x.n ? ' · ' + esc(x.n) : '') + '</small></div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('');
}
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s = s.filter((x) => x.at !== +at); keep(C.key, s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const v = parseFloat($('v').value); if (isNaN(v)) return; s.push({ at: Date.now(), v, n: C.note ? $('n').value.trim() : '' }); $('v').value = ''; if (C.note) $('n').value = ''; keep(C.key, s); render(); };
render();`,
  };
}

/* Reference: read-only sections of term and detail rows, with a search box. */
export function ref(c) {
  return {
    css: `.sec{padding:12px 16px;margin-top:14px}.sec h2{font:600 19px var(--serif);margin:0 0 4px}.r{display:flex;gap:14px;padding:9px 0;border-top:1px solid var(--rule)}.r b{flex:0 0 42%;font-weight:600}.r span{flex:1;color:var(--fg)}.note{font-size:13px;margin-top:14px}`,
    body: `<h1>${c.title}</h1><div class="mute">${c.sub}</div><input id="q" placeholder="Search" style="margin-top:12px"><div id="list"></div>${c.note ? `<p class="note mute">${c.note}</p>` : ''}`,
    js: `const C = ${J(c)};
function render() { const q = $('q').value.trim().toLowerCase();
  $('list').innerHTML = C.sections.map(([n, rows]) => { const r = rows.filter(([a, b]) => !q || (n + ' ' + a + ' ' + b).toLowerCase().includes(q)); return r.length ? '<div class="card sec"><h2>' + esc(n) + '</h2>' + r.map(([a, b]) => '<div class="r"><b>' + esc(a) + '</b><span>' + esc(b) + '</span></div>').join('') + '</div>' : ''; }).join('') || '<p class="empty">Nothing matches.</p>'; }
$('q').oninput = render; render();`,
  };
}

/* Picker: your own list of options, and a button that picks one at random (not one of the last few). */
export function picker(c) {
  return {
    css: `.big{text-align:center;padding:30px 18px;margin-top:18px;min-height:140px;display:flex;flex-direction:column;justify-content:center}.big b{display:block;font:600 28px/1.25 var(--serif);margin-top:6px}.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.chips span{display:inline-flex;align-items:center;gap:2px;padding:6px 4px 6px 12px;border-radius:6px;background:var(--card);box-shadow:0 0 0 .5px rgba(35,32,27,.16);font-size:15px}.chips .x{min-height:28px;padding:2px 8px}.add input{min-width:0}`,
    body: `<h1>${c.title}</h1><div class="mute">${c.sub}</div><div class="card big"><span class="mute" id="k">${c.kicker || 'Tap below'}</span><b id="out"></b></div><button class="primary" id="go" style="width:100%;margin-top:12px">${c.button || 'Pick one'}</button>
<div class="chips" id="list"></div><form class="add" id="f"><input id="n" placeholder="${c.placeholder || 'Add an option'}"><button>Add</button></form>`,
    js: `const C = ${J(c)};
let s = load(C.key, { items: C.items, recent: [] });
function render() { $('list').innerHTML = s.items.map((x, i) => '<span>' + esc(x) + '<button class="x" data-x="' + i + '" aria-label="Remove">✕</button></span>').join(''); }
$('go').onclick = () => { if (!s.items.length) return; const pool = s.items.filter((x) => !s.recent.includes(x)); const p = (pool.length ? pool : s.items)[Math.floor(Math.random() * (pool.length || s.items.length))]; s.recent = [p].concat(s.recent).slice(0, Math.min(3, s.items.length - 1)); $('out').textContent = p; $('k').textContent = C.result || 'How about'; keep(C.key, s); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.items.splice(x, 1); keep(C.key, s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.items.push(n); $('n').value = ''; keep(C.key, s); render(); };
render();`,
  };
}
