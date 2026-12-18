// Twenty more shelf apps, same rules as the first nine: small, personal, oddly specific.
// Each is one complete HTML app built with the shared doc() helper from starters.js.

// Shared helpers, prepended to every app's script.
export const H = `const $ = (id) => document.getElementById(id);
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } };
const keep = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const toDate = (x) => (typeof x === 'string' && /^\\d{4}-\\d\\d-\\d\\d$/.test(x) ? new Date(x + 'T00:00') : new Date(x));
const dayKey = (x = new Date()) => { const d = toDate(x); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const daysBetween = (a, b) => Math.round((toDate(dayKey(b)) - toDate(dayKey(a))) / 864e5);
const dd = (n) => n + (n === 1 ? ' day' : ' days');
const short = (t) => new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
`;

export function moreApps(doc) {
  const app = (meta, css, body, js) => doc(meta, meta.color, css, body, H + js);
  const list = [];
  const add = (o) => list.push(o);

  /* ---------------- Around the house ---------------- */

  add({ key: 'waterme', cat: 'home', name: 'Water Me', icon: 'droplet', color: '#0e7490',
    blurb: 'Which plants are thirsty today.',
    about: 'Add each plant and how often it likes water. The thirstiest float to the top, with how many days they are overdue. Tap Watered when you have done it.',
    tags: 'plants plant water watering garden houseplants green thirsty',
    code: app({ name: 'Water Me', icon: 'droplet', color: '#0e7490' }, `
.pl{display:flex;align-items:center;gap:12px;padding:14px 12px 14px 16px}
.pl .t{flex:1}.pl b{display:block}.pl small{color:var(--mute);font-size:14px}
.due{font-weight:700;color:#b8441f}.ok{color:var(--mute)}
.row2{display:flex;gap:8px}.row2 input:last-child{width:90px;flex:none}`,
    `<h1>Water Me</h1><div class="mute">Thirstiest first.</div><div class="list" id="list"></div>
<form class="add" id="f"><div class="row2" style="flex:1"><input id="n" placeholder="Plant, e.g. Fern by the window"><input id="d" type="number" min="1" placeholder="Days" value="7"></div><button class="primary">Add</button></form>`,
    `let s = load('waterme', [{ n: 'Fern by the window', every: 3, last: +daysAgo(4) }, { n: 'Snake plant', every: 14, last: +daysAgo(5) }, { n: 'Basil', every: 2, last: +daysAgo(1) }]);
function render() {
  const now = new Date();
  s.sort((a, b) => (daysBetween(b.last, now) - b.every) - (daysBetween(a.last, now) - a.every));
  $('list').innerHTML = s.map((p, i) => { const late = daysBetween(p.last, now) - p.every;
    return '<div class="card pl"><div class="t"><b>' + esc(p.n) + '</b><small class="' + (late >= 0 ? 'due' : 'ok') + '">' + (late > 0 ? late + ' day' + (late > 1 ? 's' : '') + ' overdue' : late === 0 ? 'Water today' : 'In ' + (-late) + ' day' + (late < -1 ? 's' : '')) + '</small></div><button data-w="' + i + '">Watered</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add your first plant below.</p>';
}
$('list').onclick = (e) => { const w = e.target.dataset.w, x = e.target.dataset.x; if (w) s[w].last = Date.now(); if (x) s.splice(x, 1); keep('waterme', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('n').value.trim()) return; s.push({ n: $('n').value.trim(), every: +$('d').value || 7, last: Date.now() }); $('n').value = ''; keep('waterme', s); render(); };
render();`) });

  add({ key: 'binnight', cat: 'home', name: 'Bin Night', icon: 'repeat', color: '#178a4e',
    blurb: 'Recycling or rubbish this week?',
    about: 'Set your collection day and which bins alternate. It tells you what goes out this week and next, counted from a week you know was right.',
    tags: 'bins bin trash garbage rubbish recycling compost collection week rotate rotation',
    code: app({ name: 'Bin Night', icon: 'repeat', color: '#178a4e' }, `
.big{text-align:center;padding:30px 20px;margin-top:18px}.big b{display:block;font:600 34px/1.1 var(--serif);margin-top:6px}
.next{padding:14px 16px;margin-top:12px}.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chips button{min-height:38px;padding:8px 12px;font-size:15px}.chips button.on{background:var(--accent);color:#fff}
label{display:block;margin-top:20px;font-weight:600}select{font:inherit;width:100%;padding:12px;border-radius:4px;border:0;background:var(--card);margin-top:8px}`,
    `<h1>Bin Night</h1><div class="card big"><span class="mute" id="when"></span><b id="now"></b></div><div class="card next mute" id="next"></div>
<label>Collection day</label><select id="day"></select>
<label>Bins, in turn (tap to rename)</label><div class="chips" id="bins"></div>
<button id="flip" style="width:100%;margin-top:18px">This week is wrong, swap it</button>`,
    `const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
let s = load('binnight', { day: 2, bins: ['Recycling', 'Rubbish'], anchor: +new Date(), offset: 0 });
function nextDay() { const d = new Date(); d.setHours(0, 0, 0, 0); while (d.getDay() !== s.day) d.setDate(d.getDate() + 1); return d; }
function binFor(d) { const wk = Math.floor((d - new Date(s.anchor)) / (7 * 864e5)); const n = s.bins.length; return s.bins[(((wk + s.offset) % n) + n) % n]; }
function render() {
  const d = nextDay(), today = daysBetween(new Date(), d);
  $('when').textContent = today === 0 ? 'Tonight or this morning' : today === 1 ? 'Tomorrow, ' + DAYS[s.day] : DAYS[s.day] + ', in ' + dd(today) + '';
  $('now').textContent = binFor(d);
  const d2 = new Date(d); d2.setDate(d2.getDate() + 7); $('next').textContent = 'The week after: ' + binFor(d2);
  $('day').innerHTML = DAYS.map((x, i) => '<option value="' + i + '"' + (i === s.day ? ' selected' : '') + '>' + x + '</option>').join('');
  $('bins').innerHTML = s.bins.map((b, i) => '<button data-i="' + i + '">' + esc(b) + '</button>').join('') + '<button data-add="1">+ Bin</button>';
}
$('day').onchange = () => { s.day = +$('day').value; keep('binnight', s); render(); };
$('flip').onclick = () => { s.offset++; keep('binnight', s); render(); };
$('bins').onclick = (e) => { const i = e.target.dataset.i; if (e.target.dataset.add) { const n = prompt('New bin'); if (n) s.bins.push(n); } else if (i) { const n = prompt('Rename (empty to remove)', s.bins[i]); if (n === '') { if (s.bins.length > 1) s.bins.splice(i, 1); } else if (n) s.bins[i] = n; } keep('binnight', s); render(); };
render();`) });

  add({ key: 'meter', cat: 'home', name: 'Meter Reads', icon: 'zap', color: '#e4532c',
    blurb: 'How much power did we use this month?',
    about: 'Type in the number from your electricity, gas or water meter now and then. It works out how much you used per day between readings, so a big bill is never a surprise.',
    tags: 'electricity electric power gas water meter reading utility usage bill energy',
    code: app({ name: 'Meter Reads', icon: 'zap', color: '#e4532c' }, `
.stat{display:flex;gap:10px;margin-top:18px}.stat .card{flex:1;padding:14px}.stat b{display:block;font:600 26px var(--serif)}
.rd{display:flex;justify-content:space-between;padding:12px 4px;border-bottom:1px solid var(--rule)}.rd small{color:var(--mute)}`,
    `<h1>Meter Reads</h1><div class="mute">Electricity, in kWh.</div>
<div class="stat"><div class="card"><span class="mute">Per day lately</span><b id="pd">–</b></div><div class="card"><span class="mute">Since first read</span><b id="tot">–</b></div></div>
<form class="add" id="f"><input id="v" type="number" inputmode="decimal" placeholder="Today's reading"><button class="primary">Save</button></form><div id="list" style="margin-top:14px"></div>`,
    `let s = load('meter', [{ at: +daysAgo(30), v: 18200 }, { at: +daysAgo(16), v: 18342 }, { at: +daysAgo(2), v: 18470 }]);
function render() {
  s.sort((a, b) => a.at - b.at);
  const per = (a, b) => (b.v - a.v) / Math.max(1, daysBetween(a.at, b.at));
  $('pd').textContent = s.length > 1 ? per(s.at(-2), s.at(-1)).toFixed(1) : '–';
  $('tot').textContent = s.length > 1 ? Math.round(s.at(-1).v - s[0].v) : '–';
  $('list').innerHTML = s.slice().reverse().map((r, i, a) => '<div class="rd"><span>' + short(r.at) + '</span><span>' + r.v + (a[i + 1] ? ' <small>+' + per(a[i + 1], r).toFixed(1) + '/day</small>' : '') + '</span></div>').join('');
}
$('f').onsubmit = (e) => { e.preventDefault(); const v = +$('v').value; if (!v) return; const last = s.length ? s[s.length - 1].v : 0; if (v < last) { $('v').value = ''; $('v').placeholder = 'Should be ' + last + ' or more'; return; } s.push({ at: Date.now(), v }); $('v').value = ''; keep('meter', s); render(); };
render();`) });

  add({ key: 'keys', cat: 'home', name: 'Spare Keys', icon: 'key', color: '#a16207',
    blurb: 'Who has a copy of which key.',
    about: 'Keep track of every spare key you have handed out: the neighbour with the front door, the dog walker with the side gate. Tap one to mark it given back.',
    tags: 'keys key spare copy neighbour neighbor locksmith house door who has',
    code: app({ name: 'Spare Keys', icon: 'key', color: '#a16207' }, `.back{opacity:.5}.back b{text-decoration:line-through}`,
    `<h1>Spare Keys</h1><div class="mute">Who has what.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="k" placeholder="Key, e.g. Front door"><input id="w" placeholder="Who has it"><button class="primary">Add</button></form>`,
    `let s = load('keys', [{ k: 'Front door', w: 'Priya next door', at: +daysAgo(200) }, { k: 'Side gate', w: 'Sam (dog walker)', at: +daysAgo(40) }]);
function render() {
  $('list').innerHTML = s.map((x, i) => '<div class="card item' + (x.back ? ' back' : '') + '"><div class="t"><b>' + esc(x.k) + '</b><small>' + esc(x.w) + ' · since ' + short(x.at) + (x.back ? ' · given back' : '') + '</small></div><button data-b="' + i + '">' + (x.back ? 'Lent again' : 'Got it back') + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">No keys out.</p>';
}
$('list').onclick = (e) => { const b = e.target.dataset.b, x = e.target.dataset.x; if (b && s[b]) s[b].back = !s[b].back; if (x) s.splice(x, 1); keep('keys', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('k').value.trim()) return; s.unshift({ k: $('k').value.trim(), w: $('w').value.trim() || 'Someone', at: Date.now() }); $('k').value = $('w').value = ''; keep('keys', s); render(); };
$('f').style.flexWrap = 'wrap'; render();`) });

  add({ key: 'putaway', cat: 'home', name: 'Put Away', icon: 'package', color: '#6550e8',
    blurb: 'Where did I put the passport?',
    about: 'When you tuck something away somewhere sensible, write down where. Months later, search for it instead of turning the house upside down.',
    tags: 'where put stored storage find lost passport documents boxes attic remember location things',
    code: app({ name: 'Put Away', icon: 'package', color: '#6550e8' }, `#q{margin-top:16px}`,
    `<h1>Put Away</h1><div class="mute">Where you put things.</div><input id="q" placeholder="Search, e.g. passport" type="search"><div class="list" id="list"></div>
<form class="add" id="f"><input id="w" placeholder="What"><input id="p" placeholder="Where"><button class="primary">Save</button></form>`,
    `let s = load('putaway', [{ w: 'Passports', p: 'Blue box, top of the wardrobe', at: +daysAgo(90) }, { w: 'Christmas lights', p: 'Loft, left of the hatch', at: +daysAgo(330) }, { w: 'Spare phone charger', p: 'Kitchen drawer under the cutlery', at: +daysAgo(12) }]);
function render() {
  const q = $('q').value.trim().toLowerCase();
  const shown = s.filter((x) => !q || (x.w + ' ' + x.p).toLowerCase().includes(q));
  $('list').innerHTML = shown.map((x) => '<div class="card item"><div class="t"><b>' + esc(x.w) + '</b><small>' + esc(x.p) + ' · ' + short(x.at) + '</small></div><button class="x" data-x="' + s.indexOf(x) + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">' + (q ? 'Not written down yet.' : 'Nothing put away yet.') + '</p>';
}
$('q').oninput = render;
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('putaway', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('w').value.trim()) return; s.unshift({ w: $('w').value.trim(), p: $('p').value.trim() || 'Somewhere', at: Date.now() }); $('w').value = $('p').value = ''; keep('putaway', s); render(); };
$('f').style.flexWrap = 'wrap'; render();`) });

  add({ key: 'pantry', cat: 'home', name: 'Running Low', icon: 'shopping-cart', color: '#c2417a',
    blurb: 'Tap it when the oat milk runs low.',
    about: 'Your usual groceries as a grid. Tap one when it runs low and it goes on the list. In the shop, tap again to tick it off.',
    tags: 'groceries grocery shopping list pantry food staples milk running low out of supermarket',
    code: app({ name: 'Running Low', icon: 'shopping-cart', color: '#c2417a' }, `
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}.grid button{min-height:56px;padding:8px;font-size:15px}
.grid button.low{background:var(--accent);color:#fff}h2{font:600 20px var(--serif);margin:24px 0 0}`,
    `<h1>Running Low</h1><div class="mute">Tap what's running low.</div><div class="grid" id="grid"></div>
<h2>To buy <span class="mute" id="n"></span></h2><div class="list" id="list"></div>
<form class="add" id="f"><input id="v" placeholder="Add a usual item"><button class="primary">Add</button></form>`,
    `let s = load('pantry', { all: ['Oat milk', 'Eggs', 'Bread', 'Coffee', 'Rice', 'Onions', 'Bananas', 'Loo roll', 'Dish soap'], low: ['Coffee', 'Eggs'] });
function render() {
  $('grid').innerHTML = s.all.map((x) => '<button class="' + (s.low.includes(x) ? 'low' : '') + '" data-v="' + esc(x) + '">' + esc(x) + '</button>').join('');
  $('n').textContent = s.low.length ? '(' + s.low.length + ')' : '';
  $('list').innerHTML = s.low.map((x) => '<div class="card item"><div class="t"><b>' + esc(x) + '</b></div><button data-got="' + esc(x) + '">Got it</button></div>').join('') || '<p class="empty">Nothing to buy.</p>';
}
document.body.onclick = (e) => { const v = e.target.dataset.v, g = e.target.dataset.got; if (v) s.low = s.low.includes(v) ? s.low.filter((x) => x !== v) : [...s.low, v]; if (g) s.low = s.low.filter((x) => x !== g); if (v || g) { keep('pantry', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const v = $('v').value.trim(); if (v && !s.all.includes(v)) s.all.push(v); $('v').value = ''; keep('pantry', s); render(); };
render();`) });

  /* ---------------- Out and about ---------------- */

  add({ key: 'fuel', cat: 'out', name: 'Fill Ups', icon: 'gauge', color: '#2f6fe4',
    blurb: 'Miles per gallon, worked out for you.',
    about: 'Each time you fill the tank, enter the odometer and how much went in. It works out your real miles per gallon and what each mile costs you.',
    tags: 'car fuel gas petrol diesel mpg mileage miles gallon fill up tank odometer cost',
    code: app({ name: 'Fill Ups', icon: 'gauge', color: '#2f6fe4' }, `
.stat{display:flex;gap:10px;margin-top:18px}.stat .card{flex:1;padding:14px}.stat b{display:block;font:600 26px var(--serif)}
.f3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:18px}.rd{display:flex;justify-content:space-between;padding:12px 4px;border-bottom:1px solid var(--rule)}.rd small{color:var(--mute)}`,
    `<h1>Fill Ups</h1><div class="stat"><div class="card"><span class="mute">Miles per gallon</span><b id="mpg">–</b></div><div class="card"><span class="mute">Cost per mile</span><b id="cpm">–</b></div></div>
<form id="f"><div class="f3"><input id="o" type="number" inputmode="numeric" placeholder="Odometer"><input id="g" type="number" inputmode="decimal" placeholder="Gallons"><input id="c" type="number" inputmode="decimal" placeholder="Paid"></div><button class="primary" style="width:100%;margin-top:8px">Save fill-up</button></form><div id="list" style="margin-top:14px"></div>`,
    `let s = load('fuel', [{ at: +daysAgo(30), o: 41200, g: 11.2, c: 39.1 }, { at: +daysAgo(16), o: 41530, g: 10.8, c: 37.9 }, { at: +daysAgo(3), o: 41870, g: 11.0, c: 38.6 }]);
function render() {
  s.sort((a, b) => a.o - b.o);
  if (s.length > 1) { const miles = s.at(-1).o - s[0].o, gal = s.slice(1).reduce((t, x) => t + x.g, 0), cost = s.slice(1).reduce((t, x) => t + x.c, 0);
    $('mpg').textContent = (miles / gal).toFixed(1); $('cpm').textContent = '$' + (cost / miles).toFixed(2); }
  $('list').innerHTML = s.slice().reverse().map((r) => '<div class="rd"><span>' + short(r.at) + ' <small>' + r.o.toLocaleString() + ' mi</small></span><span>' + r.g + ' gal · $' + r.c + '</span></div>').join('');
}
$('f').onsubmit = (e) => { e.preventDefault(); const o = +$('o').value, g = +$('g').value, c = +$('c').value || 0; if (!o || !g) return; const last = s.length ? s[s.length - 1].o : 0; if (o <= last) { $('o').value = ''; $('o').placeholder = 'Over ' + last; return; } s.push({ at: Date.now(), o, g, c }); $('o').value = $('g').value = $('c').value = ''; keep('fuel', s); render(); };
render();`) });

  add({ key: 'leaveby', cat: 'out', name: 'Leave By', icon: 'alarm-clock', color: '#d93f4c',
    blurb: 'Out the door by 8:12. Shoes on.',
    about: 'Set when you need to arrive, how long the trip takes and how long it takes you to get out the door. It counts down to the moment you need to leave, and to start getting ready.',
    tags: 'late leave time arrive commute train bus appointment countdown ready door punctual',
    code: app({ name: 'Leave By', icon: 'alarm-clock', color: '#d93f4c' }, `
.big{text-align:center;padding:26px 16px;margin-top:18px}.big b{display:block;font:600 52px/1 var(--serif);margin:6px 0}
.f2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.f2 label{font-size:14px;color:var(--mute)}`,
    `<h1>Leave By</h1><div class="card big"><span class="mute">Leave the house at</span><b id="lv">–</b><span id="cd" class="mute"></span></div>
<div class="f2"><label>Arrive by<input id="ar" type="time" value="09:00"></label><label>Trip (min)<input id="tr" type="number" value="25"></label><label>Getting ready (min)<input id="rd" type="number" value="20"></label><label>Spare (min)<input id="sp" type="number" value="5"></label></div>`,
    `let s = load('leaveby', { ar: '09:00', tr: 25, rd: 20, sp: 5 });
['ar', 'tr', 'rd', 'sp'].forEach((k) => { $(k).value = s[k]; $(k).oninput = () => { s[k] = $(k).value; keep('leaveby', s); tick(); }; });
const fmt = (d) => d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
function tick() {
  const [h, m] = String(s.ar).split(':').map(Number); const a = new Date(); a.setHours(h, m, 0, 0); if (a < new Date()) a.setDate(a.getDate() + 1);
  const leave = new Date(a - (+s.tr + +s.sp) * 6e4), ready = new Date(leave - s.rd * 6e4), now = new Date();
  $('lv').textContent = fmt(leave);
  const mins = (d) => Math.ceil((d - now) / 6e4);
  $('cd').textContent = mins(ready) > 0 ? 'Start getting ready in ' + mins(ready) + ' min (' + fmt(ready) + ')' : mins(leave) > 0 ? 'Get ready now. Leave in ' + mins(leave) + ' min' : 'Go now';
}
tick(); setInterval(tick, 15000);`) });

  add({ key: 'stamps', cat: 'out', name: 'Stamp Cards', icon: 'coffee', color: '#7c5a3a',
    blurb: 'Your café’s loyalty card, minus the card.',
    about: 'For the little places with paper stamp cards you always lose. Add the café, how many stamps earn a freebie, and tap a stamp each visit.',
    tags: 'coffee cafe café loyalty stamp card rewards free drink bakery visits punch card',
    code: app({ name: 'Stamp Cards', icon: 'coffee', color: '#7c5a3a' }, `
.sc{padding:14px 16px;margin-top:12px}.sc .h{display:flex;justify-content:space-between;align-items:baseline}.sc b{font:600 19px var(--serif)}
.dots{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:12px}.dots span{aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--rule)}
.dots span.on{background:var(--accent);box-shadow:none}.sc .r{display:flex;gap:8px;margin-top:12px}.sc .r button{flex:1}.free{color:#178a4e;font-weight:700}`,
    `<h1>Stamp Cards</h1><div id="list"></div><form class="add" id="f"><input id="n" placeholder="Café"><input id="k" type="number" value="10" style="width:80px;flex:none"><button class="primary">Add</button></form>`,
    `let s = load('stamps', [{ n: 'Corner Café', need: 10, have: 7, free: 0 }, { n: 'Bread & Co', need: 8, have: 2, free: 1 }]);
function render() {
  $('list').innerHTML = s.map((c, i) => '<div class="card sc"><div class="h"><b>' + esc(c.n) + '</b><span class="mute">' + c.have + ' of ' + c.need + '</span></div><div class="dots">' + Array.from({ length: c.need }, (_, j) => '<span class="' + (j < c.have ? 'on' : '') + '"></span>').join('') + '</div>' + (c.free ? '<p class="free">' + c.free + ' free one' + (c.free > 1 ? 's' : '') + ' waiting</p>' : '') + '<div class="r"><button class="primary" data-s="' + i + '">Stamp</button>' + (c.free ? '<button data-u="' + i + '">Use free one</button>' : '') + '<button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">Add your café below.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.s && s[d.s]) { const c = s[d.s]; if (++c.have >= c.need) { c.have = 0; c.free++; } } if (d.u && s[d.u]) s[d.u].free--; if (d.x) s.splice(d.x, 1); keep('stamps', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('n').value.trim()) return; s.push({ n: $('n').value.trim(), need: Math.max(2, Math.min(20, +$('k').value || 10)), have: 0, free: 0 }); $('n').value = ''; keep('stamps', s); render(); };
render();`) });

  add({ key: 'trails', cat: 'out', name: 'Trail Log', icon: 'mountain', color: '#3f7d3a',
    blurb: 'Every walk this year, added up.',
    about: 'Log each hike or long walk with its distance and a note. See your total for the year and your longest one, and remember which trail had the waterfall.',
    tags: 'hike hiking walk walking trail trails distance miles km outdoors nature year total',
    code: app({ name: 'Trail Log', icon: 'mountain', color: '#3f7d3a' }, `
.stat{display:flex;gap:10px;margin-top:18px}.stat .card{flex:1;padding:14px}.stat b{display:block;font:600 26px var(--serif)}`,
    `<h1>Trail Log</h1><div class="stat"><div class="card"><span class="mute">This year</span><b id="yr">0</b></div><div class="card"><span class="mute">Longest</span><b id="lg">0</b></div></div>
<form class="add" id="f" style="flex-wrap:wrap"><input id="n" placeholder="Trail"><input id="d" type="number" inputmode="decimal" placeholder="Miles" style="width:90px;flex:none"><input id="note" placeholder="Note (optional)"><button class="primary">Log</button></form><div class="list" id="list"></div>`,
    `let s = load('trails', [{ n: 'Ridge loop', d: 6.2, note: 'Waterfall at mile 4', at: +daysAgo(20) }, { n: 'River path', d: 3.1, note: '', at: +daysAgo(6) }]);
function render() {
  const y = new Date().getFullYear(), mine = s.filter((x) => new Date(x.at).getFullYear() === y);
  $('yr').textContent = mine.reduce((t, x) => t + x.d, 0).toFixed(1) + ' mi';
  $('lg').textContent = (s.length ? Math.max(...s.map((x) => x.d)) : 0) + ' mi';
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n) + ' · ' + x.d + ' mi</b><small>' + short(x.at) + (x.note ? ' · ' + esc(x.note) : '') + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('trails', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const d = +$('d').value; if (!$('n').value.trim() || !d) return; s.unshift({ n: $('n').value.trim(), d, note: $('note').value.trim(), at: Date.now() }); $('n').value = $('d').value = $('note').value = ''; keep('trails', s); render(); };
render();`) });

  add({ key: 'returns', cat: 'out', name: 'Return By', icon: 'receipt', color: '#0f8a7e',
    blurb: 'The shoes go back by Friday.',
    about: 'Add anything you might take back to a shop, with its return window. It counts down the days left and warns you before the window closes.',
    tags: 'return returns refund shop store receipt deadline window days exchange online order',
    code: app({ name: 'Return By', icon: 'receipt', color: '#0f8a7e' }, `.late{color:#c8322b;font-weight:700}.soon{color:#b8441f;font-weight:700}.done{opacity:.5}`,
    `<h1>Return By</h1><div class="mute">Before the window closes.</div><div class="list" id="list"></div>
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

  /* ---------------- With people ---------------- */

  add({ key: 'hosted', cat: 'people', name: 'Whose Turn', icon: 'house', color: '#e4532c',
    blurb: 'Who hosts game night next?',
    about: 'Keep a fair rotation for the things your group takes turns on: hosting, driving, picking the film. It shows whose turn is next and when each person last did it.',
    tags: 'turn turns rotation host hosting fair group friends next who drive driving rota',
    code: app({ name: 'Whose Turn', icon: 'house', color: '#e4532c' }, `
.big{text-align:center;padding:26px 16px;margin-top:18px}.big b{display:block;font:600 40px/1.1 var(--serif);margin:6px 0}`,
    `<h1>Whose Turn</h1><div class="mute" id="what"></div><div class="card big"><span class="mute">Next up</span><b id="next">–</b><button class="primary" id="done">They did it</button></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Add a person"><button class="primary">Add</button></form>`,
    `let s = load('hosted', { what: 'Hosting game night', people: [{ n: 'Alex', last: +daysAgo(40) }, { n: 'Jo', last: +daysAgo(26) }, { n: 'Sam', last: +daysAgo(12) }] });
const order = () => s.people.slice().sort((a, b) => (a.last || 0) - (b.last || 0));
function render() {
  $('what').textContent = s.what + ' (tap to rename)';
  const o = order(); $('next').textContent = o[0] ? o[0].n : 'Add people';
  $('list').innerHTML = o.map((p) => '<div class="card item"><div class="t"><b>' + esc(p.n) + '</b><small>' + (p.last ? 'Last time ' + short(p.last) : 'Not yet') + '</small></div><button class="x" data-x="' + esc(p.n) + '" aria-label="Remove">✕</button></div>').join('');
}
$('done').onclick = () => { const o = order(); if (o[0]) { o[0].last = Date.now(); keep('hosted', s); render(); } };
$('what').onclick = () => { const n = prompt('What do you take turns on?', s.what); if (n) { s.what = n; keep('hosted', s); render(); } };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.people = s.people.filter((p) => p.n !== x); keep('hosted', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (n) s.people.push({ n, last: 0 }); $('n').value = ''; keep('hosted', s); render(); };
render();`) });

  add({ key: 'borrowed', cat: 'people', name: 'Lent & Borrowed', icon: 'book-open', color: '#a63fc9',
    blurb: 'Who has my good drill?',
    about: 'Books, tools, the nice dish from the party. Note what you lent or borrowed, and who has it. It shows how long things have been out, so they find their way home.',
    tags: 'lent lend borrowed borrow book tools drill dish who has return friends neighbour',
    code: app({ name: 'Lent & Borrowed', icon: 'book-open', color: '#a63fc9' }, `
.seg{display:flex;gap:6px;margin-top:16px}.seg button{flex:1;min-height:40px;padding:8px}.seg button.on{background:var(--accent);color:#fff}`,
    `<h1>Lent & Borrowed</h1><div class="seg" id="seg"><button data-m="out" class="on">I lent</button><button data-m="in">I borrowed</button></div><div class="list" id="list"></div>
<form class="add" id="f" style="flex-wrap:wrap"><input id="w" placeholder="What"><input id="p" placeholder="Who"><button class="primary">Add</button></form>`,
    `let s = load('borrowed', [{ m: 'out', w: 'Cordless drill', p: 'Dev', at: +daysAgo(34) }, { m: 'out', w: 'The Overstory', p: 'Mum', at: +daysAgo(90) }, { m: 'in', w: 'Pasta machine', p: 'Rosa', at: +daysAgo(8) }]);
let mode = 'out';
function render() {
  [...$('seg').children].forEach((b) => b.classList.toggle('on', b.dataset.m === mode));
  $('list').innerHTML = s.map((x, i) => [x, i]).filter(([x]) => x.m === mode).map(([x, i]) => '<div class="card item"><div class="t"><b>' + esc(x.w) + '</b><small>' + (mode === 'out' ? 'With ' : 'From ') + esc(x.p) + ' · ' + dd(daysBetween(x.at, new Date())) + '</small></div><button data-r="' + i + '">Back</button></div>').join('') || '<p class="empty">Nothing ' + (mode === 'out' ? 'lent out.' : 'borrowed.') + '</p>';
}
$('seg').onclick = (e) => { if (e.target.dataset.m) { mode = e.target.dataset.m; render(); } };
$('list').onclick = (e) => { const r = e.target.dataset.r; if (r) { s.splice(r, 1); keep('borrowed', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('w').value.trim()) return; s.unshift({ m: mode, w: $('w').value.trim(), p: $('p').value.trim() || 'someone', at: Date.now() }); $('w').value = $('p').value = ''; keep('borrowed', s); render(); };
render();`) });

  add({ key: 'saidit', cat: 'people', name: 'Said It', icon: 'message-circle', color: '#c2417a',
    blurb: 'The funny things the kids say.',
    about: 'Write down the funny, sweet or baffling things people say, with who said it and when. Years later it reads like a little book.',
    tags: 'quotes quote kids children funny said sayings memories family journal remember words',
    code: app({ name: 'Said It', icon: 'message-circle', color: '#c2417a' }, `
.q{padding:16px 18px;margin-top:12px}.q p{margin:0;font:italic 19px/1.4 var(--serif)}.q small{display:block;margin-top:8px;color:var(--mute)}
textarea{font:inherit;width:100%;min-height:80px;padding:12px;border:0;border-radius:4px;background:var(--card);margin-top:16px}`,
    `<h1>Said It</h1><div class="mute">Too good to forget.</div><form id="f"><textarea id="t" placeholder="What did they say?"></textarea><div class="add" style="margin-top:8px"><input id="w" placeholder="Who"><button class="primary">Keep</button></div></form><div id="list"></div>`,
    `let s = load('saidit', [{ t: 'Clouds are just sky that got tired.', w: 'Maya, 5', at: +daysAgo(14) }, { t: 'I am not grumpy, I am just quiet loudly.', w: 'Leo, 7', at: +daysAgo(50) }]);
function render() { $('list').innerHTML = s.map((x, i) => '<div class="card q"><p>“' + esc(x.t) + '”</p><small>' + esc(x.w) + ' · ' + short(x.at) + ' <button class="x" data-x="' + i + '" aria-label="Remove">✕</button></small></div>').join(''); }
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x && confirm('Remove this one?')) { s.splice(x, 1); keep('saidit', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('t').value.trim()) return; s.unshift({ t: $('t').value.trim(), w: $('w').value.trim() || 'Someone', at: Date.now() }); $('t').value = ''; keep('saidit', s); render(); };
render();`) });

  add({ key: 'movies', cat: 'people', name: 'Movie Night', icon: 'film', color: '#4338ca',
    blurb: 'Pick from the list, no more scrolling.',
    about: 'Everyone adds films they want to watch, with their name on it. When it is time, pick one at random from what nobody has seen, or choose, and tick it off.',
    tags: 'movie movies film films watch watchlist tv shows random pick decide night group couple',
    code: app({ name: 'Movie Night', icon: 'film', color: '#4338ca' }, `
.big{text-align:center;padding:22px 16px;margin-top:18px}.big b{display:block;font:600 28px/1.15 var(--serif);margin:6px 0 12px}.seen{opacity:.45}`,
    `<h1>Movie Night</h1><div class="card big"><span class="mute">Tonight</span><b id="pick">–</b><button class="primary" id="roll">Pick one</button></div><div class="list" id="list"></div>
<form class="add" id="f" style="flex-wrap:wrap"><input id="n" placeholder="Film"><input id="w" placeholder="Whose idea" style="width:130px;flex:none"><button class="primary">Add</button></form>`,
    `let s = load('movies', [{ n: 'Paddington 2', w: 'Jo' }, { n: 'Arrival', w: 'Sam' }, { n: 'Spirited Away', w: 'Jo' }, { n: 'Knives Out', w: 'Alex', seen: true }]);
function render() { $('list').innerHTML = s.map((x, i) => '<div class="card item' + (x.seen ? ' seen' : '') + '"><div class="t"><b>' + esc(x.n) + '</b><small>' + esc(x.w) + "'s idea" + (x.seen ? ' · seen' : '') + '</small></div><button data-s="' + i + '">' + (x.seen ? 'Unsee' : 'Seen') + '</button></div>').join(''); }
$('roll').onclick = () => { const left = s.filter((x) => !x.seen); $('pick').textContent = left.length ? left[Math.floor(Math.random() * left.length)].n : 'You have seen them all'; };
$('list').onclick = (e) => { const i = e.target.dataset.s; if (i) { s[i].seen = !s[i].seen; keep('movies', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('n').value.trim()) return; s.unshift({ n: $('n').value.trim(), w: $('w').value.trim() || 'Someone' }); $('n').value = ''; keep('movies', s); render(); };
render();`) });

  add({ key: 'names', cat: 'people', name: 'Name Notes', icon: 'notebook-pen', color: '#0e7490',
    blurb: 'Priya, met at the bakery, has a corgi.',
    about: 'Just met someone? Note their name, where you met and one thing to remember. Next time you see them, a quick search saves the awkward moment.',
    tags: 'names name remember people met meet faces neighbours parents school colleagues forget',
    code: app({ name: 'Name Notes', icon: 'notebook-pen', color: '#0e7490' }, `#q{margin-top:16px}`,
    `<h1>Name Notes</h1><div class="mute">Names you want to keep.</div><input id="q" type="search" placeholder="Search names, places, details"><div class="list" id="list"></div>
<form class="add" id="f" style="flex-wrap:wrap"><input id="n" placeholder="Name"><input id="w" placeholder="Where you met"><input id="d" placeholder="One thing to remember"><button class="primary">Save</button></form>`,
    `let s = load('names', [{ n: 'Priya', w: 'Bakery queue', d: 'Has a corgi called Biscuit', at: +daysAgo(20) }, { n: 'Tom', w: "Maya's school gate", d: "Dad of Leo's friend Ava", at: +daysAgo(5) }]);
function render() {
  const q = $('q').value.toLowerCase().trim();
  $('list').innerHTML = s.filter((x) => !q || (x.n + ' ' + x.w + ' ' + x.d).toLowerCase().includes(q)).map((x) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + esc(x.w) + (x.d ? ' · ' + esc(x.d) : '') + '</small></div><button class="x" data-x="' + s.indexOf(x) + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">No one by that name yet.</p>';
}
$('q').oninput = render;
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('names', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('n').value.trim()) return; s.unshift({ n: $('n').value.trim(), w: $('w').value.trim(), d: $('d').value.trim(), at: Date.now() }); $('n').value = $('w').value = $('d').value = ''; keep('names', s); render(); };
render();`) });

  /* ---------------- Just for you ---------------- */

  add({ key: 'mood', cat: 'you', name: 'Mood Dots', icon: 'sun', color: '#ca8a04',
    blurb: 'One tap a day. A month of colour.',
    about: 'Each day, tap how it went, from rough to great. The month fills in as a grid of coloured dots, so patterns show up without writing a word.',
    tags: 'mood moods feeling feelings day journal diary mental health tracker month colour color',
    code: app({ name: 'Mood Dots', icon: 'sun', color: '#ca8a04' }, `
.moods{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:18px}.moods button{min-height:58px;padding:6px;font-size:13px;color:#fff;font-weight:600}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-top:22px}.cal span{aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--rule);display:grid;place-items:center;font-size:12px;color:var(--mute)}
h2{font:600 20px var(--serif);margin:24px 0 0}`,
    `<h1>Mood Dots</h1><div class="mute" id="q">How was today?</div><div class="moods" id="moods"></div><h2 id="mon"></h2><div class="cal" id="cal"></div>`,
    `const M = [['Rough', '#7c3aed'], ['Meh', '#64748b'], ['OK', '#0e7490'], ['Good', '#16a34a'], ['Great', '#eab308']];
const s = load('mood', (() => { const o = {}; [1, 2, 3, 5, 6, 8].forEach((n, i) => (o[dayKey(daysAgo(n))] = [3, 2, 4, 1, 3, 2][i])); return o; })());
function render() {
  $('moods').innerHTML = M.map(([t, c], i) => '<button data-m="' + i + '" style="background:' + c + (s[dayKey()] === i ? ';outline:3px solid var(--fg);outline-offset:2px' : '') + '">' + t + '</button>').join('');
  const now = new Date(), first = new Date(now.getFullYear(), now.getMonth(), 1), n = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  $('mon').textContent = now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  let h = ''; for (let i = 0; i < first.getDay(); i++) h += '<i></i>';
  for (let d = 1; d <= n; d++) { const k = dayKey(new Date(now.getFullYear(), now.getMonth(), d)), m = s[k]; h += '<span style="' + (m != null ? 'background:' + M[m][1] + ';box-shadow:none;color:#fff' : '') + '">' + d + '</span>'; }
  $('cal').innerHTML = h;
}
$('moods').onclick = (e) => { const m = e.target.dataset.m; if (m != null) { s[dayKey()] = +m; keep('mood', s); render(); } };
render();`) });

  add({ key: 'pills', cat: 'you', name: 'Pill Count', icon: 'pill', color: '#d93f4c',
    blurb: 'Refill before you run out.',
    about: 'Enter how many tablets are in the pack and how many you take a day. It counts them down and tells you the date to order a refill, a week before you run out.',
    tags: 'pills pill tablets medicine medication meds prescription refill pharmacy run out count',
    code: app({ name: 'Pill Count', icon: 'pill', color: '#d93f4c' }, `
.pc{padding:16px}.pc .h{display:flex;justify-content:space-between;align-items:baseline}.pc b{font:600 20px var(--serif)}.big{font:600 30px var(--serif)}
.warn{color:#c8322b;font-weight:700}.pc .r{display:flex;gap:8px;margin-top:12px}.pc .r button{flex:1}`,
    `<h1>Pill Count</h1><div class="mute">Order the refill in time.</div><div class="list" id="list"></div>
<form class="add" id="f" style="flex-wrap:wrap"><input id="n" placeholder="Name"><input id="c" type="number" placeholder="In pack" style="width:100px;flex:none"><input id="d" type="number" placeholder="Per day" style="width:90px;flex:none"><button class="primary">Add</button></form>`,
    `let s = load('pills', [{ n: 'Vitamin D', count: 60, per: 1, from: +daysAgo(50) }, { n: 'Allergy tablets', count: 30, per: 1, from: +daysAgo(10) }]);
const left = (p) => Math.max(0, p.count - daysBetween(p.from, new Date()) * p.per);
function render() {
  $('list').innerHTML = s.map((p, i) => { const l = left(p), days = Math.floor(l / p.per), order = daysAgo(-(days - 7));
    return '<div class="card pc"><div class="h"><b>' + esc(p.n) + '</b><span class="big">' + l + '</span></div><div class="' + (days <= 7 ? 'warn' : 'mute') + '">' + (days <= 0 ? 'Run out. Refill now.' : days <= 7 ? 'Order a refill now, ' + dd(days) + ' left' : 'Order a refill by ' + short(order) + ' · ' + dd(days) + ' left') + '</div><div class="r"><button data-r="' + i + '">New pack</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add a medicine below.</p>';
}
$('list').onclick = (e) => { const r = e.target.dataset.r, x = e.target.dataset.x; if (r) { const c = +prompt('Tablets in the new pack', s[r].count); if (c) { s[r].count = left(s[r]) + c; s[r].from = Date.now(); } } if (x) s.splice(x, 1); keep('pills', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const c = +$('c').value, d = +$('d').value || 1; if (!$('n').value.trim() || !c) return; s.push({ n: $('n').value.trim(), count: c, per: d, from: Date.now() }); $('n').value = $('c').value = $('d').value = ''; keep('pills', s); render(); };
render();`) });

  add({ key: 'streak', cat: 'you', name: 'Streak', icon: 'flame', color: '#e4532c',
    blurb: 'Day 12 without doom-scrolling in bed.',
    about: 'Pick one thing you are doing, or not doing, every day. Mark each day you kept it up. It shows the current run, your best ever, and the last few weeks at a glance.',
    tags: 'streak habit habits daily goal days row quit stop start tracker no sugar phone exercise',
    code: app({ name: 'Streak', icon: 'flame', color: '#e4532c' }, `
.big{text-align:center;padding:26px 16px;margin-top:18px}.big b{display:block;font:600 64px/1 var(--serif);margin:6px 0}
.wk{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:20px}.wk span{aspect-ratio:1;border-radius:6px;box-shadow:inset 0 0 0 1.5px var(--rule)}.wk span.on{background:var(--accent);box-shadow:none}`,
    `<h1 id="goal"></h1><div class="mute">Tap the title to change it.</div><div class="card big"><span class="mute">Days in a row</span><b id="run">0</b><span class="mute" id="best"></span></div>
<button class="primary" id="did" style="width:100%;margin-top:14px">I did it today</button><div class="wk" id="wk"></div>`,
    `let s = load('streak', { goal: 'No phone in bed', days: [1, 2, 3, 4, 5, 6, 7, 9, 10].map((n) => dayKey(daysAgo(n))) });
function run(from) { let n = 0; const d = toDate(from); while (s.days.includes(dayKey(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
function best() { const set = new Set(s.days); let b = 0; for (const k of s.days) { let n = 0; const d = toDate(k); while (set.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); } b = Math.max(b, n); } return b; }
function render() {
  $('goal').textContent = s.goal;
  const today = s.days.includes(dayKey()), r = today ? run(new Date()) : run(daysAgo(1));
  $('run').textContent = r; $('best').textContent = 'Best: ' + dd(best());
  $('did').textContent = today ? 'Done today. Undo?' : 'I did it today';
  $('wk').innerHTML = Array.from({ length: 28 }, (_, i) => '<span class="' + (s.days.includes(dayKey(daysAgo(27 - i))) ? 'on' : '') + '"></span>').join('');
}
$('did').onclick = () => { const k = dayKey(); s.days = s.days.includes(k) ? s.days.filter((x) => x !== k) : [...s.days, k]; keep('streak', s); render(); };
$('goal').onclick = () => { const g = prompt('What are you keeping up?', s.goal); if (g) { s.goal = g; keep('streak', s); render(); } };
render();`) });

  add({ key: 'sleep', cat: 'you', name: 'Sleep Lines', icon: 'moon', color: '#4338ca',
    blurb: 'Bed at 11:40, up at 7. Again.',
    about: 'Tap when you go to bed and when you get up. It draws each night as a line and shows your average over the last week, no watch needed.',
    tags: 'sleep bed bedtime wake up night tired rest hours average log insomnia tracker',
    code: app({ name: 'Sleep Lines', icon: 'moon', color: '#4338ca' }, `
.stat{display:flex;gap:10px;margin-top:18px}.stat .card{flex:1;padding:14px}.stat b{display:block;font:600 26px var(--serif)}
.n{display:flex;align-items:center;gap:10px;padding:8px 0;font-size:14px}.n span:first-child{width:54px;color:var(--mute)}.bar{flex:1;height:10px;position:relative;background:rgba(35,32,27,.06);border-radius:5px}
.bar i{position:absolute;top:0;bottom:0;background:var(--accent);border-radius:5px}`,
    `<h1>Sleep Lines</h1><div class="stat"><div class="card"><span class="mute">Last 7 nights</span><b id="avg">–</b></div><div class="card"><span class="mute">Last night</span><b id="last">–</b></div></div>
<button class="primary" id="tap" style="width:100%;margin-top:14px"></button><div id="list" style="margin-top:16px"></div><p class="mute" style="font-size:14px">Bars run from 8 pm to noon.</p>`,
    `let s = load('sleep', { nights: [1, 2, 3, 4, 5].map((n, i) => { const b = daysAgo(n); b.setHours(23, [10, 40, 5, 55, 30][i], 0, 0); return { b: +b, w: +b + [7.5, 6.8, 8.1, 6.2, 7.3][i] * 36e5 }; }), inBed: null });
const hrs = (n) => (n.w - n.b) / 36e5, fmt = (h) => Math.floor(h) + 'h ' + Math.round((h % 1) * 60) + 'm';
function pos(t) { const d = new Date(t), h = d.getHours() + d.getMinutes() / 60; return ((h < 20 ? h + 24 : h) - 20) / 16 * 100; }
function render() {
  const n = s.nights.slice(-7);
  $('avg').textContent = n.length ? fmt(n.reduce((t, x) => t + hrs(x), 0) / n.length) : '–';
  $('last').textContent = n.length ? fmt(hrs(n.at(-1))) : '–';
  $('tap').textContent = s.inBed ? 'I’m up' : 'Going to bed';
  $('list').innerHTML = n.slice().reverse().map((x) => '<div class="n"><span>' + short(x.w) + '</span><div class="bar"><i style="left:' + pos(x.b) + '%;right:' + (100 - pos(x.w)) + '%"></i></div><span>' + fmt(hrs(x)) + '</span></div>').join('');
}
$('tap').onclick = () => { if (s.inBed) { s.nights.push({ b: s.inBed, w: Date.now() }); s.inBed = null; } else s.inBed = Date.now(); keep('sleep', s); render(); };
render();`) });

  return list;
}
