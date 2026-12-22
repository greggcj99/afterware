// The shelf: out and about. Each section returns its apps, as { key, cat, name, …, code }.
// Copy inside app code uses ’ so the template strings stay simple.
import { big, checklist, fieldCss, money, numlog, picker, records, ref, seg, timing } from '../engines.js';
import { D, M, R, calc, f, o, shelfOf, H } from '../kit.js';
import { Z, kit } from '../kit2.js';

export const sections = [];
// Adds a section, with the Afterware version it arrived in.
const add = (since, apps) => sections.push({ since, apps });

/* ---------- Small, personal, oddly specific ---------- */

add(38, (doc) => {
  const app = (meta, css, body, js) => doc(meta, meta.color, css, body, H + js);
  const list = [];
  const add = (o) => list.push(o);

  /* ---------------- Out and about ---------------- */

  add({ key: 'returns', cat: 'out', name: 'Returns', icon: 'receipt', color: '#0f8a7e',
    blurb: 'The shoes go back by Friday.',
    about: 'Add anything you might take back to a shop, with its return window. It counts down the days left and warns you before the window closes.',
    tags: 'return returns refund shop store receipt deadline window days exchange online order',
    code: app({ name: 'Returns', icon: 'receipt', color: '#0f8a7e' }, `.late{color:#c8322b;font-weight:700}.soon{color:#b8441f;font-weight:700}.done{opacity:.5}`,
    `<h1>Returns</h1><div class="mute">Before the window closes.</div><div class="list" id="list"></div>
<form class="add" id="f" style="flex-wrap:wrap"><input id="n" placeholder="Item and shop"><input id="d" type="number" value="30" style="width:80px;flex:none" aria-label="Days to return"><button class="primary">Add</button></form>`,
    `let s = load('returns', [{ n: 'Running shoes, Sports Hub', by: +daysAgo(-3) }, { n: 'Blue lamp, online', by: +daysAgo(-19) }]);
function render() {
  s.sort((a, b) => a.by - b.by);
  $('list').innerHTML = s.map((x, i) => { const d = daysBetween(new Date(), x.by);
    return '<div class="card item' + (x.done ? ' done' : '') + '"><div class="t"><b>' + esc(x.n) + '</b><small class="' + (x.done ? '' : d < 0 ? 'late' : d <= 3 ? 'soon' : '') + '">' + (x.done ? 'Returned' : d < 0 ? 'Window closed ' + dd(-d) + ' ago' : d === 0 ? 'Last day today' : dd(d) + ' left · by ' + short(x.by)) + '</small></div>' + (x.done ? '' : '<button data-r="' + i + '">Returned</button>') + '<button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Nothing to take back.</p>';
}
$('list').onclick = (e) => { const r = e.target.dataset.r, x = e.target.dataset.x; if (r) s[r].done = true; if (x) s.splice(x, 1); keep('returns', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('n').value.trim()) return; s.push({ n: $('n').value.trim(), by: +daysAgo(-(+$('d').value || 30)) }); $('n').value = ''; keep('returns', s); render(); };
render();`) });

  return list;
});

/* ---------- Oddly specific tools for people and for yourself ---------- */

add(39, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input{min-width:0}';

  /* ---------------- Everyday basics ---------------- */

  A('countdown', 'out', 'Countdown', 'calendar', '#2f6fe4',
    'Days until the trip, the wedding, the weekend.',
    'Add the dates you’re looking forward to, or need to be ready for. Each one shows how many days are left, soonest first.',
    'countdown days until date event trip holiday vacation birthday wedding deadline',
    `.ev{display:flex;align-items:center;gap:14px;padding:14px 12px 14px 16px}.ev .n{font:600 30px/1 var(--serif);min-width:62px;text-align:center}.ev .n small{display:block;font-size:12px;font-family:inherit;color:var(--mute);margin-top:4px}
.ev .t{flex:1}.ev .t small{color:var(--mute);font-size:14px}.past{opacity:.5}${two}.row2 input:last-child{width:150px;flex:none}`,
    `<h1>Countdown</h1><div class="mute">Soonest first.</div><div class="list" id="list"></div>
<form class="add" id="f"><div class="row2"><input id="n" placeholder="What’s coming up"><input id="d" type="date" aria-label="Date"></div><button class="primary">Add</button></form>`,
    `let s = load('countdown', [{ n: 'Lisbon trip', d: dayKey(daysAgo(-41)) }, { n: 'Mum’s birthday', d: dayKey(daysAgo(-12)) }, { n: 'Rent due', d: dayKey(daysAgo(-5)) }]);
function render() {
  const now = new Date();
  s.sort((a, b) => (daysBetween(now, a.d) < 0) - (daysBetween(now, b.d) < 0) || toDate(a.d) - toDate(b.d));
  $('list').innerHTML = s.map((x, i) => { const d = daysBetween(now, x.d);
    return '<div class="card ev' + (d < 0 ? ' past' : '') + '"><div class="n">' + (d < 0 ? '✓' : d) + '<small>' + (d < 0 ? 'done' : d === 0 ? 'today' : d === 1 ? 'day' : 'days') + '</small></div><div class="t"><b>' + esc(x.n) + '</b><br><small>' + toDate(x.d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add something to look forward to.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('countdown', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), d = $('d').value; if (!n || !d) return; s.push({ n, d }); $('n').value = $('d').value = ''; keep('countdown', s); render(); };
render();`);

  return list;
});

/* ---------- Everyday apps ---------- */

add(41, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input,.row2 select{min-width:0}';
  const sel = 'select{font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule)}';
  const big = '.big{text-align:center;padding:24px 16px;margin-top:18px}.big b{display:block;font:600 46px/1.1 var(--serif);margin:6px 0}';
  const seg = '.seg{display:flex;gap:6px;margin-top:14px}.seg button{flex:1;min-height:42px;padding:8px}.seg button.on{background:var(--accent);color:#fff}';

  /* ---------------- Out and about ---------------- */

  A('carcare', 'out', 'Car Care', 'wrench', '#7c5a3a',
    'Oil change due in 1,200 miles.',
    'Oil changes, tire rotations and other car upkeep, by mileage. Update the odometer now and then, and it tells you what’s due next.',
    'car maintenance oil change tires tire rotation service mileage odometer vehicle auto',
    `${big}.due{color:#b8441f;font-weight:600}.odo button{margin-top:6px}.add{flex-wrap:wrap}.add input{flex:1 1 40%}`,
    `<h1>Car Care</h1><div class="card big odo"><span class="mute">Odometer</span><b id="odo"></b><button id="upd">Update mileage</button></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Job, e.g. Air filter"><input id="e" type="number" min="1" placeholder="Every … miles"><button class="primary">Add</button></form>`,
    `let s = load('carcare', { odo: 48250, jobs: [{ n: 'Oil change', e: 5000, last: 44450 }, { n: 'Tire rotation', e: 7500, last: 41000 }, { n: 'Air filter', e: 15000, last: 36000 }, { n: 'Brake check', e: 20000, last: 40000 }] });
const left = (j) => j.last + j.e - s.odo;
function render() {
  $('odo').textContent = s.odo.toLocaleString() + ' mi';
  s.jobs.sort((a, b) => left(a) - left(b));
  $('list').innerHTML = s.jobs.map((j, i) => { const l = left(j);
    return '<div class="card item"><div class="t"><b>' + esc(j.n) + '</b><small class="' + (l <= 500 ? 'due' : '') + '">' + (l <= 0 ? 'Overdue by ' + (-l).toLocaleString() + ' mi' : 'Due in ' + l.toLocaleString() + ' mi') + ' · every ' + j.e.toLocaleString() + '</small></div><button data-d="' + i + '">Done</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add your first job.</p>';
}
$('upd').onclick = () => { const v = parseInt(prompt('Odometer reading', s.odo)); if (v > 0) { s.odo = v; keep('carcare', s); render(); } };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.d && s.jobs[d.d]) s.jobs[d.d].last = s.odo; if (d.x) s.jobs.splice(d.x, 1); keep('carcare', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), ev = +$('e').value; if (!n || !ev) return; s.jobs.push({ n, e: ev, last: s.odo }); $('n').value = $('e').value = ''; keep('carcare', s); render(); };
render();`);

  A('places', 'out', 'Places to Try', 'map-pin', '#e4532c',
    'That ramen place Maya mentioned.',
    'Restaurants, cafés and bars you want to try, with who recommended them. When you go, mark it as been and give it a rating.',
    'restaurants restaurant places try food cafe bar eat out recommendations list rating',
    `${seg}.st{color:#ca8a04;letter-spacing:2px}.add{flex-wrap:wrap}.add input{flex:1 1 40%}`,
    `<h1>Places to Try</h1><div class="seg" id="tabs"></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Place"><input id="w" placeholder="Who said, or a note"><button class="primary">Add</button></form>`,
    `let s = load('places', { tab: 'try', p: [{ n: 'Menya ramen', w: 'Maya says get the spicy one', r: 0 }, { n: 'Little Fig café', w: 'Near the library', r: 0 }, { n: 'Taqueria Sol', w: 'Theo', r: 0 }, { n: 'Harbor Oyster Bar', w: '', r: 4 }, { n: 'Pho 88', w: '', r: 5 }] });
function render() {
  $('tabs').innerHTML = [['try', 'To try (' + s.p.filter((x) => !x.r).length + ')'], ['been', 'Been (' + s.p.filter((x) => x.r).length + ')']].map(([k, n]) => '<button data-tab="' + k + '" class="' + (k === s.tab ? 'on' : '') + '">' + n + '</button>').join('');
  const v = s.p.map((x, i) => [x, i]).filter(([x]) => (s.tab === 'try') === !x.r);
  if (s.tab === 'been') v.sort((a, b) => b[0].r - a[0].r);
  $('list').innerHTML = v.map(([x, i]) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + (x.r ? '<span class="st">' + '★'.repeat(x.r) + '☆'.repeat(5 - x.r) + '</span> ' : '') + esc(x.w) + '</small></div>' + (x.r ? '' : '<button data-b="' + i + '">Been</button>') + '<button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">' + (s.tab === 'try' ? 'Add a place to try.' : 'Nowhere yet.') + '</p>';
}
$('tabs').onclick = (e) => { const t = e.target.dataset.tab; if (t) { s.tab = t; keep('places', s); render(); } };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.b && s.p[d.b]) { const r = parseInt(prompt('How was it, 1 to 5?', '4')); if (r >= 1 && r <= 5) s.p[d.b].r = r; } if (d.x) s.p.splice(d.x, 1); keep('places', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.p.push({ n, w: $('w').value.trim(), r: 0 }); s.tab = 'try'; $('n').value = $('w').value = ''; keep('places', s); render(); };
render();`);

  A('errands', 'out', 'Errands', 'shopping-bag', '#2f6fe4',
    'Post office, pharmacy, dry cleaner.',
    'Everything you need to do while you’re out, grouped by where you need to go, so you can plan one trip and tick things off as you go.',
    'errands errand to do todo list out town shopping stores trip pharmacy post office',
    `.g{padding:14px 16px;margin-top:14px}.g h2{font:600 19px var(--serif);margin:0 0 4px}.c{display:flex;align-items:center;gap:12px;padding:8px 0;border-top:1px solid var(--rule)}.c input{width:24px;height:24px;accent-color:var(--accent);flex:none}.c span{flex:1}.c.done span{text-decoration:line-through;color:var(--mute)}
${two}.row2 input:last-child{width:130px;flex:none}`,
    `<h1>Errands</h1><div class="mute">Grouped by where you’re going.</div><div id="list"></div>
<form class="add" id="f"><div class="row2"><input id="t" placeholder="What"><input id="w" placeholder="Where"></div><button class="primary">Add</button></form><button id="clear" style="width:100%;margin-top:10px">Clear done</button>`,
    `let s = load('errands', [['Mail the package', 'Post office'], ['Buy stamps', 'Post office'], ['Pick up prescription', 'Pharmacy'], ['Drop off suits', 'Dry cleaner'], ['Return library books', 'Library']].map(([t, w]) => ({ t, w, done: false })));
function render() {
  const where = [...new Set(s.map((x) => x.w))];
  $('list').innerHTML = where.map((w) => '<div class="card g"><h2>' + esc(w) + '</h2>' + s.map((x, i) => [x, i]).filter(([x]) => x.w === w).map(([x, i]) => '<label class="c' + (x.done ? ' done' : '') + '"><input type="checkbox" data-i="' + i + '"' + (x.done ? ' checked' : '') + '><span>' + esc(x.t) + '</span></label>').join('') + '</div>').join('') || '<p class="empty">No errands. Enjoy the day.</p>';
}
$('list').onchange = (e) => { const i = e.target.dataset.i; if (i) { s[i].done = e.target.checked; keep('errands', s); render(); } };
$('clear').onclick = () => { s = s.filter((x) => !x.done); keep('errands', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const t = $('t').value.trim(); if (!t) return; s.push({ t, w: $('w').value.trim() || 'Anywhere', done: false }); $('t').value = ''; keep('errands', s); render(); };
render();`);

  A('bucket', 'out', 'Bucket List', 'flag', '#0f8a7e',
    'See the northern lights. Done: Run a 10K.',
    'The things you want to do someday. Tick them off with the date you did them, and watch the done list grow.',
    'bucket list goals dreams life someday travel adventure experiences things to do',
    `.n{font:600 28px var(--serif)}.done{opacity:.6}.done b{text-decoration:line-through}h2{font:600 18px var(--serif);margin:22px 0 0}`,
    `<h1>Bucket List</h1><div class="mute"><span class="n" id="n"></span> done so far</div><div class="list" id="todo"></div>
<form class="add" id="f"><input id="t" placeholder="Something you want to do"><button class="primary">Add</button></form><h2>Done</h2><div class="list" id="done"></div>`,
    `let s = load('bucket', [{ t: 'See the northern lights', at: 0 }, { t: 'Learn to make fresh pasta', at: 0 }, { t: 'Visit Japan', at: 0 }, { t: 'Run a 10K', at: +daysAgo(60) }, { t: 'Go hot-air ballooning', at: +daysAgo(400) }]);
function row(x, i) { return '<div class="card item' + (x.at ? ' done' : '') + '"><div class="t"><b>' + esc(x.t) + '</b>' + (x.at ? '<small>Done ' + new Date(x.at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) + '</small>' : '') + '</div><button data-d="' + i + '">' + (x.at ? 'Undo' : 'Did it') + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }
function render() {
  const all = s.map((x, i) => [x, i]); $('n').textContent = s.filter((x) => x.at).length;
  $('todo').innerHTML = all.filter(([x]) => !x.at).map(([x, i]) => row(x, i)).join('') || '<p class="empty">Add something you want to do.</p>';
  $('done').innerHTML = all.filter(([x]) => x.at).sort((a, b) => b[0].at - a[0].at).map(([x, i]) => row(x, i)).join('');
}
const click = (e) => { const d = e.target.dataset; if (d.d && s[d.d]) s[d.d].at = s[d.d].at ? 0 : Date.now(); if (d.x) s.splice(d.x, 1); keep('bucket', s); render(); };
$('todo').onclick = click; $('done').onclick = click;
$('f').onsubmit = (e) => { e.preventDefault(); const t = $('t').value.trim(); if (!t) return; s.push({ t, at: 0 }); $('t').value = ''; keep('bucket', s); render(); };
render();`);

  A('trip', 'out', 'Trip Planner', 'plane', '#0e7490',
    'Day 1: flight at 9:40, check in at 3.',
    'Your trip, day by day: flights, check-ins, bookings and plans, in time order. Everything you’d otherwise dig through emails to find.',
    'trip travel itinerary vacation holiday plan planner flight hotel bookings schedule days',
    `.day{padding:14px 16px;margin-top:14px}.day h2{font:600 19px var(--serif);margin:0 0 6px}.e{display:flex;gap:12px;padding:8px 0;border-top:1px solid var(--rule);align-items:center}.e .tm{width:72px;color:var(--mute);font-size:15px;flex:none}.e span{flex:1}.e .x{min-height:30px}
.add{flex-wrap:wrap}.add input{flex:1 1 40%}.tt{background:none;border:0;padding:0;font:600 22px var(--serif);margin-top:6px}`,
    `<h1>Trip Planner</h1><input class="tt" id="tt" aria-label="Trip name"><div id="list"></div>
<form class="add" id="f"><input id="d" type="date" aria-label="Day"><input id="t" type="time" aria-label="Time"><input id="w" placeholder="What, e.g. Flight UA 123" style="flex:1 1 100%"><button class="primary">Add</button></form>`,
    `const D = (n) => dayKey(daysAgo(-n));
let s = load('trip', { name: 'Lisbon, May', items: [{ d: D(30), t: '09:40', w: 'Flight out, terminal B' }, { d: D(30), t: '15:00', w: 'Check in at the apartment, code 4412' }, { d: D(30), t: '19:30', w: 'Dinner booked, Taberna da Rua' }, { d: D(31), t: '10:00', w: 'Walking tour from the main square' }, { d: D(33), t: '12:15', w: 'Flight home' }] });
const tf = (t) => { if (!t) return ''; const [h, m] = t.split(':'); const d = new Date(); d.setHours(+h, +m); return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
function render() {
  $('tt').value = s.name;
  const days = [...new Set(s.items.map((x) => x.d))].sort();
  $('list').innerHTML = days.map((d, n) => '<div class="card day"><h2>Day ' + (daysBetween(days[0], d) + 1) + ' · ' + toDate(d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) + '</h2>' + s.items.map((x, i) => [x, i]).filter(([x]) => x.d === d).sort((a, b) => (a[0].t || '').localeCompare(b[0].t || '')).map(([x, i]) => '<div class="e"><span class="tm">' + tf(x.t) + '</span><span>' + esc(x.w) + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') + '</div>').join('') || '<p class="empty">Add the first plan.</p>';
}
$('tt').onchange = () => { s.name = $('tt').value; keep('trip', s); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.items.splice(x, 1); keep('trip', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(), d = $('d').value; if (!w || !d) return; s.items.push({ d, t: $('t').value, w }); $('w').value = $('t').value = ''; keep('trip', s); render(); };
render();`);

  A('worldclock', 'out', 'World Clock', 'compass', '#4338ca',
    'It’s 9 pm in London. Too late to call?',
    'The time where your friends and family live, with a note on whether it’s a good time to call. Pick from the list of cities.',
    'world clock time zone timezones cities abroad call family friends international travel',
    `.c{display:flex;align-items:center;gap:12px;padding:14px 12px 14px 16px}.c .t{flex:1}.c .tm{font:600 28px var(--serif);font-variant-numeric:tabular-nums}.ok{color:#178a4e}.bad{color:#b8441f}${sel}.add select{flex:1}`,
    `<h1>World Clock</h1><div class="mute" id="here"></div><div class="list" id="list"></div><form class="add" id="f"><select id="z"></select><button class="primary">Add</button></form>`,
    `const Z = [['Los Angeles', 'America/Los_Angeles'], ['Denver', 'America/Denver'], ['Chicago', 'America/Chicago'], ['New York', 'America/New_York'], ['Toronto', 'America/Toronto'], ['Mexico City', 'America/Mexico_City'], ['São Paulo', 'America/Sao_Paulo'], ['London', 'Europe/London'], ['Dublin', 'Europe/Dublin'], ['Paris', 'Europe/Paris'], ['Berlin', 'Europe/Berlin'], ['Madrid', 'Europe/Madrid'], ['Lisbon', 'Europe/Lisbon'], ['Athens', 'Europe/Athens'], ['Lagos', 'Africa/Lagos'], ['Nairobi', 'Africa/Nairobi'], ['Dubai', 'Asia/Dubai'], ['Mumbai', 'Asia/Kolkata'], ['Manila', 'Asia/Manila'], ['Singapore', 'Asia/Singapore'], ['Hong Kong', 'Asia/Hong_Kong'], ['Seoul', 'Asia/Seoul'], ['Tokyo', 'Asia/Tokyo'], ['Sydney', 'Australia/Sydney'], ['Auckland', 'Pacific/Auckland'], ['Honolulu', 'Pacific/Honolulu']];
let s = load('worldclock', ['Europe/London', 'Asia/Tokyo', 'America/Los_Angeles']);
const parts = (tz) => { const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', weekday: 'short', hour12: true }); const h = +new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', hour12: false }).format(new Date()) % 24; return [f.format(new Date()), h]; };
function render() {
  const local = new Date().toLocaleDateString('en-US', { weekday: 'short' });
  $('here').textContent = 'Here it’s ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  $('list').innerHTML = s.map((tz, i) => { const [txt, h] = parts(tz), name = (Z.find((z) => z[1] === tz) || [tz])[0], wd = txt.split(' ')[0].replace(',', ''), time = txt.replace(/^\\w+,? /, '');
    return '<div class="card c"><div class="t"><b>' + esc(name) + '</b><br><small class="' + (h >= 8 && h < 21 ? 'ok' : 'bad') + '">' + (h >= 8 && h < 21 ? 'Good time to call' : h >= 21 || h < 1 ? 'Late evening' : 'Probably asleep') + (wd !== local ? ' · ' + wd : '') + '</small></div><span class="tm">' + time + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add a city.</p>';
  $('z').innerHTML = Z.filter((z) => !s.includes(z[1])).map(([n, tz]) => '<option value="' + tz + '">' + n + '</option>').join('');
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('worldclock', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); if ($('z').value) { s.push($('z').value); keep('worldclock', s); render(); } };
render(); setInterval(render, 30000);`);

  A('gas', 'out', 'Gas Mileage', 'gauge', '#2f6fe4',
    '31.4 miles per gallon, 11¢ a mile.',
    'Each time you fill up, type the odometer, gallons and price. It works out your miles per gallon and what each mile costs you.',
    'gas fuel mileage mpg miles per gallon fill up car cost petrol',
    `.st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.st div{padding:14px}.st b{display:block;font:600 26px var(--serif)}.st small{color:var(--mute);font-size:13px}.add{flex-wrap:wrap}.add input{flex:1 1 28%}`,
    `<h1>Gas Mileage</h1><div class="st" id="st"></div>
<form class="add" id="f"><input id="o" type="number" min="0" placeholder="Odometer"><input id="g" type="number" step="0.001" min="0" placeholder="Gallons"><input id="c" type="number" step="0.01" min="0" placeholder="Total $"><button class="primary">Save</button></form><div class="list" id="list"></div>`,
    `let s = load('gas', [{ at: +daysAgo(30), o: 41200, g: 11.2, c: 39.1 }, { at: +daysAgo(16), o: 41548, g: 11.0, c: 37.9 }, { at: +daysAgo(3), o: 41895, g: 11.1, c: 38.6 }]);
function render() {
  s.sort((a, b) => a.o - b.o);
  const legs = s.slice(1).map((x, i) => ({ ...x, mi: x.o - s[i].o })).filter((x) => x.mi > 0 && x.g > 0);
  const last = legs[legs.length - 1], mi = legs.reduce((a, x) => a + x.mi, 0), gal = legs.reduce((a, x) => a + x.g, 0), cost = legs.reduce((a, x) => a + x.c, 0);
  $('st').innerHTML = '<div class="card"><b>' + (last ? (last.mi / last.g).toFixed(1) : '–') + '</b><small>mpg, last fill-up</small></div><div class="card"><b>' + (gal ? (mi / gal).toFixed(1) : '–') + '</b><small>mpg on average</small></div><div class="card"><b>' + (mi && cost ? Math.round((cost / mi) * 100) + '¢' : '–') + '</b><small>per mile</small></div><div class="card"><b>' + (s.length ? '$' + (s[s.length - 1].c / s[s.length - 1].g).toFixed(2) : '–') + '</b><small>a gallon, last time</small></div>';
  $('list').innerHTML = s.slice().reverse().map((x) => '<div class="card item"><div class="t"><b>' + short(x.at) + '</b><small>' + x.o.toLocaleString() + ' mi · ' + x.g + ' gal · $' + x.c.toFixed(2) + '</small></div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('');
}
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s = s.filter((x) => x.at !== +at); keep('gas', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const o = +$('o').value, g = +$('g').value; if (!o || !g) return; const top = s.length ? Math.max(...s.map((x) => x.o)) : 0; if (o <= top) { $('o').value = ''; $('o').placeholder = 'Over ' + top; return; } s.push({ at: Date.now(), o, g, c: +$('c').value || 0 }); $('o').value = $('g').value = $('c').value = ''; keep('gas', s); render(); };
render();`);

  return list;
});

/* ---------- More everyday apps ---------- */

add(42, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Out and about ---------------- */

  A('travelbudget', 'out', 'Travel Budget', 'map', '#0e7490', '€310 spent, $340 at today’s rate.',
    'Track spending on a trip in the local currency. Set the exchange rate once, and it shows each purchase and the total in your own money, against your budget.',
    'travel budget trip vacation holiday spending money currency exchange rate abroad expenses',
    {
      css: `${big}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.over{color:#b8441f}${fieldCss}.amt{text-align:right;font-size:14px;color:var(--mute)}.amt b{display:block;color:var(--fg);font-size:17px}.add input{min-width:0}`,
      body: `<h1>Travel Budget</h1><div class="card big"><span class="mute">Spent so far</span><b id="sp"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="sub"></span></div>
<div class="fl"><label>Local currency<input id="cur"></label><label>1 dollar buys<input id="rate" type="number" step="any" min="0"></label><label class="w">Budget in dollars<input id="bud" type="number" step="1" min="0"></label></div>
<form class="add" id="f"><input id="n" placeholder="What"><input id="a" type="number" step="0.01" min="0" placeholder="Local amount" style="flex:0 0 130px"><button class="primary">Add</button></form><div class="list" id="list"></div>`,
      js: money + `let s = load('travelbudget', { cur: '€', rate: 0.92, bud: 1500, items: [{ n: 'Hotel deposit', a: 180, at: +daysAgo(1) }, { n: 'Dinner', a: 64, at: +daysAgo(1) }, { n: 'Museum tickets', a: 34, at: +daysAgo(0) }, { n: 'Train', a: 32, at: +daysAgo(0) }] });
const usd = (a) => a / (s.rate || 1);
function render() {
  ['cur', 'rate', 'bud'].forEach((k) => { if (document.activeElement !== $(k)) $(k).value = s[k]; });
  const loc = s.items.reduce((a, x) => a + x.a, 0), us = usd(loc);
  $('sp').textContent = $$(us); $('sp').className = us > s.bud ? 'over' : ''; $('bar').style.width = Math.min(1, s.bud ? us / s.bud : 0) * 100 + '%';
  $('sub').textContent = esc(s.cur) + loc.toFixed(2) + ' · ' + (us > s.bud ? $$(us - s.bud) + ' over budget' : $$(s.bud - us) + ' left of ' + $$(s.bud));
  $('list').innerHTML = s.items.slice().reverse().map((x) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + short(x.at) + '</small></div><div class="amt"><b>' + esc(s.cur) + x.a.toFixed(2) + '</b>' + $$(usd(x.a)) + '</div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('');
}
['cur', 'rate', 'bud'].forEach((k) => ($(k).oninput = () => { s[k] = k === 'cur' ? $(k).value : +$(k).value || 0; keep('travelbudget', s); render(); }));
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s.items = s.items.filter((x) => x.at !== +at); keep('travelbudget', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim() || 'Spent', a = +$('a').value; if (!a) return; s.items.push({ n, a, at: Date.now() }); $('n').value = $('a').value = ''; keep('travelbudget', s); render(); };
render();`,
    });

  A('visited', 'out', 'Places Visited', 'mountain', '#3f7d3a', '14 countries, 23 states.',
    'Every country, state or city you’ve been to, with when and a note. Grouped by country so the list doubles as a travel diary.',
    'travel places visited countries states cities been map trips list diary',
    records({ key: 'visited', title: 'Places Visited', fields: [['n', 'Place, e.g. Kyoto'], ['c', 'Country'], ['y', 'Year'], ['note', 'Note']], group: 'c', sort: { k: 'y', desc: true }, count: '# places', empty: 'Add somewhere you’ve been.',
      seed: [{ n: 'Lisbon', c: 'Portugal', y: '2025', note: 'Tram 28, pastéis de nata' }, { n: 'Porto', c: 'Portugal', y: '2025', note: '' }, { n: 'Kyoto', c: 'Japan', y: '2023', note: 'Temples at sunrise' }, { n: 'Chicago', c: 'United States', y: '2024', note: 'Architecture boat tour' }, { n: 'Montreal', c: 'Canada', y: '2022', note: '' }] }));

  A('winenotes', 'out', 'Wine Notes', 'star', '#a63fc9', 'That Rioja you liked: 4 stars.',
    'Remember the wines you’ve tried, with where you had them, a star rating and a short note. Next time you’re in the shop, you know what to buy again.',
    'wine notes tasting rating ratings red white beer list liked remember drinks',
    records({ key: 'winenotes', title: 'Wine Notes', fields: [['n', 'Wine'], ['r', 'Stars, 1–5', 'stars'], ['p', 'Price $', 'money'], ['note', 'Note']], sort: { k: 'r', desc: true }, count: '# wines', empty: 'Add a wine you tried.',
      seed: [{ n: 'Rioja Crianza 2019', r: 4, p: 16, note: 'Smooth, great with steak' }, { n: 'Sancerre', r: 5, p: 28, note: 'Crisp, the one from Jo’s dinner' }, { n: 'House Pinot Grigio', r: 2, p: 9, note: 'Too sweet' }] }));

  A('tickets', 'out', 'Tickets', 'music', '#c2417a', 'Concert Friday, Section 112, Row F.',
    'Concert, game and show tickets in one place, with the date, seats and confirmation number. Upcoming first, past ones fade out.',
    'tickets concert game show theater event seats confirmation booking upcoming',
    records({ key: 'tickets', title: 'Tickets', fields: [['n', 'Event'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['seat', 'Seats'], ['conf', 'Confirmation #']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# tickets', empty: 'Add your next event.',
      seed: [{ n: 'Taylor & the Lights concert', d: D(8), t: '19:30', seat: 'Sec 112, Row F, 7–8', conf: 'TX4K29' }, { n: 'Hockey game', d: D(23), t: '19:00', seat: 'Sec 210, Row C', conf: 'GM88213' }, { n: 'The Nutcracker', d: D(-6), t: '14:00', seat: 'Balcony, Row A', conf: 'NB2210' }] }));

  return list;
});

/* ---------- More everyday apps ---------- */

add(43, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Out and about ---------------- */

  A('camping', 'out', 'Camping Checklist', 'tent', '#3f7d3a', 'Tent, stove, and the bug spray.',
    'Everything for a camping trip: shelter, kitchen, clothes and safety. Uncheck it all for the next trip.',
    'camping checklist tent gear packing outdoors hiking campsite stove sleeping bag',
    checklist({ key: 'camping', title: 'Camping Checklist', sub: 'Check it off as you pack the car.', sections: [
      ['Shelter', ['Tent and stakes', 'Sleeping bags', 'Sleeping pads', 'Pillows', 'Tarp']],
      ['Kitchen', ['Stove and fuel', 'Lighter', 'Pots and pan', 'Cooler and ice', 'Water jug', 'Plates, cups, cutlery', 'Trash bags']],
      ['Clothes', ['Rain jacket', 'Warm layer', 'Hat', 'Extra socks']],
      ['Safety', ['Headlamps', 'First aid kit', 'Bug spray', 'Sunscreen', 'Map']]] }));

  A('roadtrip', 'out', 'Road Trip Checklist', 'car', '#2f6fe4', 'Car ready, snacks packed.',
    'Get the car and the car-load ready for a long drive.',
    'road trip checklist drive car packing travel snacks tires long drive',
    checklist({ key: 'roadtrip', title: 'Road Trip Checklist', sub: 'The night before you leave.', sections: [
      ['The car', ['Check tire pressure', 'Top up washer fluid', 'Check the oil', 'Fill the tank', 'Spare tire and jack']],
      ['In the car', ['Phone mount and charger', 'Offline maps downloaded', 'Snacks and water', 'Sunglasses', 'Paper towels', 'Trash bag']],
      ['For the kids', ['Tablets charged', 'Headphones', 'Travel games', 'Pillow and blanket']]] }));

  A('daytrips', 'out', 'Day Trip Ideas', 'compass', '#ea7a24', 'Where to go this Saturday.',
    'Keep a list of places within a drive that you’d like to visit. Tap for one when the weekend comes.',
    'day trip ideas weekend outing places nearby drive random picker saturday',
    picker({ key: 'daytrips', title: 'Day Trip Ideas', sub: 'Your list of places worth a drive.', button: 'Where should we go?', placeholder: 'Add a place', items: ['The lake', 'State park trail', 'Farmers market in town', 'The aquarium', 'Apple picking', 'The beach', 'Art museum', 'Zoo'] }));

  A('traveldocs', 'out', 'Travel Documents', 'file-text', '#4338ca', 'Passport, visa, insurance.',
    'Make sure you have the paperwork for a trip abroad before you leave home.',
    'travel documents passport visa insurance international trip abroad checklist papers',
    checklist({ key: 'traveldocs', title: 'Travel Documents', sub: 'Check passports are valid 6 months past your return.', sections: [
      ['Before you book', ['Passport valid long enough', 'Check visa rules', 'Check vaccine rules']],
      ['Before you go', ['Travel insurance', 'Tell your bank', 'Copies of passports in the cloud', 'Driving permit, if renting a car', 'Hotel and flight confirmations saved offline']],
      ['In your bag', ['Passports', 'Some local cash', 'Credit card with no foreign fees', 'Plug adapter']]] }));

  A('vacationleave', 'out', 'Before You Leave Home', 'house', '#7c5a3a', 'Lights on a timer, fridge cleared.',
    'The house jobs to do before going away for a while, so you come home to no surprises.',
    'vacation leaving home checklist trip house before you go lock up mail away',
    checklist({ key: 'vacationleave', title: 'Before You Leave Home', sub: 'The day before you go.', sections: [
      ['A few days before', ['Hold the mail', 'Arrange pet care', 'Ask someone to water plants', 'Pay bills due while away']],
      ['The day you leave', ['Empty the fridge of things that spoil', 'Take out the trash', 'Turn down the thermostat', 'Unplug electronics', 'Lights on a timer', 'Lock every door and window']]] }));

  A('tippingguide', 'out', 'Tipping Guide', 'coins', '#ca8a04', 'How much for the movers?',
    'Typical tips in the United States for restaurants, deliveries, services and travel. Local customs vary.',
    'tipping guide tip how much restaurant delivery hotel movers hairdresser etiquette',
    ref({ title: 'Tipping Guide', sub: 'Typical tips in the US.', note: 'These are common guidelines, not rules. Tip more for great service.', sections: [
      ['Eating out', [['Sit-down restaurant', '18–20%'], ['Buffet', '10%'], ['Bartender', '$1–2 a drink, or 18–20%'], ['Takeout', 'Optional, up to 10%'], ['Food delivery', '15–20%, at least $3–5']]],
      ['Services', [['Hair stylist or barber', '15–20%'], ['Massage', '15–20%'], ['Movers', '$20–40 per mover for a half day'], ['House cleaner', 'One visit’s pay as a holiday tip']]],
      ['Travel', [['Hotel housekeeping', '$3–5 a night'], ['Bellhop', '$1–2 a bag'], ['Taxi or rideshare', '15–20%'], ['Tour guide', '$5–10 a person for a day']]]] }));

  A('phrases', 'out', 'Travel Phrases', 'message-circle', '#0e7490', 'Hello, thank you, where is…',
    'The handful of phrases worth knowing in Spanish, French, Italian and German. Search for what you need.',
    'travel phrases language spanish french italian german hello thank you translate basics',
    ref({ title: 'Travel Phrases', sub: 'The few words that go a long way.', sections: [
      ['Spanish', [['Hello', 'Hola'], ['Please', 'Por favor'], ['Thank you', 'Gracias'], ['Excuse me', 'Perdón'], ['Where is…?', '¿Dónde está…?'], ['How much?', '¿Cuánto cuesta?'], ['The check, please', 'La cuenta, por favor']]],
      ['French', [['Hello', 'Bonjour'], ['Please', 'S’il vous plaît'], ['Thank you', 'Merci'], ['Excuse me', 'Excusez-moi'], ['Where is…?', 'Où est…?'], ['How much?', 'C’est combien?'], ['The check, please', 'L’addition, s’il vous plaît']]],
      ['Italian', [['Hello', 'Ciao / Buongiorno'], ['Please', 'Per favore'], ['Thank you', 'Grazie'], ['Excuse me', 'Mi scusi'], ['Where is…?', 'Dov’è…?'], ['How much?', 'Quanto costa?'], ['The check, please', 'Il conto, per favore']]],
      ['German', [['Hello', 'Hallo / Guten Tag'], ['Please', 'Bitte'], ['Thank you', 'Danke'], ['Excuse me', 'Entschuldigung'], ['Where is…?', 'Wo ist…?'], ['How much?', 'Wie viel kostet das?'], ['The check, please', 'Die Rechnung, bitte']]]] }));

  A('takeout', 'out', 'Takeout Orders', 'shopping-bag', '#d93f4c', 'Everyone’s usual order.',
    'Remember what everyone gets from each takeout place, so ordering doesn’t take twenty minutes.',
    'takeout orders usual order restaurant delivery food family favourites pizza chinese',
    records({ key: 'takeout', title: 'Takeout Orders', fields: [['n', 'Who, e.g. Sam'], ['p', 'Place'], ['o', 'Their usual']], group: 'p', count: '# usual orders', empty: 'Add someone’s usual.',
      seed: [{ n: 'Sam', p: 'Golden Dragon', o: 'Kung pao chicken, no peanuts' }, { n: 'Jo', p: 'Golden Dragon', o: 'Veg lo mein' }, { n: 'Sam', p: 'Tony’s Pizza', o: 'Large pepperoni' }, { n: 'Jo', p: 'Tony’s Pizza', o: 'Margherita, extra basil' }] }));

  A('traintimes', 'out', 'My Commute Times', 'train-front', '#4338ca', 'The 7:42 from Main Street.',
    'The departures you actually use, for the train, bus or ferry, in time order. A quick look before you leave.',
    'commute times train bus ferry schedule departures timetable transit',
    records({ key: 'traintimes', title: 'My Commute Times', sub: 'Your regular departures.', fields: [['t', 'Departs', 'time'], ['r', 'Route or line'], ['f', 'From'], ['note', 'Note']], sort: { k: 't' }, count: '# departures', empty: 'Add a departure you take.',
      seed: [{ t: '07:12', r: 'Red Line', f: 'Main St', note: 'Usually crowded' }, { t: '07:42', r: 'Red Line', f: 'Main St', note: '' }, { t: '17:35', r: 'Red Line', f: 'Downtown', note: 'Home' }] }));

  A('beach', 'out', 'Beach Day', 'waves', '#0e7490', 'Sunscreen, towels, snacks.',
    'Pack for a day at the beach or the pool.',
    'beach day packing list pool sunscreen towels summer swimming checklist',
    checklist({ key: 'beach', title: 'Beach Day', sub: 'Pack the bag.', sections: [
      ['Sun', ['Sunscreen', 'Hats', 'Sunglasses', 'Umbrella']],
      ['Swim', ['Swimsuits', 'Towels', 'Goggles', 'Water shoes', 'Dry clothes']],
      ['Food', ['Water', 'Snacks', 'Cooler', 'Trash bag']]] }));

  A('carinfo', 'out', 'Car Info', 'key', '#7c5a3a', 'Plate, VIN, tire size.',
    'The details you need about your car: plate, VIN, insurance policy, tire size and the right oil.',
    'car info vin license plate insurance policy tire size oil vehicle details registration',
    records({ key: 'carinfo', title: 'Car Info', fields: [['n', 'What, e.g. VIN'], ['v', 'Detail']], right: 'v', count: '# details', empty: 'Add a detail about your car.',
      seed: [{ n: 'License plate', v: 'ABC 1234' }, { n: 'Tire size', v: '225/65R17' }, { n: 'Oil', v: '0W-20 synthetic' }, { n: 'Insurance policy', v: 'Policy 88-2031' }] }));

  return list;
});

/* ---------- Everyday apps, more of them ---------- */

add(44, (doc) => {
  const { list, A } = shelfOf(doc);

  A('dayhike', 'out', 'Day Hike Checklist', 'mountain', '#3f7d3a', 'Water, layers, map.',
    'What to bring on a day hike, based on the classic “ten essentials”.',
    'day hike checklist hiking ten essentials backpack trail water map gear',
    checklist({ key: 'dayhike', title: 'Day Hike Checklist', sub: 'Tell someone your route.', sections: [
      ['Essentials', ['Water, more than you think', 'Snacks', 'Map or downloaded route', 'Headlamp', 'First aid kit', 'Sun protection', 'Rain layer', 'Warm layer', 'Knife or multi-tool', 'Phone charged']],
      ['Nice to have', ['Trekking poles', 'Bug spray', 'Sit pad', 'Trash bag']]] }));

  A('skitrip', 'out', 'Ski Trip Checklist', 'mountain', '#2f6fe4', 'Goggles, gloves, lift pass.',
    'Everything for a ski or snowboard trip, from base layers to the lift pass.',
    'ski trip checklist snowboard packing gear goggles gloves lift pass winter',
    checklist({ key: 'skitrip', title: 'Ski Trip Checklist', sub: 'Layers, not bulk.', sections: [
      ['Wear', ['Base layers', 'Mid layer fleece', 'Ski jacket', 'Ski trousers', 'Ski socks (2 pairs)', 'Neck warmer']],
      ['Gear', ['Skis or board', 'Boots', 'Helmet', 'Goggles', 'Gloves', 'Poles']],
      ['Other', ['Lift pass', 'Sunscreen and lip balm', 'Hand warmers', 'Après clothes']]] }));

  A('flightcheck', 'out', 'Flight Day Checklist', 'plane', '#4338ca', 'ID, boarding pass, charger.',
    'What to check and carry on the day you fly.',
    'flight day checklist airport carry on boarding pass id travel packing plane',
    checklist({ key: 'flightcheck', title: 'Flight Day Checklist', sub: 'Before you leave for the airport.', sections: [
      ['Before', ['Check in online', 'Boarding pass on your phone', 'Check the gate and delays', 'Liquids in a clear bag']],
      ['Carry on', ['ID or passport', 'Phone, charger and power bank', 'Headphones', 'Medicines', 'Empty water bottle', 'Snacks', 'Jumper for the plane']]] }));

  A('flights', 'out', 'Flight Details', 'plane', '#0e7490', 'UA 482 leaves at 8:15.',
    'Your upcoming flights in one place: flight number, date, time and confirmation code.',
    'flight details itinerary confirmation number airline departure time booking',
    records({ key: 'flights', title: 'Flight Details', fields: [['n', 'Flight, e.g. UA 482 SFO→JFK'], ['d', 'Date', 'date'], ['t', 'Departs', 'time'], ['c', 'Confirmation']], sort: { k: 'd' }, pastFade: 'd', count: '# flights', empty: 'Add a flight.',
      seed: [{ n: 'UA 482 SFO → JFK', d: D(12), t: '08:15', c: 'K7QP2M' }, { n: 'UA 917 JFK → SFO', d: D(19), t: '17:40', c: 'K7QP2M' }] }));

  A('hotels', 'out', 'Hotel Stays', 'house', '#7c5a3a', 'Room 412, checkout 11.',
    'Hotels and rentals for a trip: dates, address, confirmation and check-in time.',
    'hotel stays booking reservation confirmation check in airbnb rental lodging trip',
    records({ key: 'hotels', title: 'Hotel Stays', fields: [['n', 'Hotel'], ['d', 'Check-in', 'date'], ['o', 'Check-out', 'date'], ['c', 'Confirmation or room']], sort: { k: 'd' }, pastFade: 'o', count: '# stays', empty: 'Add a stay.',
      seed: [{ n: 'The Harbor Inn', d: D(12), o: D(15), c: '#88213' }, { n: 'Cabin by the lake', d: D(15), o: D(19), c: 'Code 4512 on the door' }] }));

  A('rentalcar', 'out', 'Rental Car Checklist', 'car', '#d93f4c', 'Photos before you drive off.',
    'Picking up and returning a rental car without surprise charges.',
    'rental car checklist pick up return damage photos fuel insurance travel',
    checklist({ key: 'rentalcar', title: 'Rental Car Checklist', sub: 'Take photos at both ends.', sections: [
      ['Picking up', ['Photo every side and the wheels', 'Note any scratches on the form', 'Check the fuel level', 'Check the spare and jack', 'Know the toll rules', 'Find the lights and wipers']],
      ['Returning', ['Refuel to the same level', 'Remove your stuff', 'Photo the dash: fuel and miles', 'Get a receipt']]] }));

  A('parkingmeter', 'out', 'Parking Meter Timer', 'clock', '#ca8a04', 'Meter runs out at 3:40.',
    'Set how long you paid for, and it counts down, with a beep 10 minutes before the meter runs out. Keep the app open.',
    'parking meter timer reminder ticket expire paid parking countdown',
    {
      css: `${big}${seg}.big b{font-size:64px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Parking Meter Timer</h1><div class="seg" id="seg"></div><div class="card big"><span class="mute" id="k">Pick how long you paid for</span><b id="t"></b><span class="mute" id="e"></span></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>`,
      js: timing + `const O = [30, 60, 90, 120, 180];
let s = load('parkingmeter', { m: 60, end: 0, warned: false }), timer = null;
function show() { const left = s.end ? Math.max(0, (s.end - Date.now()) / 1000) : s.m * 60;
  if (s.end && left <= 600 && !s.warned) { s.warned = true; keep('parkingmeter', s); beep(); setTimeout(beep, 600); }
  if (s.end && left <= 0) { beep(); s.end = 0; keep('parkingmeter', s); clearInterval(timer); timer = null; $('k').textContent = 'Time’s up'; $('go').textContent = 'Start'; }
  $('t').textContent = mmss(left); $('e').textContent = s.end ? 'Runs out at ' + hm(s.end) : ''; if (s.end) $('k').textContent = left <= 600 ? 'Under 10 minutes left' : 'Meter running';
  $('go').textContent = s.end ? 'Stop' : 'Start';
  $('seg').innerHTML = O.map((x) => '<button data-m="' + x + '" class="' + (x === s.m ? 'on' : '') + '">' + (x < 60 ? x + 'm' : x / 60 + 'h') + '</button>').join(''); }
$('seg').onclick = (e) => { const m = +e.target.dataset.m; if (!m || s.end) return; s.m = m; keep('parkingmeter', s); show(); };
$('go').onclick = () => { if (s.end) { s.end = 0; clearInterval(timer); timer = null; } else { s.end = Date.now() + s.m * 60000; s.warned = false; timer = setInterval(show, 1000); } keep('parkingmeter', s); show(); };
if (s.end) timer = setInterval(show, 1000); show();`,
    });

  A('restaurantratings', 'out', 'Restaurant Ratings', 'utensils', '#c2417a', 'Get the tacos, skip the burrito.',
    'Restaurants you’ve been to, how good they were and what to order next time.',
    'restaurant ratings reviews places eaten what to order food notes stars',
    records({ key: 'restaurantratings', title: 'Restaurant Ratings', fields: [['n', 'Restaurant'], ['r', 'Rating', 'stars'], ['o', 'What to order']], sort: { k: 'r', desc: true }, count: '# restaurants', empty: 'Add a restaurant.',
      seed: [{ n: 'Taqueria El Sol', r: 5, o: 'Al pastor tacos' }, { n: 'Bella Italia', r: 4, o: 'Carbonara, skip the pizza' }, { n: 'Noodle House', r: 3, o: 'Dumplings only' }] }));

  A('concerts', 'out', 'Concerts', 'music', '#6550e8', 'Every show you’ve been to.',
    'A list of concerts and gigs you’ve seen, with the venue, date and how good it was.',
    'concerts gigs shows live music list seen venue date bands memories',
    records({ key: 'concerts', title: 'Concerts', fields: [['n', 'Artist'], ['v', 'Venue'], ['d', 'Date', 'date'], ['r', 'Rating', 'stars']], sort: { k: 'd', desc: true }, count: '# shows', empty: 'Add a concert.',
      seed: [{ n: 'The National', v: 'The Greek Theatre', d: D(-60), r: 5 }, { n: 'Local jazz trio', v: 'Blue Room', d: D(-20), r: 4 }] }));

  A('gamesattended', 'out', 'Games Attended', 'trophy', '#d93f4c', '7 wins, 3 losses in person.',
    'Sports games you’ve been to: who played, the score and where you sat.',
    'games attended sports log baseball football basketball stadium tickets score',
    records({ key: 'gamesattended', title: 'Games Attended', fields: [['n', 'Game, e.g. Giants vs Dodgers'], ['d', 'Date', 'date'], ['s', 'Score'], ['note', 'Seats or note']], sort: { k: 'd', desc: true }, toggle: { k: 'win', on: 'We won', note: 'Win' }, count: '# games, % wins', empty: 'Add a game.',
      seed: [{ n: 'Giants vs Dodgers', d: D(-100), s: '5–3', note: 'Section 132', win: 1 }, { n: 'Warriors vs Lakers', d: D(-30), s: '101–108', note: 'Upper deck' }] }));

  A('nationalparks', 'out', 'National Parks', 'tent', '#3f7d3a', '14 of 63 visited.',
    'All 63 US national parks. Tick off each one you’ve visited.',
    'national parks list visited usa yellowstone yosemite checklist travel goal',
    checklist({ key: 'nationalparks', title: 'National Parks', sub: 'The 63 US national parks.', sections: [
      ['West', ['Channel Islands', 'Crater Lake', 'Death Valley', 'Joshua Tree', 'Kings Canyon', 'Lassen Volcanic', 'Mount Rainier', 'North Cascades', 'Olympic', 'Pinnacles', 'Redwood', 'Sequoia', 'Yosemite', 'Great Basin']],
      ['Southwest', ['Arches', 'Big Bend', 'Bryce Canyon', 'Canyonlands', 'Capitol Reef', 'Carlsbad Caverns', 'Grand Canyon', 'Guadalupe Mountains', 'Mesa Verde', 'Petrified Forest', 'Saguaro', 'White Sands', 'Zion', 'Black Canyon of the Gunnison', 'Great Sand Dunes']],
      ['Rockies and Plains', ['Badlands', 'Glacier', 'Grand Teton', 'Rocky Mountain', 'Theodore Roosevelt', 'Wind Cave', 'Yellowstone']],
      ['Midwest and East', ['Acadia', 'Cuyahoga Valley', 'Gateway Arch', 'Great Smoky Mountains', 'Hot Springs', 'Indiana Dunes', 'Isle Royale', 'Mammoth Cave', 'New River Gorge', 'Shenandoah', 'Voyageurs', 'Congaree']],
      ['Florida and islands', ['Biscayne', 'Dry Tortugas', 'Everglades', 'Virgin Islands', 'American Samoa', 'Haleakalā', 'Hawaiʻi Volcanoes']],
      ['Alaska', ['Denali', 'Gates of the Arctic', 'Glacier Bay', 'Katmai', 'Kenai Fjords', 'Kobuk Valley', 'Lake Clark', 'Wrangell–St. Elias']]] }));

  A('themepark', 'out', 'Theme Park Day', 'party-popper', '#ea7a24', 'Rides first, before the lines.',
    'What to bring and how to plan a day at a theme park.',
    'theme park day checklist amusement park rides tickets plan disney packing',
    checklist({ key: 'themepark', title: 'Theme Park Day', sub: 'Arrive before opening.', sections: [
      ['Before', ['Buy tickets online', 'Download the park app', 'Pick the top 3 rides', 'Check height limits']],
      ['Bring', ['Power bank', 'Sunscreen', 'Refillable water bottles', 'Snacks', 'Poncho', 'Comfy shoes', 'Small bag']],
      ['On the day', ['Biggest rides first', 'Take a photo of where you parked', 'Pick a meeting spot if separated']]] }));

  A('cruise', 'out', 'Cruise Packing', 'waves', '#0e7490', 'Passport, formal night, lanyard.',
    'What to pack for a cruise, including the bits people forget.',
    'cruise packing list ship vacation formal night passport checklist',
    checklist({ key: 'cruise', title: 'Cruise Packing', sub: 'Carry on what you need for day one.', sections: [
      ['Documents', ['Passport', 'Cruise documents and luggage tags', 'Travel insurance', 'Credit card']],
      ['Clothes', ['Swimwear', 'Formal night outfit', 'Light jacket for evenings', 'Comfy walking shoes', 'Cover-up']],
      ['Handy', ['Lanyard for your key card', 'Motion sickness tablets', 'Sunscreen', 'Power strip without surge protector', 'Day bag for shore trips']]] }));

  A('businesstrip', 'out', 'Business Trip', 'briefcase', '#23201b', 'Laptop, charger, receipts.',
    'A packing and to-do list for a work trip.',
    'business trip packing list work travel laptop meeting receipts expenses',
    checklist({ key: 'businesstrip', title: 'Business Trip', sub: 'Keep every receipt.', sections: [
      ['Work', ['Laptop and charger', 'Presentation saved offline', 'Notebook and pen', 'Business cards', 'Badge or ID']],
      ['Clothes', ['Meeting outfits', 'Comfortable travel outfit', 'Shoes', 'Steamer or wrinkle spray']],
      ['Admin', ['Out-of-office set', 'Expense receipts envelope', 'Hotel and car confirmation']]] }));

  A('picnic', 'out', 'Picnic Basket', 'sun', '#3f7d3a', 'Blanket, bottle opener, wipes.',
    'What to pack for a picnic so nothing important is left behind.',
    'picnic basket checklist park blanket food packing outdoor lunch',
    checklist({ key: 'picnic', title: 'Picnic Basket', sub: 'Check before you go.', sections: [
      ['Setup', ['Blanket', 'Cooler and ice packs', 'Trash bag']],
      ['Eating', ['Plates and cups', 'Napkins and wipes', 'Cutlery', 'Bottle opener', 'Cutting board and knife']],
      ['Comfort', ['Sunscreen', 'Bug spray', 'Ball or frisbee', 'Hats']]] }));

  A('tailgate', 'out', 'Tailgate Checklist', 'flag', '#d93f4c', 'Grill, chairs, team colours.',
    'Everything for a tailgate before the game.',
    'tailgate checklist football game grill chairs cooler parking party',
    checklist({ key: 'tailgate', title: 'Tailgate Checklist', sub: 'Get there early.', sections: [
      ['Gear', ['Portable grill and fuel', 'Folding chairs', 'Folding table', 'Canopy', 'Cooler and ice']],
      ['Food', ['Burgers and dogs', 'Buns and condiments', 'Chips and dips', 'Drinks', 'Water']],
      ['Other', ['Tickets and parking pass', 'Team gear', 'Trash bags', 'Speaker', 'Football to throw']]] }));

  A('fishing', 'out', 'Fishing Log', 'waves', '#0e7490', 'Two bass at the lake, on a worm.',
    'Log fishing trips: where, what you caught, what bait worked and the conditions.',
    'fishing log catch fish lake river bait spot record trip',
    records({ key: 'fishing', title: 'Fishing Log', fields: [['n', 'Catch, e.g. 2 largemouth bass'], ['w', 'Where'], ['d', 'Date', 'date'], ['b', 'Bait and conditions']], sort: { k: 'd', desc: true }, count: '# trips', empty: 'Log a trip.',
      seed: [{ n: '2 largemouth bass', w: 'Miller Lake, north cove', d: D(-6), b: 'Plastic worm, cloudy' }, { n: 'Nothing', w: 'River bend', d: D(-20), b: 'Spinner, too windy' }] }));

  A('birds', 'out', 'Bird Sightings', 'leaf', '#ca8a04', 'First cardinal of the year.',
    'Log the birds you spot, where and when, and build your own life list.',
    'bird sightings birding birdwatching life list species log nature',
    records({ key: 'birds', title: 'Bird Sightings', fields: [['n', 'Bird'], ['w', 'Where'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, count: '# sightings', empty: 'Log a bird.',
      seed: [{ n: 'Northern cardinal', w: 'Backyard feeder', d: D(-1) }, { n: 'Great blue heron', w: 'River trail', d: D(-9) }, { n: 'Red-tailed hawk', w: 'Highway', d: D(-15) }] }));

  A('evcharging', 'out', 'EV Charging Log', 'zap', '#3f7d3a', '42 kWh for $11.',
    'Log electric car charging sessions: where, how much energy and what it cost.',
    'ev charging log electric car kwh cost charger supercharger home public',
    records({ key: 'evcharging', title: 'EV Charging Log', fields: [['w', 'Where'], ['d', 'Date', 'date'], ['k', 'kWh', 'number', ' kWh'], ['c', 'Cost', 'money']], sort: { k: 'd', desc: true }, right: 'c', total: { k: 'c', label: '# sessions, $ in all' }, empty: 'Log a charge.',
      seed: [{ w: 'Home', d: D(-2), k: 42, c: 6.7 }, { w: 'Supercharger, I-5', d: D(-9), k: 55, c: 22 }] }));

  A('dashlights', 'out', 'Dashboard Lights', 'gauge', '#ea7a24', 'What that orange light means.',
    'What common dashboard warning lights mean and how urgent they are. Your car’s manual has the final word.',
    'dashboard lights warning light meaning check engine car symbols oil tire pressure',
    ref({ title: 'Dashboard Lights', sub: 'Red: stop soon. Amber: get it checked.', note: 'Symbols vary by car. Check your owner’s manual.', sections: [
      ['Red: stop safely', [['Oil can', 'Low oil pressure. Stop and turn off the engine.'], ['Thermometer', 'Engine overheating. Stop and let it cool.'], ['Battery', 'Charging problem. Get to a garage.'], ['Brake (!)', 'Brake problem or handbrake on.']]],
      ['Amber: check soon', [['Engine outline', 'Check engine. Flashing means stop.'], ['Tire with (!)', 'Low tire pressure.'], ['ABS', 'Anti-lock brakes off; brakes still work.'], ['Fuel pump', 'Low fuel.'], ['Car with wavy lines', 'Traction control working or off.']]]] }));

  A('runroutes', 'out', 'Running Routes', 'map', '#2f6fe4', 'The 5K loop by the river.',
    'Your favourite running or walking routes, with distance and notes like hills or water fountains.',
    'running routes walking loops distance map 5k favourite paths hills',
    records({ key: 'runroutes', title: 'Running Routes', fields: [['n', 'Route'], ['mi', 'Distance', 'number', ' mi'], ['note', 'Notes']], sort: { k: 'mi' }, count: '# routes', empty: 'Add a route.',
      seed: [{ n: 'River loop', mi: 3.1, note: 'Flat, water fountain at halfway' }, { n: 'Park hills', mi: 4.5, note: 'Two big hills' }, { n: 'Long Sunday route', mi: 8, note: '' }] }));

  A('playgrounds', 'out', 'Playgrounds', 'smile', '#c2417a', 'The one with the big slide and toilets.',
    'Rate local playgrounds and parks for the kids, with notes on shade, toilets and age range.',
    'playgrounds parks kids rating toilets shade toddlers local places',
    records({ key: 'playgrounds', title: 'Playgrounds', fields: [['n', 'Playground'], ['r', 'Rating', 'stars'], ['note', 'Shade, toilets, ages']], sort: { k: 'r', desc: true }, count: '# playgrounds', empty: 'Add a playground.',
      seed: [{ n: 'Riverside Park', r: 5, note: 'Toilets, big slide, shade' }, { n: 'Oak St playground', r: 3, note: 'Good for toddlers, no shade' }] }));

  A('weekendplans', 'out', 'Weekend Plans', 'calendar', '#0f8a7e', 'Saturday: market. Sunday: hike.',
    'What’s planned for the weekend, by day, so everyone knows the plan.',
    'weekend plans saturday sunday schedule family activities plan',
    records({ key: 'weekendplans', title: 'Weekend Plans', fields: [['n', 'Plan'], ['d', 'Day, e.g. Saturday'], ['t', 'Time', 'time']], group: 'd', sort: { k: 't' }, toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# plans', empty: 'Add a plan.',
      seed: [{ n: 'Farmers market', d: 'Saturday', t: '09:00' }, { n: 'Leo’s soccer game', d: 'Saturday', t: '11:00' }, { n: 'Hike, then brunch', d: 'Sunday', t: '08:30' }] }));

  A('souvenirs', 'out', 'Souvenirs', 'shopping-bag', '#b45309', 'Something for everyone back home.',
    'Who to bring something back for, ideas and a budget. Tick them off as you buy.',
    'souvenirs gifts travel bring back presents trip list budget',
    records({ key: 'souvenirs', title: 'Souvenirs', fields: [['n', 'Who'], ['i', 'Idea'], ['a', 'Budget', 'money']], toggle: { k: 'got', on: 'Bought', note: 'Bought' }, right: 'a', total: { k: 'a', label: '# people, $ budget' }, empty: 'Add someone to bring something back for.',
      seed: [{ n: 'Mum', i: 'Local honey', a: 15 }, { n: 'Neighbour (fed the cat)', i: 'Chocolates', a: 10 }, { n: 'Kids', i: 'T-shirts', a: 30 }] }));

  A('tripjournal', 'out', 'Trip Journal', 'notebook-pen', '#6550e8', 'Day 3: the best gelato.',
    'A few lines a day while travelling: where you went and what you want to remember.',
    'trip journal travel diary vacation memories daily notes holiday',
    records({ key: 'tripjournal', title: 'Trip Journal', fields: [['d', 'Date', 'date'], ['w', 'Where'], ['n', 'What happened']], sort: { k: 'd', desc: true }, count: '# days written', empty: 'Write about today.',
      seed: [{ d: D(-1), w: 'Florence', n: 'Climbed the Duomo, best gelato of the trip at sunset.' }, { d: D(-2), w: 'Florence', n: 'Train from Rome. Got lost, found a great little bakery.' }] }));

  A('toiletries', 'out', 'Toiletry Bag', 'droplets', '#0e7490', 'Toothbrush, meds, contact case.',
    'A checklist for your wash bag so nothing gets left in the bathroom at home.',
    'toiletry bag wash bag checklist travel toiletries packing liquids',
    checklist({ key: 'toiletries', title: 'Toiletry Bag', sub: 'Liquids under 100 ml for carry-on.', sections: [
      ['Daily', ['Toothbrush and toothpaste', 'Deodorant', 'Hairbrush or comb', 'Skincare', 'Razor']],
      ['Shower', ['Shampoo and conditioner', 'Body wash']],
      ['Health', ['Medicines', 'Painkillers', 'Plasters', 'Contact lenses and case', 'Glasses']]] }));

  A('carkit', 'out', 'Car Emergency Kit', 'car', '#d93f4c', 'Jumper cables in the trunk?',
    'What to keep in the car in case of a breakdown or bad weather.',
    'car emergency kit breakdown jumper cables flashlight first aid winter trunk',
    checklist({ key: 'carkit', title: 'Car Emergency Kit', sub: 'Check it twice a year.', sections: [
      ['Breakdown', ['Jumper cables', 'Tire inflator or spare checked', 'Flashlight', 'Warning triangle', 'Phone charger']],
      ['Comfort', ['Blanket', 'Water', 'Snack bars', 'Rain poncho']],
      ['Winter', ['Ice scraper', 'Small shovel', 'Sand or kitty litter for grip', 'Gloves and hat']], ['Other', ['First aid kit', 'Paper map']]] }));

  A('bikecare', 'out', 'Bike Check', 'bike', '#3f7d3a', 'Tires, brakes, chain.',
    'A quick check before a ride and a monthly look-over for your bike.',
    'bike check maintenance bicycle tires brakes chain lube abc check safety',
    checklist({ key: 'bikecare', title: 'Bike Check', sub: 'Air, brakes, chain.', sections: [
      ['Before a ride', ['Tires pumped', 'Brakes grip', 'Quick releases closed', 'Lights charged', 'Helmet']],
      ['Monthly', ['Clean and lube the chain', 'Check tires for cuts', 'Check brake pads', 'Tighten bolts', 'Check gears shift smoothly']]] }));

  A('boatday', 'out', 'Boat Day', 'waves', '#2f6fe4', 'Life jackets for everyone.',
    'What to bring and check before a day on the water.',
    'boat day checklist boating lake life jackets kayak paddle board water safety',
    checklist({ key: 'boatday', title: 'Boat Day', sub: 'Check the weather first.', sections: [
      ['Safety', ['Life jacket for everyone', 'Whistle', 'Phone in a dry bag', 'Tell someone your plans']],
      ['Comfort', ['Sunscreen', 'Hats and sunglasses', 'Towels', 'Water and snacks', 'Cooler']],
      ['Boat', ['Fuel checked', 'Anchor and lines', 'Registration on board']]] }));

  A('festival', 'out', 'Festival Checklist', 'music', '#c2417a', 'Earplugs, power bank, poncho.',
    'What to pack for a music festival or a long day at an outdoor event.',
    'festival checklist music festival packing outdoor event camping tickets',
    checklist({ key: 'festival', title: 'Festival Checklist', sub: 'Pack light, pack smart.', sections: [
      ['Must have', ['Ticket or wristband', 'ID', 'Phone and power bank', 'Card and some cash']],
      ['Comfort', ['Earplugs', 'Sunscreen', 'Refillable water bottle', 'Rain poncho', 'Comfy shoes', 'Hand sanitizer']],
      ['If camping', ['Tent', 'Sleeping bag', 'Headlamp', 'Wet wipes']]] }));

  A('volunteer', 'out', 'Volunteer Hours', 'heart', '#0f8a7e', '38 hours this year.',
    'Log volunteer hours for school, work or just to see what you’ve given.',
    'volunteer hours log community service charity school requirement record',
    records({ key: 'volunteer', title: 'Volunteer Hours', fields: [['n', 'Where'], ['d', 'Date', 'date'], ['h', 'Hours', 'number', ' h']], sort: { k: 'd', desc: true }, right: 'h', count: '# times volunteered', empty: 'Log some hours.',
      seed: [{ n: 'Food bank', d: D(-4), h: 3 }, { n: 'Park clean-up', d: D(-18), h: 2.5 }, { n: 'School book fair', d: D(-30), h: 4 }] }));

  A('theatershows', 'out', 'Shows Seen', 'film', '#4338ca', 'Hamilton, row J, worth it.',
    'Plays, musicals, comedy and dance you’ve seen, with where, when and how good.',
    'theatre theater shows plays musicals broadway comedy seen list',
    records({ key: 'theatershows', title: 'Shows Seen', fields: [['n', 'Show'], ['v', 'Venue'], ['d', 'Date', 'date'], ['r', 'Rating', 'stars']], sort: { k: 'd', desc: true }, count: '# shows', empty: 'Add a show.',
      seed: [{ n: 'Hamilton', v: 'Orpheum Theatre', d: D(-80), r: 5 }, { n: 'Stand-up night', v: 'The Laugh Club', d: D(-25), r: 3 }] }));

  A('coffeespots', 'out', 'Coffee Spots', 'coffee', '#7c5a3a', 'Good wifi, great flat white.',
    'Cafés you like, rated, with notes on coffee, seats and wifi for working.',
    'coffee spots cafes coffee shops wifi work remote rating favourite',
    records({ key: 'coffeespots', title: 'Coffee Spots', fields: [['n', 'Café'], ['r', 'Rating', 'stars'], ['note', 'Coffee, seats, wifi']], sort: { k: 'r', desc: true }, count: '# cafés', empty: 'Add a café.',
      seed: [{ n: 'Bluebird Coffee', r: 5, note: 'Flat white, good wifi, plugs' }, { n: 'Corner Bakery', r: 4, note: 'Great pastries, few seats' }] }));

  A('drivetimes', 'out', 'Drive Times', 'map-pin', '#ea7a24', 'Grandma’s: 2 h 15 without traffic.',
    'How long it takes to get to the places you go, and the best time to leave.',
    'drive times travel time distance places directions best time to leave traffic',
    records({ key: 'drivetimes', title: 'Drive Times', fields: [['n', 'Place'], ['m', 'Minutes', 'number', ' min'], ['note', 'Best time to leave']], sort: { k: 'm' }, right: 'm', count: '# places', empty: 'Add a place.',
      seed: [{ n: 'School', m: 12, note: 'Before 7:45' }, { n: 'Airport', m: 45, note: 'Add 30 min at rush hour' }, { n: 'Grandma’s', m: 135, note: 'Leave before 8 on Saturdays' }] }));

  return list;
});

/* ---------- Driving and travel ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);

  A('tirepressure', 'out', 'Tire Pressure', 'gauge', '#23201b', '34 psi, all four.',
    'Log your tire pressure checks. The right number is on the sticker inside the driver’s door.',
    'tire pressure log psi check car tyres inflate',
    numlog({ key: 'tirepressure', title: 'Tire Pressure', placeholder: 'psi', unit: 'psi', latest: 'Last check', note: 'Which tire', days: 60, seed: [[45, 33, 'All'], [20, 31, 'Front left low'], [2, 34, 'All']] }));

  A('tolls', 'out', 'Tolls', 'receipt', '#ca8a04', '$46 in tolls this month.',
    'Tolls you paid, so you can check the bill or claim them for work.',
    'tolls log toll road bridge ezpass charges work claim',
    records({ key: 'tolls', title: 'Tolls', fields: [['n', 'Road or bridge'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# tolls, $ in all' }, empty: 'Add a toll.',
      seed: [{ n: 'Bridge', d: D(-2), a: 6.5 }, { n: 'Turnpike', d: D(-9), a: 12.25 }] }));

  A('commutecost', 'out', 'Commute Cost', 'car', '#2f6fe4', 'Driving to work: $214 a month.',
    'What your commute costs a month and a year: gas, parking and tolls.',
    'commute cost driving to work gas parking tolls monthly yearly calculator',
    calc('commutecost', 'Commute Cost', '',
      f('mi', 'Miles each way', 15) + f('mpg', 'Car mpg', 28) + f('gp', 'Gas price ($/gal)', 3.4) + f('pk', 'Parking and tolls a day ($)', 4) + f('d', 'Days a month', 20, undefined, true),
      R('day', 'Each day') + R('yr', 'A year') + M('mo', 'A month'),
      `function go() { const day = (v('mi') * 2 / Math.max(1, v('mpg'))) * v('gp') + v('pk'); put('day', $$(day)); put('mo', $$(day * v('d'))); put('yr', $$(day * v('d') * 12)); }`));

  A('rides', 'out', 'Taxi and Rideshare', 'car', '#23201b', '$38 on rides this week.',
    'Rides you took, where to and what they cost, for budgets and work claims.',
    'taxi rideshare uber lyft rides cost log expense',
    records({ key: 'rides', title: 'Taxi and Rideshare', fields: [['n', 'From → to'], ['d', 'Date', 'date'], ['a', 'Cost', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# rides, $ in all' }, empty: 'Add a ride.',
      seed: [{ n: 'Home → airport', d: D(-3), a: 38 }, { n: 'Restaurant → home', d: D(-10), a: 14.5 }] }));

  A('accident', 'out', 'Car Accident Steps', 'car', '#d93f4c', 'Stay calm. Photos first.',
    'What to do after a car accident, step by step, so you don’t forget anything while shaken up.',
    'car accident steps what to do crash insurance photos police exchange information',
    checklist({ key: 'accident', title: 'Car Accident Steps', sub: 'If anyone is hurt, call 911 first.', sections: [
      ['Right away', ['Check everyone is OK', 'Hazard lights on, move out of traffic if safe', 'Call police if needed']],
      ['Swap and record', ['Other driver’s name and phone', 'Their insurance and policy number', 'Their plate and car', 'Photos of both cars and the scene', 'Witness names and numbers']],
      ['After', ['Call your insurer', 'Don’t admit fault', 'Get a copy of the police report']]] }));

  A('flattire', 'out', 'Changing a Tire', 'wrench', '#23201b', 'Loosen the nuts before jacking.',
    'How to change a flat tire, step by step.',
    'flat tire change spare jack lug nuts how to steps car',
    ref({ title: 'Changing a Tire', sub: 'Step by step.', note: 'Spare “donut” tires: max 50 mph, about 70 miles.', sections: [
      ['Steps', [['1', 'Park on flat ground, hazards on, handbrake on'], ['2', 'Loosen the lug nuts half a turn'], ['3', 'Jack the car up at the jack point'], ['4', 'Take off the nuts and the tire'], ['5', 'Put the spare on, nuts finger-tight'], ['6', 'Lower the car, then tighten in a star pattern'], ['7', 'Check the spare’s pressure soon']]]] }));

  A('jumpstart', 'out', 'Jump-Starting a Car', 'zap', '#ca8a04', 'Red to dead, red to good.',
    'The order to connect jumper cables, so nobody gets a shock.',
    'jump start car battery dead jumper cables order red black',
    ref({ title: 'Jump-Starting a Car', sub: 'In this order.', sections: [
      ['Connect', [['1', 'Red to the dead battery +'], ['2', 'Red to the good battery +'], ['3', 'Black to the good battery −'], ['4', 'Black to bare metal on the dead car']]],
      ['Then', [['5', 'Start the good car, wait 2 minutes'], ['6', 'Start the dead car'], ['7', 'Remove cables in reverse order'], ['8', 'Drive 20 minutes to charge']]]] }));

  A('roadsnacks', 'out', 'Road Trip Snacks', 'shopping-bag', '#ea7a24', 'Pretzels, grapes, gum.',
    'Snacks and drinks to pack for a long drive. Check them off as you pack.',
    'road trip snacks car food drive pack list',
    checklist({ key: 'roadsnacks', title: 'Road Trip Snacks', sub: 'Less mess, less sugar.', sections: [
      ['Snacks', ['Pretzels', 'Grapes', 'Cheese sticks', 'Granola bars', 'Crackers', 'Apple slices', 'Trail mix']],
      ['Drinks and extras', ['Water bottles', 'Gum or mints', 'Napkins and wipes', 'Trash bag']]] }));

  A('learnerhours', 'out', 'Learner Driving Hours', 'car', '#3f7d3a', '32 of 50 hours done.',
    'Log practice driving for a learner’s permit, with day and night hours.',
    'learner driver practice hours permit log teen driving night hours',
    records({ key: 'learnerhours', title: 'Learner Driving Hours', fields: [['d', 'Date', 'date'], ['h', 'Hours', 'number', ' h'], ['note', 'Night, highway, rain…']], sort: { k: 'd', desc: true }, right: 'h', total: { k: 'h', label: '# drives, $ hours' }, empty: 'Log a drive.',
      seed: [{ d: D(-1), h: 1, note: 'Highway' }, { d: D(-4), h: 1.5, note: 'Night' }, { d: D(-7), h: 0.5, note: 'Parking lot' }] }));

  A('carshopping', 'out', 'Car Shopping', 'car', '#2f6fe4', 'The blue CR-V drove nicely.',
    'Cars you looked at or test drove: price, mileage and what you thought.',
    'car shopping test drive compare used new price mileage notes',
    records({ key: 'carshopping', title: 'Car Shopping', fields: [['n', 'Car'], ['p', 'Price', 'money'], ['mi', 'Miles', 'number', ' mi'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'p', count: '# cars looked at', empty: 'Add a car.',
      seed: [{ n: '2021 Honda CR-V', p: 24500, mi: 38000, r: 4 }, { n: '2020 Toyota RAV4', p: 25900, mi: 45000, r: 4 }] }));

  A('usedcar', 'out', 'Used Car Checklist', 'car', '#7c5a3a', 'Ask for the service records.',
    'What to check and ask before you buy a used car.',
    'used car buying checklist inspect test drive questions history',
    checklist({ key: 'usedcar', title: 'Used Car Checklist', sub: 'Bring a friend and a flashlight.', sections: [
      ['Look', ['Rust underneath', 'Tire wear is even', 'Fluids under the car', 'All lights work', 'Panels line up (no repaint)']],
      ['Drive', ['Starts cold', 'Brakes straight', 'No warning lights', 'AC and heat work', 'No odd noises']],
      ['Paperwork', ['History report', 'Service records', 'Title in seller’s name', 'Mechanic inspection']]] }));

  A('carrenewals', 'out', 'Car Renewals', 'calendar', '#d93f4c', 'Registration due in 3 weeks.',
    'Registration, inspection, insurance and licence renewal dates for each car and driver.',
    'car registration renewal inspection insurance drivers licence due dates',
    records({ key: 'carrenewals', title: 'Car Renewals', fields: [['n', 'What'], ['d', 'Due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Renewed' }, count: '# renewals', empty: 'Add a renewal.',
      seed: [{ n: 'Registration', d: D(21) }, { n: 'Inspection', d: D(80) }, { n: 'Insurance', d: D(140) }, { n: 'Driver’s licence', d: D(600) }] }));

  A('carryon', 'out', 'Carry-On Rules', 'package', '#0e7490', 'Liquids: 3.4 oz, one bag.',
    'What you can and can’t take in your carry-on bag through US airport security.',
    'carry on rules tsa liquids 3-1-1 airport security what can i bring plane',
    ref({ title: 'Carry-On Rules', sub: 'US airport security. Check your airline too.', note: 'Rules change. Check the TSA site before you fly.', sections: [
      ['Liquids', [['3-1-1', '3.4 oz (100 ml) bottles, in 1 quart bag, 1 bag each'], ['Allowed bigger', 'Baby formula, medicine (tell the officer)'], ['Empty water bottle', 'Fine, fill it after security']]],
      ['Carry-on only', [['Spare batteries and power banks', 'Never in checked bags'], ['E-cigarettes', 'Carry-on only']]],
      ['Checked only', [['Knives', 'Any size'], ['Tools over 7 in', 'Checked']]]] }));

  A('jetlag', 'out', 'Jet Lag Plan', 'moon', '#4338ca', 'Go to bed an hour earlier each night.',
    'Shift your bedtime gradually before a trip so jet lag is milder.',
    'jet lag plan time zone travel sleep shift bedtime adjust',
    calc('jetlag', 'Jet Lag Plan', 'About one hour a day.',
      f('z', 'Time difference (hours)', 6) + f('dir', 'Flying', '', o([['e', 'East'], ['w', 'West']])) + f('b', 'Usual bedtime (24 h)', 22, undefined, true),
      R('tip', 'Each night before') + M('d', 'Days to adjust'),
      `function go() { const z = Math.abs(v('z')), e = $('dir').value === 'e'; put('d', Math.ceil(z / (e ? 1 : 1.5)) + ' days'); put('tip', e ? 'Bed an hour earlier, morning light' : 'Bed an hour later, evening light'); }`));

  A('vacationdays', 'out', 'Vacation Days', 'sun', '#ea7a24', '9 days left this year.',
    'Track the days off you’ve used and booked, and how many are left.',
    'vacation days pto time off leave left used booked holiday allowance',
    records({ key: 'vacationdays', title: 'Vacation Days', fields: [['n', 'What for'], ['d', 'Starts', 'date'], ['k', 'Days', 'number']], sort: { k: 'd' }, right: 'k', total: { k: 'k', label: '# breaks, $ days taken' }, pastFade: 'd', empty: 'Add some time off.',
      seed: [{ n: 'Beach week', d: D(-120), k: 5 }, { n: 'Long weekend', d: D(-40), k: 2 }, { n: 'Holidays', d: D(10), k: 4 }] }));

  A('hotelcheck', 'out', 'Hotel Room Check', 'key', '#6550e8', 'Check the mattress seams.',
    'Quick checks when you get to a hotel room.',
    'hotel room check bed bugs safe fire exit arrival travel',
    checklist({ key: 'hotelcheck', title: 'Hotel Room Check', sub: 'When you walk in.', sections: [
      ['Check', ['Bed bugs: mattress seams', 'Door locks and chain', 'Fire exit route', 'Safe works', 'AC and hot water', 'Wi-Fi password']],
      ['Before you leave', ['Under the bed', 'Phone charger', 'The safe', 'Bathroom hooks']]] }));

  A('plugs', 'out', 'Plug Adapters', 'zap', '#ca8a04', 'UK: type G, 230 V.',
    'Which plug type and voltage each country uses, so you pack the right adapter.',
    'plug adapter travel outlet type voltage country europe uk power',
    ref({ title: 'Plug Adapters', sub: 'Plug type · voltage.', note: 'Most phone and laptop chargers work on any voltage. Hair dryers often don’t.', sections: [
      ['Americas', [['USA, Canada, Mexico', 'A/B · 120 V'], ['Brazil', 'N · 127/220 V']]],
      ['Europe', [['UK, Ireland', 'G · 230 V'], ['Most of Europe', 'C/F · 230 V'], ['Italy', 'C/F/L · 230 V'], ['Switzerland', 'C/J · 230 V']]],
      ['Elsewhere', [['Japan', 'A/B · 100 V'], ['China', 'A/C/I · 220 V'], ['India', 'C/D/M · 230 V'], ['Australia, NZ', 'I · 230 V'], ['South Africa', 'M/N · 230 V']]]] }));

  A('drivingabroad', 'out', 'Driving Abroad', 'map', '#3f7d3a', 'UK and Japan drive on the left.',
    'Which side of the road countries drive on, and what to bring to drive abroad.',
    'driving abroad left side road international driving permit rental countries',
    ref({ title: 'Driving Abroad', sub: 'Check local rules too.', sections: [
      ['Drive on the left', [['Europe', 'UK, Ireland, Malta, Cyprus'], ['Asia', 'Japan, India, Thailand, Singapore'], ['Oceania', 'Australia, New Zealand'], ['Africa', 'South Africa, Kenya']]],
      ['Bring', [['Licence', 'Your home licence'], ['International Driving Permit', 'Needed in some countries'], ['Rental papers', 'And proof of insurance']]]] }));

  A('emergencynumbers', 'out', 'Emergency Numbers', 'phone', '#d93f4c', 'Europe: 112.',
    'The emergency phone number in countries you might visit.',
    'emergency numbers abroad 911 112 999 000 police ambulance travel',
    ref({ title: 'Emergency Numbers', sub: 'Police, fire, ambulance.', note: '112 works from most mobile phones in Europe and many other places.', sections: [
      ['Numbers', [['USA, Canada', '911'], ['Most of Europe', '112'], ['UK', '999 or 112'], ['Australia', '000'], ['New Zealand', '111'], ['Japan', '110 police · 119 ambulance'], ['India', '112'], ['Mexico', '911']]]] }));

  A('postcards', 'out', 'Postcards Sent', 'mail', '#c2417a', 'Sent 6 from Lisbon.',
    'Who you sent postcards to and from where, so nobody is missed next trip.',
    'postcards sent travel list who addresses trip',
    records({ key: 'postcards', title: 'Postcards Sent', fields: [['n', 'To'], ['w', 'From where'], ['d', 'Sent', 'date']], sort: { k: 'd', desc: true }, count: '# postcards', empty: 'Add a postcard.',
      seed: [{ n: 'Grandma', w: 'Lisbon', d: D(-30) }, { n: 'Office', w: 'Lisbon', d: D(-30) }] }));

  A('longflight', 'out', 'Long Flight Kit', 'plane', '#2f6fe4', 'Neck pillow, socks, snacks.',
    'What to bring on a long flight to be comfortable.',
    'long flight kit packing comfort neck pillow headphones overnight plane',
    checklist({ key: 'longflight', title: 'Long Flight Kit', sub: 'In your personal item.', sections: [
      ['Comfort', ['Neck pillow', 'Eye mask', 'Earplugs', 'Warm socks', 'Hoodie or scarf']],
      ['Keep busy', ['Headphones', 'Downloaded shows', 'Book', 'Power bank and cable']],
      ['Health', ['Empty water bottle', 'Snacks', 'Lip balm and moisturiser', 'Medicines', 'Toothbrush']]] }));

  A('frequentflyer', 'out', 'Travel Numbers', 'hash', '#4338ca', 'Known traveler number handy.',
    'Frequent flyer, hotel and known traveler numbers, ready when you book.',
    'frequent flyer number known traveler tsa precheck global entry hotel rewards booking',
    records({ key: 'frequentflyer', title: 'Travel Numbers', fields: [['n', 'Program'], ['c', 'Number'], ['w', 'Whose']], group: 'w', count: '# numbers', empty: 'Add a number.',
      seed: [{ n: 'Known Traveler (PreCheck)', c: 'TT12345', w: 'Me' }, { n: 'Airline miles', c: 'AB123456', w: 'Me' }] }));

  A('airportcodes', 'out', 'Airport Codes', 'plane', '#0e7490', 'ORD is Chicago O’Hare.',
    'Codes for big airports, so luggage tags and boards make sense.',
    'airport codes iata three letter lax jfk ord list',
    ref({ title: 'Airport Codes', sub: 'Search by city or code.', sections: [
      ['US', [['ATL', 'Atlanta'], ['BOS', 'Boston'], ['DEN', 'Denver'], ['DFW', 'Dallas–Fort Worth'], ['JFK', 'New York JFK'], ['LGA', 'New York LaGuardia'], ['LAS', 'Las Vegas'], ['LAX', 'Los Angeles'], ['MCO', 'Orlando'], ['MIA', 'Miami'], ['ORD', 'Chicago O’Hare'], ['SEA', 'Seattle'], ['SFO', 'San Francisco']]],
      ['World', [['LHR', 'London Heathrow'], ['CDG', 'Paris'], ['AMS', 'Amsterdam'], ['FRA', 'Frankfurt'], ['DXB', 'Dubai'], ['HND', 'Tokyo Haneda'], ['YYZ', 'Toronto'], ['CUN', 'Cancún'], ['SYD', 'Sydney']]]] }));

  A('bagweight', 'out', 'Bag Weight', 'scale', '#7c5a3a', '22 kg is 48.5 lb. Under 50.',
    'Convert your bag’s weight and see how close you are to the airline limit.',
    'bag weight luggage limit 50 lb 23 kg checked baggage overweight convert',
    calc('bagweight', 'Bag Weight', 'Weigh yourself with and without the bag.',
      f('w', 'Bag weight', 22) + f('u', 'In', '', o([['kg', 'kg'], ['lb', 'lb']])) + f('lim', 'Limit', '', o([['50', '50 lb / 23 kg'], ['70', '70 lb / 32 kg'], ['22', '22 lb / 10 kg (carry-on)']])),
      R('k', 'Kilograms') + R('l', 'Pounds') + M('r', 'Room left'),
      `function go() { const lb = $('u').value === 'kg' ? v('w') * 2.2046 : v('w'), lim = +$('lim').value; put('k', num(lb / 2.2046) + ' kg'); put('l', num(lb) + ' lb'); put('r', lb <= lim ? num(lim - lb) + ' lb' : 'Over by ' + num(lb - lim) + ' lb'); }`));

  A('roadstops', 'out', 'Road Trip Stops', 'map-pin', '#ea7a24', 'Lunch at the diner by exit 42.',
    'Good stops along routes you drive often: food, clean bathrooms, gas, views.',
    'road trip stops rest stops diner gas bathroom route exits',
    records({ key: 'roadstops', title: 'Road Trip Stops', fields: [['n', 'Stop'], ['r', 'Route, e.g. To Grandma’s'], ['w', 'Why stop']], group: 'r', count: '# stops', empty: 'Add a stop.',
      seed: [{ n: 'Exit 42 diner', r: 'To Grandma’s', w: 'Pie, clean bathrooms' }, { n: 'Scenic overlook', r: 'To the lake', w: 'Views' }] }));

  A('scenicdrives', 'out', 'Scenic Drives', 'mountain', '#3f7d3a', 'Fall colours on Route 100.',
    'Beautiful drives to take, with the best season for each.',
    'scenic drives routes fall foliage views road trips weekend',
    records({ key: 'scenicdrives', title: 'Scenic Drives', fields: [['n', 'Drive'], ['s', 'Best season'], ['h', 'Hours', 'number', ' h']], toggle: { k: 'done', on: 'Driven', note: 'Driven' }, count: '# drives, % done', empty: 'Add a drive.',
      seed: [{ n: 'Lake loop', s: 'Fall', h: 2 }, { n: 'Coast road', s: 'Summer', h: 3 }] }));

  A('citynotes', 'out', 'City Notes', 'globe', '#c2417a', 'Chicago: get the deep dish at Lou’s.',
    'Tips for cities you visit: where to eat, where to stay, how to get around.',
    'city notes travel tips where to eat stay neighbourhoods guide',
    records({ key: 'citynotes', title: 'City Notes', fields: [['n', 'Tip'], ['c', 'City']], group: 'c', count: '# tips', empty: 'Add a tip.',
      seed: [{ n: 'Deep dish at the place on Wells St', c: 'Chicago' }, { n: 'Take the L from the airport', c: 'Chicago' }, { n: 'Stay in the French Quarter', c: 'New Orleans' }] }));

  A('sights', 'out', 'Sights to See', 'camera', '#6550e8', '4 of 9 done in Rome.',
    'The sights you want to see on a trip, ticked off as you go.',
    'sights to see sightseeing list tourist attractions trip must see',
    records({ key: 'sights', title: 'Sights to See', fields: [['n', 'Sight'], ['c', 'City']], group: 'c', toggle: { k: 'done', on: 'Seen', note: 'Seen' }, count: '# sights, % seen', empty: 'Add a sight.',
      seed: [{ n: 'Colosseum', c: 'Rome' }, { n: 'Pantheon', c: 'Rome' }, { n: 'Trevi Fountain', c: 'Rome' }] }));

  A('traveltrouble', 'out', 'Travel Trouble', 'umbrella', '#d93f4c', 'Lost bag? File before you leave the airport.',
    'What to do when a trip goes wrong: lost luggage, missed flight, lost passport, cancelled flight.',
    'travel trouble lost luggage missed flight cancelled lost passport what to do',
    ref({ title: 'Travel Trouble', sub: 'Stay calm, keep receipts.', sections: [
      ['Lost luggage', [['Before leaving the airport', 'File a report at the airline desk'], ['Keep', 'The file number and receipts for things you buy']]],
      ['Missed or cancelled flight', [['Call while in line', 'Phone the airline while you wait at the desk'], ['Ask', 'Rebooking, meals, hotel']]],
      ['Lost passport', [['Report it', 'To local police'], ['Then', 'Go to your embassy with ID and photos']]]] }));

  A('pettravel', 'out', 'Travelling with a Pet', 'paw-print', '#7c5a3a', 'Vet records and a familiar blanket.',
    'What to pack and do when travelling with a dog or cat.',
    'travel with pet dog cat packing checklist car flight vet records',
    checklist({ key: 'pettravel', title: 'Travelling with a Pet', sub: 'Check the hotel or airline rules.', sections: [
      ['Pack', ['Food and bowls', 'Leash and harness', 'Carrier or crate', 'Bed or blanket', 'Poop bags', 'Medicines', 'Toys']],
      ['Papers', ['Vet records and vaccinations', 'ID tag with your phone', 'Microchip details up to date']]] }));

  A('babytravel', 'out', 'Travelling with a Baby', 'baby', '#c2417a', 'Feed on take-off for their ears.',
    'What to bring when travelling with a baby or toddler.',
    'travel with baby toddler packing checklist flight car diapers',
    checklist({ key: 'babytravel', title: 'Travelling with a Baby', sub: 'Pack more diapers than you think.', sections: [
      ['Carry', ['Diapers and wipes', 'Change of clothes (for you too)', 'Bottles or snacks', 'Dummy or comfort toy', 'Small toys', 'Blanket']],
      ['Gear', ['Car seat', 'Stroller', 'Travel cot', 'Baby carrier']]] }));

  A('rentalcheckout', 'out', 'Vacation Rental Checkout', 'house', '#0f8a7e', 'Dishwasher on, keys in the box.',
    'The usual checkout jobs for a holiday rental, plus a sweep for things left behind.',
    'vacation rental checkout airbnb holiday home leave checklist keys',
    checklist({ key: 'rentalcheckout', title: 'Vacation Rental Checkout', sub: 'Check the host’s own list too.', sections: [
      ['Jobs', ['Start the dishwasher', 'Take out trash', 'Strip beds if asked', 'Turn off lights and AC', 'Lock doors and windows', 'Return the keys']],
      ['Left behind?', ['Chargers', 'Fridge', 'Shower', 'Under beds', 'Drawers']]] }));

  return list;
});

/* ---------- Around town and outdoors ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);

  A('sunscreen', 'out', 'Sunscreen Timer', 'sun', '#ea7a24', 'Reapply in 1:12.',
    'Reminds you to reapply sunscreen every two hours, or sooner after swimming.',
    'sunscreen timer reapply sun protection beach pool spf reminder',
    {
      css: '.big{text-align:center;padding:30px 16px;margin-top:18px}.big b{display:block;font:600 56px/1.1 var(--serif);margin:8px 0}.seg{display:flex;gap:6px;margin-top:14px}.seg button{flex:1;min-height:42px}.seg button.on{background:var(--accent);color:#fff}',
      body: '<h1>Sunscreen Timer</h1><div class="mute">Set it when you put sunscreen on.</div><div class="seg" id="seg"><button data-m="120">2 hours</button><button data-m="80">80 min (water)</button><button data-m="40">40 min</button></div><div class="card big"><span class="mute" id="k">Reapply in</span><b id="t">–</b></div><button class="primary" id="go" style="width:100%;margin-top:12px">I just put it on</button>',
      js: timing + `let s = load('sunscreen', { m: 120, at: 0 });
function show() { document.querySelectorAll('#seg button').forEach((b) => b.classList.toggle('on', +b.dataset.m === s.m));
  if (!s.at) { $('t').textContent = '–'; $('k').textContent = 'Not on yet'; return; }
  const left = s.at + s.m * 60000 - Date.now();
  if (left <= 0) { $('t').textContent = 'Now'; $('k').textContent = 'Time to reapply'; if (!s.beeped) { s.beeped = 1; keep('sunscreen', s); beep(); } return; }
  $('k').textContent = 'Reapply in'; const sec = Math.ceil(left / 1000); $('t').textContent = Math.floor(sec / 3600) + ':' + String(Math.floor((sec % 3600) / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
$('seg').onclick = (e) => { const m = e.target.dataset.m; if (m) { s.m = +m; keep('sunscreen', s); show(); } };
$('go').onclick = () => { s.at = Date.now(); s.beeped = 0; keep('sunscreen', s); show(); };
setInterval(show, 1000); show();`,
    });

  A('uvindex', 'out', 'UV Index Guide', 'sun', '#ca8a04', 'UV 8: shade at midday.',
    'What each UV index number means and how to protect your skin.',
    'uv index guide sun protection burn time shade sunscreen what it means',
    ref({ title: 'UV Index Guide', sub: 'Check your weather app for today’s number.', sections: [
      ['UV index', [['0–2 Low', 'Sunglasses on bright days'], ['3–5 Moderate', 'Sunscreen, hat, shade at midday'], ['6–7 High', 'Cover up, SPF 30+, reapply'], ['8–10 Very high', 'Avoid midday sun, burn in under 20 min'], ['11+ Extreme', 'Stay in shade 10 am–4 pm']]]] }));

  A('lightning', 'out', 'Lightning Distance', 'zap', '#4338ca', '10 seconds: about 2 miles.',
    'Count the seconds between the flash and the thunder to see how far away the storm is.',
    'lightning distance thunder seconds storm how far away miles flash',
    calc('lightning', 'Lightning Distance', 'If you can hear thunder, go inside.',
      f('s', 'Seconds from flash to thunder', 10, undefined, true),
      R('km', 'Kilometres') + M('mi', 'Miles away'),
      `function go() { put('mi', num(v('s') / 5) + ' mi'); put('km', num(v('s') / 3) + ' km'); }`));

  A('storehours', 'out', 'Store Hours', 'clock', '#2f6fe4', 'Pharmacy closes at 7 on Sundays.',
    'Opening hours for places you go, especially the odd ones like the dump or the post office.',
    'store hours opening times pharmacy post office dump library local shops',
    records({ key: 'storehours', title: 'Store Hours', fields: [['n', 'Place'], ['h', 'Hours']], sort: { k: 'n' }, count: '# places', empty: 'Add a place.',
      seed: [{ n: 'Pharmacy', h: 'Mon–Sat 9–9, Sun 10–7' }, { n: 'Post office', h: 'Mon–Fri 8:30–5, Sat 9–12' }, { n: 'Town dump', h: 'Wed and Sat 7–3' }] }));

  A('farmersmarket', 'out', 'Farmers Market', 'carrot', '#3f7d3a', 'Eggs from the stand by the fountain.',
    'Stalls you like at the farmers market and what they’re good for.',
    'farmers market stalls vendors produce eggs local favourite',
    records({ key: 'farmersmarket', title: 'Farmers Market', fields: [['n', 'Stall'], ['g', 'Good for']], sort: { k: 'n' }, count: '# stalls', empty: 'Add a stall.',
      seed: [{ n: 'Hill Farm', g: 'Eggs, greens' }, { n: 'Bread lady', g: 'Sourdough, Saturdays only' }, { n: 'Orchard stand', g: 'Apples, cider' }] }));

  A('thriftfinds', 'out', 'Thrift Finds', 'tag', '#c2417a', 'Wool coat, $12.',
    'Great finds from thrift stores and yard sales, and what you paid.',
    'thrift finds second hand bargains yard sale goodwill vintage paid',
    records({ key: 'thriftfinds', title: 'Thrift Finds', fields: [['n', 'Find'], ['w', 'Where'], ['p', 'Paid', 'money']], right: 'p', total: { k: 'p', label: '# finds, $ spent' }, empty: 'Add a find.',
      seed: [{ n: 'Wool coat', w: 'Goodwill', p: 12 }, { n: 'Cast iron pan', w: 'Yard sale', p: 5 }] }));

  A('haircuts', 'out', 'Haircuts', 'scissors', '#6550e8', 'Due for a trim in 5 days.',
    'When each person last had a haircut, who did it and what was asked for, with the next one due.',
    'haircuts barber salon last cut next due stylist what i asked',
    records({ key: 'haircuts', title: 'Haircuts', fields: [['n', 'Who'], ['d', 'Next cut', 'date'], ['s', 'Where, and what to ask for']], sort: { k: 'd' }, dueIn: 'd', count: '# people', empty: 'Add a person.',
      seed: [{ n: 'Me', d: D(5), s: 'Sam at Main St, #3 on the sides' }, { n: 'Kids', d: D(20), s: 'Kids Cuts, short' }] }));

  A('events', 'out', 'Things On This Month', 'calendar', '#d93f4c', 'Street fair on Saturday.',
    'Local events you might go to: fairs, concerts, shows, markets.',
    'local events this month fairs concerts shows markets what is on town',
    records({ key: 'localevents', title: 'Things On This Month', fields: [['n', 'Event'], ['d', 'Date', 'date'], ['w', 'Where']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# events', empty: 'Add an event.',
      seed: [{ n: 'Street fair', d: D(4), w: 'Main St' }, { n: 'Outdoor movie', d: D(11), w: 'Town park' }, { n: 'Craft market', d: D(18), w: 'Library' }] }));

  A('museums', 'out', 'Museums to Visit', 'image', '#4338ca', 'Free on the first Friday.',
    'Museums and galleries to visit, with free days noted.',
    'museums galleries visit list free days art science history',
    records({ key: 'museums', title: 'Museums to Visit', fields: [['n', 'Museum'], ['note', 'Free days or tips']], toggle: { k: 'done', on: 'Visited', note: 'Visited' }, count: '# museums, % visited', empty: 'Add a museum.',
      seed: [{ n: 'Art museum', note: 'Free first Friday' }, { n: 'Science centre', note: 'Go early, kids love it' }] }));

  A('gameschedule', 'out', 'Game Schedule', 'trophy', '#0e7490', 'Home game Sunday at 1.',
    'Your team’s upcoming games, home or away, and where to watch.',
    'game schedule sports team fixtures home away watch upcoming',
    records({ key: 'gameschedule', title: 'Game Schedule', fields: [['n', 'Opponent'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['w', 'Home or away']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# games', empty: 'Add a game.',
      seed: [{ n: 'vs Tigers', d: D(3), t: '13:00', w: 'Home' }, { n: 'at Bears', d: D(10), t: '19:30', w: 'Away' }] }));

  A('breweries', 'out', 'Breweries and Wineries', 'star', '#b45309', 'Great patio, so-so beer.',
    'Breweries, wineries and bars you’ve been to, with ratings and favourites.',
    'breweries wineries bars rating favourite beer tasting visited',
    records({ key: 'breweries', title: 'Breweries and Wineries', fields: [['n', 'Place'], ['r', 'Stars (1-5)', 'stars'], ['f', 'Favourite']], sort: { k: 'r', desc: true }, right: 'r', count: '# places', empty: 'Add a place.',
      seed: [{ n: 'River Brewing', r: 4, f: 'Hazy IPA' }, { n: 'Hillside Winery', r: 5, f: 'Rosé, great view' }] }));

  A('rainyday', 'out', 'Rainy Day Outings', 'umbrella', '#2f6fe4', 'Indoor pool, then hot chocolate.',
    'Places to go when it rains. Tap for one.',
    'rainy day outings indoor activities ideas kids weekend things to do',
    picker({ key: 'rainyday', title: 'Rainy Day Outings', sub: 'Indoors, out of the house.', button: 'Where should we go?', placeholder: 'Add a place', items: ['Library', 'Indoor pool', 'Bowling', 'Museum', 'Movie matinee', 'Climbing gym', 'Aquarium', 'Trampoline park', 'Café and board games', 'Mall walk'] }));

  A('freethings', 'out', 'Free Things to Do', 'heart', '#3f7d3a', 'Sunset at the lookout.',
    'Free outings near you. Tap for one when money’s tight.',
    'free things to do cheap outings ideas weekend no cost local',
    picker({ key: 'freethings', title: 'Free Things to Do', sub: 'Costs nothing. Tap for one.', button: 'Give me an idea', placeholder: 'Add an idea', items: ['Hike a new trail', 'Picnic in the park', 'Free museum day', 'Library event', 'Watch the sunset', 'Bike ride', 'Window shopping', 'Free outdoor concert', 'Visit a farmers market', 'Geocaching'] }));

  A('dogparks', 'out', 'Dog Parks', 'dog', '#7c5a3a', 'Fenced, with a water fountain.',
    'Dog parks and walks near you, with notes on fences, water and small-dog areas.',
    'dog parks off leash fenced walks water small dog area local',
    records({ key: 'dogparks', title: 'Dog Parks', fields: [['n', 'Park'], ['r', 'Stars (1-5)', 'stars'], ['note', 'Fenced? Water?']], sort: { k: 'r', desc: true }, right: 'r', count: '# parks', empty: 'Add a park.',
      seed: [{ n: 'Riverside dog park', r: 5, note: 'Fenced, water, small-dog area' }, { n: 'Woods trail', r: 4, note: 'Leash only' }] }));

  A('raceresults', 'out', 'Race Results', 'medal', '#d93f4c', '5K in 27:40, a personal best.',
    'Races you’ve run or ridden, with your times.',
    'race results 5k 10k half marathon times running finish personal best',
    records({ key: 'raceresults', title: 'Race Results', fields: [['n', 'Race'], ['d', 'Date', 'date'], ['k', 'Distance'], ['t', 'Time']], sort: { k: 'd', desc: true }, count: '# races', empty: 'Add a race.',
      seed: [{ n: 'Turkey Trot', d: D(-26), k: '5K', t: '27:40' }, { n: 'Spring 10K', d: D(-200), k: '10K', t: '58:12' }] }));

  A('gasprices', 'out', 'Gas Prices', 'car', '#ca8a04', 'The station on 5th is cheapest.',
    'Gas prices at stations you pass, so you know where to fill up.',
    'gas prices fuel stations cheapest compare per gallon fill up',
    records({ key: 'gasprices', title: 'Gas Prices', fields: [['n', 'Station'], ['p', 'Price per gallon', 'money'], ['d', 'Seen', 'date']], sort: { k: 'p' }, right: 'p', count: '# stations, cheapest first', empty: 'Add a station.',
      seed: [{ n: 'Station on 5th', p: 3.19, d: D(-1) }, { n: 'Highway exit', p: 3.49, d: D(-3) }] }));

  A('campsites', 'out', 'Campsites', 'tent', '#3f7d3a', 'Site 14: shade and lake view.',
    'Campsites you’ve stayed at or want to, with the best site numbers and notes.',
    'campsites camping sites rating best site number notes campground',
    records({ key: 'campsites', title: 'Campsites', fields: [['n', 'Campground'], ['s', 'Best site'], ['r', 'Stars (1-5)', 'stars'], ['note', 'Notes']], sort: { k: 'r', desc: true }, right: 'r', count: '# campgrounds', empty: 'Add a campground.',
      seed: [{ n: 'Pine Lake', s: '14', r: 5, note: 'Shade, lake view, book early' }, { n: 'River Bend', s: '3', r: 3, note: 'Near the road' }] }));

  A('campfire', 'out', 'Campfire Food', 'flame', '#ea7a24', 'Foil-packet potatoes, 30 min.',
    'Easy food to cook over a campfire or on the grill at camp.',
    'campfire food recipes camping cooking foil packets smores hot dogs',
    ref({ title: 'Campfire Food', sub: 'Cook over coals, not flames.', sections: [
      ['Easy', [['S’mores', 'Graham cracker, chocolate, toasted marshmallow'], ['Hot dogs', 'On a stick, 5 min'], ['Foil-packet potatoes', 'Sliced, butter, salt, 25–30 min'], ['Banana boats', 'Split banana, chocolate chips, foil, 5 min'], ['Campfire pizza', 'Pie iron, bread, sauce, cheese'], ['Corn on the cob', 'In the husk, 15–20 min']]]] }));

  A('knots', 'out', 'Useful Knots', 'repeat', '#0e7490', 'Bowline: a loop that won’t slip.',
    'The handful of knots worth knowing, and what each is for.',
    'knots useful bowline clove hitch square knot taut line camping boating',
    ref({ title: 'Useful Knots', sub: 'Search a video for each to learn it.', sections: [
      ['Knots', [['Bowline', 'Fixed loop that won’t slip'], ['Clove hitch', 'Tie to a post, quick'], ['Square knot', 'Join two ends, e.g. bandages'], ['Taut-line hitch', 'Adjustable tent lines'], ['Two half hitches', 'Tie a rope to a ring'], ['Figure eight', 'Stopper at a rope end'], ['Trucker’s hitch', 'Strap loads down tight']]]] }));

  A('backpacking', 'out', 'Backpacking Checklist', 'mountain', '#3f7d3a', 'Overnight on the trail.',
    'What to pack for an overnight hike with a tent.',
    'backpacking checklist overnight hike tent gear packing list trail',
    checklist({ key: 'backpacking', title: 'Backpacking Checklist', sub: 'One or two nights.', sections: [
      ['Shelter and sleep', ['Tent', 'Sleeping bag', 'Sleeping pad']],
      ['Kitchen', ['Stove and fuel', 'Pot and spoon', 'Food and snacks', 'Water filter', 'Bear bag or canister']],
      ['Safety', ['Map and compass', 'Headlamp', 'First aid kit', 'Rain jacket', 'Sun protection', 'Knife', 'Fire starter']]] }));

  A('hiketime', 'out', 'Hike Time', 'footprints', '#7c5a3a', '8 miles with 2,000 ft: 4 hours.',
    'How long a hike will take, from the distance and the climb.',
    'hike time estimate naismith rule hiking duration elevation gain distance',
    calc('hiketime', 'Hike Time', 'About 2 mph, plus 1 hour per 2,000 ft climbed.',
      f('mi', 'Distance (miles)', 8) + f('ft', 'Climb (feet)', 2000) + f('sp', 'Pace', '', o([['2', 'Average'], ['1.5', 'Easy, with kids'], ['2.5', 'Fast']])),
      R('br', 'With breaks') + M('t', 'Moving time'),
      `function go() { const h = v('mi') / +$('sp').value + v('ft') / 2000; const fm = (x) => Math.floor(x) + ' h ' + Math.round((x % 1) * 60) + ' min'; put('t', fm(h)); put('br', fm(h * 1.2)); }`));

  A('paddling', 'out', 'Paddling Log', 'waves', '#0e7490', '6 miles on the river.',
    'Kayak, canoe and paddleboard trips: where, how far, and the conditions.',
    'paddling log kayak canoe paddleboard sup trips river lake miles',
    records({ key: 'paddling', title: 'Paddling Log', fields: [['n', 'Where'], ['d', 'Date', 'date'], ['mi', 'Miles', 'number', ' mi'], ['note', 'Conditions']], sort: { k: 'd', desc: true }, total: { k: 'mi', label: '# trips, $ miles' }, empty: 'Log a trip.',
      seed: [{ n: 'River run', d: D(-6), mi: 6, note: 'Calm' }, { n: 'Lake loop', d: D(-20), mi: 3, note: 'Windy' }] }));

  A('nightsky', 'out', 'Night Sky Guide', 'moon', '#4338ca', 'Find the Big Dipper first.',
    'Easy things to spot in the night sky with no telescope.',
    'night sky guide stargazing constellations planets big dipper north star',
    ref({ title: 'Night Sky Guide', sub: 'Give your eyes 20 minutes to adjust.', sections: [
      ['Easy to spot', [['Big Dipper', 'Seven bright stars, a ladle shape, to the north'], ['North Star', 'Follow the Dipper’s two end stars up'], ['Orion', 'Three stars in a row (the belt), winter'], ['Venus', 'Brightest “star” near sunrise or sunset'], ['Milky Way', 'Hazy band, summer, far from city lights'], ['Space station', 'Bright, steady, moves fast, no blinking']]]] }));

  A('meteors', 'out', 'Meteor Showers', 'sparkles', '#6550e8', 'Perseids peak around Aug 12.',
    'The big yearly meteor showers and when they peak.',
    'meteor showers dates peak perseids geminids shooting stars when',
    ref({ title: 'Meteor Showers', sub: 'Best after midnight, away from city lights.', sections: [
      ['Each year', [['Quadrantids', 'Peak about Jan 3'], ['Lyrids', 'Peak about Apr 22'], ['Eta Aquariids', 'Peak about May 6'], ['Perseids', 'Peak about Aug 12 · the big summer one'], ['Orionids', 'Peak about Oct 21'], ['Leonids', 'Peak about Nov 17'], ['Geminids', 'Peak about Dec 14 · the best of the year']]]] }));

  A('golfcourses', 'out', 'Golf Courses Played', 'flag', '#3f7d3a', 'Best round: 88 at Pine Hills.',
    'Golf courses you’ve played, your best score at each, and how you rated it.',
    'golf courses played list rating best score round',
    records({ key: 'golfcourses', title: 'Golf Courses Played', fields: [['n', 'Course'], ['b', 'Best score', 'number'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'r', count: '# courses', empty: 'Add a course.',
      seed: [{ n: 'Pine Hills', b: 88, r: 5 }, { n: 'City muni', b: 94, r: 3 }] }));

  A('stateparks', 'out', 'State Parks', 'leaf', '#0f8a7e', '7 parks visited.',
    'State and local parks you want to visit, ticked off as you go.',
    'state parks visit list local parks nature trails checklist',
    records({ key: 'stateparks', title: 'State Parks', fields: [['n', 'Park'], ['note', 'Known for']], toggle: { k: 'done', on: 'Visited', note: 'Visited' }, count: '# parks, % visited', empty: 'Add a park.',
      seed: [{ n: 'Falls State Park', note: 'Waterfall hike' }, { n: 'Dunes State Park', note: 'Beach' }] }));

  A('bikeroutes', 'out', 'Bike Routes', 'bike', '#2f6fe4', 'Rail trail: flat, 12 miles.',
    'Your favourite bike routes, with distance and what they’re like.',
    'bike routes cycling rides rail trail distance favourite loops',
    records({ key: 'bikeroutes', title: 'Bike Routes', fields: [['n', 'Route'], ['mi', 'Distance', 'number', ' mi'], ['note', 'Notes']], sort: { k: 'mi' }, count: '# routes', empty: 'Add a route.',
      seed: [{ n: 'Rail trail', mi: 12, note: 'Flat, gravel' }, { n: 'Lake loop', mi: 20, note: 'One big hill' }] }));

  A('icecream', 'out', 'Ice Cream Stops', 'heart', '#c2417a', 'Get the mint chip at Scoops.',
    'Ice cream and treat spots, with your favourite flavour at each.',
    'ice cream shops favourite flavour dessert spots treats local',
    records({ key: 'icecream', title: 'Ice Cream Stops', fields: [['n', 'Place'], ['f', 'Get the…'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'r', count: '# places', empty: 'Add a place.',
      seed: [{ n: 'Scoops', f: 'Mint chip', r: 5 }, { n: 'Farm stand', f: 'Soft serve twist', r: 4 }] }));

  A('trailstotry', 'out', 'Trails to Try', 'map', '#3f7d3a', 'Ridge trail, 5 miles, hard.',
    'Hiking trails you want to try, with distance and difficulty.',
    'trails to try hiking wishlist distance difficulty new hikes',
    records({ key: 'trailstotry', title: 'Trails to Try', fields: [['n', 'Trail'], ['mi', 'Miles', 'number', ' mi'], ['h', 'Easy, moderate or hard']], toggle: { k: 'done', on: 'Hiked', note: 'Hiked' }, count: '# trails, % hiked', empty: 'Add a trail.',
      seed: [{ n: 'Ridge trail', mi: 5, h: 'Hard' }, { n: 'Waterfall loop', mi: 2.5, h: 'Easy' }] }));

  A('swimspots', 'out', 'Swimming Spots', 'waves', '#0e7490', 'Lifeguard until 6.',
    'Pools, lakes and beaches to swim at, with hours and notes.',
    'swimming spots pools lakes beaches hours lifeguard local',
    records({ key: 'swimspots', title: 'Swimming Spots', fields: [['n', 'Place'], ['note', 'Hours, lifeguard, cost']], sort: { k: 'n' }, count: '# spots', empty: 'Add a spot.',
      seed: [{ n: 'Town pool', note: 'Open 11–7, $5' }, { n: 'Pine Lake beach', note: 'Lifeguard till 6' }] }));

  A('holidaylights', 'out', 'Holiday Lights Tour', 'sparkles', '#d93f4c', 'The house on Elm syncs to music.',
    'The best holiday light displays near you, for a drive-by tour.',
    'holiday lights tour christmas displays houses drive by route',
    records({ key: 'holidaylights', title: 'Holiday Lights Tour', fields: [['n', 'Address or street'], ['note', 'What’s special']], toggle: { k: 'done', on: 'Seen', note: 'Seen' }, count: '# stops, % seen', empty: 'Add a display.',
      seed: [{ n: '45 Elm St', note: 'Synced to music, tune to 88.1' }, { n: 'Candy Cane Lane', note: 'Whole street' }] }));

  A('whattowear', 'out', 'What to Wear Outside', 'thermometer', '#ca8a04', '45°F: a warm jacket.',
    'What to wear for the temperature, for kids and grown-ups.',
    'what to wear weather temperature jacket coat layers kids outside',
    ref({ title: 'What to Wear Outside', sub: 'Add a layer for wind or rain.', sections: [
      ['Temperature', [['Above 75°F / 24°C', 'Shorts, t-shirt, sun hat'], ['65–75°F', 'T-shirt, light layer'], ['55–65°F', 'Long sleeves, light jacket'], ['45–55°F', 'Warm jacket'], ['32–45°F', 'Winter coat, hat'], ['Below 32°F / 0°C', 'Coat, hat, gloves, scarf, boots']]]] }));

  return list;
});

/* ---------- Cars, bikes and getting around ---------- */

add(46, (doc) => {
  const { list, L, N, G, C, K } = kit(doc, 'out');

  L('commutetimes', 'Commute Times', 'car', Z.b, '34 min average this week.', 'How long your commute takes each day, and by which route.',
    [['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min'], ['r', 'Route or mode']], { sort: { k: 'd', desc: true }, right: 'm', count: '# trips logged', seed: [{ d: D(-1), m: 32, r: 'Highway' }, { d: D(-2), m: 41, r: 'Highway, rain' }, { d: D(-3), m: 29, r: 'Back roads' }] });
  L('carproblems', 'Car Problems', 'wrench', Z.r, 'Squeak when braking, since May.', 'Noises and problems with the car, so you can tell the mechanic exactly.',
    [['n', 'Problem'], ['d', 'Noticed', 'date'], ['w', 'When it happens']], { sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Fixed', note: 'Fixed' }, seed: [{ n: 'Squeal when braking', d: D(-12), w: 'Cold mornings' }] });
  L('bikecommute', 'Bike Commute Log', 'bike', Z.g, '86 miles this month.', 'Rides to work or school, with distance and weather.',
    [['d', 'Date', 'date'], ['m', 'Miles', 'number', ' mi'], ['w', 'Weather']], { sort: { k: 'd', desc: true }, right: 'm', total: { k: 'm', label: '# rides' }, seed: [{ d: D(-1), m: 6.2, w: 'Sunny' }, { d: D(-2), m: 6.2, w: 'Windy' }] });
  L('transitcards', 'Transit Cards', 'train-front', Z.i, 'Metro card: $14.50 left.', 'Bus and train cards, what’s left on each and when passes run out.',
    [['n', 'Card'], ['a', 'Balance', 'money'], ['d', 'Pass ends', 'date']], { right: 'a', dueIn: 'd', count: '# cards', seed: [{ n: 'Metro card', a: 14.5, d: '' }] });

  N('odometer', 'Odometer', 'gauge', Z.k, '48,210 miles.', 'Log the odometer now and then to see how much you drive.',
    { placeholder: 'Miles', unit: 'mi', note: 'Note', latest: 'Latest reading', days: 30 });

  G('roadsigns', 'Road Signs', 'map', Z.y, 'Yellow diamond: warning.', 'What road sign shapes and colours mean.',
    'Shape and colour tell you before you can read it.', [['Shapes', [['Octagon', 'Stop'], ['Triangle, point down', 'Yield'], ['Diamond', 'Warning ahead'], ['Circle', 'Railroad crossing ahead'], ['Pentagon', 'School zone'], ['Rectangle', 'Rules (speed limits) or guidance']]],
      ['Colours', [['Red', 'Stop, yield, do not enter'], ['Yellow', 'General warning'], ['Orange', 'Road work'], ['Green', 'Directions'], ['Blue', 'Services (gas, food)'], ['Brown', 'Parks and sights'], ['Fluorescent yellow-green', 'School, pedestrians, bikes']]]]);
  G('carservice', 'Car Service Intervals', 'wrench', Z.k, 'Oil every 5,000 to 7,500 mi.', 'Rough guide to how often car parts need service. Your owner’s manual comes first.',
    'Typical intervals for a modern car.', [['Often', [['Oil and filter', '5,000 to 7,500 mi (synthetic up to 10,000)'], ['Tyre rotation', 'Every 5,000 to 7,500 mi'], ['Wiper blades', 'Every 6 to 12 months'], ['Tyre pressure', 'Monthly']]],
      ['Every few years', [['Air filter', '15,000 to 30,000 mi'], ['Cabin air filter', '15,000 to 25,000 mi'], ['Brake pads', '30,000 to 70,000 mi'], ['Battery', '3 to 5 years'], ['Brake fluid', 'Every 2 to 3 years'], ['Coolant', '30,000 to 100,000 mi']]],
      ['Big jobs', [['Spark plugs', '60,000 to 100,000 mi'], ['Timing belt', '60,000 to 100,000 mi'], ['Transmission fluid', '30,000 to 100,000 mi']]]]);
  G('winterdriving', 'Winter Driving', 'thermometer', Z.t, 'Skidding? Steer where you want to go.', 'Tips for snow and ice, and what to do in a skid.',
    'Slow down and leave triple the space.', [['Driving', [['Speed', 'Slower than you think; bridges freeze first'], ['Space', '8 to 10 seconds behind the car ahead'], ['Brakes', 'Gentle; with ABS press firmly and hold'], ['Hills', 'Build speed before, don’t stop going up']]],
      ['Skids', [['Rear slides', 'Ease off the gas, steer where you want to go'], ['Front slides', 'Ease off, wait for grip, then steer']]],
      ['Car', [['Before', 'Clear all snow, including the roof'], ['Kit', 'Scraper, blanket, shovel, sand, snacks']]]]);
  G('treadcheck', 'Tire Tread Check', 'gauge', Z.k, 'Penny test: see Lincoln’s head? Replace.', 'How to check if your tyres are worn out.',
    'Check every month, in a few spots on each tyre.', [['Tests', [['Penny test', 'Lincoln’s head down. See the top of his head? Under 2/32": replace.'], ['Quarter test', 'Washington’s head down. See the top? Under 4/32": plan to replace.'], ['Wear bars', 'Flat rubber bars level with the tread: replace']]],
      ['Uneven wear', [['Both edges', 'Under-inflated'], ['Centre', 'Over-inflated'], ['One edge', 'Alignment problem'], ['Cupping', 'Worn suspension']]]]);
  G('carfluids', 'Car Fluids', 'droplet', Z.b, 'Coolant: check when cold.', 'The fluids to check under the bonnet and what colour they should be.',
    'Park on level ground. Engine off.', [['Fluids', [['Engine oil', 'Dipstick, between the marks; amber to brown'], ['Coolant', 'Reservoir, check cold; green, orange or pink'], ['Brake fluid', 'Reservoir; clear to light yellow'], ['Washer fluid', 'Top up any time; blue'], ['Power steering', 'Reservoir; red or clear'], ['Transmission', 'Some cars have a dipstick; red']]],
      ['Leaks under the car', [['Brown or black', 'Oil'], ['Green or orange', 'Coolant'], ['Red', 'Transmission or steering'], ['Clear water', 'AC: normal']]]]);
  G('parkingrules', 'Parking Rules', 'map-pin', Z.r, '15 feet from a fire hydrant.', 'Common US parking rules. Local signs and laws come first.',
    'Typical distances; check your state.', [['Don’t park within', [['Fire hydrant', '15 feet'], ['Crosswalk', '20 feet'], ['Stop sign', '30 feet'], ['Railroad crossing', '50 feet'], ['Fire station driveway', '20 feet on the same side']]],
      ['Hills', [['Downhill', 'Wheels toward the curb'], ['Uphill with curb', 'Wheels away from the curb'], ['No curb', 'Wheels toward the road edge']]],
      ['Curb colours', [['Red', 'No stopping'], ['Yellow', 'Loading only'], ['White', 'Passenger drop-off'], ['Blue', 'Disabled permit']]]]);
  G('rightofway', 'Right of Way', 'compass', Z.b, '4-way stop: first to stop goes first.', 'Who goes first at stops, junctions and roundabouts.',
    'When in doubt, let the other car go.', [['Junctions', [['4-way stop', 'First to stop goes first; tie: car on the right'], ['Uncontrolled', 'Yield to the car on the right'], ['Turning left', 'Yield to oncoming traffic'], ['T-junction', 'The road that ends yields']]],
      ['Others', [['Roundabout', 'Yield to cars already in it'], ['Pedestrians', 'In a crosswalk, always yield'], ['Emergency vehicles', 'Pull right and stop'], ['School bus', 'Red lights flashing: stop both ways (unless divided road)']]]]);
  G('handsignals', 'Bike Hand Signals', 'bike', Z.g, 'Left arm straight out: turning left.', 'Hand signals for riding a bike on the road.',
    'Signal early, then both hands back on the bars.', [['Signals', [['Left turn', 'Left arm straight out'], ['Right turn', 'Right arm straight out (or left arm up at 90°)'], ['Slowing or stopping', 'Left arm down, palm back'], ['Hazard on the road', 'Point down at it']]],
      ['Riding', [['Position', 'With traffic, a door’s width from parked cars'], ['Lights', 'White front, red back after dark'], ['Eye contact', 'With drivers at junctions']]]]);

  C('drivingtest', 'Driving Test Day', 'car', Z.i, 'Permit, insurance, mirrors set.', 'What to bring and check before a driving test.',
    'Arrive early. Breathe.', [['Bring', ['Learner’s permit', 'Proof of insurance', 'Registration', 'Glasses if you need them', 'Fee']], ['Car check', ['Brake lights work', 'Signals work', 'Horn works', 'Tyres look good', 'Clean windscreen']], ['On the test', ['Adjust seat and mirrors', 'Seatbelt first', 'Check mirrors often', 'Full stops', 'Signal every turn']]]);
  C('motorcycle', 'Motorcycle Pre-Ride Check', 'bike', Z.k, 'T-CLOCS before you ride.', 'The quick check before riding a motorcycle (T-CLOCS).',
    'Tyres, controls, lights, oil, chassis, stand.', [['Check', ['Tyres: pressure and tread', 'Controls: levers, throttle, cables', 'Lights: headlight, brake, signals', 'Oil and fluids', 'Chassis: chain, suspension', 'Stand: kickstand springs back']], ['Gear', ['Helmet', 'Jacket', 'Gloves', 'Boots', 'Eye protection']]]);
  C('rvtrip', 'RV Trip Checklist', 'car', Z.am, 'Hoses, chocks, levelling blocks.', 'What to pack and check before an RV or camper trip.',
    'Check before you pull out.', [['Gear', ['Fresh water hose', 'Sewer hose and gloves', 'Power adapter', 'Levelling blocks', 'Wheel chocks', 'Toolkit']], ['Before driving', ['Steps up', 'Awning in', 'Fridge doors latched', 'Antenna down', 'Propane off', 'Tyre pressure']], ['Arrival', ['Level the rig', 'Chock wheels', 'Hook up power, water, sewer']]]);
  C('towing', 'Towing a Trailer', 'car', Z.br, 'Chains crossed, lights tested.', 'Checks before towing a trailer, boat or camper.',
    'Walk around before every trip.', [['Hitch', ['Ball size matches coupler', 'Coupler latched and pinned', 'Safety chains crossed under the tongue', 'Breakaway cable attached']], ['Lights and tyres', ['Brake lights', 'Turn signals', 'Trailer tyre pressure', 'Wheel bearings']], ['Driving', ['Wider turns', 'Double the stopping distance', 'Slow on hills']]]);
  C('carcleaning', 'Car Cleaning', 'sparkles', Z.te, 'Inside and out in an hour.', 'Clean a car inside and out, step by step.',
    'Inside first, then outside.', [['Inside', ['Remove rubbish and loose things', 'Shake out floor mats', 'Vacuum seats and floor', 'Wipe dash and console', 'Clean inside windows', 'Wipe door pockets and cup holders']], ['Outside', ['Rinse', 'Wash top to bottom', 'Wheels and tyres', 'Dry with microfibre', 'Windows', 'Wax every few months']]]);
  C('longdrive', 'Before a Long Drive', 'map', Z.o, 'Tyres, oil, wipers, snacks.', 'Car checks and things to pack before a road trip.',
    'The day before you leave.', [['Car', ['Tyre pressure, including spare', 'Oil level', 'Washer fluid', 'Wipers', 'Lights', 'Fill up the tank']], ['Pack', ['Phone mount and charger', 'Offline maps', 'Water and snacks', 'Sunglasses', 'First aid kit', 'Licence and registration']]]);
  C('sellcar', 'Selling Your Car', 'tag', Z.g, 'Title, records, clean car.', 'Steps to sell a car privately.',
    'Be safe: meet in public, get paid before handing over keys.', [['Get ready', ['Find the title', 'Gather service records', 'Look up the value', 'Clean inside and out', 'Fix small things', 'Take good photos']], ['Selling', ['Write the listing', 'Meet in a public place', 'Ride along on test drives', 'Take cash or a cashier’s cheque']], ['After', ['Sign over the title', 'Bill of sale', 'Remove plates (if your state requires)', 'Cancel insurance', 'Notify the DMV']]]);
  C('breakdown', 'Car Breakdown', 'bell', Z.r, 'Hazards on, get off the road.', 'What to do if your car breaks down.',
    'Safety first, car second.', [['Right away', ['Hazard lights on', 'Pull as far off the road as you can', 'Get out on the side away from traffic', 'Stand behind a barrier if there is one']], ['Then', ['Call roadside help', 'Put out a warning triangle', 'Share your location', 'Stay away from the car if on a highway']]]);
  C('inspection', 'Car Inspection Prep', 'list-checks', Z.b, 'Bulbs, wipers, horn, check engine light.', 'Quick checks before a state safety or emissions inspection.',
    'Fix small things first so you pass.', [['Check', ['All lights and bulbs', 'Horn', 'Wipers and washer fluid', 'Tyre tread', 'No check-engine light', 'Windscreen cracks', 'Seatbelts', 'Mirrors']], ['Bring', ['Registration', 'Insurance card', 'Fee']]]);

  K('evvsgas', 'Electric vs Gas Car', 'zap', Z.g, 'EV saves $1,100 a year on fuel.', 'Compare fuel costs of an electric and a petrol car.',
    '', f('m', 'Miles a year', 12000) + f('mpg', 'Gas car MPG', 30) + f('g', 'Gas price ($/gal)', 3.4) + f('e', 'EV miles per kWh', 3.5) + f('r', 'Power price ($/kWh)', 0.16, undefined, true),
    R('gc', 'Gas car a year') + R('ec', 'EV a year') + M('s', 'EV saves'), `function go() { const gc = v('mpg') ? v('m') / v('mpg') * v('g') : 0, ec = v('e') ? v('m') / v('e') * v('r') : 0; put('gc', $$(gc)); put('ec', $$(ec)); put('s', $$(gc - ec)); }`);
  K('carvalue', 'Car Value Drop', 'chart-line', Z.r, '$32,000 new: about $19,000 in 3 years.', 'Rough guess at what a car will be worth. Cars lose about 15% a year.',
    'A rough estimate; real values vary.', f('p', 'Price paid ($)', 32000) + f('y', 'Years from now', 3) + f('r', 'Loss per year (%)', 15),
    R('l', 'Value lost') + M('v', 'Worth about'), `function go() { const val = v('p') * Math.pow(1 - v('r') / 100, v('y')); put('v', $$(Math.round(val / 100) * 100)); put('l', $$(v('p') - val)); }`);
  K('tiresize', 'Tire Size', 'gauge', Z.k, '225/45R17: 25 inches tall.', 'Read a tyre size and see how tall and wide it is.',
    'From the side of the tyre, e.g. 225/45R17.', f('w', 'Width (mm)', 225) + f('a', 'Aspect ratio', 45) + f('r', 'Wheel (in)', 17),
    R('sw', 'Sidewall height') + R('wd', 'Width') + R('rev', 'Revolutions per mile') + M('d', 'Overall height'),
    `function go() { const sw = v('w') * v('a') / 100 / 25.4, d = v('r') + 2 * sw; put('sw', num(sw, 2) + ' in'); put('wd', num(v('w') / 25.4, 2) + ' in'); put('d', num(d, 2) + ' in'); put('rev', d ? num(63360 / (Math.PI * d), 0) : '–'); }`);
  K('rangeleft', 'Range Left', 'car', Z.o, '¼ tank: about 90 miles.', 'How far you can go on what’s in the tank.',
    '', f('t', 'Tank size (gal)', 14) + f('l', 'Fuel left', '0.25', o([['0.125', '⅛'], ['0.25', '¼'], ['0.5', '½'], ['0.75', '¾'], ['1', 'Full']])) + f('m', 'MPG', 28, undefined, true),
    R('g', 'Gallons left') + M('r', 'Miles left'), `function go() { const g = v('t') * +$('l').value; put('g', num(g)); put('r', num(g * v('m'), 0) + ' mi'); }`);
  K('evcharge', 'EV Charging Time', 'zap', Z.te, '20% to 80% at home: 7 hours.', 'How long an electric car takes to charge.',
    'Real times vary with weather and car.', f('b', 'Battery (kWh)', 75) + f('s', 'Start (%)', 20) + f('e', 'End (%)', 80) + f('c', 'Charger', '7.2', o([['1.4', 'Wall outlet (1.4 kW)'], ['7.2', 'Home charger (7.2 kW)'], ['11', 'Home charger (11 kW)'], ['50', 'Fast (50 kW)'], ['150', 'Fast (150 kW)']])),
    R('k', 'Energy added') + M('t', 'Time'), `function go() { const k = v('b') * Math.max(0, v('e') - v('s')) / 100, h = k / (+$('c').value * 0.9); put('k', num(k) + ' kWh'); put('t', Math.floor(h) + ' h ' + Math.round((h % 1) * 60) + ' min'); }`);
  K('stopping', 'Stopping Distance', 'gauge', Z.r, '60 mph: about 240 ft.', 'How far a car travels before it stops, thinking time included.',
    'Dry road, alert driver. Double it in the wet.', f('s', 'Speed (mph)', 60) + f('r', 'Road', '1', o([['1', 'Dry'], ['2', 'Wet'], ['5', 'Snow'], ['10', 'Ice']])),
    R('th', 'Thinking distance') + R('br', 'Braking distance') + M('t', 'Total'), `function go() { const th = v('s') * 1.47 * 1.5, br = v('s') * v('s') / 20 * +$('r').value; put('th', num(th, 0) + ' ft'); put('br', num(br, 0) + ' ft'); put('t', num(th + br, 0) + ' ft'); }`);
  K('carvsride', 'Car vs Rideshare', 'car', Z.v, 'Rideshare saves $3,900 a year.', 'Owning a car compared with rideshares and transit.',
    '', f('c', 'Car costs a month ($)', 750) + f('r', 'Rides a month', 20) + f('p', 'Average ride ($)', 18),
    R('cy', 'Car a year') + R('ry', 'Rides a year') + M('d', 'Difference'), `function go() { const cy = v('c') * 12, ry = v('r') * v('p') * 12; put('cy', $$(cy)); put('ry', $$(ry)); put('d', (cy > ry ? 'Rides save ' : 'Car saves ') + $$(Math.abs(cy - ry))); }`);
  K('transitpass', 'Transit Pass Worth It?', 'train-front', Z.i, '42 rides: the pass saves $27.', 'Is a monthly pass cheaper than paying per ride?',
    '', f('f', 'Single fare ($)', 2.9) + f('p', 'Monthly pass ($)', 95) + f('r', 'Rides a month', 42),
    R('pay', 'Paying per ride') + R('be', 'Break-even') + M('a', 'Answer'), `function go() { const pay = v('f') * v('r'); put('pay', $$(pay)); put('be', v('f') ? Math.ceil(v('p') / v('f')) + ' rides' : '–'); put('a', pay > v('p') ? 'Pass saves ' + $$(pay - v('p')) : 'Pay per ride, save ' + $$(v('p') - pay)); }`);
  K('bikesize', 'Bike Size', 'bike', Z.g, '5′9″: a 54 to 56 cm road bike.', 'What frame size bike fits your height.',
    'Test ride if you can.', f('h', 'Height (in)', 69) + f('t', 'Bike type', 'r', o([['r', 'Road'], ['m', 'Mountain'], ['h', 'Hybrid']])),
    M('s', 'Frame size'), `function go() { const h = v('h'), t = $('t').value; const r = h < 62 ? ['47 to 50 cm', 'XS (13 to 14 in)'] : h < 66 ? ['50 to 53 cm', 'S (15 to 16 in)'] : h < 70 ? ['53 to 56 cm', 'M (17 to 18 in)'] : h < 74 ? ['56 to 59 cm', 'L (19 to 20 in)'] : ['59 to 62 cm', 'XL (21+ in)']; put('s', t === 'r' ? r[0] : r[1]); }`);
  K('fuelstops', 'Fuel Stop Planner', 'map-pin', Z.o, '600 miles: 2 stops.', 'How many fuel stops a long drive needs.',
    'Plans to refill at a quarter tank.', f('d', 'Trip miles', 600) + f('r', 'Full-tank range (mi)', 380),
    R('e', 'Fill up every') + M('s', 'Stops'), `function go() { const e = v('r') * 0.75; put('e', num(e, 0) + ' mi'); put('s', e ? Math.max(0, Math.ceil(v('d') / e) - 1) : '–'); }`);

  return list;
});

/* ---------- Travel ---------- */

add(46, (doc) => {
  const { list, L, G, C, P, K } = kit(doc, 'out');

  C('weekendaway', 'Weekend Away Packing', 'shopping-bag', Z.b, 'One bag, two nights.', 'A short packing list for a weekend trip.',
    'Fits in one carry-on.', [['Clothes', ['2 outfits', 'Something a bit nicer', 'Pyjamas', 'Underwear and socks', 'Comfortable shoes', 'A layer for evenings']], ['Bag', ['Toiletries', 'Phone charger', 'Medicines', 'Wallet and ID', 'Sunglasses', 'Book or tablet']]]);
  C('coldtrip', 'Cold Weather Trip Packing', 'thermometer', Z.t, 'Layers, hat, gloves.', 'What to pack for a trip somewhere cold.',
    'Layers beat one big coat.', [['Layers', ['Thermal base layers', 'Fleece or sweater', 'Waterproof winter coat', 'Warm trousers']], ['Extras', ['Hat', 'Gloves', 'Scarf', 'Wool socks', 'Waterproof boots', 'Lip balm', 'Hand warmers', 'Moisturiser']]]);
  C('familypacking', 'Family Vacation Packing', 'users', Z.p, 'Snacks, chargers, the stuffed bunny.', 'A packing list for a trip with kids.',
    'Each kid gets their own bag.', [['Kids', ['Clothes for each day plus 2', 'Pyjamas', 'Comfort toy', 'Tablet and headphones', 'Books and travel games', 'Swimsuits']], ['Shared', ['Snacks', 'Medicines and thermometer', 'Wipes and tissues', 'Plasters', 'Chargers and power bank', 'Sunscreen', 'Plastic bags for wet clothes']]]);
  C('internationaltrip', 'International Trip Checklist', 'globe', Z.i, 'Passport valid 6 months.', 'Things to do before travelling abroad.',
    'Start a month or more before.', [['Documents', ['Passport valid 6+ months after return', 'Visa if needed', 'Copies of passport (photo too)', 'Travel insurance', 'Driving permit if renting a car']], ['Money and phone', ['Tell your bank', 'Card with no foreign fees', 'Some local cash', 'Phone plan or eSIM', 'Plug adapter']], ['Health', ['Vaccines needed?', 'Medicines in original boxes', 'Enough for the trip plus extra']]]);
  C('beforefly', 'Before You Fly', 'plane', Z.b, 'Check in, liquids bag, charge everything.', 'The day before and the morning of a flight.',
    'Check in 24 hours before.', [['Day before', ['Check in online', 'Save boarding pass', 'Charge phone, laptop, headphones', 'Liquids in a clear bag', 'Weigh checked bag', 'Download shows and maps']], ['Leaving', ['ID or passport', 'Wallet', 'Phone and charger', 'Medicines in carry-on', 'Leave in time: 2 hours domestic, 3 international']]]);
  C('newcity', 'Arriving in a New City', 'map', Z.te, 'Get local transit card.', 'Things to sort out when you land somewhere new.',
    'First hour, first day.', [['First hour', ['Get local money or check card works', 'Phone data working', 'Transit card or taxi app', 'Share your location with someone']], ['First day', ['Find a pharmacy and supermarket', 'Note the hotel address in local language', 'Learn 3 key phrases', 'Walk the neighbourhood']]]);
  C('passport', 'Passport Renewal', 'globe', Z.k, 'Allow 6 to 8 weeks.', 'Steps to renew a passport (US process; other countries are similar).',
    'Start well before you travel.', [['Gather', ['Old passport', 'Renewal form (DS-82 in the US)', 'Passport photo', 'Fee']], ['Send', ['Fill in and sign the form', 'Mail or renew online', 'Note your tracking number', 'Check status online']], ['When it arrives', ['Sign it', 'Check details are right', 'Update frequent flyer accounts']]]);
  C('travelhealth', 'Travel Health Prep', 'heart-pulse', Z.r, 'Vaccines 4 to 6 weeks ahead.', 'Health things to sort before a trip.',
    'See a doctor or travel clinic early.', [['Before', ['Check vaccines needed', 'Refill prescriptions', 'Travel insurance with medical cover', 'Know your blood type and allergies']], ['Pack', ['Pain relievers', 'Stomach medicine', 'Plasters', 'Hand sanitiser', 'Insect repellent', 'Sunscreen', 'Water bottle with filter']]]);
  C('solotravel', 'Solo Travel Safety', 'map-pin', Z.v, 'Share your plans with someone.', 'Ways to stay safe travelling alone.',
    'Trust your gut.', [['Before', ['Share your itinerary', 'Book first night before arriving', 'Copies of documents in the cloud', 'Save emergency numbers']], ['There', ['Check in with someone daily', 'Arrive in daylight', 'Keep a little cash separate', 'Don’t say you’re alone', 'Watch your drink']]]);
  C('lostluggage', 'Lost Luggage', 'package', Z.am, 'Report before leaving the airport.', 'What to do when your bag doesn’t arrive.',
    'Keep every receipt.', [['At the airport', ['Report it at the airline desk', 'Get a file reference number', 'Give a delivery address', 'Ask what they’ll pay for']], ['After', ['Keep receipts for things you buy', 'Follow up daily', 'After 21 days, claim it as lost', 'Check your credit card cover']]]);
  C('flightcancelled', 'Flight Cancelled', 'plane', Z.r, 'Call while standing in line.', 'What to do when a flight is cancelled or badly delayed.',
    'Act fast; seats go quickly.', [['Right away', ['Rebook in the app', 'Call the airline while in line', 'Check other airports and flights']], ['Ask for', ['Meal vouchers', 'Hotel if overnight', 'Refund if you don’t travel', 'Compensation (EU and UK rules)']], ['After', ['Keep receipts', 'Claim travel insurance']]]);
  C('hotelcheckout', 'Hotel Check-Out', 'key', Z.b, 'Safe, chargers, bathroom hook.', 'The last sweep before leaving a hotel room.',
    'Look everywhere twice.', [['Check', ['Room safe', 'Chargers in the walls', 'Bathroom hooks and shower', 'Under the bed', 'Wardrobe and drawers', 'Fridge', 'Bedside table']], ['Leaving', ['Check the bill', 'Return the key', 'Tip for housekeeping']]]);

  G('airportsecurity', 'Airport Security Rules', 'plane', Z.k, 'Liquids: 3.4 oz, one quart bag.', 'What you can take through security (US TSA rules; most countries are similar).',
    'Check your airline and country before you go.', [['Liquids (3-1-1)', [['Each container', '3.4 oz (100 ml) or less'], ['Bag', 'All in one clear quart bag'], ['Per person', 'One bag'], ['Exceptions', 'Medicines, baby formula and breast milk']]],
      ['Carry-on only', [['Lithium batteries', 'Power banks, spare batteries'], ['Medicines', 'Keep in your carry-on'], ['Laptop', 'May need to come out of the bag']]],
      ['Not allowed in carry-on', [['Knives', 'Any size'], ['Tools over 7 in', ''], ['Sports bats and clubs', '']]]]);
  G('travelinsurance', 'Travel Insurance', 'umbrella', Z.b, 'Medical cover matters most.', 'What travel insurance covers and what to look for.',
    'Read what’s excluded.', [['Main covers', [['Medical', 'Doctor and hospital abroad; most important'], ['Evacuation', 'Getting you home if very ill'], ['Cancellation', 'Money back if you can’t go'], ['Delay', 'Meals and hotels when stuck'], ['Baggage', 'Lost or delayed bags']]],
      ['Check', [['Pre-existing conditions', 'Often excluded unless declared'], ['Adventure sports', 'May need add-on'], ['Credit card', 'May already cover some']]]]);
  G('trustedtraveler', 'Trusted Traveler Programs', 'star', Z.g, 'Global Entry includes PreCheck.', 'Programs that speed up airport security and customs (US).',
    'Many credit cards pay the fee.', [['Programs', [['TSA PreCheck', 'Faster US security; 5 years'], ['Global Entry', 'Faster customs into the US; includes PreCheck'], ['NEXUS', 'US and Canada; includes Global Entry'], ['CLEAR', 'Private, uses face or eye scan'], ['Mobile Passport Control', 'Free app for US customs']]]]);
  G('traintravel', 'Train Travel Tips', 'train-front', Z.i, 'Book early for cheap fares.', 'Tips for travelling by train.',
    'No security lines, lots of legroom.', [['Booking', [['Book early', 'Cheapest fares sell first'], ['Rail passes', 'Worth it for many trips'], ['Reservations', 'Some trains need seat reservations']]],
      ['On board', [['Arrive', '15 to 30 minutes early'], ['Luggage', 'Racks above and at the ends'], ['Food', 'Bring your own; café cars are pricey'], ['Quiet car', 'No calls or loud talk']]]]);
  G('planeseat', 'Picking a Plane Seat', 'plane', Z.t, 'Over the wing: least bumpy.', 'Which seats to choose on a plane, and why.',
    'Choose by what matters to you.', [['Seats', [['Window', 'Views, wall to lean on'], ['Aisle', 'Easy to get up, more leg stretch'], ['Over the wing', 'Least turbulence'], ['Front', 'Off first, quieter'], ['Exit row', 'Legroom; must help in emergency'], ['Bulkhead', 'Legroom, but bags go up']]],
      ['Avoid', [['Last row', 'May not recline, near toilets'], ['Row before exit row', 'Often doesn’t recline']]]]);
  G('metricsheet', 'Metric Cheat Sheet', 'ruler', Z.b, '20°C is a nice day.', 'Quick metric sense for travellers.',
    'Rough is good enough.', [['Temperature', [['0°C', 'Freezing, 32°F'], ['10°C', 'Cool, 50°F'], ['20°C', 'Mild, 68°F'], ['30°C', 'Hot, 86°F']]],
      ['Distance and speed', [['1 km', '0.6 miles'], ['100 km/h', '62 mph'], ['1 m', 'About 3.3 feet']]], ['Weight and volume', [['1 kg', '2.2 lb'], ['1 litre', 'About a quart'], ['500 g', 'About a pound']]]]);
  G('touristscams', 'Tourist Scams', 'bell', Z.r, 'Friendship bracelet? Walk on.', 'Common tricks used on tourists, and how to avoid them.',
    'If it feels off, walk away.', [['Scams', [['Taxi with no meter', 'Agree a price or use an app'], ['Bracelet or rose', 'Put on you, then pay demanded'], ['Closed attraction', 'A stranger says it’s shut, sends you to a shop'], ['Spilled on you', 'Helper picks your pocket'], ['Fake police', 'Ask to see wallet; ask for ID, go to a station'], ['Petition', 'Signing while someone steals']]]]);
  G('altitude', 'Altitude Sickness', 'mountain', Z.te, 'Over 8,000 ft? Go slow.', 'Signs of altitude sickness and how to avoid it.',
    'Above about 8,000 ft (2,500 m).', [['Avoid it', [['Go up slowly', 'Under 1,600 ft a day above 10,000'], ['Drink water', 'Lots of it'], ['Skip alcohol', 'First 48 hours'], ['Sleep low', 'Climb high, sleep low']]],
      ['Signs', [['Mild', 'Headache, tired, poor sleep, nausea'], ['Serious', 'Confusion, breathless at rest, cough: go down now']]]]);
  G('motionsickness', 'Motion Sickness', 'waves', Z.g, 'Look at the horizon.', 'Ways to prevent motion sickness in cars, boats and planes.',
    'Prevention works better than cure.', [['Where to sit', [['Car', 'Front seat, or drive'], ['Boat', 'Middle, low, on deck'], ['Plane', 'Over the wing'], ['Train', 'Facing forward']]],
      ['What helps', [['Look far away', 'At the horizon'], ['Fresh air', 'Crack a window'], ['Ginger', 'Sweets or tea'], ['Medicine', 'Take before you travel'], ['Avoid', 'Reading, screens, heavy meals']]]]);
  G('packingtips', 'How to Pack a Suitcase', 'shopping-bag', Z.br, 'Roll soft things, shoes at the wheels.', 'Pack more, wrinkle less.',
    'Lay it all out, then take out a third.', [['Tips', [['Roll', 'T-shirts, jeans, soft clothes'], ['Fold', 'Shirts and blazers'], ['Shoes', 'At the wheel end, in bags'], ['Fill gaps', 'Socks inside shoes'], ['Cubes', 'Packing cubes keep it tidy'], ['Liquids', 'In a bag, tops taped'], ['Wear', 'Your bulkiest things on the plane']]]]);

  L('tripideas', 'Trip Ideas', 'map', Z.o, 'Lisbon in spring.', 'Places you want to go, when, and roughly what it’d cost.',
    [['n', 'Place'], ['w', 'Best time'], ['a', 'Rough cost', 'money']], { right: 'a', toggle: { k: 'done', on: 'Been', note: 'Been there' }, count: '# ideas', seed: [{ n: 'Lisbon', w: 'April to June', a: 2500 }, { n: 'Grand Canyon', w: 'Fall', a: 1200 }] });
  L('itinerary', 'Itinerary', 'calendar', Z.b, 'Day 2, 9 am: museum.', 'Day-by-day plan for a trip: where to be and when.',
    [['w', 'What'], ['d', 'Day', 'date'], ['t', 'Time', 'time'], ['n', 'Notes or booking number']], { group: 'd', sort: { k: 't' }, pastFade: 'd', seed: [{ w: 'Flight out', d: D(10), t: '07:30', n: 'Gate opens 6:45' }, { w: 'Hotel check-in', d: D(10), t: '15:00', n: '' }, { w: 'Museum', d: D(11), t: '09:00', n: 'Tickets in email' }] });
  L('forgotpack', 'Things I Forgot to Pack', 'list-todo', Z.r, 'Phone charger, again.', 'Every time you forget something, add it. Check this list before the next trip.',
    [['n', 'What I forgot'], ['w', 'Trip']], { count: '# things to remember', seed: [{ n: 'Phone charger', w: 'Chicago' }, { n: 'Swimsuit', w: 'Beach weekend' }] });
  L('giftshome', 'Gifts to Bring Home', 'gift', Z.p, 'Chocolate for the neighbours.', 'People to bring something back for, and what you got.',
    [['n', 'For'], ['w', 'Idea'], ['a', 'Cost', 'money']], { right: 'a', toggle: { k: 'got', on: 'Got it', note: 'Got it' }, total: { k: 'a', label: '# gifts, $' }, seed: [{ n: 'Neighbours', w: 'Chocolate', a: 10 }, { n: 'Cat sitter', w: 'Local tea', a: 15 }] });

  P('getaways', 'Weekend Getaway Ideas', 'car', Z.te, 'A cabin with no Wi-Fi.', 'Ideas for a short break. Add the places near you.',
    'Two days, somewhere new.', 'Pick a getaway', ['A cabin in the woods', 'A small town you’ve never visited', 'A city museum weekend', 'A beach town off-season', 'A national or state park', 'A wine or brewery region', 'A lake with boat hire', 'A hot springs town', 'A train trip somewhere', 'A bed and breakfast'], 'Add a place');

  K('hotelvsrental', 'Hotel vs Vacation Rental', 'house', Z.br, 'Rental saves $180 for 4 people.', 'Compare a hotel with a holiday rental, fees and meals included.',
    'Rentals often have cleaning fees; hotels mean eating out.', f('h', 'Hotel per night ($)', 180) + f('r', 'Rental per night ($)', 220) + f('n', 'Nights', 4) + f('c', 'Rental cleaning fee ($)', 120) + f('m', 'Meals saved cooking ($/day)', 60, undefined, true),
    R('ht', 'Hotel') + R('rt', 'Rental (after meals saved)') + M('d', 'Cheaper'), `function go() { const ht = v('h') * v('n'), rt = v('r') * v('n') + v('c') - v('m') * v('n'); put('ht', $$(ht)); put('rt', $$(rt)); put('d', (ht < rt ? 'Hotel by ' : 'Rental by ') + $$(Math.abs(ht - rt))); }`);
  K('pointsvalue', 'Points Value', 'star', Z.y, '1.4 cents a point.', 'What your miles or points are worth on a booking.',
    'Over about 1 cent a point is usually a good use.', f('c', 'Cash price ($)', 420) + f('p', 'Points needed', 30000) + f('t', 'Taxes and fees ($)', 0),
    M('v', 'Cents per point'), `function go() { put('v', v('p') ? num((v('c') - v('t')) / v('p') * 100, 2) + '¢' : '–'); }`);
  K('flightcarbon', 'Flight Carbon', 'plane', Z.g, 'NY to LA: about 0.5 t CO₂ each way.', 'A rough estimate of a flight’s carbon footprint per passenger.',
    'Economy, about 0.15 kg CO₂ per passenger mile (more for short flights).', f('m', 'Miles one way', 2450) + f('r', 'Trip', '2', o([['1', 'One way'], ['2', 'Round trip']])) + f('c', 'Class', '1', o([['1', 'Economy'], ['1.5', 'Premium economy'], ['2.9', 'Business']])),
    R('kg', 'Kilograms CO₂') + M('t', 'Tonnes CO₂'), `function go() { const k = v('m') * +$('r').value * +$('c').value * (v('m') < 500 ? 0.25 : 0.15); put('kg', num(k, 0)); put('t', num(k / 1000, 2)); }`);
  K('driveorfly', 'Drive or Fly?', 'car', Z.o, 'Driving saves $640 for a family of 4.', 'Compare cost and time to drive or fly a trip.',
    '', f('d', 'Miles one way', 500) + f('p', 'Travellers', 4) + f('t', 'Plane ticket ($ each)', 220) + f('mpg', 'Car MPG', 28) + f('g', 'Gas ($/gal)', 3.4) + f('x', 'Airport extras ($: parking, bags)', 120),
    R('dc', 'Drive, round trip') + R('fc', 'Fly, round trip') + R('dt', 'Drive time each way') + M('a', 'Cheaper'),
    `function go() { const dc = v('mpg') ? v('d') * 2 / v('mpg') * v('g') : 0, fc = v('p') * v('t') + v('x'); put('dc', $$(dc)); put('fc', $$(fc)); put('dt', num(v('d') / 60, 1) + ' h'); put('a', (dc < fc ? 'Drive, by ' : 'Fly, by ') + $$(Math.abs(dc - fc))); }`);
  K('perdiem', 'Per Diem Budget', 'wallet', Z.k, '$79 a day for meals.', 'Daily allowance for a work trip and how much you have left.',
    '', f('a', 'Daily allowance ($)', 79) + f('d', 'Days', 4) + f('s', 'Spent so far ($)', 140),
    R('t', 'Total allowance') + M('l', 'Left'), `function go() { const t = v('a') * v('d'); put('t', $$(t)); put('l', $$(t - v('s'))); }`);

  return list;
});

/* ---------- Outdoors, weather and water ---------- */

add(46, (doc) => {
  const { list, L, N, G, C, P, K } = kit(doc, 'out');

  C('sledding', 'Sledding Day', 'thermometer', Z.t, 'Snow pants, dry socks, cocoa.', 'What to bring for a day of sledding with the kids.',
    'Dry spare clothes are the secret.', [['Wear', ['Waterproof snow pants', 'Warm coat', 'Hat', 'Waterproof gloves', 'Boots', 'Wool socks']], ['Bring', ['Sleds', 'Spare dry socks and gloves', 'Hot cocoa in a flask', 'Snacks', 'Towel for the car', 'Helmet for little ones']]]);
  C('winterhike', 'Winter Hike Gear', 'mountain', Z.b, 'Microspikes and a thermos.', 'Extra gear for hiking in snow and cold.',
    'Start early; days are short.', [['Wear', ['Base layer (no cotton)', 'Fleece', 'Waterproof shell', 'Warm hat', 'Gloves plus spares', 'Waterproof boots', 'Gaiters']], ['Pack', ['Microspikes or snowshoes', 'Headlamp', 'Thermos', 'High-energy snacks', 'Map, phone kept warm', 'Emergency blanket']]]);
  C('bikeride', 'Bike Ride Kit', 'bike', Z.g, 'Spare tube, pump, multitool.', 'What to carry on a longer bike ride.',
    'Check tyres and brakes before you go.', [['Repair', ['Spare tube', 'Tyre levers', 'Mini pump or CO₂', 'Multitool', 'Patch kit']], ['You', ['Helmet', 'Water bottles', 'Snacks', 'Phone', 'ID and card', 'Lights', 'Sunscreen']]]);
  C('huntingtrip', 'Hunting Trip', 'target', Z.am, 'Licence, tags, blaze orange.', 'Checklist for a hunting trip.',
    'Check local seasons and rules.', [['Legal', ['Hunting licence', 'Tags', 'Hunter safety card', 'Landowner permission']], ['Gear', ['Blaze orange', 'Layers', 'Boots', 'Knife', 'Rope and gloves', 'Headlamp', 'First aid kit', 'Map and GPS']], ['Safety', ['Tell someone where you’ll be', 'Check weather']]]);
  C('snorkel', 'Snorkel Trip', 'waves', Z.te, 'Reef-safe sunscreen, rash guard.', 'What to bring for snorkelling.',
    'Never snorkel alone.', [['Gear', ['Mask that fits', 'Snorkel', 'Fins', 'Rash guard', 'Reef-safe sunscreen', 'Anti-fog spray']], ['Bag', ['Towel', 'Water', 'Waterproof phone pouch', 'Snacks', 'Dry clothes']], ['Safety', ['Check currents', 'Swim with a buddy', 'Don’t touch coral']]]);
  C('lakeday', 'Lake Day', 'sun', Z.b, 'Life jackets, cooler, shade.', 'Packing list for a day at the lake.',
    'Get there early for a good spot.', [['Water', ['Swimsuits', 'Life jackets for kids', 'Water shoes', 'Floats', 'Towels']], ['Shore', ['Cooler with drinks', 'Lunch', 'Sunscreen', 'Shade or umbrella', 'Chairs', 'Bin bag']]]);
  C('tacklebox', 'Tackle Box', 'target', Z.t, 'Hooks, sinkers, bobbers.', 'What to keep in a basic fishing tackle box.',
    'Restock after each season.', [['Basics', ['Hooks in a few sizes', 'Sinkers', 'Bobbers', 'Swivels', 'Spare line']], ['Lures', ['Soft plastic worms', 'Spinners', 'Crankbaits', 'Spoons']], ['Tools', ['Pliers', 'Line clippers', 'Fishing licence copy', 'Measuring tape', 'First aid kit']]]);

  G('leavenotrace', 'Leave No Trace', 'leaf', Z.g, 'Pack it in, pack it out.', 'The 7 principles for looking after the outdoors.',
    'Leave it better than you found it.', [['Principles', [['Plan ahead', 'Know the rules and weather'], ['Stay on trails', 'Camp on durable ground'], ['Pack it out', 'All rubbish, food scraps too'], ['Leave what you find', 'Rocks, plants, artefacts'], ['Campfires', 'Use fire rings, keep small, put out cold'], ['Wildlife', 'Watch from far; never feed'], ['Others', 'Keep noise down, yield on trails']]]]);
  G('trailblazes', 'Trail Blazes', 'map-pin', Z.o, 'Two blazes stacked: a turn.', 'What the paint marks on trees mean.',
    'Common in the US; check the park map.', [['Marks', [['One blaze', 'Keep going straight'], ['Two blazes stacked', 'Turn coming up'], ['Top blaze offset right', 'Turn right'], ['Top blaze offset left', 'Turn left'], ['Three in a triangle', 'Start or end of a trail']]],
      ['Other markers', [['Cairns', 'Piles of rocks above tree line'], ['Posts', 'Numbered junctions on maps']]]]);
  G('wildlife', 'Wildlife Encounters', 'paw-print', Z.br, 'Black bear: stand tall, back away.', 'What to do if you meet bears, snakes and other wild animals.',
    'Give animals space. Never run from a predator.', [['Bears', [['Black bear', 'Stand tall, make noise, back away slowly; fight back if attacked'], ['Grizzly', 'Stay calm, back away; if attacked, play dead'], ['Camp', 'Store food in bear boxes or hang it']]],
      ['Others', [['Mountain lion', 'Make yourself big, don’t run, fight back'], ['Snake', 'Step back slowly; give it room'], ['Snake bite', 'Stay calm, keep still, call for help'], ['Moose', 'Run and get behind something big'], ['Coyote', 'Be loud, wave arms']]]]);
  G('poisonplants', 'Poison Plants', 'leaf', Z.r, 'Leaves of three, let it be.', 'How to spot poison ivy, oak and sumac, and what to do after touching them.',
    'Wash within 30 minutes.', [['Spot them', [['Poison ivy', 'Three leaves, shiny, middle leaf on a longer stem'], ['Poison oak', 'Three lobed leaves, like oak'], ['Poison sumac', '7 to 13 leaflets, red stems, wet ground']]],
      ['If you touch it', [['Wash', 'Soap and cool water within 30 minutes'], ['Clothes', 'Wash separately; oil lasts on gear'], ['Rash', 'Calamine, hydrocortisone, cool compresses'], ['See a doctor', 'Rash on face, eyes or large areas']]]]);
  G('coldsafety', 'Cold Safety', 'thermometer', Z.t, 'Shivering and fumbling: get warm now.', 'Signs of hypothermia and frostbite, and what to do.',
    'Wet plus wind is the danger.', [['Hypothermia', [['Signs', 'Shivering, slurred speech, clumsy, confused'], ['Do', 'Get out of wind, remove wet clothes, warm the core, warm drinks'], ['Severe', 'Shivering stops: call emergency services']]],
      ['Frostbite', [['Signs', 'Numb, white or grey skin, hard'], ['Do', 'Warm water (not hot), don’t rub'], ['Don’t', 'Rewarm if it could freeze again']]]]);
  G('treatwater', 'Treating Water Outdoors', 'droplet', Z.b, 'Boil 1 minute.', 'Ways to make stream and lake water safe to drink.',
    'Clear water can still make you ill.', [['Methods', [['Boil', '1 minute (3 above 6,500 ft)'], ['Filter', 'Squeeze or pump filter, 0.2 micron or better'], ['Tablets', 'Chlorine dioxide, wait 30 min to 4 h'], ['UV pen', 'Clear water only, stir 90 seconds']]],
      ['Tips', [['Cloudy water', 'Let settle or pre-filter through cloth'], ['Collect', 'From moving water, upstream of camps']]]]);
  G('mapcompass', 'Map and Compass', 'compass', Z.k, 'Red in the shed.', 'Basic map and compass skills for hikers.',
    'Practise before you need it.', [['Compass', [['Red needle', 'Points to magnetic north'], ['Red in the shed', 'Turn the dial so the needle sits in the outline arrow'], ['Bearing', 'Point the direction arrow at your target, read the dial']]],
      ['Map', [['Contour lines', 'Close together = steep'], ['Orient the map', 'Line up map north with the compass'], ['Declination', 'Adjust for the gap between true and magnetic north']]],
      ['Tricks', [['Daylight left', 'Each finger between sun and horizon ≈ 15 minutes'], ['Handrails', 'Follow streams or ridges']]]]);
  G('clouds', 'Reading the Clouds', 'cloud-sun', Z.b, 'Towering clouds: storms by afternoon.', 'What different clouds say about the weather coming.',
    'Clouds are a free forecast.', [['Clouds', [['Cumulus', 'Puffy, fair weather'], ['Cumulonimbus', 'Tall towers: thunderstorms'], ['Stratus', 'Grey blanket, drizzle'], ['Cirrus', 'Wispy, high: change in a day or two'], ['Altocumulus', 'Mid-level puffs on a warm humid morning: storms later'], ['Nimbostratus', 'Thick grey: steady rain']]],
      ['Signs', [['Ring around the moon', 'Rain within a day'], ['Red sky at morning', 'Weather may turn']]]]);
  G('windscale', 'Wind Scale', 'cloud-sun', Z.te, '20 mph: small branches move.', 'The Beaufort wind scale: what each wind speed looks like.',
    'Judge the wind by what you see.', [['Scale', [['0, calm', 'Under 1 mph; smoke goes straight up'], ['2, light breeze', '4 to 7 mph; leaves rustle'], ['4, moderate', '13 to 18 mph; dust, small branches move'], ['5, fresh', '19 to 24 mph; small trees sway'], ['6, strong', '25 to 31 mph; umbrellas hard to use'], ['7, near gale', '32 to 38 mph; hard to walk'], ['8, gale', '39 to 46 mph; twigs break'], ['10, storm', '55 to 63 mph; trees uprooted']]]]);
  G('tides', 'Tides', 'waves', Z.b, 'Two highs and two lows a day.', 'How tides work and what to watch for at the coast.',
    'Check a local tide table before walking out.', [['Basics', [['Cycle', 'About 6 hours from high to low'], ['Each day', 'Usually 2 highs and 2 lows, about 50 min later each day'], ['Spring tides', 'Bigger range at full and new moon'], ['Neap tides', 'Smaller range at half moons']]],
      ['Safety', [['Tide pools', 'Best at low tide, go back as it turns'], ['Sandbars', 'Can be cut off fast'], ['Rule of twelfths', '1/12, 2/12, 3/12, 3/12, 2/12, 1/12 of the change each hour']]]]);
  G('beachsafety', 'Beach Safety', 'umbrella', Z.r, 'Rip current? Swim parallel to shore.', 'Rip currents, flag colours and staying safe at the beach.',
    'Swim near a lifeguard.', [['Rip currents', [['Spot it', 'Calm gap in breaking waves, murky water'], ['Caught', 'Don’t fight it. Swim parallel to shore, then in'], ['Can’t escape', 'Float, wave, shout']]],
      ['Flags', [['Green', 'Calm'], ['Yellow', 'Moderate surf, take care'], ['Red', 'High hazard'], ['Double red', 'Water closed'], ['Purple', 'Jellyfish or dangerous sea life']]]]);
  G('boating', 'Boating Basics', 'waves', Z.i, 'Pass port to port.', 'Basic rules and safety for small boats.',
    'Life jackets for everyone.', [['Words', [['Port', 'Left, facing forward'], ['Starboard', 'Right'], ['Bow', 'Front'], ['Stern', 'Back']]],
      ['Rules', [['Head on', 'Both turn right, pass port to port'], ['Crossing', 'Boat on your right has right of way'], ['Overtaking', 'The boat being passed holds course'], ['Sail', 'Usually has right of way over power']]],
      ['Safety', [['Before', 'Tell someone your plan, check weather'], ['Carry', 'Life jackets, whistle, light, fire extinguisher']]]]);
  G('wetsuit', 'Wetsuit Guide', 'waves', Z.k, '60°F water: 4/3 mm.', 'What wetsuit thickness to wear for the water temperature.',
    'Numbers are torso / limbs thickness in mm.', [['Water temp', [['Over 72°F (22°C)', 'Rash guard or 0.5 mm top'], ['65 to 72°F', '2 mm shorty or 3/2 spring suit'], ['58 to 65°F', '3/2 full suit'], ['52 to 58°F', '4/3 full suit, maybe boots'], ['45 to 52°F', '5/4 with boots and hood'], ['Under 45°F', '6/5 with boots, gloves, hood']]]]);
  G('sleepingbag', 'Sleeping Bag Ratings', 'moon', Z.v, 'Rated 30°F? Comfortable near 40°F.', 'How sleeping bag temperature ratings work.',
    'Pick a bag rated 10°F below the coldest night.', [['Ratings', [['Comfort', 'A cold sleeper is comfortable'], ['Limit', 'A warm sleeper is OK curled up'], ['Extreme', 'Survival only']]],
      ['Seasons', [['Summer', '35°F and up'], ['3-season', '15 to 35°F'], ['Winter', '15°F and below']]], ['Warmer', [['Pad', 'A good sleeping pad matters as much'], ['Liner', 'Adds 5 to 15°F'], ['Hat', 'Sleep in a warm hat']]]]);
  G('trailratings', 'Trail Ratings', 'mountain', Z.g, '5 miles, 1,500 ft gain: moderate.', 'How hard a hike is, from distance and climb.',
    'A rough guide; terrain and heat matter too.', [['Difficulty', [['Easy', 'Under 3 miles, under 500 ft gain'], ['Moderate', '3 to 6 miles, 500 to 1,500 ft gain'], ['Hard', '6 to 10 miles, 1,500 to 3,000 ft gain'], ['Very hard', 'Over 10 miles or over 3,000 ft gain']]],
      ['Time', [['Naismith’s rule', '1 hour per 3 miles, plus 1 hour per 2,000 ft climbed']]]]);

  L('geocaches', 'Geocaches Found', 'map-pin', Z.g, '42 found.', 'Geocaches you’ve found, where and when.',
    [['n', 'Cache name'], ['d', 'Found', 'date'], ['w', 'Where']], { sort: { k: 'd', desc: true }, count: '# caches found', seed: [{ n: 'Old Oak Hideaway', d: D(-9), w: 'Riverside Park' }] });
  L('discgolf', 'Disc Golf Rounds', 'target', Z.o, '−2 at Hillside.', 'Disc golf rounds, courses and scores.',
    [['c', 'Course'], ['d', 'Date', 'date'], ['s', 'Score vs par', 'number']], { sort: { k: 'd', desc: true }, right: 's', count: '# rounds', seed: [{ c: 'Hillside', d: D(-4), s: -2 }, { c: 'Lakeview', d: D(-11), s: 3 }] });
  L('permits', 'Licences and Permits', 'file-text', Z.br, 'Fishing licence ends March 31.', 'Fishing and hunting licences, park passes and permits, and when they expire.',
    [['n', 'Licence or pass'], ['d', 'Expires', 'date'], ['no', 'Number']], { sort: { k: 'd' }, dueIn: 'd', count: '# permits', seed: [{ n: 'Fishing licence', d: D(100), no: '' }, { n: 'State park pass', d: D(200), no: '' }] });
  L('peaks', 'Peaks Climbed', 'mountain', Z.k, '12 summits, highest 14,115 ft.', 'Mountains and summits you’ve reached.',
    [['n', 'Peak'], ['d', 'Date', 'date'], ['h', 'Height', 'number', ' ft']], { sort: { k: 'd', desc: true }, right: 'h', count: '# peaks', seed: [{ n: 'Mount Washington', d: D(-200), h: 6288 }] });
  L('weatherdiary', 'Weather Diary', 'cloud-sun', Z.b, 'First frost: October 18.', 'Notable weather: first frost, big storms, first snow, hottest day.',
    [['n', 'What happened'], ['d', 'Date', 'date']], { sort: { k: 'd', desc: true }, count: '# entries', seed: [{ n: 'First frost', d: D(-60) }, { n: 'First snow', d: D(-20) }] });
  L('outdoorgear', 'Outdoor Gear', 'tent', Z.am, 'Tent: garage shelf, 4 lb.', 'Your camping and hiking gear, where it’s stored and what it weighs.',
    [['n', 'Item'], ['w', 'Where it is'], ['lb', 'Weight', 'number', ' lb']], { sort: { k: 'n' }, right: 'lb', count: '# items', seed: [{ n: 'Tent (2-person)', w: 'Garage shelf', lb: 4 }, { n: 'Sleeping bag', w: 'Closet', lb: 2.5 }] });

  N('raingauge', 'Rain Gauge', 'droplets', Z.b, '0.8 in yesterday.', 'Log rainfall from your rain gauge.',
    { placeholder: 'Inches', unit: 'in', latest: 'Latest rain', note: 'Note', days: 30 });

  P('outsideideas', 'Things to Do Outside', 'sun', Z.g, 'Go for a sunrise walk.', 'Ideas to get outside, for any season.',
    'Get some fresh air.', 'Pick one', ['A sunrise walk', 'A picnic in a new park', 'Fly a kite', 'Bike to get coffee', 'A short hike', 'Pick berries or apples', 'A swim', 'Look for birds', 'Stargaze from the yard', 'Throw a frisbee'], 'Add an idea');

  K('packweight', 'Pack Weight', 'tent', Z.am, '30 lb: 17% of body weight.', 'Is your backpack too heavy? Aim for under 20% of body weight.',
    '', f('b', 'Your weight (lb)', 175) + f('p', 'Pack weight (lb)', 30),
    R('mx', 'Suggested max') + M('pc', 'Share of body weight'), `function go() { put('pc', v('b') ? num(v('p') / v('b') * 100) + '%' : '–'); put('mx', num(v('b') * 0.2, 0) + ' lb'); }`);
  K('hikewater', 'Water for a Hike', 'droplet', Z.b, '4 hours, hot: 3 litres.', 'How much water to carry for a hike.',
    'About ½ litre an hour; more in heat.', f('h', 'Hours', 4) + f('t', 'Weather', '0.5', o([['0.5', 'Mild'], ['0.75', 'Hot'], ['1', 'Very hot or steep']])),
    R('oz', 'Ounces') + M('l', 'Litres'), `function go() { const l = v('h') * +$('t').value; put('l', num(l)); put('oz', num(l * 33.8, 0)); }`);
  K('skilength', 'Ski Length', 'mountain', Z.t, '5′10″ intermediate: 170 cm.', 'What length skis to get for your height and level.',
    '', f('h', 'Height (in)', 70) + f('l', 'Level', '0', o([['-12', 'Beginner'], ['-5', 'Intermediate'], ['0', 'Advanced'], ['5', 'Expert / powder']])),
    M('s', 'Ski length'), `function go() { const c = v('h') * 2.54 + +$('l').value - 5; put('s', num(c - 3, 0) + ' to ' + num(c + 3, 0) + ' cm'); }`);
  K('snowboard', 'Snowboard Size', 'mountain', Z.v, '5′10″, 170 lb: 157 cm.', 'What length snowboard fits your height and weight.',
    '', f('h', 'Height (in)', 70) + f('w', 'Weight (lb)', 170) + f('s', 'Style', '0', o([['-3', 'Park / beginner'], ['0', 'All-mountain'], ['4', 'Powder']])),
    M('l', 'Board length'), `function go() { const l = v('h') * 2.54 * 0.88 + (v('w') - 160) * 0.1 + +$('s').value; put('l', num(l - 2, 0) + ' to ' + num(l + 2, 0) + ' cm'); }`);

  return list;
});

/* ---------- Around town, errands and days out ---------- */

add(46, (doc) => {
  const { list, L, G, C, P, K } = kit(doc, 'out');
  const spot = (k, n, i, c, b, a, what, seed) => L(k, n, i, c, b, a, [['n', what], ['w', 'Where'], ['note', 'Notes']], { toggle: { k: 'done', on: 'Been', note: 'Been' }, count: '# places', seed });

  spot('totry', 'Restaurants to Try', 'utensils', Z.r, 'The new ramen place.', 'Restaurants people recommend, so you remember when choosing.', 'Restaurant', [{ n: 'Ramen Ya', w: 'Downtown', note: 'Sam says the spicy miso' }]);
  spot('brunch', 'Brunch Spots', 'coffee', Z.y, 'Best pancakes: Corner Café.', 'Brunch places, what’s good and whether they take bookings.', 'Place', [{ n: 'Corner Café', w: 'Main St', note: 'Pancakes; no bookings' }]);
  spot('foodtrucks', 'Food Trucks', 'utensils', Z.o, 'Taco truck, Tuesdays at the park.', 'Food trucks you like, where and when they park.', 'Truck', [{ n: 'Taco Loco', w: 'Park, Tuesdays', note: 'Al pastor' }]);
  spot('favshops', 'Favourite Shops', 'shopping-bag', Z.p, 'Bookshop on 5th: great kids section.', 'Local shops you like and what they’re good for.', 'Shop', [{ n: 'Paper & Ink', w: '5th Ave', note: 'Cards, kids books' }]);
  spot('happyhours', 'Happy Hours', 'droplet', Z.am, 'Half-price wings, 4 to 6.', 'Happy hours and deals nearby, and the times.', 'Place and deal', [{ n: 'Half-price wings', w: 'The Tap Room, 4–6', note: '' }]);
  spot('classes', 'Classes to Take', 'graduation-cap', Z.i, 'Pottery, Thursday nights.', 'Local classes you want to try: cooking, pottery, languages.', 'Class', [{ n: 'Pottery wheel', w: 'Community centre', note: 'Thursdays, $25' }]);
  spot('meetups', 'Meetups and Clubs', 'users', Z.te, 'Run club, Saturdays 8 am.', 'Local groups and clubs, when they meet and how to join.', 'Group', [{ n: 'Run club', w: 'Coffee shop, Sat 8 am', note: 'All paces' }]);

  L('pizzaranks', 'Pizza Rankings', 'utensils', Z.r, '#1: Tony’s, 5 stars.', 'Rank every pizza place you try.',
    [['n', 'Place'], ['r', 'Rating', 'stars'], ['note', 'Best pizza there']], { sort: { k: 'r', desc: true }, right: 'r', count: '# places ranked', seed: [{ n: 'Tony’s', r: 5, note: 'Pepperoni' }, { n: 'Slice Bros', r: 3, note: 'Late night' }] });
  L('busroutes', 'Bus Routes', 'bus', Z.b, 'No. 12: home to work, 22 min.', 'Buses and trains you use, the stops and how long they take.',
    [['n', 'Route'], ['f', 'From – to'], ['m', 'Minutes', 'number', ' min']], { right: 'm', count: '# routes', seed: [{ n: 'Bus 12', f: 'Elm St to Downtown', m: 22 }] });
  L('theatremovies', 'Movies in Theatres', 'film', Z.v, 'See the space one on the big screen.', 'Films you want to catch in a cinema before they leave.',
    [['n', 'Film'], ['d', 'Out', 'date']], { sort: { k: 'd' }, toggle: { k: 'done', on: 'Seen', note: 'Seen' }, count: '# films', seed: [{ n: 'The big space one', d: D(5) }] });
  L('comedyshows', 'Comedy Shows', 'smile', Z.y, 'Open mic, first Fridays.', 'Comedians and shows to see, and ones you’ve seen.',
    [['n', 'Comedian or show'], ['d', 'Date', 'date'], ['w', 'Venue']], { sort: { k: 'd' }, pastFade: 'd', count: '# shows', seed: [] });
  L('recleague', 'Rec League', 'trophy', Z.g, 'Next game: Thursday, Field 3.', 'Your rec league schedule and results.',
    [['n', 'Opponent'], ['d', 'Date', 'date'], ['w', 'Field'], ['s', 'Score']], { sort: { k: 'd' }, pastFade: 'd', count: '# games', seed: [{ n: 'Blue Sox', d: D(4), w: 'Field 3', s: '' }] });
  L('yardsales', 'Yard Sales This Weekend', 'tag', Z.o, '3 on Saturday morning.', 'Yard and estate sales to visit, with times and addresses.',
    [['n', 'Address'], ['t', 'Starts', 'time'], ['w', 'What’s there']], { sort: { k: 't' }, toggle: { k: 'done', on: 'Visited', note: 'Visited' }, seed: [{ n: '22 Oak Lane', t: '08:00', w: 'Kids’ stuff, tools' }] });

  C('dmv', 'DMV Visit', 'car', Z.k, 'Book online, bring two proofs of address.', 'What to bring to the DMV so you only go once.',
    'Book an appointment online if you can.', [['Bring', ['Current licence or ID', 'Proof of identity (passport or birth certificate)', 'Social Security number', 'Two proofs of address', 'Forms filled in', 'Payment (check if they take cards)', 'Glasses for the eye test']], ['Tips', ['Go mid-week, mid-morning', 'Charge your phone', 'Check what you can do online first']]]);
  C('voting', 'Voting Day', 'flag', Z.b, 'Check your polling place.', 'Everything to get ready for voting.',
    'Plan when you’ll go.', [['Before', ['Check you’re registered', 'Find your polling place', 'Look at a sample ballot', 'Check ID rules in your state', 'Request a mail ballot if needed']], ['On the day', ['Bring ID if needed', 'Know polling hours', 'If in line when polls close, stay in line']]]);
  C('juryduty', 'Jury Duty', 'users', Z.k, 'Summons, ID, a book.', 'What to bring and expect for jury duty.',
    'Check the night before if you still need to go.', [['Before', ['Tell your employer', 'Check in online or by phone the night before', 'Plan parking or transit']], ['Bring', ['Summons', 'Photo ID', 'Book or tablet', 'Charger', 'Snacks and water', 'A sweater (courts are cold)']]]);
  C('interview', 'Job Interview Day', 'briefcase', Z.i, 'Three questions to ask them.', 'Getting ready for a job interview.',
    'Arrive 10 minutes early.', [['Prepare', ['Research the company', 'Re-read the job description', 'Three stories about your work', 'Three questions to ask them', 'Plan the route or test the video link']], ['Bring', ['Copies of your CV', 'Notebook and pen', 'List of references']], ['After', ['Thank-you email the same day', 'Note what went well']]]);
  C('countyfair', 'County Fair Day', 'party-popper', Z.p, 'Cash, sunscreen, wipes.', 'A packing list for a fair or carnival.',
    'Go early for shorter lines.', [['Bring', ['Cash', 'Sunscreen', 'Hats', 'Hand wipes', 'Water bottles', 'Comfortable shoes', 'Bag for prizes']], ['Plan', ['Check ride height limits', 'Pick a meeting spot', 'Note where you parked']]]);
  C('fireworks', 'Fireworks Night', 'sparkles', Z.i, 'Blanket, bug spray, ear defenders.', 'What to bring to watch fireworks.',
    'Arrive early for a spot.', [['Bring', ['Blankets or chairs', 'Bug spray', 'Snacks and drinks', 'Ear defenders for kids', 'Flashlight', 'A layer for later']], ['Pets', ['Keep them home and inside', 'Close curtains, play music']]]);
  C('outdoorconcert', 'Outdoor Concert', 'music', Z.v, 'Low chairs, earplugs, poncho.', 'Packing list for a concert on a lawn or in a park.',
    'Check what bags are allowed.', [['Bring', ['Tickets on your phone', 'Low chairs or blanket', 'Earplugs', 'Poncho', 'Sunscreen', 'Power bank', 'Clear bag if required']], ['Plan', ['Parking or ride home', 'Meeting spot if separated']]]);
  C('stadium', 'Stadium Day', 'trophy', Z.r, 'Clear bag, team shirt, tickets.', 'What to bring to a big game.',
    'Check the stadium bag policy.', [['Bring', ['Tickets on your phone', 'Clear bag', 'Team colours', 'Sunscreen or a jacket', 'Ear defenders for kids', 'Power bank']], ['Plan', ['Parking pass or transit', 'Arrive for warm-ups', 'Meeting spot']]]);
  C('waterpark', 'Water Park Day', 'waves', Z.b, 'Swim nappies, water shoes, locker cash.', 'Packing list for a water park.',
    'Arrive at opening.', [['Wear', ['Swimsuit under clothes', 'Water shoes', 'Rash guard']], ['Bag', ['Towels', 'Sunscreen (reapply)', 'Waterproof phone case', 'Cash or card for lockers', 'Dry clothes', 'Swim nappies for babies', 'Goggles']]]);
  C('pumpkinpatch', 'Pumpkin Patch', 'leaf', Z.o, 'Boots, wagon, cash.', 'Packing list for a pumpkin patch or fall farm day.',
    'Muddy shoes are part of it.', [['Bring', ['Boots', 'Layers', 'Cash', 'Wagon for little ones', 'Hand wipes', 'Bags for pumpkins', 'Camera']], ['Pick a good pumpkin', ['Firm, no soft spots', 'Green, sturdy stem', 'Sits flat']]]);
  C('applepicking', 'Apple Picking', 'apple', Z.r, 'Twist and lift, don’t pull.', 'What to bring and how to pick apples.',
    'Check the orchard’s picking calendar.', [['Bring', ['Bags or a basket', 'Comfortable shoes', 'Sunscreen', 'Water', 'Cash']], ['Picking', ['Twist and lift up, don’t pull', 'Pick from the outside of the tree', 'Don’t shake branches', 'Store cool, away from other produce']]]);
  C('treefarm', 'Christmas Tree Farm', 'gift', Z.g, 'Measure the ceiling first.', 'Getting a fresh tree from a farm or lot.',
    'Measure before you go.', [['Bring', ['Ceiling height and stand size', 'Gloves', 'Rope or straps', 'Old blanket for the roof', 'Saw (if not provided)']], ['Choosing', ['Shake it: few needles fall', 'Bend a needle: should snap, not break', 'Check the trunk fits the stand']], ['At home', ['Fresh cut off the trunk', 'Water right away', 'Away from heaters']]]);
  C('rideshare', 'Rideshare Safety', 'car', Z.k, 'Check the plate before you get in.', 'Simple steps to stay safe in a ride-hailing car.',
    'Wait inside until it arrives.', [['Before you get in', ['Match the plate and car', 'Ask “Who are you here for?”', 'Check the driver photo']], ['During', ['Sit in the back', 'Share your trip with a friend', 'Seatbelt on', 'Follow along on your map']]]);
  C('walkhome', 'Walking Home Safely', 'footprints', Z.v, 'Tell someone you’re leaving.', 'Ways to feel safer walking home at night.',
    'Trust your instincts.', [['Do', ['Tell someone your route and when you leave', 'Stick to lit, busy streets', 'Keep one earbud out', 'Have keys ready', 'Share your location']], ['If worried', ['Walk into a shop or busy place', 'Call someone', 'Cross the street']]]);

  G('shipping', 'Shipping a Package', 'package', Z.am, 'Measure, weigh, compare carriers.', 'How to pack and send a parcel without overpaying.',
    'Compare a few carriers.', [['Pack', [['Box', 'Sturdy, a little bigger than the item'], ['Padding', '2 inches all round'], ['Tape', 'H pattern on top and bottom'], ['Label', 'Old labels removed']]],
      ['Price', [['Weight', 'Weigh it at home'], ['Size', 'Big light boxes can cost more (dimensional weight)'], ['Flat rate', 'Good for small heavy things'], ['Insurance', 'For anything valuable']]]]);
  G('menuwords', 'Menu Words', 'book-open', Z.br, 'Confit: slowly cooked in its own fat.', 'Fancy restaurant menu words, in plain English.',
    'What it actually is.', [['Words', [['Aioli', 'Garlic mayonnaise'], ['Au jus', 'With its cooking juices'], ['Carpaccio', 'Very thin raw slices'], ['Confit', 'Slow-cooked in fat'], ['Coulis', 'Smooth fruit or veg sauce'], ['Crudo', 'Raw fish, dressed'], ['Gratin', 'Baked with a browned top'], ['Reduction', 'Sauce simmered down'], ['Tartare', 'Finely chopped, raw'], ['Velouté', 'Smooth, creamy sauce or soup']]]]);
  G('coffeemenu', 'Coffee Shop Menu', 'coffee', Z.br, 'Flat white: less foam than a latte.', 'What the drinks on a coffee shop menu are.',
    'Espresso plus milk, in different amounts.', [['Drinks', [['Espresso', 'A small strong shot'], ['Americano', 'Espresso and hot water'], ['Cappuccino', 'Espresso, steamed milk, lots of foam'], ['Latte', 'Espresso, lots of steamed milk'], ['Flat white', 'Like a latte, less foam, stronger'], ['Macchiato', 'Espresso with a dab of foam'], ['Cortado', 'Espresso and equal warm milk'], ['Mocha', 'Latte with chocolate'], ['Cold brew', 'Steeped cold for hours, smooth']]]]);
  G('sushimenu', 'Sushi Menu', 'utensils', Z.r, 'Nigiri: fish on rice.', 'Sushi words and what to order if you’re new to it.',
    'Start with cooked rolls if unsure.', [['Kinds', [['Nigiri', 'Slice of fish on rice'], ['Sashimi', 'Fish only, no rice'], ['Maki', 'Rolled in seaweed'], ['Uramaki', 'Rice on the outside'], ['Temaki', 'Hand roll, a cone']]],
      ['Fish', [['Maguro', 'Tuna'], ['Sake', 'Salmon'], ['Hamachi', 'Yellowtail'], ['Ebi', 'Cooked shrimp'], ['Unagi', 'Grilled eel, sweet sauce']]],
      ['Starter rolls', [['California roll', 'Crab, avocado, cucumber'], ['Cucumber roll', 'Vegetarian']]]]);

  P('whereeat', 'Where Should We Eat?', 'utensils', Z.o, 'Thai tonight.', 'End the “I don’t know, where do you want to go?” loop. Add your local places.',
    'Settle it.', 'Pick a place', ['Thai', 'Pizza', 'Sushi', 'Burgers', 'Mexican', 'Indian', 'Diner', 'Italian', 'Ramen', 'Barbecue'], 'Add a place');
  P('intown', 'Things to Do in Town', 'map', Z.te, 'Try the climbing gym.', 'Ideas for a free afternoon nearby. Add your own.',
    'Something new nearby.', 'Pick one', ['Visit the library', 'Try a new café', 'Climbing gym', 'Mini golf', 'A museum’s free day', 'Bowling', 'Walk a new neighbourhood', 'Matinee movie', 'Farmers market', 'Escape room'], 'Add an idea');

  K('walktime', 'Walking Time', 'footprints', Z.g, '1.5 miles: 30 minutes.', 'How long a walk will take.',
    'About 3 mph is an easy pace.', f('d', 'Distance (mi)', 1.5) + f('p', 'Pace (mph)', 3),
    R('st', 'Steps, roughly') + M('t', 'Time'), `function go() { const m = v('p') ? v('d') / v('p') * 60 : 0; put('t', Math.floor(m / 60) ? Math.floor(m / 60) + ' h ' + Math.round(m % 60) + ' min' : Math.round(m) + ' min'); put('st', num(v('d') * 2100, 0)); }`);
  K('whenleave', 'When to Leave', 'clock', Z.b, 'Leave at 8:35.', 'What time to leave to arrive on time, with a buffer.',
    '', f('a', 'Arrive by', '09:30', 'type="time"') + f('t', 'Travel (min)', 40) + f('b', 'Buffer (min)', 15) + f('p', 'Parking or walking (min)', 5),
    M('l', 'Leave at'), `function go() { const [h, m] = ($('a').value || '0:0').split(':').map(Number); const d = new Date(); d.setHours(h, m - v('t') - v('b') - v('p'), 0); put('l', d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })); }`);
  K('gasdetour', 'Cheaper Gas Worth It?', 'droplet', Z.o, 'Saves $1.20 after the drive.', 'Is driving further for cheaper fuel actually worth it?',
    '', f('n', 'Nearby price ($/gal)', 3.59) + f('c', 'Cheaper price ($/gal)', 3.39) + f('g', 'Gallons to buy', 12) + f('x', 'Extra miles round trip', 6) + f('m', 'Your MPG', 28),
    R('sv', 'Saved on fuel') + R('cs', 'Cost of the extra drive') + M('a', 'Worth it?'),
    `function go() { const sv = (v('n') - v('c')) * v('g'), cs = v('m') ? v('x') / v('m') * v('c') : 0; put('sv', $$(sv)); put('cs', $$(cs)); put('a', sv > cs ? 'Yes, saves ' + $$(sv - cs) : 'No, costs ' + $$(cs - sv)); }`);

  return list;
});
