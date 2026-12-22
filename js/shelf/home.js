// The shelf: around the house. Each section returns its apps, as { key, cat, name, …, code }.
// Copy inside app code uses ’ so the template strings stay simple.
import { big, checklist, fieldCss, numlog, picker, records, ref, result, seg, timing } from '../engines.js';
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

  /* ---------------- Around the house ---------------- */

  add({ key: 'waterme', cat: 'home', name: 'Plant Watering', icon: 'droplet', color: '#0e7490',
    blurb: 'Which plants are thirsty today.',
    about: 'Add each plant and how often it likes water. The thirstiest float to the top, with how many days they are overdue. Tap Watered when you have done it.',
    tags: 'plants plant water watering garden houseplants green thirsty',
    code: app({ name: 'Plant Watering', icon: 'droplet', color: '#0e7490' }, `
.pl{display:flex;align-items:center;gap:12px;padding:14px 12px 14px 16px}
.pl .t{flex:1}.pl b{display:block}.pl small{color:var(--mute);font-size:14px}
.due{font-weight:700;color:#b8441f}.ok{color:var(--mute)}
.row2{display:flex;gap:8px}.row2 input:last-child{width:90px;flex:none}`,
    `<h1>Plant Watering</h1><div class="mute">Thirstiest first.</div><div class="list" id="list"></div>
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

  add({ key: 'binnight', cat: 'home', name: 'Trash Day', icon: 'repeat', color: '#178a4e',
    blurb: 'Trash or recycling this week?',
    about: 'Set your collection day and which bins alternate. It tells you what goes out this week and next, counted from a week you know was right.',
    tags: 'bins bin trash garbage rubbish recycling compost collection week rotate rotation',
    code: app({ name: 'Trash Day', icon: 'repeat', color: '#178a4e' }, `
.big{text-align:center;padding:30px 20px;margin-top:18px}.big b{display:block;font:600 34px/1.1 var(--serif);margin-top:6px}
.next{padding:14px 16px;margin-top:12px}.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chips button{min-height:38px;padding:8px 12px;font-size:15px}.chips button.on{background:var(--accent);color:#fff}
label{display:block;margin-top:20px;font-weight:600}select{font:inherit;width:100%;padding:12px;border-radius:4px;border:0;background:var(--card);margin-top:8px}`,
    `<h1>Trash Day</h1><div class="card big"><span class="mute" id="when"></span><b id="now"></b></div><div class="card next mute" id="next"></div>
<label>Collection day</label><select id="day"></select>
<label>Bins, in turn (tap to rename)</label><div class="chips" id="bins"></div>
<button id="flip" style="width:100%;margin-top:18px">This week is wrong, swap it</button>`,
    `const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
let s = load('binnight', { day: 2, bins: ['Recycling', 'Trash'], anchor: +new Date(), offset: 0 });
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

  add({ key: 'pantry', cat: 'home', name: 'Shopping List', icon: 'shopping-cart', color: '#c2417a',
    blurb: 'Tap it when the oat milk runs low.',
    about: 'Your usual groceries as a grid. Tap one when it runs low and it goes on the list. In the shop, tap again to tick it off.',
    tags: 'groceries grocery shopping list pantry food staples milk running low out of supermarket',
    code: app({ name: 'Shopping List', icon: 'shopping-cart', color: '#c2417a' }, `
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}.grid button{min-height:56px;padding:8px;font-size:15px}
.grid button.low{background:var(--accent);color:#fff}h2{font:600 20px var(--serif);margin:24px 0 0}`,
    `<h1>Shopping List</h1><div class="mute">Tap what's running low.</div><div class="grid" id="grid"></div>
<h2>To buy <span class="mute" id="n"></span></h2><div class="list" id="list"></div>
<form class="add" id="f"><input id="v" placeholder="Add a usual item"><button class="primary">Add</button></form>`,
    `let s = load('pantry', { all: ['Oat milk', 'Eggs', 'Bread', 'Coffee', 'Rice', 'Onions', 'Bananas', 'Toilet paper', 'Dish soap'], low: ['Coffee', 'Eggs'] });
function render() {
  $('grid').innerHTML = s.all.map((x) => '<button class="' + (s.low.includes(x) ? 'low' : '') + '" data-v="' + esc(x) + '">' + esc(x) + '</button>').join('');
  $('n').textContent = s.low.length ? '(' + s.low.length + ')' : '';
  $('list').innerHTML = s.low.map((x) => '<div class="card item"><div class="t"><b>' + esc(x) + '</b></div><button data-got="' + esc(x) + '">Got it</button></div>').join('') || '<p class="empty">Nothing to buy.</p>';
}
document.body.onclick = (e) => { const v = e.target.dataset.v, g = e.target.dataset.got; if (v) s.low = s.low.includes(v) ? s.low.filter((x) => x !== v) : [...s.low, v]; if (g) s.low = s.low.filter((x) => x !== g); if (v || g) { keep('pantry', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const v = $('v').value.trim(); if (v && !s.all.includes(v)) s.all.push(v); $('v').value = ''; keep('pantry', s); render(); };
render();`) });

  return list;
});

/* ---------- More oddly specific tools ---------- */

add(39, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const hm = `const hm = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
`;
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input{min-width:0}';

  /* ---------------- Around the house ---------------- */

  A('laundry', 'home', 'Laundry Timer', 'timer', '#2f6fe4',
    'Is the wash done yet?',
    'Tap the cycle when you start the machine. It shows the time it will be done and counts down, so the wet towels don’t sit there overnight.',
    'laundry washing machine dryer wash clothes timer cycle towels',
    `.big{text-align:center;padding:26px 20px;margin-top:18px}.big b{display:block;font:600 40px/1.1 var(--serif);margin:8px 0 14px}
.cy{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.cy button{text-align:left}.cy small{display:block;color:var(--mute);font-size:14px}
${two}.row2 input:last-child{width:84px;flex:none}`,
    `<h1>Laundry Timer</h1><div class="mute">Tap a cycle when you start it.</div><div class="card big" id="big"></div><div class="cy" id="cy"></div>
<form class="add" id="f"><div class="row2"><input id="n" placeholder="Cycle, e.g. Wool"><input id="m" type="number" min="1" placeholder="Min"></div><button class="primary">Add</button></form>`,
    hm + `let s = load('laundry', { cycles: [{ n: 'Quick wash', m: 30 }, { n: 'Cottons', m: 95 }, { n: 'Dryer', m: 60 }, { n: 'Delicates', m: 50 }], run: { n: 'Cottons', end: Date.now() + 38 * 6e4 } });
function render() {
  const r = s.run, left = r ? Math.ceil((r.end - Date.now()) / 6e4) : 0;
  $('big').innerHTML = !r ? '<span class="mute">Nothing running</span><b>Free</b>'
    : left > 0 ? '<span class="mute">' + esc(r.n) + ' · done at ' + hm(r.end) + '</span><b>' + (left >= 60 ? Math.floor(left / 60) + 'h ' : '') + (left % 60) + ' min</b><button id="stop">Stop</button>'
    : '<span class="mute">' + esc(r.n) + ' finished at ' + hm(r.end) + '</span><b>Done</b><button class="primary" id="stop">Emptied it</button>';
  $('cy').innerHTML = s.cycles.map((c, i) => '<button data-i="' + i + '"><b>' + esc(c.n) + '</b><small>' + c.m + ' min</small></button>').join('');
  if ($('stop')) $('stop').onclick = () => { s.run = null; keep('laundry', s); render(); };
}
$('cy').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const c = s.cycles[b.dataset.i]; s.run = { n: c.n, end: Date.now() + c.m * 6e4 }; keep('laundry', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), m = +$('m').value; if (!n || !m) return; s.cycles.push({ n, m }); $('n').value = $('m').value = ''; keep('laundry', s); render(); };
render(); setInterval(render, 15000);`);

  A('wifi', 'home', 'Guest Wi-Fi', 'globe', '#4338ca',
    'Hand guests your phone, not the router.',
    'Your Wi-Fi name and password, big and spaced out so a guest can type it from across the room. No more reading the sticker on the back of the router.',
    'wifi wi-fi password network guests router internet share',
    `.big{padding:26px 20px;margin-top:18px;text-align:center}.lbl{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
.v{font:600 30px/1.25 ui-monospace,Menlo,monospace;margin:6px 0 22px;word-break:break-all}.v span{margin-right:.45em}
.ed{display:none;gap:10px;flex-direction:column;margin-top:16px}.ed.on{display:flex}.r{display:flex;gap:10px;margin-top:16px}.r button{flex:1}`,
    `<h1>Guest Wi-Fi</h1><div class="mute">Show this screen to whoever asks.</div>
<div class="card big"><div class="lbl">Network</div><div class="v" id="net"></div><div class="lbl">Password</div><div class="v" id="pw"></div></div>
<div class="r"><button class="primary" id="copy">Copy password</button><button id="edit">Change</button></div>
<form class="ed" id="f"><input id="en" placeholder="Network name"><input id="ep" placeholder="Password"><button class="primary">Save</button></form>`,
    `let s = load('wifi', { net: 'Hutch-5G', pw: 'tealkettle42' });
const chunk = (t) => (t.match(/.{1,4}/g) || []).map((c) => '<span>' + esc(c) + '</span>').join('');
function render() { $('net').textContent = s.net; $('pw').innerHTML = chunk(s.pw); }
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(s.pw); $('copy').textContent = 'Copied'; } catch { $('copy').textContent = 'Copy not allowed here'; } setTimeout(() => ($('copy').textContent = 'Copy password'), 1500); };
$('edit').onclick = () => { $('f').classList.toggle('on'); $('en').value = s.net; $('ep').value = s.pw; };
$('f').onsubmit = (e) => { e.preventDefault(); s = { net: $('en').value.trim() || s.net, pw: $('ep').value.trim() || s.pw }; keep('wifi', s); $('f').classList.remove('on'); render(); };
render();`);

  A('warranty', 'home', 'Warranties', 'briefcase', '#6550e8',
    'Is the dishwasher still covered?',
    'Add big purchases with the date you bought them and how long the warranty lasts. It shows what’s still covered and warns you before a warranty runs out, while you can still claim.',
    'warranty guarantee appliance receipt covered repair claim electronics purchase',
    `.ok{color:#178a4e}.soon{color:#b8441f;font-weight:600}.gone{opacity:.55}.add{flex-wrap:wrap}.add input{flex:1 1 40%}`,
    `<h1>Warranties</h1><div class="mute">Running out soonest at the top.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="What, e.g. Dishwasher"><input id="b" type="date"><input id="y" type="number" min="1" step="0.5" placeholder="Years"><button class="primary">Add</button></form>`,
    `let s = load('warranty', [{ n: 'Dishwasher', at: +daysAgo(400), y: 2 }, { n: 'Laptop', at: +daysAgo(320), y: 1 }, { n: 'Mattress', at: +daysAgo(900), y: 10 }, { n: 'Headphones', at: +daysAgo(500), y: 1 }]);
const end = (x) => { const d = new Date(x.at); d.setMonth(d.getMonth() + Math.round(x.y * 12)); return d; };
function render() {
  const now = new Date();
  s.sort((a, b) => { const ea = end(a) - now, eb = end(b) - now; return (ea < 0) - (eb < 0) || ea - eb; });
  $('list').innerHTML = s.map((x, i) => { const e = end(x), d = daysBetween(now, e);
    return '<div class="card item' + (d < 0 ? ' gone' : '') + '"><div class="t"><b>' + esc(x.n) + '</b><small class="' + (d < 0 ? '' : d <= 60 ? 'soon' : 'ok') + '">' + (d < 0 ? 'Ran out ' + e.toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : d <= 60 ? 'Runs out in ' + dd(d) + '. Claim now if anything’s wrong.' : 'Covered until ' + e.toLocaleDateString(undefined, { month: 'short', year: 'numeric' })) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add something you bought.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('warranty', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, at: $('b').value ? +toDate($('b').value) : Date.now(), y: +$('y').value || 1 }); $('n').value = $('b').value = $('y').value = ''; keep('warranty', s); render(); };
render();`);

  A('dogday', 'home', 'Pet Care', 'dog', '#7c5a3a',
    'Has anyone fed the dog yet?',
    'One tap when you walk, feed or medicate the dog, so the whole house can see what’s been done today and nobody feeds her twice.',
    'dog pet puppy walk walked fed feed feeding meds household family cat',
    `.top{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:18px}.top button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px 6px}
.top small{font-size:13px;color:var(--mute)}.top button.done small{color:#178a4e;font-weight:600}h2{font:600 20px var(--serif);margin:24px 0 0}`,
    `<h1>Pet Care</h1><div class="mute" id="sub"></div><div class="top" id="top"></div><h2>Today</h2><div class="list" id="list"></div>`,
    hm + `const KINDS = ['Walked', 'Fed', 'Meds'];
let s = load('dogday', [{ k: 'Walked', at: Date.now() - 4.5 * 36e5 }, { k: 'Fed', at: Date.now() - 4.2 * 36e5 }]);
const today = () => s.filter((x) => dayKey(x.at) === dayKey());
function ago(t) { const m = Math.round((Date.now() - t) / 6e4); return m < 60 ? m + ' min ago' : Math.floor(m / 60) + 'h ' + (m % 60) + 'm ago'; }
function render() {
  const t = today(), last = (k) => t.filter((x) => x.k === k).pop();
  const w = last('Walked'); $('sub').textContent = w ? 'Last walk ' + ago(w.at) : 'No walk yet today';
  $('top').innerHTML = KINDS.map((k) => { const l = last(k); return '<button data-k="' + k + '" class="' + (l ? 'done' : '') + '"><b>' + k + '</b><small>' + (l ? hm(l.at) : 'Not yet') + '</small></button>'; }).join('');
  $('list').innerHTML = t.slice().reverse().map((x) => '<div class="card item"><div class="t"><b>' + x.k + '</b><small>' + hm(x.at) + '</small></div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Nothing yet today.</p>';
}
$('top').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; s.push({ k: b.dataset.k, at: Date.now() }); s = s.filter((x) => Date.now() - x.at < 30 * 864e5); keep('dogday', s); render(); };
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s = s.filter((x) => x.at !== +at); keep('dogday', s); render(); } };
render(); setInterval(render, 60000);`);

  return list;
});

/* ---------- Everyday apps ---------- */

add(41, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input,.row2 select{min-width:0}';
  const sel = 'select{font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule)}';
  const beep = `const beep = () => { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination); o.frequency.value = 880; g.gain.value = 0.2; o.start(); o.stop(a.currentTime + 0.5); } catch {} };
const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
`;

  /* ---------------- Around the house ---------------- */

  A('mealplan', 'home', 'Meal Plan', 'salad', '#3f7d3a',
    'What’s for dinner each night this week.',
    'Plan dinner for each day of the week. Tap a day to fill it in. Today is marked, so the answer to “what’s for dinner?” is always one look away.',
    'meal plan meals dinner week weekly menu food cooking planner',
    `.d{display:flex;align-items:center;gap:14px;padding:14px 16px;text-align:left;width:100%}.d span{width:46px;font-weight:600;color:var(--mute)}.d b{flex:1;font-weight:500}.d.today{box-shadow:inset 3px 0 0 var(--accent),0 0 0 .5px rgba(35,32,27,.16)}.d.today span{color:var(--accent)}.d i{color:var(--mute);font-style:normal}`,
    `<h1>Meal Plan</h1><div class="mute">Tap a day to plan it.</div><div class="list" id="list"></div><button id="clear" style="width:100%;margin-top:16px">Clear the week</button>`,
    `const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
let s = load('mealplan', ['Tacos', 'Pasta bake', 'Leftovers', 'Stir fry', 'Pizza night', '', 'Roast chicken']);
function render() {
  const t = (new Date().getDay() + 6) % 7;
  $('list').innerHTML = DAYS.map((d, i) => '<button class="card d' + (i === t ? ' today' : '') + '" data-i="' + i + '"><span>' + d + '</span>' + (s[i] ? '<b>' + esc(s[i]) + '</b>' : '<i>Nothing planned</i>') + '</button>').join('');
}
$('list').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i, v = prompt(DAYS[i] + ' dinner', s[i] || ''); if (v !== null) { s[i] = v.trim(); keep('mealplan', s); render(); } };
$('clear').onclick = () => { if (confirm('Clear every day?')) { s = ['', '', '', '', '', '', '']; keep('mealplan', s); render(); } };
render();`);

  A('recipes', 'home', 'Recipe Box', 'book', '#b45309',
    'Your recipes, in one place.',
    'Save the recipes you actually cook, with the ingredients and the steps. Tap one to open it while you cook.',
    'recipe recipes cooking cook kitchen ingredients food baking box',
    `.r{padding:0;overflow:hidden}.r summary{list-style:none;padding:16px;font-weight:600;display:flex;justify-content:space-between}.r summary::-webkit-details-marker{display:none}.r summary::after{content:'+';color:var(--mute)}.r[open] summary::after{content:'–'}
.r .in{padding:0 16px 14px}.r h3{font:600 15px var(--serif);margin:6px 0 4px;color:var(--mute)}.r ul,.r ol{margin:0 0 8px;padding-left:20px}.r li{margin:3px 0}
textarea{font:inherit;width:100%;min-height:90px;padding:12px 14px;border:0;border-radius:4px;background:var(--card);color:var(--fg);outline:none;box-shadow:inset 0 -1px 0 var(--rule);margin-top:8px}
form{margin-top:22px}h2{font:600 20px var(--serif);margin:0}`,
    `<h1>Recipe Box</h1><div class="mute">Tap a recipe to open it.</div><div class="list" id="list"></div>
<form id="f"><h2>Add a recipe</h2><input id="n" placeholder="Name" style="margin-top:8px"><textarea id="i" placeholder="Ingredients, one per line"></textarea><textarea id="st" placeholder="Steps, one per line"></textarea><button class="primary" style="width:100%;margin-top:8px">Save recipe</button></form>`,
    `let s = load('recipes', [{ n: 'Weeknight chili', i: '1 lb ground beef\\n1 onion, diced\\n2 cans kidney beans\\n1 can crushed tomatoes\\n2 tbsp chili powder', st: 'Brown the beef with the onion.\\nAdd everything else and simmer 30 minutes.\\nSalt to taste.' }, { n: 'Pancakes', i: '1 cup flour\\n1 cup milk\\n1 egg\\n1 tbsp sugar\\n2 tsp baking powder', st: 'Whisk it all together.\\nCook on a hot, buttered pan until bubbles form, then flip.' }]);
const lines = (t) => t.split('\\n').map((x) => x.trim()).filter(Boolean);
function render() {
  $('list').innerHTML = s.map((r, i) => '<details class="card r"><summary>' + esc(r.n) + '</summary><div class="in"><h3>Ingredients</h3><ul>' + lines(r.i).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul><h3>Steps</h3><ol>' + lines(r.st).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol><button class="x" data-x="' + i + '">Delete recipe</button></div></details>').join('') || '<p class="empty">Add your first recipe below.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x && confirm('Delete ' + s[x].n + '?')) { s.splice(x, 1); keep('recipes', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, i: $('i').value, st: $('st').value }); $('n').value = $('i').value = $('st').value = ''; keep('recipes', s); render(); };
render();`);

  A('homefix', 'home', 'Home To-Do', 'hammer', '#a16207',
    'The leaky tap, the loose hinge, the gutters.',
    'A list of jobs around the house, sorted by how soon they need doing. Mark each one Urgent, Soon or Someday, and tick it off when it’s fixed.',
    'home repairs repair fix diy maintenance jobs to do todo house projects handyman',
    `.p{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase}.p0{color:#b8441f}.p1{color:var(--accent)}.p2{color:var(--mute)}.done{opacity:.5}.done b{text-decoration:line-through}${two}${sel}.row2 select{width:120px;flex:none}`,
    `<h1>Home To-Do</h1><div class="mute">Most urgent first.</div><div class="list" id="list"></div>
<form class="add" id="f"><div class="row2"><input id="t" placeholder="Job, e.g. Fix the hinge"><select id="p"><option value="0">Urgent</option><option value="1" selected>Soon</option><option value="2">Someday</option></select></div><button class="primary">Add</button></form>`,
    `const P = ['Urgent', 'Soon', 'Someday'];
let s = load('homefix', [{ t: 'Fix the dripping bathroom tap', p: 0, done: false }, { t: 'Clean the gutters', p: 1, done: false }, { t: 'Tighten the kitchen cabinet hinge', p: 1, done: false }, { t: 'Paint the fence', p: 2, done: false }, { t: 'Replace hallway bulb', p: 1, done: true }]);
function render() {
  s.sort((a, b) => a.done - b.done || a.p - b.p);
  $('list').innerHTML = s.map((x, i) => '<div class="card item' + (x.done ? ' done' : '') + '"><div class="t"><b>' + esc(x.t) + '</b><span class="p p' + x.p + '">' + P[x.p] + '</span></div><button data-d="' + i + '">' + (x.done ? 'Undo' : 'Done') + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Nothing to fix. Nice.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.d && s[d.d]) s[d.d].done = !s[d.d].done; if (d.x) s.splice(d.x, 1); keep('homefix', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const t = $('t').value.trim(); if (!t) return; s.push({ t, p: +$('p').value, done: false }); $('t').value = ''; keep('homefix', s); render(); };
render();`);

  A('timers', 'home', 'Kitchen Timers', 'alarm-clock', '#e4532c',
    'Eggs in 4:12, pasta in 9:30.',
    'Run several named timers at once: one for the pasta, one for the oven. Tap a preset or set your own, and it beeps when each one is done.',
    'timer timers kitchen cooking oven eggs pasta countdown alarm multiple',
    `.pre{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}.pre button{padding:10px 4px}.pre small{display:block;color:var(--mute);font-size:13px}
.tm{display:flex;align-items:center;gap:12px;padding:14px 12px 14px 16px}.tm .t{flex:1}.tm .c{font:600 30px var(--serif);font-variant-numeric:tabular-nums}.tm.done{background:#fde7df}.tm.done .c{color:#b8441f}${two}.row2 input:last-child{width:90px;flex:none}`,
    `<h1>Kitchen Timers</h1><div class="pre" id="pre"></div><form class="add" id="f"><div class="row2"><input id="n" placeholder="Name"><input id="m" type="number" min="1" placeholder="Min"></div><button class="primary">Start</button></form><div class="list" id="list"></div>`,
    beep + `const PRE = [['Soft eggs', 6], ['Hard eggs', 10], ['Pasta', 10], ['Rice', 18], ['Tea', 4], ['Oven', 25]];
let s = load('timers', [{ n: 'Pasta', end: Date.now() + 9.5 * 6e4 }]), rung = {};
function render() {
  $('pre').innerHTML = PRE.map(([n, m], i) => '<button data-p="' + i + '">' + n + '<small>' + m + ' min</small></button>').join('');
  $('list').innerHTML = s.map((x, i) => { const left = Math.max(0, Math.round((x.end - Date.now()) / 1000));
    if (!left && !rung[x.end]) { rung[x.end] = 1; beep(); }
    return '<div class="card tm' + (left ? '' : ' done') + '"><div class="t"><b>' + esc(x.n) + '</b></div><span class="c">' + (left ? mmss(left) : 'Done') + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">No timers running.</p>';
}
const start = (n, m) => { s.push({ n, end: Date.now() + m * 6e4 }); keep('timers', s); render(); };
$('pre').onclick = (e) => { const b = e.target.closest('button'); if (b) start(...PRE[b.dataset.p]); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('timers', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const m = +$('m').value; if (!m) return; start($('n').value.trim() || 'Timer', m); $('n').value = $('m').value = ''; };
render(); setInterval(render, 1000);`);

  A('convert', 'home', 'Cooking Converter', 'scale', '#0f8a7e',
    'Cups to grams, Fahrenheit to Celsius.',
    'Type an amount and pick the unit. It shows the same amount in every other kitchen unit: cups, tablespoons, millilitres, ounces, grams and oven temperatures.',
    'convert converter units cups grams ml tablespoon teaspoon ounces oven temperature fahrenheit celsius cooking baking',
    `${sel}.top{display:flex;gap:8px;margin-top:18px}.top input{flex:1}.top select{width:130px}.res{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.res div{padding:14px}.res b{display:block;font:600 24px var(--serif)}.res small{color:var(--mute)}.note{font-size:14px;margin-top:14px}`,
    `<h1>Cooking Converter</h1><div class="top"><input id="v" type="number" step="any" value="1" aria-label="Amount"><select id="u"></select></div><div class="res" id="res"></div><p class="note mute" id="note"></p>`,
    `const U = { tsp: ['teaspoons', 'v', 4.929], tbsp: ['tablespoons', 'v', 14.787], cup: ['cups', 'v', 236.6], floz: ['fl oz', 'v', 29.57], ml: ['ml', 'v', 1], l: ['litres', 'v', 1000], g: ['grams', 'w', 1], kg: ['kg', 'w', 1000], oz: ['ounces', 'w', 28.35], lb: ['pounds', 'w', 453.6], f: ['°F', 't'], c: ['°C', 't'] };
let s = load('convert', { u: 'cup' });
const fmt = (n) => (Math.abs(n) >= 100 ? Math.round(n) : Math.round(n * 100) / 100).toLocaleString();
function render() {
  $('u').innerHTML = Object.entries(U).map(([k, [n]]) => '<option value="' + k + '"' + (k === s.u ? ' selected' : '') + '>' + n + '</option>').join('');
  const v = parseFloat($('v').value) || 0, [, kind, f] = U[s.u];
  let out = [];
  if (kind === 't') out = s.u === 'f' ? [['°C', (v - 32) * 5 / 9]] : [['°F', v * 9 / 5 + 32]];
  else out = Object.entries(U).filter(([k, [, t]]) => t === kind && k !== s.u).map(([k, [n, , g]]) => [n, (v * f) / g]);
  $('res').innerHTML = out.map(([n, x]) => '<div class="card"><b>' + fmt(x) + '</b><small>' + n + '</small></div>').join('');
  $('note').textContent = kind === 'v' ? 'For grams, it depends on the food: a cup of flour is about 125 g, a cup of sugar about 200 g.' : '';
}
$('v').oninput = render;
$('u').onchange = () => { s.u = $('u').value; keep('convert', s); render(); };
render();`);

  return list;
});

/* ---------- More everyday apps ---------- */

add(42, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Around the house ---------------- */

  A('moving', 'home', 'Moving Checklist', 'package', '#7c5a3a', 'Everything to do before moving day.',
    'A moving checklist split into the weeks before you move, moving day and the first week after. Tick things off and add your own.',
    'moving move house home checklist new apartment boxes packing address utilities',
    checklist({ key: 'moving', title: 'Moving Checklist', sub: 'From a month out to the first week in.', sections: [
      ['A month before', ['Book movers or a van', 'Start packing what you don’t use', 'Give notice to your landlord', 'Order boxes and tape']],
      ['Two weeks before', ['Change your address with the post office', 'Set up internet at the new place', 'Move utilities to the new address', 'Tell your bank and employer']],
      ['Moving day', ['Take meter readings', 'Check every cupboard and drawer', 'Hand over the keys', 'Keep a box of essentials with you']],
      ['First week', ['Unpack the kitchen and beds first', 'Update your driver’s license address', 'Meet the neighbours', 'Find the fuse box and water shut-off']]] }));

  A('deepclean', 'home', 'Cleaning Checklist', 'sparkles', '#0f8a7e', 'Room by room, nothing missed.',
    'A deep-clean checklist for each room of the house. Work through it at your own pace, then uncheck everything to start again next time.',
    'cleaning clean deep clean house rooms checklist kitchen bathroom spring cleaning chores',
    checklist({ key: 'deepclean', title: 'Cleaning Checklist', sub: 'Uncheck everything when you start again.', sections: [
      ['Kitchen', ['Wipe the counters and backsplash', 'Clean the microwave', 'Clean out the fridge', 'Mop the floor']],
      ['Bathroom', ['Scrub the toilet', 'Clean the shower or tub', 'Wipe the mirror', 'Wash the bath mats']],
      ['Bedrooms', ['Change the sheets', 'Dust surfaces', 'Vacuum under the bed']],
      ['Living room', ['Dust shelves and TV', 'Vacuum the sofa', 'Vacuum or mop the floor']]] }));

  A('emergencykit', 'home', 'Emergency Kit', 'umbrella', '#d93f4c', 'Water, flashlight, batteries, first aid.',
    'What your home emergency kit should have, as a checklist. Check it over twice a year, and add what your family needs.',
    'emergency kit preparedness storm hurricane power outage supplies first aid checklist safety',
    checklist({ key: 'emergencykit', title: 'Emergency Kit', sub: 'Check it over twice a year.', sections: [
      ['Basics', ['Water, a gallon per person per day for 3 days', 'Non-perishable food for 3 days', 'Flashlight', 'Spare batteries', 'Phone charger and power bank']],
      ['Health', ['First aid kit', 'A week of prescription medicine', 'Copies of insurance cards']],
      ['Other', ['Cash in small bills', 'Blankets', 'Whistle', 'Local map']]] }));

  A('inventory', 'home', 'Home Inventory', 'layout-grid', '#4338ca', 'What you own, room by room, for insurance.',
    'List the valuable things in your home, room by room, with what they’re worth. If you ever need to make an insurance claim, the list is ready.',
    'home inventory insurance belongings valuables possessions list rooms claim',
    records({ key: 'inventory', title: 'Home Inventory', fields: [['n', 'Item, e.g. TV'], ['room', 'Room'], ['v', 'Value $', 'money'], ['note', 'Model or serial']], group: 'room', right: 'v',
      total: { k: 'v', label: '# items, worth $ in all' }, empty: 'Add the first thing you own.', seed: [{ n: 'TV', room: 'Living room', v: 650, note: 'Samsung 55"' }, { n: 'Sofa', room: 'Living room', v: 1200, note: '' }, { n: 'Laptop', room: 'Office', v: 1400, note: 'SN C02X…' }, { n: 'Bike', room: 'Garage', v: 800, note: '' }, { n: 'Engagement ring', room: 'Bedroom', v: 3500, note: 'Appraised 2024' }] }));

  A('garden', 'home', 'Garden Planner', 'sprout', '#3f7d3a', 'Tomatoes ready in about 3 weeks.',
    'Note what you planted and when, and how long it takes to be ready. It counts down to harvest so you know what’s coming up.',
    'garden gardening plants vegetables planting harvest seeds grow sow',
    {
      css: `.ready{color:#178a4e;font-weight:600}.add{flex-wrap:wrap}.add input{flex:1 1 28%;min-width:0}.bar{height:6px;border-radius:3px;background:rgba(35,32,27,.08);margin-top:6px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}`,
      body: `<h1>Garden Planner</h1><div class="mute">Closest to harvest first.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="What you planted"><input id="d" type="date" aria-label="Planted on"><input id="k" type="number" min="1" placeholder="Days to harvest"><button class="primary">Add</button></form>`,
      js: `let s = load('garden', [{ n: 'Tomatoes', d: '${D(-55)}', k: 75 }, { n: 'Lettuce', d: '${D(-20)}', k: 30 }, { n: 'Zucchini', d: '${D(-30)}', k: 50 }, { n: 'Carrots', d: '${D(-10)}', k: 70 }]);
const left = (x) => x.k - daysBetween(x.d, new Date());
function render() {
  s.sort((a, b) => left(a) - left(b));
  $('list').innerHTML = s.map((x, i) => { const l = left(x), p = Math.min(1, Math.max(0, 1 - l / x.k));
    return '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small class="' + (l <= 0 ? 'ready' : '') + '">' + (l <= 0 ? 'Ready to harvest' : 'Ready in about ' + dd(l)) + ' · planted ' + short(toDate(x.d)) + '</small><div class="bar"><i style="width:' + p * 100 + '%"></i></div></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add what you planted.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('garden', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), k = +$('k').value; if (!n || !k) return; s.push({ n, d: $('d').value || dayKey(), k }); $('n').value = $('d').value = $('k').value = ''; keep('garden', s); render(); };
render();`,
    });

  A('paintcalc', 'home', 'Paint Calculator', 'palette', '#c2417a', 'How many gallons for this room?',
    'Type the size of the room and how many doors and windows it has. It works out the wall area and how many gallons of paint to buy for one or two coats.',
    'paint calculator gallons room walls coats decorating diy area square feet',
    {
      css: fieldCss + result + seg,
      body: `<h1>Paint Calculator</h1><div class="mute">Measurements in feet.</div><div class="fl"><label>Length<input id="l" type="number" step="any"></label><label>Width<input id="w" type="number" step="any"></label><label>Ceiling height<input id="h" type="number" step="any"></label><label>Doors<input id="d" type="number" min="0"></label><label>Windows<input id="wi" type="number" min="0"></label></div>
<div class="seg" id="coats"></div><div class="card res"><div><span class="mute">Wall area</span><span id="a"></span></div><div><span class="mute">Paint needed</span><span id="q"></span></div><div class="main"><span>Buy</span><span id="buy"></span></div></div><p class="mute" style="font-size:14px">Assumes 350 sq ft a gallon, a door is 21 sq ft and a window is 15.</p>`,
      js: `let s = load('paintcalc', { l: 12, w: 10, h: 8, d: 1, wi: 2, c: 2 });
function render() {
  ['l', 'w', 'h', 'd', 'wi'].forEach((k) => { if (document.activeElement !== $(k)) $(k).value = s[k]; });
  $('coats').innerHTML = [1, 2].map((c) => '<button data-c="' + c + '" class="' + (c === s.c ? 'on' : '') + '">' + c + ' coat' + (c > 1 ? 's' : '') + '</button>').join('');
  const area = Math.max(0, 2 * (s.l + s.w) * s.h - s.d * 21 - s.wi * 15), gal = (area * s.c) / 350;
  $('a').textContent = Math.round(area) + ' sq ft'; $('q').textContent = gal.toFixed(1) + ' gallons';
  $('buy').textContent = gal <= 0 ? '–' : gal < 0.3 ? '1 quart' : Math.ceil(gal) + ' gallon' + (Math.ceil(gal) > 1 ? 's' : '');
}
['l', 'w', 'h', 'd', 'wi'].forEach((k) => ($(k).oninput = () => { s[k] = +$(k).value || 0; keep('paintcalc', s); render(); }));
$('coats').onclick = (e) => { const c = e.target.dataset.c; if (c) { s.c = +c; keep('paintcalc', s); render(); } };
render();`,
    });

  return list;
});

/* ---------- Everyday apps, mostly built on the engines ---------- */

add(43, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Around the house ---------------- */

  A('freezer', 'home', 'Freezer Inventory', 'package', '#0e7490', 'What’s in the freezer, and since when.',
    'List what goes in the freezer and the date it went in. Oldest first, so you use things up before they get freezer burn.',
    'freezer inventory frozen food meals batch cooking leftovers kitchen dates',
    records({ key: 'freezer', title: 'Freezer Inventory', fields: [['n', 'What, e.g. Chili, 2 portions'], ['d', 'Frozen on', 'date'], ['q', 'How many']], sort: { k: 'd' }, count: '# things in the freezer', empty: 'The freezer’s empty.',
      seed: [{ n: 'Chicken soup', d: D(-60), q: '2 tubs' }, { n: 'Ground beef', d: D(-21), q: '1 lb' }, { n: 'Blueberries', d: D(-9), q: '1 bag' }, { n: 'Lasagne', d: D(-4), q: '4 portions' }] }));

  A('pros', 'home', 'Home Services', 'wrench', '#7c5a3a', 'The plumber who came that time.',
    'The plumber, electrician, handyman and cleaner you’ve used, with their number and a note on how it went. Tap to call.',
    'plumber electrician handyman contractor cleaner services contacts numbers home repair trades',
    records({ key: 'pros', title: 'Home Services', fields: [['n', 'Who, e.g. Mike the plumber'], ['k', 'What they do'], ['p', 'Phone', 'tel'], ['note', 'Note']], group: 'k', count: '# people saved', empty: 'Add someone you’d hire again.',
      seed: [{ n: 'Mike’s Plumbing', k: 'Plumber', p: '555-0161', note: 'Fixed the water heater, fair price' }, { n: 'Bright Spark Electric', k: 'Electrician', p: '555-0133', note: '' }, { n: 'Ana', k: 'Cleaner', p: '555-0187', note: 'Every other Friday' }] }));

  A('models', 'home', 'Model Numbers', 'scan-barcode', '#4338ca', 'The dishwasher’s model number, for parts.',
    'Model and serial numbers for your appliances and gadgets, so ordering a part or booking a repair doesn’t mean pulling the fridge out.',
    'model number serial appliance parts repair fridge dishwasher washer furnace manual',
    records({ key: 'models', title: 'Model Numbers', fields: [['n', 'Appliance'], ['m', 'Model'], ['sn', 'Serial'], ['note', 'Note']], count: '# appliances', empty: 'Add your first appliance.',
      seed: [{ n: 'Dishwasher', m: 'SHX878WD5N', sn: 'FD 9802 00412', note: 'Bought 2023' }, { n: 'Fridge', m: 'LRFXS2503S', sn: '', note: 'Water filter LT1000P' }, { n: 'Furnace', m: '59SC5A060', sn: '', note: 'Filter 16x25x1' }] }));

  A('seasonal', 'home', 'Seasonal Home Checklist', 'leaf', '#3f7d3a', 'Spring and fall jobs around the house.',
    'The jobs that come round every season: clean the gutters, service the AC, check the smoke alarms. Work through each season’s list.',
    'seasonal home maintenance checklist spring fall autumn winter summer gutters smoke alarms house',
    checklist({ key: 'seasonal', title: 'Seasonal Home Checklist', sub: 'Uncheck everything when the season comes round.', sections: [
      ['Spring', ['Clean the gutters', 'Service the AC', 'Wash the windows', 'Check the roof for damage']],
      ['Summer', ['Clean the grill', 'Check the deck or patio', 'Trim trees away from the house']],
      ['Fall', ['Clean the gutters again', 'Service the furnace', 'Drain outdoor taps', 'Test smoke and CO alarms']],
      ['Winter', ['Check for drafts', 'Stock up on ice melt', 'Change the furnace filter']]] }));

  A('laundrysymbols', 'home', 'Laundry Symbols', 'shirt', '#2f6fe4', 'What does the tub with two dots mean?',
    'What the symbols on clothing labels mean, in plain words: washing temperatures, drying, ironing and bleach.',
    'laundry symbols care label washing instructions iron dry clean tumble dry bleach clothes',
    ref({ title: 'Laundry Symbols', sub: 'What clothing labels are telling you.', sections: [
      ['Washing (tub)', [['Tub', 'Machine wash'], ['Tub with 1 dot', 'Cold, about 30°C / 86°F'], ['Tub with 2 dots', 'Warm, about 40°C / 104°F'], ['Tub with 3 dots', 'Hot, about 50°C / 122°F'], ['Tub with a line under', 'Permanent press, gentler cycle'], ['Tub with 2 lines under', 'Delicate or wool cycle'], ['Tub with a hand', 'Hand wash only'], ['Tub crossed out', 'Do not wash']]],
      ['Drying (square)', [['Square with a circle', 'Tumble dry'], ['Circle with 1 dot', 'Tumble dry low'], ['Circle with 2 dots', 'Tumble dry medium'], ['Circle crossed out', 'Do not tumble dry'], ['Square with a curve at the top', 'Line dry'], ['Square with a horizontal line', 'Dry flat']]],
      ['Ironing and bleach', [['Iron with 1 dot', 'Low heat'], ['Iron with 2 dots', 'Medium heat'], ['Iron with 3 dots', 'High heat'], ['Iron crossed out', 'Do not iron'], ['Empty triangle', 'Any bleach'], ['Triangle with lines', 'Non-chlorine bleach only'], ['Triangle crossed out', 'Do not bleach'], ['Circle', 'Dry clean']]]] }));

  A('stains', 'home', 'Stain Removal', 'droplets', '#c2417a', 'Red wine on the carpet? Do this.',
    'Quick, plain instructions for common stains: wine, coffee, grease, blood, grass and more. Always test on a hidden spot first.',
    'stain stains removal remove wine coffee grease blood grass ink laundry carpet cleaning tips',
    ref({ title: 'Stain Removal', sub: 'Blot, don’t rub. Test on a hidden spot first.', note: 'Cold water for protein stains like blood and egg. Hot water sets them.', sections: [
      ['Drinks', [['Red wine', 'Blot, cover with salt or baking soda, then rinse with cold water and wash'], ['Coffee or tea', 'Rinse from the back with cold water, then dish soap and wash'], ['Juice', 'Cold water, then a little white vinegar and dish soap']]],
      ['Food', [['Grease or oil', 'Cover with baking soda or cornstarch for 15 minutes, brush off, then dish soap and the warmest water the fabric allows'], ['Tomato sauce', 'Scrape off, rinse cold from the back, dish soap, then wash'], ['Chocolate', 'Scrape, then cold water and laundry detergent']]],
      ['Other', [['Blood', 'Cold water only, then hydrogen peroxide on white fabrics'], ['Grass', 'Laundry detergent or a little rubbing alcohol, then wash'], ['Ink', 'Rubbing alcohol or hand sanitizer, blot, then wash'], ['Sweat', 'Paste of baking soda and water, leave 30 minutes, then wash']]]] }));

  A('meattemps', 'home', 'Meat Temperatures', 'thermometer', '#d93f4c', 'Chicken is done at 165°F.',
    'Safe internal cooking temperatures for meat, fish and eggs, from the USDA guidelines, plus resting times. Use a food thermometer in the thickest part.',
    'meat temperature cooking safe internal thermometer chicken beef pork steak fish usda doneness',
    ref({ title: 'Meat Temperatures', sub: 'Safe internal temperatures (USDA).', note: 'Let beef, pork, lamb and veal rest 3 minutes before cutting.', sections: [
      ['Poultry', [['Chicken, turkey, duck', '165°F / 74°C'], ['Ground poultry', '165°F / 74°C']]],
      ['Beef, pork, lamb', [['Steaks, chops, roasts', '145°F / 63°C, then rest 3 min'], ['Ground beef or pork', '160°F / 71°C'], ['Ham, fresh', '145°F / 63°C'], ['Ham, precooked, reheated', '140°F / 60°C']]],
      ['Steak doneness (not USDA)', [['Rare', '125°F / 52°C'], ['Medium rare', '135°F / 57°C'], ['Medium', '145°F / 63°C'], ['Well done', '160°F / 71°C']]],
      ['Other', [['Fish and shellfish', '145°F / 63°C'], ['Egg dishes', '160°F / 71°C'], ['Leftovers and casseroles', '165°F / 74°C']]]] }));

  A('cookingtimes', 'home', 'Cooking Times', 'clock', '#b45309', 'Rice 18 minutes, soft eggs 6.',
    'How long to cook the basics: eggs, rice, pasta, potatoes and vegetables. A quick reminder for the things you make all the time.',
    'cooking times how long boil eggs rice pasta potatoes vegetables roast kitchen guide',
    ref({ title: 'Cooking Times', sub: 'Times are a guide. Taste as you go.', sections: [
      ['Eggs (from boiling)', [['Soft boiled', '6 minutes'], ['Jammy', '7 minutes'], ['Hard boiled', '10–11 minutes'], ['Poached', '3 minutes']]],
      ['Grains and pasta', [['White rice', '18 minutes covered, then rest 5'], ['Brown rice', '40–45 minutes'], ['Quinoa', '15 minutes'], ['Dried pasta', '8–12 minutes, see the box'], ['Fresh pasta', '2–4 minutes']]],
      ['Vegetables', [['Potatoes, boiled', '15–20 minutes, cut in chunks'], ['Potatoes, roasted at 425°F', '35–45 minutes'], ['Broccoli, steamed', '5 minutes'], ['Green beans, boiled', '4–5 minutes'], ['Corn on the cob', '5–7 minutes']]]] }));

  A('substitutes', 'home', 'Baking Substitutes', 'cake', '#ca8a04', 'Out of buttermilk? Use milk and lemon.',
    'What to use when you’re missing an ingredient: buttermilk, eggs, baking powder, brown sugar and more.',
    'baking substitutes substitution swap ingredient buttermilk egg baking powder soda brown sugar butter cooking',
    ref({ title: 'Baking Substitutes', sub: 'When you’re one ingredient short.', sections: [
      ['Dairy', [['1 cup buttermilk', '1 cup milk + 1 tbsp lemon juice or vinegar, wait 5 minutes'], ['1 cup sour cream', '1 cup plain yogurt'], ['1 cup heavy cream', '¾ cup milk + ¼ cup melted butter (not for whipping)'], ['1 cup butter', '1 cup margarine, or ⅞ cup oil']]],
      ['Eggs', [['1 egg', '1 tbsp ground flax + 3 tbsp water, rest 5 minutes'], ['1 egg (in muffins, cakes)', '¼ cup applesauce or mashed banana']]],
      ['Leaveners and sugar', [['1 tsp baking powder', '¼ tsp baking soda + ½ tsp cream of tartar'], ['1 cup brown sugar', '1 cup white sugar + 1 tbsp molasses'], ['1 cup powdered sugar', '1 cup sugar + 1 tbsp cornstarch, blended fine'], ['1 cup self-rising flour', '1 cup flour + 1½ tsp baking powder + ¼ tsp salt']]]] }));

  A('packages', 'home', 'Packages', 'package', '#a16207', 'Three deliveries on the way.',
    'Track what you’ve ordered and when it should arrive. Tick it off when it turns up, so nothing goes missing on the porch unnoticed.',
    'packages deliveries delivery orders online shopping tracking arriving parcel amazon mail',
    records({ key: 'packages', title: 'Packages', fields: [['n', 'What’s coming'], ['from', 'From'], ['d', 'Expected', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'got', on: 'Arrived', note: 'Arrived' }, count: '# orders', empty: 'Nothing on the way.',
      seed: [{ n: 'Running shoes', from: 'Online', d: D(1), got: 0 }, { n: 'Printer ink', from: 'Office store', d: D(3), got: 0 }, { n: 'Birthday present for Mom', from: 'Etsy', d: D(6), got: 0 }, { n: 'Phone case', from: 'Online', d: D(-2), got: 1 }] }));

  A('library', 'home', 'Library Books', 'book-open', '#0f8a7e', 'Two books due back Thursday.',
    'Books and anything else you’ve borrowed from the library, with the due date. Soonest first, so you never pay a late fee.',
    'library books due date borrowed return late fees renew loans kids',
    records({ key: 'library', title: 'Library Books', fields: [['n', 'Title'], ['who', 'Whose card'], ['d', 'Due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'back', on: 'Returned', note: 'Returned' }, count: '# books out', empty: 'No books out.',
      seed: [{ n: 'The Very Hungry Caterpillar', who: 'Leo', d: D(3), back: 0 }, { n: 'Where the Crawdads Sing', who: 'Me', d: D(3), back: 0 }, { n: 'Dinosaur encyclopedia', who: 'Ava', d: D(12), back: 0 }] }));

  A('lunchbox', 'home', 'Lunchbox Ideas', 'apple', '#e4532c', 'Something different for tomorrow’s lunch.',
    'Stuck on what to pack for lunch? Keep a list of lunches the family will actually eat and let it pick one, without repeating the last few.',
    'lunch lunchbox ideas kids school packed lunch work random pick',
    picker({ key: 'lunchbox', title: 'Lunchbox Ideas', sub: 'Your family’s favourites. It won’t repeat the last few.', button: 'Pick tomorrow’s lunch', items: ['Turkey and cheese wrap', 'Pasta salad', 'PB&J with apple slices', 'Hummus, pita and veggies', 'Leftover pizza', 'Cheese, crackers and grapes', 'Chicken noodle soup in a flask', 'Bagel with cream cheese'] }));

  A('guestprep', 'home', 'Guest Prep', 'house', '#c2417a', 'Fresh towels, clear the guest room.',
    'Everything to do before guests stay over, from fresh sheets to Wi-Fi details on the nightstand. Uncheck it for next time.',
    'guests guest room house guests overnight visitors prep checklist hosting sheets towels',
    checklist({ key: 'guestprep', title: 'Guest Prep', sub: 'Before someone stays over.', sections: [
      ['The room', ['Fresh sheets on the bed', 'Clear a drawer and some hangers', 'Phone charger by the bed', 'Wi-Fi details on the nightstand']],
      ['Bathroom', ['Clean towels out', 'Spare toothbrush and toiletries', 'Toilet paper stocked']],
      ['Kitchen', ['Breakfast food in', 'Coffee or tea they like', 'Ask about allergies']]] }));

  A('projectbudget', 'home', 'Project Budget', 'hammer', '#a16207', 'Bathroom redo: $3,200 of $4,000.',
    'Track the cost of a home project, item by item: materials, labour, the things you forgot. See the total against your budget as you go.',
    'project budget renovation remodel diy costs bathroom kitchen materials labour home improvement',
    records({ key: 'projectbudget', title: 'Project Budget', fields: [['n', 'Item'], ['a', 'Cost $', 'money'], ['k', 'Category']], group: 'k', right: 'a', total: { k: 'a', label: '$ spent on # items' }, empty: 'Add the first cost.',
      seed: [{ n: 'Tiles', a: 860, k: 'Materials' }, { n: 'Vanity', a: 540, k: 'Materials' }, { n: 'Paint and supplies', a: 120, k: 'Materials' }, { n: 'Plumber', a: 1200, k: 'Labour' }, { n: 'Tile installer', a: 480, k: 'Labour' }] }));

  A('boxes', 'home', 'Box Contents', 'layout-grid', '#7c5a3a', 'Which box has the winter coats?',
    'Number your boxes and list what’s in each one, for moving or for the attic and garage. Search when you need to find something.',
    'boxes box storage attic garage moving contents what is in which box labels bins',
    records({ key: 'boxes', title: 'Box Contents', fields: [['n', 'Box, e.g. Box 12'], ['w', 'Where it is'], ['c', 'What’s inside']], group: 'w', count: '# boxes', empty: 'Add your first box.',
      seed: [{ n: 'Box 1', w: 'Attic', c: 'Christmas lights, tree stand' }, { n: 'Box 2', w: 'Attic', c: 'Winter coats, scarves' }, { n: 'Box 3', w: 'Garage', c: 'Camping stove, lanterns' }, { n: 'Box 4', w: 'Garage', c: 'Kids’ old toys' }] }));

  A('lawncare', 'home', 'Lawn Care', 'sprout', '#178a4e', 'Mow Saturday, fertilize in April.',
    'Mowing, feeding, weeding and watering on a schedule. Each job shows when it’s next due, and you tick it off when it’s done.',
    'lawn care grass mowing mow fertilize weed seed yard garden schedule watering',
    records({ key: 'lawncare', title: 'Lawn Care', fields: [['n', 'Job'], ['d', 'Next due', 'date'], ['note', 'Note']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# jobs', empty: 'Add a lawn job.',
      seed: [{ n: 'Mow the lawn', d: D(2), note: 'Blade at 3 inches', done: 0 }, { n: 'Fertilize', d: D(45), note: 'Spring feed', done: 0 }, { n: 'Weed the borders', d: D(7), note: '', done: 0 }, { n: 'Overseed bare patches', d: D(90), note: '', done: 0 }] }));

  A('holidaydecor', 'home', 'Holiday Decorating', 'sparkles', '#d93f4c', 'Lights up, wreath on the door.',
    'A checklist for decorating for the holidays, and another for taking it all down and packing it away so next year is easy.',
    'holiday decorations christmas decorating lights tree wreath checklist take down',
    checklist({ key: 'holidaydecor', title: 'Holiday Decorating', sub: 'Putting it up, and putting it away.', sections: [
      ['Putting up', ['Test the lights before hanging', 'Get the tree', 'Outdoor lights', 'Wreath on the door', 'Stockings']],
      ['Taking down', ['Wrap the lights around cardboard', 'Label the boxes', 'Toss broken ornaments', 'Write down what to buy next year']]] }));

  A('housesitter', 'home', 'House Sitter Notes', 'key', '#0f8a7e', 'Bins on Tuesday, water the ferns.',
    'Everything someone watching your house needs to know: alarm code, bins, plants, pets and who to call. Hand them your phone or share the app.',
    'house sitter house sitting notes instructions vacation away plants pets alarm bins neighbor',
    records({ key: 'housesitter', title: 'House Sitter Notes', fields: [['n', 'Heading, e.g. Bins'], ['v', 'Details']], count: 'For whoever watches the house.', empty: 'Add the first note.',
      seed: [{ n: 'Bins', v: 'Out Monday night, recycling every other week' }, { n: 'Plants', v: 'Water the ferns on Friday, a glass each' }, { n: 'Thermostat', v: 'Leave it at 62°F' }, { n: 'Mail', v: 'Bring it in and leave it on the hall table' }, { n: 'If anything goes wrong', v: 'Call Rosa next door, 555-0199' }] }));

  A('utilityaccounts', 'home', 'Utility Accounts', 'zap', '#ea580c', 'Account numbers for power, water, internet.',
    'Your utility and service providers with account numbers and phone numbers, so a power cut or a billing question takes one look.',
    'utilities utility accounts account numbers electric gas water internet phone providers bills',
    records({ key: 'utilityaccounts', title: 'Utility Accounts', fields: [['n', 'Service, e.g. Electric'], ['co', 'Company'], ['acct', 'Account #'], ['p', 'Phone', 'tel']], count: '# accounts', empty: 'Add your first account.',
      seed: [{ n: 'Electric', co: 'City Power', acct: '4410 2290 17', p: '555-0120' }, { n: 'Water', co: 'County Water', acct: 'W-88213', p: '555-0122' }, { n: 'Internet', co: 'FiberNet', acct: '0039 1182', p: '555-0130' }] }));

  A('recipestotry', 'home', 'Recipes to Try', 'notebook-pen', '#b45309', 'That curry from the video.',
    'Save recipes you want to try, with where you saw them. When you make one, rate it, and the good ones are easy to find again.',
    'recipes to try cooking ideas saved bookmarks new dishes rating kitchen',
    records({ key: 'recipestotry', title: 'Recipes to Try', fields: [['n', 'Recipe'], ['src', 'Where you saw it'], ['r', 'Stars, once made', 'stars']], toggle: { k: 'made', on: 'Made it', note: 'Made' }, count: '# recipes', empty: 'Add a recipe to try.',
      seed: [{ n: 'Thai green curry', src: 'Cooking video', r: '', made: 0 }, { n: 'Sheet-pan gnocchi', src: 'Maya', r: '', made: 0 }, { n: 'Banana bread', src: 'Grandma’s card', r: 5, made: 1 }] }));

  return list;
});

/* ---------- Everyday apps, more of them ---------- */

add(44, (doc) => {
  const { list, A } = shelfOf(doc);

  A('filters', 'home', 'Filter Changes', 'repeat', '#0e7490', 'Furnace filter due next week.',
    'The filters around the house and when each is next due: furnace, fridge water, range hood, vacuum. Overdue ones show in red.',
    'filter filters furnace hvac fridge water filter replace change due maintenance home',
    records({ key: 'filters', title: 'Filter Changes', sub: 'Next due first.', fields: [['n', 'Filter, e.g. Furnace 16x25x1'], ['d', 'Next due', 'date'], ['note', 'Size or part number']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Changed', note: 'Changed' }, count: '# filters', empty: 'Add a filter.',
      seed: [{ n: 'Furnace filter', d: D(6), note: '16x25x1' }, { n: 'Fridge water filter', d: D(40), note: 'LT1000P' }, { n: 'Range hood', d: D(-3), note: 'Wash in the dishwasher' }] }));

  A('bulbs', 'home', 'Light Bulbs', 'lightbulb', '#ca8a04', 'Which bulb the porch light takes.',
    'Which bulb each light takes, so you buy the right one the first time: base, brightness and colour.',
    'light bulbs bulb sizes base e26 led lamp fixture replace lighting',
    records({ key: 'bulbs', title: 'Light Bulbs', fields: [['n', 'Light, e.g. Porch'], ['b', 'Bulb, e.g. E26 LED 60W'], ['c', 'Colour, e.g. Warm white']], group: 'c', count: '# lights', empty: 'Add a light.',
      seed: [{ n: 'Porch', b: 'E26 LED, 60W equivalent', c: 'Warm white' }, { n: 'Bathroom vanity', b: 'G9 LED', c: 'Daylight' }, { n: 'Kitchen pendants', b: 'E12 candelabra', c: 'Warm white' }] }));

  A('paintcolors', 'home', 'Paint Colors', 'palette', '#c2417a', 'The exact white in the hallway.',
    'The paint colour, brand and finish for each room, for touch-ups and matching.',
    'paint colors colours room brand finish touch up match walls trim',
    records({ key: 'paintcolors', title: 'Paint Colors', fields: [['n', 'Room or surface'], ['c', 'Colour and brand'], ['f', 'Finish, e.g. Eggshell']], count: '# rooms', empty: 'Add a room.',
      seed: [{ n: 'Living room', c: 'Swiss Coffee, Behr', f: 'Eggshell' }, { n: 'Trim and doors', c: 'Pure White, Sherwin-Williams', f: 'Semi-gloss' }, { n: 'Bedroom', c: 'Pale Oak, Benjamin Moore', f: 'Matte' }] }));

  A('spices', 'home', 'Spice Rack', 'leaf', '#b45309', 'Out of cumin, again.',
    'The spices you keep. Uncheck the ones that run out, and the shopping list writes itself.',
    'spices spice rack herbs pantry running low kitchen cooking restock',
    checklist({ key: 'spices', title: 'Spice Rack', sub: 'Checked means you have it. Unchecked is your shopping list.', sections: [
      ['Everyday', ['Salt', 'Black pepper', 'Garlic powder', 'Onion powder', 'Paprika', 'Chili flakes']],
      ['Savoury', ['Cumin', 'Oregano', 'Thyme', 'Bay leaves', 'Curry powder', 'Smoked paprika']],
      ['Baking', ['Cinnamon', 'Nutmeg', 'Vanilla', 'Ginger']]] }));

  A('cleaningsupplies', 'home', 'Cleaning Supplies', 'droplets', '#2f6fe4', 'Running low on dish soap.',
    'Check off the cleaning supplies you have, and the rest is your shopping list.',
    'cleaning supplies restock dish soap sponges bleach detergent household shopping',
    checklist({ key: 'cleaningsupplies', title: 'Cleaning Supplies', sub: 'Tick what you have plenty of.', sections: [
      ['Kitchen', ['Dish soap', 'Dishwasher tabs', 'Sponges', 'Paper towels', 'Trash bags']],
      ['Laundry', ['Detergent', 'Stain remover', 'Dryer sheets']],
      ['Around the house', ['All-purpose spray', 'Glass cleaner', 'Toilet cleaner', 'Microfiber cloths', 'Vacuum bags']]] }));

  A('cleaningschedule', 'home', 'Weekly Cleaning', 'calendar-check', '#0f8a7e', 'A little each day, never a big clean.',
    'A cleaning job for each day of the week, so the house stays tidy without a weekend lost to it.',
    'cleaning schedule weekly routine daily tasks housework chores plan',
    records({ key: 'cleaningschedule', title: 'Weekly Cleaning', fields: [['n', 'Job'], ['d', 'Day']], group: 'd', toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# jobs, % done', empty: 'Add a job.',
      seed: [{ n: 'Bathrooms', d: 'Monday' }, { n: 'Dust and vacuum', d: 'Tuesday' }, { n: 'Change the sheets', d: 'Wednesday' }, { n: 'Kitchen deep clean', d: 'Thursday' }, { n: 'Floors', d: 'Friday' }] }));

  A('staples', 'home', 'Pantry Staples', 'shopping-bag', '#7c5a3a', 'Always have rice, eggs and onions.',
    'The basics worth always having. Uncheck what you’re out of, and you’ve got your list.',
    'pantry staples basics kitchen stock groceries always have list',
    checklist({ key: 'staples', title: 'Pantry Staples', sub: 'Checked means you have it.', sections: [
      ['Dry goods', ['Rice', 'Pasta', 'Flour', 'Sugar', 'Oats', 'Canned tomatoes', 'Beans']],
      ['Fridge', ['Eggs', 'Butter', 'Milk', 'Cheese']],
      ['Flavour', ['Olive oil', 'Salt', 'Pepper', 'Garlic', 'Onions', 'Stock cubes', 'Soy sauce']]] }));

  A('sparekeys', 'home', 'Spare Keys', 'key', '#ca8a04', 'Who has a key to the house.',
    'Who has a spare key to your house, car or shed, and where the hidden one is.',
    'spare keys who has a key house car neighbor copy keys lock',
    records({ key: 'sparekeys', title: 'Spare Keys', fields: [['n', 'Key, e.g. Front door'], ['w', 'Who has it, or where']], group: 'n', count: '# spare keys', empty: 'Add a spare key.',
      seed: [{ n: 'Front door', w: 'Neighbour (Linda)' }, { n: 'Front door', w: 'Mum' }, { n: 'Car', w: 'Kitchen drawer' }] }));

  A('batteries', 'home', 'Battery Sizes', 'zap', '#ea7a24', 'The remote takes two AAA.',
    'Which batteries each gadget takes, so you can stock up in one trip.',
    'battery sizes batteries aa aaa cr2032 9v remote smoke alarm devices',
    records({ key: 'batteries', title: 'Battery Sizes', fields: [['n', 'Device'], ['b', 'Battery, e.g. 2 × AAA']], group: 'b', count: '# devices', empty: 'Add a device.',
      seed: [{ n: 'TV remote', b: 'AAA' }, { n: 'Smoke alarms', b: '9V' }, { n: 'Kitchen scale', b: 'CR2032' }, { n: 'Wireless mouse', b: 'AA' }] }));

  A('maintlog', 'home', 'Home Repairs Log', 'hammer', '#7c5a3a', 'Roof fixed in 2024, $650.',
    'A record of repairs and improvements: what was done, when, by whom and for how much. Handy when you sell.',
    'home repairs log maintenance history improvements contractor cost record house',
    records({ key: 'maintlog', title: 'Home Repairs Log', fields: [['n', 'What was done'], ['d', 'When', 'date'], ['w', 'Who did it'], ['c', 'Cost', 'money']], sort: { k: 'd', desc: true }, right: 'c', total: { k: 'c', label: '# jobs, $ in all' }, empty: 'Add a repair.',
      seed: [{ n: 'Water heater replaced', d: D(-200), w: 'Mike’s Plumbing', c: 1450 }, { n: 'Gutters cleaned', d: D(-60), w: 'Ourselves', c: 0 }, { n: 'Roof leak patched', d: D(-400), w: 'Top Roofing', c: 650 }] }));

  A('roommeasure', 'home', 'Room Measurements', 'ruler', '#2f6fe4', 'Will the sofa fit?',
    'The size of each room, window and doorway, for shopping for furniture, rugs and curtains.',
    'room measurements sizes dimensions furniture rug curtains window doorway fit',
    records({ key: 'roommeasure', title: 'Room Measurements', fields: [['n', 'What, e.g. Living room'], ['s', 'Size, e.g. 14 × 12 ft'], ['note', 'Note']], count: '# measurements', empty: 'Add a measurement.',
      seed: [{ n: 'Living room', s: '14 ft 2 in × 12 ft', note: '' }, { n: 'Front window', s: '64 × 48 in', note: 'Inside the frame' }, { n: 'Stair doorway', s: '30 in wide', note: 'Tight for a sofa' }] }));

  A('cookbookindex', 'home', 'Cookbook Index', 'book', '#c2417a', 'That lasagne is on page 112.',
    'Where your favourite recipes are in your cookbooks, so you don’t flip through three books to find them.',
    'cookbook index recipes page number favourite cookbooks kitchen find',
    records({ key: 'cookbookindex', title: 'Cookbook Index', fields: [['n', 'Recipe'], ['b', 'Book'], ['p', 'Page', 'number']], group: 'b', count: '# recipes', empty: 'Add a recipe.',
      seed: [{ n: 'Lasagne', b: 'Salt Fat Acid Heat', p: 112 }, { n: 'Banana bread', b: 'Joy of Cooking', p: 650 }, { n: 'Chicken curry', b: 'Joy of Cooking', p: 410 }] }));

  A('batchcook', 'home', 'Batch Cooking', 'utensils', '#3f7d3a', 'Sunday prep for the whole week.',
    'A plan for a batch-cooking session: what to cook, chop and portion so weeknights are easy.',
    'batch cooking meal prep sunday prep week freezer lunches plan',
    checklist({ key: 'batchcook', title: 'Batch Cooking', sub: 'Work top to bottom.', sections: [
      ['Start first', ['Rice or grains on', 'Tray of roast vegetables in', 'Protein in the oven']],
      ['While it cooks', ['Chop salad veg', 'Make a sauce or dressing', 'Wash fruit']],
      ['Pack up', ['Portion lunches', 'Label and freeze extras', 'Clean as you go']]] }));

  A('thanksgiving', 'home', 'Big Dinner Timeline', 'clock', '#b45309', 'When the turkey goes in.',
    'A countdown for cooking a big holiday dinner: what to do days before, the morning of and the last hour.',
    'thanksgiving christmas dinner timeline turkey cooking plan holiday meal schedule',
    checklist({ key: 'thanksgiving', title: 'Big Dinner Timeline', sub: 'For a holiday roast dinner.', sections: [
      ['Days before', ['Plan the menu and headcount', 'Shop', 'Thaw the turkey in the fridge (1 day per 4–5 lb)', 'Make pie and cranberry sauce']],
      ['Morning of', ['Take the bird out an hour before', 'Stuffing prepped', 'Set the table']],
      ['Cooking', ['Roast goes in', 'Potatoes on', 'Rest the roast 30 minutes', 'Make gravy while it rests', 'Vegetables in last']]] }));

  A('grillguide', 'home', 'Grill Guide', 'flame', '#d93f4c', 'Burgers: 4 minutes a side.',
    'Rough grilling times for common foods over medium-high heat. Always check meat with a thermometer.',
    'grill guide grilling times bbq barbecue burgers steak chicken vegetables heat',
    ref({ title: 'Grill Guide', sub: 'Medium-high heat, lid closed.', note: 'Times are rough. Use a thermometer: chicken 165°F, burgers 160°F, steak 130–145°F.', sections: [
      ['Meat', [['Burgers (¾ inch)', '4–5 min a side'], ['Steak (1 inch)', '4–6 min a side'], ['Chicken breast', '6–8 min a side'], ['Chicken thighs', '5–7 min a side'], ['Sausages', '12–15 min, turning'], ['Pork chops (1 inch)', '5–6 min a side']]],
      ['Fish', [['Salmon fillet', '4–5 min skin side, 2–3 more'], ['Shrimp', '2–3 min a side']]],
      ['Veg', [['Corn on the cob', '10–15 min, turning'], ['Peppers and onions', '8–10 min'], ['Zucchini slices', '3–4 min a side'], ['Asparagus', '5–7 min']]]] }));

  A('winepairing', 'home', 'Wine Pairing', 'heart', '#c2417a', 'What goes with salmon?',
    'A simple guide to which wine goes with which food. Drink what you like; these are just safe bets.',
    'wine pairing food red white what goes with dinner guide',
    ref({ title: 'Wine Pairing', sub: 'Safe bets for common dishes.', sections: [
      ['Meat', [['Steak', 'Cabernet Sauvignon, Malbec'], ['Roast chicken', 'Chardonnay, Pinot Noir'], ['Pork', 'Pinot Noir, Riesling'], ['Lamb', 'Syrah, Rioja']]],
      ['Fish', [['Salmon', 'Pinot Noir, rosé'], ['White fish', 'Sauvignon Blanc, Pinot Grigio'], ['Shellfish', 'Champagne, Albariño']]],
      ['Other', [['Pizza and pasta in red sauce', 'Chianti, Sangiovese'], ['Spicy food', 'Off-dry Riesling'], ['Cheese board', 'Port, Merlot, sparkling'], ['Chocolate', 'Port, Zinfandel']]]] }));

  A('inseason', 'home', 'What’s in Season', 'carrot', '#3f7d3a', 'Strawberries in June, squash in fall.',
    'Fruit and vegetables at their best each season in North America, for better flavour and prices.',
    'seasonal produce in season fruit vegetables farmers market spring summer fall winter',
    ref({ title: 'What’s in Season', sub: 'Roughly, for North America.', sections: [
      ['Spring', [['Vegetables', 'Asparagus, peas, spinach, radishes'], ['Fruit', 'Strawberries, rhubarb']]],
      ['Summer', [['Vegetables', 'Tomatoes, corn, zucchini, peppers, green beans'], ['Fruit', 'Berries, peaches, cherries, watermelon']]],
      ['Fall', [['Vegetables', 'Squash, pumpkin, sweet potatoes, Brussels sprouts'], ['Fruit', 'Apples, pears, grapes, cranberries']]],
      ['Winter', [['Vegetables', 'Kale, cabbage, carrots, leeks, potatoes'], ['Fruit', 'Citrus: oranges, grapefruit, clementines']]]] }));

  A('foodkeeps', 'home', 'How Long Food Keeps', 'thermometer', '#0e7490', 'Cooked rice: 4 to 6 days.',
    'How long common foods keep in the fridge and freezer, based on general food safety guidance. When in doubt, throw it out.',
    'food storage how long keeps fridge freezer leftovers safety shelf life',
    ref({ title: 'How Long Food Keeps', sub: 'Fridge at 40°F / 4°C or colder.', note: 'General guidance. If it smells or looks off, throw it out.', sections: [
      ['Fridge', [['Cooked leftovers', '3–4 days'], ['Cooked rice', '4–6 days'], ['Raw chicken', '1–2 days'], ['Raw ground meat', '1–2 days'], ['Raw steak', '3–5 days'], ['Eggs in shell', '3–5 weeks'], ['Opened milk', 'About 7 days'], ['Deli meat (opened)', '3–5 days']]],
      ['Freezer', [['Raw chicken', 'Up to 9 months'], ['Ground meat', '3–4 months'], ['Cooked leftovers', '2–3 months'], ['Bread', '3 months'], ['Soup and stew', '2–3 months']]]] }));

  A('recycling', 'home', 'Recycling Guide', 'repeat', '#3f7d3a', 'Does the pizza box go in?',
    'What usually can and can’t go in curbside recycling. Rules vary by town, so check yours.',
    'recycling guide recycle trash what goes where plastic cardboard glass compost',
    ref({ title: 'Recycling Guide', sub: 'Typical curbside rules. Check your town’s.', sections: [
      ['Usually yes', [['Cardboard', 'Flattened, dry'], ['Paper and mail', 'Yes'], ['Plastic bottles and jugs', 'Empty, caps on'], ['Cans', 'Rinsed'], ['Glass bottles and jars', 'In most towns']]],
      ['Usually no', [['Plastic bags and wrap', 'Take back to the store'], ['Greasy pizza box bottoms', 'Trash or compost'], ['Batteries', 'Drop-off only'], ['Coffee cups', 'Lined, usually trash'], ['Hoses and cords', 'They jam the machines']]]] }));

  A('plantcare', 'home', 'Houseplant Care', 'sprout', '#3f7d3a', 'How much light does a pothos need?',
    'Light and water needs for common houseplants.',
    'houseplant care guide plants light water pothos snake plant monstera fern succulent',
    ref({ title: 'Houseplant Care', sub: 'Light, then water.', note: 'Most houseplants die from too much water. Check the soil first.', sections: [
      ['Easy', [['Pothos', 'Low to bright indirect; water when top inch is dry'], ['Snake plant', 'Any light; water every 2–3 weeks'], ['ZZ plant', 'Low light; water monthly'], ['Spider plant', 'Bright indirect; keep lightly moist']]],
      ['Medium', [['Monstera', 'Bright indirect; water when top 2 inches are dry'], ['Peace lily', 'Low to medium; droops when thirsty'], ['Rubber plant', 'Bright indirect; water when top inch is dry']]],
      ['Fussy', [['Fiddle leaf fig', 'Bright, steady light; don’t move it'], ['Fern', 'Indirect light; keep soil moist, likes humidity'], ['Succulents', 'Full sun; water only when bone dry']]]] }));

  A('compost', 'home', 'Compost Guide', 'leaf', '#7c5a3a', 'Coffee grounds yes, meat no.',
    'What can and can’t go in a home compost pile. Aim for about two to three parts brown to one part green.',
    'compost composting guide greens browns kitchen scraps garden what goes in',
    ref({ title: 'Compost Guide', sub: 'About 2–3 parts brown to 1 part green.', sections: [
      ['Greens', [['Fruit and veg scraps', 'Yes'], ['Coffee grounds and filters', 'Yes'], ['Tea bags', 'Yes, if plastic-free'], ['Grass clippings', 'Thin layers']]],
      ['Browns', [['Dry leaves', 'Yes'], ['Cardboard and paper', 'Torn up'], ['Straw', 'Yes'], ['Sawdust', 'Untreated wood only']]],
      ['Keep out', [['Meat and fish', 'Attracts pests'], ['Dairy and oil', 'Attracts pests'], ['Pet waste', 'Not for food gardens'], ['Diseased plants', 'Can spread']]]] }));

  A('garage', 'home', 'Garage Clean-Out', 'wrench', '#23201b', 'Find the floor again.',
    'A step-by-step plan to clear and organise the garage in a weekend.',
    'garage clean out declutter organize storage shelves weekend project',
    checklist({ key: 'garage', title: 'Garage Clean-Out', sub: 'Do it in one go if you can.', sections: [
      ['Clear', ['Pull everything out', 'Sort: keep, donate, sell, trash', 'Take hazardous waste to drop-off']],
      ['Clean', ['Sweep and hose the floor', 'Check for leaks and pests']],
      ['Put back', ['Shelves or hooks up', 'Like with like', 'Label bins', 'Most-used near the door']]] }));

  A('declutter', 'home', 'Declutter by Room', 'package', '#c2417a', 'One drawer at a time.',
    'A room-by-room list of small decluttering jobs. Do one a day and the house gets lighter.',
    'declutter decluttering minimalism tidy organize rooms drawers closet donate',
    checklist({ key: 'declutter', title: 'Declutter by Room', sub: 'One small job a day.', sections: [
      ['Kitchen', ['Junk drawer', 'Mugs and cups', 'Food containers without lids', 'Expired spices']],
      ['Bedroom', ['Clothes you haven’t worn in a year', 'Socks without pairs', 'Nightstand']],
      ['Bathroom', ['Old makeup and lotions', 'Expired medicine (take back to a pharmacy)', 'Towels']],
      ['Everywhere', ['Old cables and chargers', 'Books you won’t reread', 'Paperwork to shred']]] }));

  A('donatebox', 'home', 'Donation Box', 'gift', '#3f7d3a', 'Ready to drop off.',
    'Things you’re giving away, and where they’re going. Tick them when they’re dropped off; keep a note for taxes.',
    'donation box donate giveaway charity thrift store drop off declutter',
    records({ key: 'donatebox', title: 'Donation Box', fields: [['n', 'Item'], ['w', 'Where it’s going'], ['v', 'Value', 'money']], toggle: { k: 'gone', on: 'Dropped off', note: 'Dropped off' }, right: 'v', total: { k: 'v', label: '# items, $ in value' }, empty: 'Add something to give away.',
      seed: [{ n: 'Winter coats (2)', w: 'Goodwill', v: 40 }, { n: 'Kids’ books', w: 'Library sale', v: 15 }, { n: 'Toaster', w: 'Goodwill', v: 10 }] }));

  A('winterprep', 'home', 'Winter Storm Prep', 'cloud-sun', '#2f6fe4', 'Before the snow hits.',
    'What to do and have on hand before a winter storm.',
    'winter storm prep snow ice blizzard power outage cold preparedness checklist',
    checklist({ key: 'winterprep', title: 'Winter Storm Prep', sub: 'The day before.', sections: [
      ['Supplies', ['Water, 1 gallon a person a day', 'Food that needs no cooking', 'Flashlights and batteries', 'Phone power bank charged', 'Medicines refilled']],
      ['House', ['Ice melt and shovel', 'Let taps drip on very cold nights', 'Know where the water shut-off is', 'Blankets out']],
      ['Car', ['Fill the tank', 'Scraper and blanket in the car']]] }));

  A('fireplan', 'home', 'Fire Escape Plan', 'flame', '#d93f4c', 'Two ways out of every room.',
    'Make and practise a home fire escape plan with your family.',
    'fire escape plan safety family drill smoke alarms meeting place home',
    checklist({ key: 'fireplan', title: 'Fire Escape Plan', sub: 'Practise twice a year.', sections: [
      ['Plan', ['Two ways out of every room', 'Pick a meeting spot outside', 'Windows open easily', 'Escape ladder for upstairs rooms']],
      ['Alarms', ['Smoke alarm in every bedroom', 'One on every level', 'Test monthly']],
      ['Practise', ['Do a drill with everyone', 'Teach kids to get low and go', 'Never go back inside']]] }));

  A('fishtank', 'home', 'Fish Tank Log', 'waves', '#0e7490', 'Water changed 6 days ago.',
    'Log water changes, tests and feeding for your aquarium, newest first.',
    'fish tank aquarium log water change test ph ammonia feeding fish care',
    records({ key: 'fishtank', title: 'Fish Tank Log', fields: [['n', 'What, e.g. 25% water change'], ['d', 'Date', 'date'], ['note', 'Readings or notes']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Log a water change.',
      seed: [{ n: '25% water change', d: D(-6), note: '' }, { n: 'Water test', d: D(-6), note: 'pH 7.2, ammonia 0' }, { n: 'Filter rinsed', d: D(-20), note: 'In tank water' }] }));

  A('drycleaning', 'home', 'Dry Cleaning', 'shirt', '#4338ca', 'Two shirts ready Thursday.',
    'What’s at the dry cleaner or tailor, when it’s ready and what it costs. Tick it off when you pick it up.',
    'dry cleaning tailor alterations pick up ticket laundry shirts suit',
    records({ key: 'drycleaning', title: 'Dry Cleaning', fields: [['n', 'What'], ['w', 'Where'], ['d', 'Ready', 'date'], ['c', 'Cost', 'money']], dueIn: 'd', toggle: { k: 'got', on: 'Picked up', note: 'Picked up' }, right: 'c', total: { k: 'c', label: '# items, $ to pay', open: true }, empty: 'Add something you dropped off.',
      seed: [{ n: 'Two shirts', w: 'Main St Cleaners', d: D(2), c: 9 }, { n: 'Trousers hemmed', w: 'Tailor', d: D(5), c: 18 }] }));

  A('neighbors', 'home', 'Neighbors', 'house', '#0f8a7e', 'Linda next door, 555-0102.',
    'Your neighbours’ names, numbers and the little things worth remembering, like their dog’s name.',
    'neighbors neighbours contacts names phone numbers street community',
    records({ key: 'neighbors', title: 'Neighbors', fields: [['n', 'Name'], ['a', 'Where, e.g. Next door'], ['p', 'Phone', 'tel'], ['note', 'Note']], count: '# neighbours', empty: 'Add a neighbour.',
      seed: [{ n: 'Linda and Tom', a: 'Next door, left', p: '555-0102', note: 'Has our spare key' }, { n: 'The Garcias', a: 'Across the street', p: '', note: 'Dog called Biscuit' }] }));

  A('meters', 'home', 'Meter Readings', 'gauge', '#ea7a24', 'Check the bill against the meter.',
    'Log your electric, gas or water meter reading now and then to spot leaks and check bills.',
    'meter readings electric gas water usage bill check leak utility',
    numlog({ key: 'meters', title: 'Meter Readings', placeholder: 'Reading', unit: '', latest: 'Last reading', note: 'Which meter', days: 60, seed: [[60, 41230, 'Electric'], [30, 41890, 'Electric'], [1, 42515, 'Electric']] }));

  A('thermostat', 'home', 'Thermostat Settings', 'thermometer', '#d93f4c', '68° by day, 62° at night.',
    'The thermostat settings that work for your home, by season and time of day.',
    'thermostat settings temperature heating cooling schedule energy saving home',
    records({ key: 'thermostat', title: 'Thermostat Settings', fields: [['n', 'When, e.g. Winter, day'], ['t', 'Temperature'], ['note', 'Note']], right: 't', count: '# settings', empty: 'Add a setting.',
      seed: [{ n: 'Winter, daytime', t: '68°F' }, { n: 'Winter, night', t: '62°F' }, { n: 'Summer, home', t: '76°F' }, { n: 'Away', t: '58°F / 85°F' }] }));

  A('eggtimer', 'home', 'Egg Timer', 'timer', '#ca8a04', 'Soft, jammy or hard.',
    'Times for boiled eggs straight from the fridge into boiling water: soft, jammy, medium or hard. It beeps when they’re ready.',
    'egg timer boiled eggs soft jammy hard boiled minutes kitchen cooking',
    {
      css: `${big}${seg}.big b{font-size:72px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Egg Timer</h1><div class="mute">Eggs from the fridge into boiling water.</div><div class="seg" id="seg"></div><div class="card big"><span class="mute" id="k"></span><b id="t"></b></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>`,
      js: timing + `const O = [['Soft', 6], ['Jammy', 7], ['Medium', 9], ['Hard', 12]];
let s = load('eggtimer', 1), left = O[s][1] * 60, timer = null;
function show() { $('t').textContent = left ? mmss(left) : 'Ready!'; $('k').textContent = O[s][0] + ', ' + O[s][1] + ' minutes' + (left ? '' : ': into cold water');
  $('seg').innerHTML = O.map((x, i) => '<button data-i="' + i + '" class="' + (i === s ? 'on' : '') + '">' + x[0] + '</button>').join(''); }
$('seg').onclick = (e) => { const i = e.target.dataset.i; if (i == null || timer) return; s = +i; left = O[s][1] * 60; keep('eggtimer', s); show(); };
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; left = O[s][1] * 60; $('go').textContent = 'Start'; return show(); }
  left = O[s][1] * 60; $('go').textContent = 'Stop'; timer = setInterval(() => { left--; if (left <= 0) { left = 0; clearInterval(timer); timer = null; beep(); setTimeout(beep, 600); $('go').textContent = 'Start'; } show(); }, 1000); show(); };
show();`,
    });

  A('oventemps', 'home', 'Oven Temperatures', 'flame', '#b45309', '350°F is 180°C, gas mark 4.',
    'Oven temperatures in Fahrenheit, Celsius, fan oven and gas mark, for recipes from anywhere.',
    'oven temperatures conversion fahrenheit celsius gas mark fan oven baking',
    ref({ title: 'Oven Temperatures', sub: 'Fan ovens run about 20°C cooler.', sections: [
      ['Common settings', [['250°F', '120°C · fan 100°C · gas ½'], ['300°F', '150°C · fan 130°C · gas 2'], ['325°F', '160°C · fan 140°C · gas 3'], ['350°F', '180°C · fan 160°C · gas 4'], ['375°F', '190°C · fan 170°C · gas 5'], ['400°F', '200°C · fan 180°C · gas 6'], ['425°F', '220°C · fan 200°C · gas 7'], ['450°F', '230°C · fan 210°C · gas 8']]]] }));

  A('sourdough', 'home', 'Sourdough Starter', 'cake', '#7c5a3a', 'Fed this morning, doubled by noon.',
    'Log feedings for your sourdough starter, with the ratio and how it rose.',
    'sourdough starter feeding log bread baking flour water rise levain',
    records({ key: 'sourdough', title: 'Sourdough Starter', fields: [['n', 'Feeding, e.g. 1:1:1'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['r', 'How it rose']], sort: { k: 'd', desc: true }, count: '# feedings', empty: 'Log a feeding.',
      seed: [{ n: '1:1:1', d: D(0), t: '08:00', r: 'Doubled in 5 hours' }, { n: '1:2:2', d: D(-1), t: '20:00', r: 'Slow, kitchen was cold' }] }));

  A('seedstart', 'home', 'Seed Starting', 'sprout', '#3f7d3a', 'Tomatoes: 6 to 8 weeks before frost.',
    'When to start common vegetable seeds indoors, counted back from your last spring frost date.',
    'seed starting indoors garden vegetables last frost weeks tomatoes peppers planting',
    ref({ title: 'Seed Starting', sub: 'Weeks before your last spring frost.', note: 'Look up your average last frost date for your area.', sections: [
      ['Start indoors', [['Peppers', '8–10 weeks before'], ['Tomatoes', '6–8 weeks before'], ['Broccoli and cabbage', '6–8 weeks before'], ['Lettuce', '4–6 weeks before'], ['Squash and cucumbers', '2–4 weeks before']]],
      ['Sow straight outside', [['Peas', '4–6 weeks before'], ['Carrots and radishes', '2–4 weeks before'], ['Beans', 'After the last frost'], ['Corn', 'After the last frost']]]] }));

  A('weekendprojects', 'home', 'Weekend Projects', 'hammer', '#ea7a24', 'Something to fix this Saturday.',
    'Your list of small projects around the house. Tap for one to tackle this weekend.',
    'weekend projects diy home improvement ideas random picker fix house',
    picker({ key: 'weekendprojects', title: 'Weekend Projects', sub: 'Your list of jobs worth an afternoon.', button: 'What should I do?', placeholder: 'Add a project', items: ['Fix the squeaky door', 'Re-caulk the bathtub', 'Hang the picture frames', 'Clean out the gutters', 'Organise the hall closet', 'Touch up paint in the hallway', 'Replace the porch light'] }));

  return list;
});

/* ---------- Kitchen and cooking ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);

  A('kitchenreset', 'home', 'Kitchen Reset', 'sparkles', '#0e7490', 'Ten minutes before bed.',
    'A short list to reset the kitchen every night, so mornings start clean. Uncheck everything to start again.',
    'kitchen reset nightly clean up routine dishes counters before bed tidy',
    checklist({ key: 'kitchenreset', title: 'Kitchen Reset', sub: 'Every night, about ten minutes.', sections: [
      ['Tonight', ['Load or run the dishwasher', 'Hand-wash the big pots', 'Wipe the counters', 'Wipe the stovetop', 'Put food away', 'Take out trash if full', 'Set up the coffee maker']]] }));

  A('dishwasher', 'home', 'Dishwasher: Clean or Dirty?', 'droplets', '#2f6fe4', 'Clean. Ran at 9:40 pm.',
    'One big sign that says whether the dishes in the dishwasher are clean or dirty, and when it last ran.',
    'dishwasher clean or dirty sign status magnet dishes kitchen ran',
    {
      css: '.big{text-align:center;padding:36px 16px;margin-top:18px}.big b{display:block;font:600 52px/1.1 var(--serif);margin:8px 0}.cl b{color:#3f7d3a}.dt b{color:#b8441f}',
      body: '<h1>Dishwasher</h1><div class="card big" id="c"><span class="mute">The dishes are</span><b id="st"></b><span class="mute" id="at"></span></div><button class="primary" id="ran" style="width:100%;margin-top:14px">I just ran it</button><button id="emp" style="width:100%;margin-top:10px">I emptied it</button>',
      js: `let s = load('dishwasher', { clean: false, at: 0 });
function show() { $('st').textContent = s.clean ? 'Clean' : 'Dirty'; $('c').className = 'card big ' + (s.clean ? 'cl' : 'dt'); $('at').textContent = s.at ? (s.clean ? 'Ran ' : 'Emptied ') + short(s.at) + ', ' + new Date(s.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : 'Load away'; }
$('ran').onclick = () => { s = { clean: true, at: Date.now() }; keep('dishwasher', s); show(); };
$('emp').onclick = () => { s = { clean: false, at: Date.now() }; keep('dishwasher', s); show(); };
show();`,
    });

  A('weeknightdinners', 'home', 'Weeknight Dinners', 'utensils', '#d93f4c', 'Tacos. Again. Nobody minds.',
    'Your quick dinners for busy nights. Tap and it picks one, never the same as the last few.',
    'weeknight dinner ideas quick easy meals random picker what to cook tonight',
    picker({ key: 'weeknightdinners', title: 'Weeknight Dinners', sub: 'The quick ones. Tap to pick.', button: 'What’s for dinner?', placeholder: 'Add a dinner', items: ['Tacos', 'Pasta with jarred sauce', 'Stir-fry', 'Breakfast for dinner', 'Sheet-pan chicken and veg', 'Quesadillas', 'Soup and grilled cheese', 'Fried rice', 'Baked potatoes', 'Burgers'] }));

  A('breakfastideas', 'home', 'Breakfast Ideas', 'coffee', '#ca8a04', 'Overnight oats, made last night.',
    'Breakfast ideas beyond toast. Tap for one, add your own.',
    'breakfast ideas morning meals random picker oats eggs pancakes',
    picker({ key: 'breakfastideas', title: 'Breakfast Ideas', sub: 'Tap for one.', button: 'Pick breakfast', placeholder: 'Add a breakfast', items: ['Overnight oats', 'Scrambled eggs on toast', 'Yogurt, granola and fruit', 'Pancakes', 'Breakfast burrito', 'Smoothie', 'Avocado toast', 'Peanut butter banana toast', 'Egg muffins', 'French toast'] }));

  A('slowcooker', 'home', 'Slow Cooker Times', 'clock', '#7c5a3a', 'Pot roast: 8 hours on low.',
    'Rough slow cooker times on low and high for common dishes.',
    'slow cooker crock pot times low high hours pot roast chili pulled pork',
    ref({ title: 'Slow Cooker Times', sub: 'Low · High.', note: 'Every cooker runs a little different. Keep the lid on.', sections: [
      ['Meat', [['Pot roast (3 lb)', '8–10 h · 5–6 h'], ['Pulled pork', '8–10 h · 5–6 h'], ['Chicken breasts', '4–6 h · 2–3 h'], ['Chicken thighs', '5–7 h · 3–4 h'], ['Beef stew', '8 h · 4–5 h']]],
      ['Other', [['Chili', '6–8 h · 3–4 h'], ['Soup', '6–8 h · 3–4 h'], ['Dried beans (soaked)', '8 h · 4 h'], ['Mac and cheese', '2–3 h · not on high']]]] }));

  A('airfryer', 'home', 'Air Fryer Times', 'flame', '#ea7a24', 'Frozen fries: 15 min at 400°F.',
    'Air fryer times and temperatures for everyday foods. Shake the basket halfway.',
    'air fryer times temperatures fries wings chicken frozen food cooking chart',
    ref({ title: 'Air Fryer Times', sub: 'Preheated, shake halfway.', note: 'Check chicken reaches 165°F inside.', sections: [
      ['Frozen', [['Fries', '400°F · 15–18 min'], ['Chicken nuggets', '400°F · 8–10 min'], ['Fish sticks', '390°F · 8–10 min'], ['Pizza rolls', '380°F · 6–8 min']]],
      ['Fresh', [['Chicken wings', '380°F · 22–25 min'], ['Chicken thighs', '380°F · 18–22 min'], ['Salmon', '400°F · 8–10 min'], ['Broccoli', '375°F · 8–10 min'], ['Potato wedges', '400°F · 18–20 min'], ['Bacon', '350°F · 8–10 min']]]] }));

  A('grains', 'home', 'Rice and Grains', 'scale', '#ca8a04', '1 cup rice, 2 cups water.',
    'Water ratios and cooking times for rice, quinoa, oats and other grains.',
    'rice grains water ratio quinoa oats couscous barley cooking time how much water',
    ref({ title: 'Rice and Grains', sub: 'Grain : water · time.', sections: [
      ['Rice', [['White rice', '1 : 2 · 18 min'], ['Brown rice', '1 : 2½ · 45 min'], ['Basmati', '1 : 1½ · 15 min'], ['Jasmine', '1 : 1¼ · 15 min']]],
      ['Other grains', [['Quinoa', '1 : 2 · 15 min'], ['Couscous', '1 : 1¼ · 5 min off heat'], ['Rolled oats', '1 : 2 · 5 min'], ['Pearl barley', '1 : 3 · 30 min'], ['Bulgur', '1 : 2 · 12 min'], ['Farro', '1 : 3 · 25 min']]]] }));

  A('pastaportions', 'home', 'Pasta Portions', 'utensils', '#c2417a', '4 people: about 1 lb.',
    'How much dry pasta to cook for a number of people, and how much water to boil.',
    'pasta portions how much pasta per person dry spaghetti serving water grams ounces',
    calc('pastaportions', 'Pasta Portions', 'About 3½ oz (100 g) dry per person for a main.',
      f('n', 'People', 4) + f('k', 'Serving', '', o([['100', 'Main course'], ['60', 'Side or kids'], ['130', 'Very hungry']])),
      R('g', 'Grams') + R('w', 'Water to boil') + M('oz', 'Dry pasta'),
      `function go() { const g = v('n') * +$('k').value; put('g', num(g, 0) + ' g'); put('oz', num(g / 28.35, 1) + ' oz'); put('w', num(Math.max(2, g / 100), 1) + ' quarts'); }`));

  A('canning', 'home', 'Canning Log', 'package', '#3f7d3a', '12 jars of peach jam.',
    'What you canned or preserved, how many jars and when, so you eat the oldest first.',
    'canning log preserving jars jam pickles batch date pantry',
    records({ key: 'canning', title: 'Canning Log', fields: [['n', 'What, e.g. Peach jam'], ['d', 'Date', 'date'], ['q', 'Jars', 'number', ' jars']], sort: { k: 'd' }, count: '# batches, oldest first', empty: 'Log a batch.',
      seed: [{ n: 'Dill pickles', d: D(-120), q: 8 }, { n: 'Peach jam', d: D(-90), q: 12 }, { n: 'Tomato sauce', d: D(-60), q: 10 }] }));

  A('fridgeclean', 'home', 'Fridge Clean-Out', 'package', '#0e7490', 'Before the big grocery run.',
    'A quick fridge clean-out before you shop: toss, wipe and restock in order.',
    'fridge clean out refrigerator cleaning checklist expired food shelves',
    checklist({ key: 'fridgeclean', title: 'Fridge Clean-Out', sub: 'Do it the night before shopping.', sections: [
      ['Toss', ['Expired sauces and dressings', 'Old leftovers', 'Wilted veg', 'Sour milk']],
      ['Clean', ['Wipe shelves', 'Wash the drawers', 'Wipe door seals', 'Fresh baking soda box']],
      ['Restock', ['Note what ran out', 'Oldest food to the front']]] }));

  A('pansizes', 'home', 'Baking Pan Sizes', 'cake', '#b45309', 'Swap a 9×13 for two 8-inch rounds.',
    'Swap one baking pan for another. Compares the pan areas so you can scale the recipe or pick a pan that holds the same batter.',
    'baking pan size conversion swap 9x13 8 inch round square loaf cake pan area',
    calc('pansizes', 'Baking Pan Sizes', '',
      f('a', 'Recipe pan', '', o([['117', '9×13 in'], ['64', '8×8 in'], ['81', '9×9 in'], ['50', '8 in round'], ['64', '9 in round'], ['41', 'Loaf 9×5 in'], ['154', 'Half sheet 18×13 in']])) +
      f('b', 'Your pan', '', o([['64', '9 in round'], ['50', '8 in round'], ['117', '9×13 in'], ['64', '8×8 in'], ['81', '9×9 in'], ['41', 'Loaf 9×5 in'], ['154', 'Half sheet 18×13 in']])) + f('n', 'How many of your pan', 2, undefined, true),
      R('ar', 'Area (sq in)') + M('x', 'Scale the recipe by'),
      `function go() { const a = +$('a').value, b = +$('b').value * v('n'); put('ar', a + ' vs ' + b); put('x', num(b / a, 2) + '×'); }`));

  A('cocktails', 'home', 'Classic Cocktails', 'sparkles', '#6550e8', 'Margarita: 2, 1, ¾.',
    'Recipes for classic cocktails, in simple parts you can remember.',
    'cocktails recipes classic drinks margarita old fashioned mojito martini bar',
    ref({ title: 'Classic Cocktails', sub: 'In ounces.', note: 'Please drink responsibly.', sections: [
      ['Shaken', [['Margarita', '2 tequila, 1 lime, ¾ orange liqueur'], ['Daiquiri', '2 rum, 1 lime, ¾ simple syrup'], ['Whiskey Sour', '2 whiskey, ¾ lemon, ¾ simple syrup'], ['Cosmopolitan', '1½ vodka, 1 cranberry, ¾ orange liqueur, ½ lime']]],
      ['Stirred or built', [['Old Fashioned', '2 bourbon, 1 sugar cube, 2 dashes bitters'], ['Martini', '2½ gin, ½ dry vermouth'], ['Negroni', '1 gin, 1 Campari, 1 sweet vermouth'], ['Mojito', '2 rum, 1 lime, 2 tsp sugar, mint, soda'], ['Moscow Mule', '2 vodka, ½ lime, ginger beer']]]] }));

  A('mocktails', 'home', 'Mocktails', 'droplet', '#c2417a', 'Fizzy, no alcohol.',
    'Easy alcohol-free drinks for parties and weeknights.',
    'mocktails non alcoholic drinks virgin sober party recipes soda',
    ref({ title: 'Mocktails', sub: 'All alcohol-free.', sections: [
      ['Easy', [['Virgin mojito', 'Lime, mint, sugar, soda water'], ['Shirley Temple', 'Ginger ale, grenadine, cherry'], ['Arnold Palmer', 'Half iced tea, half lemonade'], ['Cranberry fizz', 'Cranberry juice, lime, sparkling water'], ['Ginger lime cooler', 'Ginger beer, lime, mint'], ['Cucumber spritz', 'Cucumber, lemon, tonic']]]] }));

  A('smoothies', 'home', 'Smoothie Recipes', 'apple', '#3f7d3a', 'Banana, berries, yogurt, milk.',
    'Simple smoothie recipes with what you probably have. Blend with ice.',
    'smoothie recipes blender fruit breakfast drinks banana berry green',
    ref({ title: 'Smoothie Recipes', sub: 'Each makes one big glass.', sections: [
      ['Fruit', [['Berry', '1 banana, 1 cup berries, ½ cup yogurt, ½ cup milk'], ['Tropical', 'Mango, pineapple, banana, orange juice'], ['Strawberry banana', '1 cup strawberries, 1 banana, milk']]],
      ['Filling', [['Peanut butter', 'Banana, 1 tbsp peanut butter, oats, milk'], ['Green', 'Spinach, banana, pineapple, water'], ['Coffee', 'Cold coffee, banana, oats, milk']]]] }));

  A('coffeebeans', 'home', 'Coffee Beans', 'coffee', '#7c5a3a', 'The Ethiopian one was great.',
    'Coffee beans you’ve tried, where from, and how much you liked them.',
    'coffee beans log roaster rating tasting notes favourite brew',
    records({ key: 'coffeebeans', title: 'Coffee Beans', fields: [['n', 'Beans'], ['w', 'Roaster or shop'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'r', count: '# coffees tried', empty: 'Add a coffee.',
      seed: [{ n: 'Ethiopia Yirgacheffe', w: 'Corner roaster', r: 5 }, { n: 'House blend', w: 'Grocery store', r: 3 }, { n: 'Colombia decaf', w: 'Online', r: 4 }] }));

  A('teatimes', 'home', 'Tea Steeping', 'coffee', '#3f7d3a', 'Green tea: 3 min, not boiling.',
    'Water temperature and steeping time for each kind of tea, so it isn’t bitter.',
    'tea steeping time water temperature green black herbal oolong brew',
    ref({ title: 'Tea Steeping', sub: 'Water · time.', sections: [
      ['Tea', [['Black', 'Boiling · 3–5 min'], ['Green', '175°F / 80°C · 2–3 min'], ['White', '175°F / 80°C · 4–5 min'], ['Oolong', '195°F / 90°C · 3–5 min'], ['Herbal', 'Boiling · 5–7 min'], ['Rooibos', 'Boiling · 5–6 min']]]] }));

  A('castiron', 'home', 'Cast Iron Care', 'flame', '#23201b', 'Dry it on the stove.',
    'How to clean, dry and season a cast iron pan so it lasts forever.',
    'cast iron care seasoning skillet cleaning rust pan oil',
    ref({ title: 'Cast Iron Care', sub: 'It’s tougher than you think.', sections: [
      ['After cooking', [['Clean', 'Hot water and a brush. A little soap is fine.'], ['Stuck food', 'Scrub with coarse salt.'], ['Dry', 'Heat on the stove for a minute.'], ['Oil', 'Rub in a few drops of oil while warm.']]],
      ['Fixes', [['Rust', 'Scrub it off, then re-season.'], ['Re-season', 'Thin oil all over, bake upside down at 450°F for 1 hour.'], ['Avoid', 'Soaking it, or the dishwasher.']]]] }));

  A('herbguide', 'home', 'Herb Growing', 'sprout', '#3f7d3a', 'Basil wants sun and warmth.',
    'How to grow common kitchen herbs: sun, water and tips.',
    'herbs growing guide basil mint parsley rosemary windowsill garden care',
    ref({ title: 'Herb Growing', sub: 'Sun · water · tip.', sections: [
      ['Herbs', [['Basil', 'Full sun · keep moist · pinch the flowers'], ['Mint', 'Part sun · moist · grow in a pot, it spreads'], ['Parsley', 'Sun or part shade · moist'], ['Rosemary', 'Full sun · let it dry out'], ['Thyme', 'Full sun · dry side'], ['Chives', 'Sun · moist · comes back every year'], ['Cilantro', 'Cool weather · bolts in heat']]]] }));

  A('storeaisles', 'home', 'Store Aisles', 'shopping-cart', '#2f6fe4', 'Coffee is in aisle 7.',
    'Where things are in your usual store, grouped by aisle, so the trip goes in order.',
    'grocery store aisles map where things are layout shopping route',
    records({ key: 'storeaisles', title: 'Store Aisles', fields: [['n', 'Item'], ['a', 'Aisle']], group: 'a', sort: { k: 'a' }, count: '# items mapped', empty: 'Add an item and its aisle.',
      seed: [{ n: 'Coffee', a: 'Aisle 7' }, { n: 'Tea', a: 'Aisle 7' }, { n: 'Rice', a: 'Aisle 4' }, { n: 'Canned beans', a: 'Aisle 4' }, { n: 'Batteries', a: 'Aisle 12' }] }));

  A('bulkbuys', 'home', 'Bulk Buys', 'package', '#7c5a3a', 'Paper towels: every 6 weeks.',
    'What you buy in bulk, the price, and when you last bought it, so you know when to stock up.',
    'bulk buys warehouse club costco stock up price last bought paper towels',
    records({ key: 'bulkbuys', title: 'Bulk Buys', fields: [['n', 'Item'], ['d', 'Last bought', 'date'], ['p', 'Price', 'money']], sort: { k: 'd' }, right: 'p', count: '# items', empty: 'Add something you buy in bulk.',
      seed: [{ n: 'Paper towels', d: D(-40), p: 22.99 }, { n: 'Coffee (3 lb)', d: D(-20), p: 18.49 }, { n: 'Dog food', d: D(-10), p: 49.99 }] }));

  A('pantryinventory', 'home', 'Pantry Count', 'list-checks', '#ca8a04', '3 cans of tomatoes left.',
    'How many of each thing you have in the pantry. Tap + or − as you use or buy.',
    'pantry count inventory cans stock how many left kitchen cupboard',
    {
      css: '.r{display:flex;align-items:center;gap:10px;padding:10px 14px}.r span{flex:1}.r b{min-width:28px;text-align:center;font-size:20px}.r button{min-width:44px}.low b{color:#b8441f}',
      body: '<h1>Pantry Count</h1><div class="mute">Red means 1 or none left.</div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Add an item"><button class="primary">Add</button></form>',
      js: `let s = load('pantryinventory', [['Canned tomatoes', 3], ['Pasta', 4], ['Rice', 1], ['Black beans', 2], ['Peanut butter', 1]]);
function render() { $('list').innerHTML = s.map(([n, c], i) => '<div class="card r' + (c < 2 ? ' low' : '') + '"><span>' + esc(n) + '</span><button data-d="' + i + '" aria-label="One less">−</button><b>' + c + '</b><button data-u="' + i + '" aria-label="One more">+</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join(''); }
$('list').onclick = (e) => { const d = e.target.dataset; if (d.d) s[d.d][1] = Math.max(0, s[d.d][1] - 1); if (d.u) s[d.u][1]++; if (d.x && confirm('Remove ' + s[d.x][0] + '?')) s.splice(d.x, 1); keep('pantryinventory', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push([n, 1]); $('n').value = ''; keep('pantryinventory', s); render(); };
render();`,
    });

  A('dinnerguests', 'home', 'Dinner Guests', 'users', '#c2417a', 'Sam is vegetarian. No nuts for Jo.',
    'Allergies and food likes for friends and family, so cooking for them is easy.',
    'dinner guests allergies food preferences vegetarian dislikes friends family cooking',
    records({ key: 'dinnerguests', title: 'Dinner Guests', fields: [['n', 'Name'], ['a', 'Allergies or diet'], ['l', 'Loves or hates']], sort: { k: 'n' }, count: '# people', empty: 'Add a person.',
      seed: [{ n: 'Sam', a: 'Vegetarian', l: 'Loves spicy food' }, { n: 'Jo', a: 'Tree nut allergy', l: '' }, { n: 'Grandpa', a: 'Low salt', l: 'Hates cilantro' }] }));

  A('bakingtemps', 'home', 'Is It Done?', 'thermometer', '#b45309', 'Bread is done at 190°F.',
    'How to tell when bread, cakes, cookies and more are done, by temperature and by look.',
    'baking doneness bread temperature cake done toothpick cookies brownies cheesecake',
    ref({ title: 'Is It Done?', sub: 'Inside temperature · or the look.', sections: [
      ['Baking', [['Bread (yeast)', '190–200°F · hollow when tapped'], ['Cake', '205–210°F · toothpick comes out clean'], ['Brownies', 'A few moist crumbs on a toothpick'], ['Cookies', 'Edges set, middles soft'], ['Cheesecake', '150°F · wobbles a little in the middle'], ['Custard', '170–175°F']]]] }));

  A('measureequiv', 'home', 'Kitchen Equivalents', 'scale', '#4338ca', '3 teaspoons in a tablespoon.',
    'Spoons, cups, pints and sticks of butter: the kitchen measures that add up to each other.',
    'kitchen equivalents teaspoons tablespoons cups pints quarts butter sticks measures',
    ref({ title: 'Kitchen Equivalents', sub: 'US measures.', sections: [
      ['Spoons and cups', [['1 tablespoon', '3 teaspoons'], ['¼ cup', '4 tablespoons'], ['⅓ cup', '5 tbsp + 1 tsp'], ['1 cup', '16 tablespoons · 8 fl oz']]],
      ['Bigger', [['1 pint', '2 cups'], ['1 quart', '2 pints · 4 cups'], ['1 gallon', '4 quarts']]],
      ['Butter', [['1 stick', '½ cup · 8 tbsp · 113 g'], ['1 pound', '4 sticks · 2 cups']]]] }));

  A('pizzadough', 'home', 'Pizza Dough', 'cake', '#d93f4c', '3 pizzas: 500 g flour.',
    'Pizza dough amounts for any number of pizzas: flour, water, salt and yeast.',
    'pizza dough recipe calculator flour water yeast salt hydration homemade',
    calc('pizzadough', 'Pizza Dough', 'About 250 g per 12-inch pizza.',
      f('n', 'Pizzas', 3) + f('h', 'Water (%)', 65),
      R('fl', 'Flour') + R('wa', 'Water') + R('sa', 'Salt') + R('ye', 'Instant yeast') + M('tot', 'Total dough'),
      `function go() { const tot = v('n') * 250, fl = tot / (1 + v('h') / 100 + 0.03); put('fl', num(fl, 0) + ' g'); put('wa', num(fl * v('h') / 100, 0) + ' g'); put('sa', num(fl * 0.025, 0) + ' g'); put('ye', num(fl * 0.005, 1) + ' g'); put('tot', num(tot, 0) + ' g'); }`));

  A('cookiemix', 'home', 'Cookie Swap', 'gift', '#c2417a', '6 people × 2 dozen each.',
    'Plan a cookie swap: who is bringing what kind, and how many dozen.',
    'cookie swap exchange holiday baking who brings what dozen party',
    records({ key: 'cookiemix', title: 'Cookie Swap', fields: [['n', 'Who'], ['c', 'Cookie'], ['q', 'Dozen', 'number', ' dozen']], count: '# bakers', empty: 'Add a baker.',
      seed: [{ n: 'Ana', c: 'Gingerbread', q: 2 }, { n: 'Ben', c: 'Sugar cookies', q: 2 }, { n: 'Cara', c: 'Snickerdoodles', q: 3 }] }));

  A('foodbudgetmeals', 'home', 'Cheap Meals', 'piggy-bank', '#3f7d3a', 'Beans and rice, about $1 a serving.',
    'Filling meals that cost little to make. Tap for one.',
    'cheap meals budget dinners inexpensive recipes low cost frugal ideas',
    picker({ key: 'foodbudgetmeals', title: 'Cheap Meals', sub: 'Filling and cheap. Tap for one.', button: 'Pick a cheap meal', placeholder: 'Add a meal', items: ['Beans and rice', 'Lentil soup', 'Pasta e fagioli', 'Egg fried rice', 'Baked potatoes with toppings', 'Chili', 'Pancakes', 'Veggie curry', 'Tuna pasta', 'Black bean tacos'] }));

  A('sheetpan', 'home', 'Sheet Pan Dinners', 'utensils', '#ea7a24', 'One pan, 425°F, 25 minutes.',
    'Sheet pan dinner combos with the time and temperature. One pan to wash.',
    'sheet pan dinners one pan meals oven roast chicken sausage vegetables easy',
    ref({ title: 'Sheet Pan Dinners', sub: 'Toss with oil, salt, pepper.', sections: [
      ['425°F', [['Chicken thighs, potatoes, carrots', '35–40 min'], ['Sausage, peppers, onions', '25 min'], ['Salmon and asparagus', '12–15 min'], ['Chickpeas, sweet potato, broccoli', '30 min']]],
      ['400°F', [['Shrimp fajitas', '10–12 min'], ['Gnocchi and veg', '20–25 min'], ['Chicken breast and green beans', '20–25 min']]]] }));

  A('foodstorage', 'home', 'Freezer Guide', 'package', '#0e7490', 'Bread keeps 3 months frozen.',
    'How long foods keep in the freezer, and what doesn’t freeze well.',
    'freezer guide how long frozen food keeps freeze meat bread soup',
    ref({ title: 'Freezer Guide', sub: 'Best quality at 0°F / −18°C.', note: 'Frozen food stays safe longer, but the quality drops.', sections: [
      ['Keeps', [['Raw chicken', '9–12 months'], ['Raw steak', '6–12 months'], ['Ground meat', '3–4 months'], ['Cooked leftovers', '2–3 months'], ['Bread', '3 months'], ['Soup', '2–3 months'], ['Butter', '6–9 months']]],
      ['Doesn’t freeze well', [['Lettuce and cucumber', 'Turns to mush'], ['Mayonnaise', 'Separates'], ['Raw potatoes', 'Go grainy'], ['Eggs in the shell', 'Crack']]]] }));

  A('lunchprep', 'home', 'Work Lunches', 'briefcase', '#4338ca', 'Packed four, one to go.',
    'Plan the work lunches you’ll pack this week, and tick them off.',
    'work lunches packed lunch meal prep week plan office',
    records({ key: 'lunchprep', title: 'Work Lunches', fields: [['n', 'Lunch'], ['d', 'Day']], toggle: { k: 'done', on: 'Packed', note: 'Packed' }, count: '# lunches, % packed', empty: 'Add a lunch.',
      seed: [{ n: 'Chicken wrap', d: 'Mon' }, { n: 'Leftover chili', d: 'Tue' }, { n: 'Pasta salad', d: 'Wed' }, { n: 'Pasta salad', d: 'Thu' }, { n: 'Eat out', d: 'Fri' }] }));

  A('gardenharvest', 'home', 'Harvest Log', 'carrot', '#3f7d3a', '14 lb of tomatoes so far.',
    'What you picked from the garden and how much, with the season total.',
    'harvest log garden vegetables picked weight pounds tomatoes zucchini yield',
    records({ key: 'gardenharvest', title: 'Harvest Log', fields: [['n', 'Crop'], ['d', 'Date', 'date'], ['w', 'Weight', 'number', ' lb']], sort: { k: 'd', desc: true }, right: 'w', count: '# pickings', empty: 'Log a harvest.',
      seed: [{ n: 'Tomatoes', d: D(-2), w: 4 }, { n: 'Zucchini', d: D(-5), w: 3 }, { n: 'Green beans', d: D(-8), w: 1.5 }] }));

  A('veggiespacing', 'home', 'Vegetable Spacing', 'ruler', '#3f7d3a', 'Tomatoes 24 inches apart.',
    'How far apart to plant common vegetables, and how deep to sow the seed.',
    'vegetable spacing garden planting distance seed depth rows raised bed',
    ref({ title: 'Vegetable Spacing', sub: 'Apart · seed depth.', sections: [
      ['Big plants', [['Tomatoes', '24 in · transplant'], ['Peppers', '18 in · transplant'], ['Zucchini', '36 in · 1 in'], ['Cucumbers', '12 in on a trellis · 1 in']]],
      ['Small plants', [['Lettuce', '8 in · ¼ in'], ['Carrots', '2 in · ¼ in'], ['Radishes', '2 in · ½ in'], ['Beans', '4 in · 1 in'], ['Onions', '4 in · 1 in'], ['Spinach', '4 in · ½ in']]]] }));

  A('companionplants', 'home', 'Companion Planting', 'leaf', '#3f7d3a', 'Basil next to tomatoes.',
    'Which vegetables grow well together, and which to keep apart.',
    'companion planting garden good neighbours vegetables together apart',
    ref({ title: 'Companion Planting', sub: 'Good with · keep apart from.', note: 'Folk wisdom more than science, but a good start.', sections: [
      ['Plants', [['Tomatoes', 'Basil, carrots · not potatoes'], ['Beans', 'Corn, squash · not onions'], ['Carrots', 'Onions, lettuce · not dill'], ['Lettuce', 'Radishes, carrots'], ['Cucumbers', 'Beans, peas · not potatoes'], ['Squash', 'Corn, beans']]]] }));

  A('frostdates', 'home', 'Frost Dates', 'thermometer', '#0e7490', 'Last frost in 42 days.',
    'Your last spring and first fall frost dates, with a countdown to each.',
    'frost dates last frost first frost garden planting countdown',
    records({ key: 'frostdates', title: 'Frost Dates', sub: 'Look up the averages for your town.', fields: [['n', 'Which'], ['d', 'Date', 'date']], sort: { k: 'd' }, dueIn: 'd', count: '# dates', empty: 'Add a frost date.',
      seed: [{ n: 'Last spring frost', d: D(120) }, { n: 'First fall frost', d: D(290) }] }));

  A('gardenjournal', 'home', 'Garden Journal', 'notebook-pen', '#3f7d3a', 'Planted the peas today.',
    'A simple diary for the garden: what you planted, what came up, what worked.',
    'garden journal diary notes planting log what worked',
    records({ key: 'gardenjournal', title: 'Garden Journal', fields: [['n', 'What happened'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, count: '# notes', empty: 'Write a note.',
      seed: [{ n: 'Planted peas and radishes', d: D(-3) }, { n: 'Tomato seedlings up', d: D(-10) }, { n: 'Turned the compost', d: D(-14) }] }));

  A('poolcare', 'home', 'Pool Care Log', 'waves', '#0e7490', 'Chlorine 3, pH 7.4.',
    'Log pool water tests, chlorine and pH, and what you added.',
    'pool care log chlorine ph water test chemicals swimming pool maintenance',
    records({ key: 'poolcare', title: 'Pool Care Log', sub: 'Aim for chlorine 1–3 ppm, pH 7.2–7.6.', fields: [['d', 'Date', 'date'], ['c', 'Chlorine', 'number', ' ppm'], ['p', 'pH', 'number'], ['a', 'Added']], sort: { k: 'd', desc: true }, count: '# tests', empty: 'Log a test.',
      seed: [{ d: D(-1), c: 3, p: 7.4, a: '' }, { d: D(-4), c: 1, p: 7.8, a: 'Shock, pH down' }] }));

  return list;
});

/* ---------- The home itself ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);

  A('pestlog', 'home', 'Pest Control', 'house', '#7c5a3a', 'Ants by the back door, again.',
    'Note pest sightings and treatments, so you can see patterns and tell the exterminator what happened.',
    'pest control log ants mice bugs exterminator treatment sightings',
    records({ key: 'pestlog', title: 'Pest Control', fields: [['n', 'What and where'], ['d', 'Date', 'date'], ['t', 'What you did']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Log a sighting.',
      seed: [{ n: 'Ants by back door', d: D(-3), t: 'Bait traps' }, { n: 'Spider in garage', d: D(-20), t: '' }] }));

  A('hurricaneprep', 'home', 'Hurricane Prep', 'cloud-sun', '#0e7490', 'Water, batteries, gas in the car.',
    'What to do in the days before a hurricane or big storm, in order.',
    'hurricane prep storm preparation checklist evacuation water supplies tropical',
    checklist({ key: 'hurricaneprep', title: 'Hurricane Prep', sub: 'Start 3 days out.', sections: [
      ['Supplies', ['1 gallon water per person per day (7 days)', 'Non-perishable food', 'Batteries and flashlights', 'Medicines refilled', 'Cash', 'Phone power banks charged']],
      ['House', ['Bring in outdoor furniture', 'Cover or board windows', 'Fill the bathtub', 'Fridge to coldest setting']],
      ['Leave if told', ['Know your evacuation route', 'Fill the gas tank', 'Pack documents in a waterproof bag', 'Plan for pets']]] }));

  A('homesafety', 'home', 'Home Safety Check', 'lock', '#d93f4c', 'Twice a year, with the clocks.',
    'A safety check for the house: alarms, extinguishers, cords and locks. Do it when the clocks change.',
    'home safety check smoke alarm carbon monoxide fire extinguisher locks cords twice a year',
    checklist({ key: 'homesafety', title: 'Home Safety Check', sub: 'When the clocks change.', sections: [
      ['Alarms', ['Test smoke alarms', 'Test carbon monoxide alarm', 'Replace alarm batteries']],
      ['Fire', ['Check extinguisher gauge', 'Clean dryer lint duct', 'No cords under rugs']],
      ['Doors and windows', ['Locks work', 'Window latches work', 'Outside lights work']]] }));

  A('appliances', 'home', 'Appliance Ages', 'zap', '#4338ca', 'The water heater is 11 years old.',
    'When each appliance was bought and how long they usually last, so a replacement isn’t a surprise.',
    'appliance age lifespan water heater furnace fridge washer dryer replace when bought',
    records({ key: 'appliances', title: 'Appliance Ages', sub: 'Typical life: water heater 10 yrs, furnace 15–20, fridge 13, washer 10.', fields: [['n', 'Appliance'], ['d', 'Bought', 'date'], ['b', 'Brand']], sort: { k: 'd' }, count: '# appliances, oldest first', empty: 'Add an appliance.',
      seed: [{ n: 'Water heater', d: D(-4000), b: 'Rheem' }, { n: 'Fridge', d: D(-1800), b: 'LG' }, { n: 'Washer', d: D(-900), b: 'Whirlpool' }] }));

  A('smokealarms', 'home', 'Smoke Alarm Tests', 'bell', '#d93f4c', 'Hallway alarm due a test.',
    'Each smoke and CO alarm in the house, with the next test date and when it was installed. Most need replacing after 10 years.',
    'smoke alarm test carbon monoxide detector battery replace monthly house',
    records({ key: 'smokealarms', title: 'Smoke Alarm Tests', fields: [['n', 'Where'], ['d', 'Next test', 'date'], ['i', 'Installed (year)']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Tested', note: 'Tested' }, count: '# alarms', empty: 'Add an alarm.',
      seed: [{ n: 'Hallway', d: D(0), i: '2019' }, { n: 'Kitchen', d: D(0), i: '2019' }, { n: 'Basement CO', d: D(10), i: '2021' }] }));

  A('mattress', 'home', 'Mattress Rotation', 'bed', '#6550e8', 'Rotate it in 2 weeks.',
    'When you last rotated or flipped each mattress, and when it’s due again (every 3 to 6 months).',
    'mattress rotate flip schedule bed reminder months',
    records({ key: 'mattress', title: 'Mattress Rotation', fields: [['n', 'Bed'], ['d', 'Next rotate', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Rotated' }, count: '# beds', empty: 'Add a bed.',
      seed: [{ n: 'Our bed', d: D(14) }, { n: 'Guest bed', d: D(60) }] }));

  A('doorcodes', 'home', 'Door Codes', 'key', '#23201b', 'Garage code for the dog walker.',
    'Codes for the garage, lockbox, gate and alarm, kept on your phone. Don’t store bank PINs here.',
    'door codes garage code lockbox gate alarm keypad access',
    records({ key: 'doorcodes', title: 'Door Codes', fields: [['n', 'What'], ['c', 'Code'], ['w', 'Who else knows']], count: '# codes', empty: 'Add a code.',
      seed: [{ n: 'Garage keypad', c: '4821', w: 'Dog walker' }, { n: 'Side gate lock', c: '0915', w: '' }] }));

  A('smarthome', 'home', 'Smart Home Devices', 'lightbulb', '#2f6fe4', '14 devices, 3 apps.',
    'Every smart plug, bulb, camera and speaker, which room it’s in and which app runs it.',
    'smart home devices plugs bulbs cameras speakers app wifi list room',
    records({ key: 'smarthome', title: 'Smart Home Devices', fields: [['n', 'Device'], ['r', 'Room'], ['a', 'App']], group: 'r', count: '# devices', empty: 'Add a device.',
      seed: [{ n: 'Lamp plug', r: 'Living room', a: 'Kasa' }, { n: 'Speaker', r: 'Kitchen', a: 'Alexa' }, { n: 'Doorbell camera', r: 'Front door', a: 'Ring' }] }));

  A('whereiput', 'home', 'Where I Put It', 'map-pin', '#ea7a24', 'Passports: desk, top drawer.',
    'Where you put the things you never use but must find: passports, the spare charger, the holiday tablecloth.',
    'where i put it find things stored location hiding place passport',
    records({ key: 'whereiput', title: 'Where I Put It', fields: [['n', 'Thing'], ['w', 'Where it is']], sort: { k: 'n' }, count: '# things', empty: 'Add a thing.',
      seed: [{ n: 'Passports', w: 'Desk, top drawer' }, { n: 'Spare car key', w: 'Kitchen junk drawer' }, { n: 'Holiday tablecloth', w: 'Hall closet, top shelf' }] }));

  A('mending', 'home', 'Mending Pile', 'scissors', '#c2417a', 'Three buttons and a hem.',
    'Clothes that need a button, a hem or a patch. Tick them off as you fix them.',
    'mending repair clothes buttons hem patch sewing alterations',
    records({ key: 'mending', title: 'Mending Pile', fields: [['n', 'Item'], ['w', 'What it needs']], toggle: { k: 'done', on: 'Fixed', note: 'Fixed' }, count: '# items, % fixed', empty: 'Add something to mend.',
      seed: [{ n: 'Blue shirt', w: 'Button' }, { n: 'Work trousers', w: 'Hem' }, { n: 'Kid’s jeans', w: 'Knee patch' }] }));

  A('wardrobe', 'home', 'Wardrobe', 'shirt', '#6550e8', '12 tops, 6 bottoms.',
    'What clothes you own, by type, so you don’t buy a fourth grey sweater.',
    'wardrobe closet clothes inventory capsule what i own tops bottoms',
    records({ key: 'wardrobe', title: 'Wardrobe', fields: [['n', 'Item'], ['t', 'Type, e.g. Tops']], group: 't', count: '# pieces', empty: 'Add a piece of clothing.',
      seed: [{ n: 'Grey sweater', t: 'Tops' }, { n: 'White shirt', t: 'Tops' }, { n: 'Dark jeans', t: 'Bottoms' }, { n: 'Rain jacket', t: 'Coats' }] }));

  A('outfitpicker', 'home', 'Outfit Picker', 'shirt', '#c2417a', 'Navy dress and white sneakers.',
    'Your go-to outfits. Tap when you can’t decide what to wear.',
    'outfit picker what to wear clothes random choose',
    picker({ key: 'outfitpicker', title: 'Outfit Picker', sub: 'Your go-to outfits.', button: 'What should I wear?', placeholder: 'Add an outfit', items: ['Jeans and the striped tee', 'Navy dress and sneakers', 'Grey sweater and black jeans', 'Chinos and the white shirt', 'Joggers and hoodie'] }));

  A('laundrysort', 'home', 'Laundry Sorting', 'shirt', '#0e7490', 'Towels on their own.',
    'How to sort laundry into loads, and which wash setting each load needs.',
    'laundry sorting loads colours whites darks towels delicates wash settings',
    ref({ title: 'Laundry Sorting', sub: 'Load · setting.', sections: [
      ['Loads', [['Whites', 'Warm or hot · normal'], ['Darks and jeans', 'Cold · inside out'], ['Colours', 'Cold · normal'], ['Towels', 'Warm · on their own, no softener'], ['Sheets', 'Warm · normal'], ['Delicates', 'Cold · gentle, in a mesh bag'], ['Workout clothes', 'Cold · no softener']]]] }));

  A('closetswap', 'home', 'Closet Swap', 'repeat', '#ca8a04', 'Sweaters out, shorts in.',
    'Swap summer and winter clothes twice a year, and clear out what nobody wore.',
    'closet swap seasonal clothes winter summer storage rotate',
    checklist({ key: 'closetswap', title: 'Closet Swap', sub: 'Spring and fall.', sections: [
      ['Out', ['Wash everything going into storage', 'Donate what nobody wore', 'Vacuum-bag bulky things']],
      ['In', ['Try on the kids’ clothes', 'Shoes still fit?', 'List what to buy']]] }));

  A('sheetsizes', 'home', 'Mattress Sizes', 'bed', '#4338ca', 'Queen: 60 × 80 inches.',
    'Standard mattress sizes, so you buy sheets that fit.',
    'mattress sizes bed dimensions twin full queen king sheets inches',
    ref({ title: 'Mattress Sizes', sub: 'US sizes, width × length.', sections: [
      ['Sizes', [['Crib', '28 × 52 in'], ['Twin', '38 × 75 in'], ['Twin XL', '38 × 80 in'], ['Full', '54 × 75 in'], ['Queen', '60 × 80 in'], ['King', '76 × 80 in'], ['California king', '72 × 84 in']]],
      ['Sheets', [['Deep pockets', 'For mattresses over 14 in thick']]]] }));

  A('toolbox', 'home', 'Tool Box', 'wrench', '#23201b', 'No level. Borrow one.',
    'The basic tools every home should have. Check off what you own.',
    'tool box basic tools home essentials hammer screwdriver drill level',
    checklist({ key: 'toolbox', title: 'Tool Box', sub: 'Checked means you have it.', sections: [
      ['Hand tools', ['Hammer', 'Screwdrivers (flat and Phillips)', 'Tape measure', 'Level', 'Pliers', 'Adjustable wrench', 'Utility knife', 'Allen keys']],
      ['Power and other', ['Cordless drill', 'Drill bits', 'Stud finder', 'Flashlight', 'Plunger', 'Duct tape']]] }));

  A('hardwarerun', 'home', 'Hardware Store List', 'hammer', '#ea7a24', '2 hinges and a furnace filter.',
    'What to pick up at the hardware store, with sizes, so you get the right one.',
    'hardware store list shopping parts sizes screws hinges home depot lowes',
    records({ key: 'hardwarerun', title: 'Hardware Store List', fields: [['n', 'Item'], ['s', 'Size or model']], toggle: { k: 'done', on: 'Got it', note: 'Got it' }, count: '# items, % got', empty: 'Add an item.',
      seed: [{ n: 'Door hinges ×2', s: '3½ in, satin nickel' }, { n: 'Furnace filter', s: '16×25×1' }, { n: 'Wood glue', s: '' }] }));

  A('hanging', 'home', 'Hanging Things', 'hammer', '#7c5a3a', 'Over 20 lb? Find a stud.',
    'What to use to hang things on drywall, plaster and brick, by weight.',
    'hanging pictures wall anchors drywall stud weight shelf mirror screws',
    ref({ title: 'Hanging Things', sub: 'On drywall, by weight.', note: 'Heavy mirrors, TVs and shelves: screw into studs.', sections: [
      ['Drywall', [['Under 5 lb', 'Nail or adhesive strip'], ['5–20 lb', 'Picture hook or plastic anchor'], ['20–50 lb', 'Self-drilling or toggle anchor'], ['Over 50 lb', 'Screw into a stud']]],
      ['Other walls', [['Plaster', 'Drill a pilot hole, use anchors'], ['Brick', 'Masonry bit and wall plugs']]]] }));

  A('picturehang', 'home', 'Picture Height', 'image', '#c2417a', 'Nail at 64¼ inches.',
    'Where to put the nail so a picture’s centre hangs at eye level (57 inches).',
    'picture hanging height nail eye level 57 inches frame wire',
    calc('picturehang', 'Picture Height', 'Gallery rule: centre at 57 inches.',
      f('h', 'Frame height (in)', 24) + f('w', 'Wire or hook drop from top (in)', 4) + f('c', 'Centre height (in)', 57, undefined, true),
      M('n', 'Nail from the floor'),
      `function go() { put('n', num(v('c') + v('h') / 2 - v('w'), 2) + ' in'); }`));

  A('curtains', 'home', 'Curtain Size', 'ruler', '#0e7490', 'Rod 88 in, panels 96 in.',
    'Curtain rod length and panel size for a window, hung high and wide so the window looks bigger.',
    'curtain size rod length panel width window measure drapes how long',
    calc('curtains', 'Curtain Size', '',
      f('w', 'Window width (in)', 60) + f('h', 'Window height (in)', 60) + f('a', 'Space above window (in)', 12) + f('fl', 'Fullness', '', o([['2', '2× (full)'], ['1.5', '1.5× (light)'], ['2.5', '2.5× (very full)']])),
      R('rod', 'Rod length') + R('pw', 'Total panel width') + M('len', 'Panel length'),
      `function go() { const rod = v('w') + 16; put('rod', rod + ' in'); put('pw', num(rod * +$('fl').value, 0) + ' in'); const L = v('h') + Math.min(v('a'), 8) + 6 + 4; const std = [63, 84, 95, 96, 108, 120].find((x) => x >= L) || L; put('len', std + ' in (to the floor)'); }`));

  A('rugsize', 'home', 'Rug Size Guide', 'layout-grid', '#b45309', 'Living room: 8 × 10 ft.',
    'What size rug fits each room and table, so it doesn’t look like a postage stamp.',
    'rug size guide living room dining bedroom 8x10 5x8 how big',
    ref({ title: 'Rug Size Guide', sub: 'Feet.', sections: [
      ['Living room', [['Small room', '5 × 8 · front sofa legs on'], ['Most rooms', '8 × 10 · front legs of all seats on'], ['Large room', '9 × 12']]],
      ['Dining', [['Rule', 'Table plus 24 in on every side'], ['Table for 4', '6 × 9 or 8 ft round'], ['Table for 6', '8 × 10']]],
      ['Bedroom', [['Queen bed', '8 × 10'], ['King bed', '9 × 12'], ['Either side', '2 × 4 runners']]]] }));

  A('tvdistance', 'home', 'TV Size and Distance', 'tv', '#2f6fe4', '65 inch: sit 8 feet back.',
    'The best TV size for how far away you sit, or how far to sit from your TV.',
    'tv size viewing distance how big tv couch feet inches 4k screen',
    calc('tvdistance', 'TV Size and Distance', 'For 4K, about 1.2× the screen size.',
      f('d', 'Couch to TV (ft)', 8, undefined, true),
      R('min', 'Smallest that feels right') + M('tv', 'TV size'),
      `function go() { const ins = v('d') * 12; put('tv', num(ins / 1.5, 0) + ' in'); put('min', num(ins / 2.5, 0) + ' in'); }`));

  A('willitfit', 'home', 'Will It Fit?', 'ruler', '#ea7a24', 'The sofa fits on its side.',
    'Check whether a sofa, fridge or bed will fit through a door: flat, on its side or tilted.',
    'will it fit door sofa couch furniture fridge measure doorway width moving',
    calc('willitfit', 'Will It Fit?', 'Measure the door at its narrowest.',
      f('dw', 'Door width (in)', 32) + f('dh', 'Door height (in)', 80) + f('w', 'Item depth (in)', 36) + f('h', 'Item height (in)', 34),
      R('a', 'Upright') + R('b', 'On its side') + M('r', 'Answer'),
      `function go() { const up = v('w') < v('dw') && v('h') < v('dh'), side = v('h') < v('dw') && v('w') < v('dh'); const diag = Math.sqrt(v('dw') * v('dw') + v('dh') * v('dh'));
  put('a', up ? 'Fits' : 'No'); put('b', side ? 'Fits' : 'No'); put('r', up || side ? 'It fits' : Math.min(v('w'), v('h')) < v('dw') ? 'Maybe, if tilted' : 'Won’t fit'); }`));

  A('paintfinish', 'home', 'Paint Finishes', 'palette', '#6550e8', 'Bathrooms: satin or semi-gloss.',
    'Which paint finish to use in each room: flat, eggshell, satin, semi-gloss or gloss.',
    'paint finish sheen flat matte eggshell satin semi gloss which room',
    ref({ title: 'Paint Finishes', sub: 'Shinier is easier to clean, but shows flaws.', sections: [
      ['Finishes', [['Flat / matte', 'Ceilings, low-traffic rooms'], ['Eggshell', 'Living rooms, bedrooms'], ['Satin', 'Kitchens, kids’ rooms, hallways'], ['Semi-gloss', 'Bathrooms, trim, doors'], ['Gloss', 'Cabinets, railings']]]] }));

  A('addresschange', 'home', 'Address Change', 'mail', '#2f6fe4', 'Bank done, DMV next.',
    'Everyone to tell when you move: post office, bank, DMV, work, subscriptions.',
    'address change moving update post office dmv bank list who to tell',
    checklist({ key: 'addresschange', title: 'Address Change', sub: 'Who to tell when you move.', sections: [
      ['First', ['Post office forwarding', 'Driver’s licence / DMV', 'Voter registration', 'Employer and payroll']],
      ['Money', ['Bank', 'Credit cards', 'Insurance', 'Tax office']],
      ['Everything else', ['Doctor and dentist', 'Subscriptions', 'Online shops', 'Schools', 'Friends and family']]] }));

  A('househunt', 'home', 'House Hunting', 'house', '#3f7d3a', '12 Oak St: great kitchen, tiny yard.',
    'Homes you’ve seen, with the price, your rating and what you liked, so they don’t blur together.',
    'house hunting homes viewed open house notes rating price compare buying',
    records({ key: 'househunt', title: 'House Hunting', fields: [['n', 'Address'], ['p', 'Price', 'money'], ['r', 'Stars (1-5)', 'stars'], ['note', 'Notes']], sort: { k: 'r', desc: true }, right: 'p', count: '# homes seen', empty: 'Add a home.',
      seed: [{ n: '12 Oak St', p: 425000, r: 4, note: 'Great kitchen, tiny yard' }, { n: '88 Elm Ave', p: 399000, r: 3, note: 'Busy road' }] }));

  A('aptviewing', 'home', 'Apartment Viewing', 'key', '#0e7490', 'Check the water pressure.',
    'What to check and ask when you view an apartment.',
    'apartment viewing checklist rental tour questions landlord what to check',
    checklist({ key: 'aptviewing', title: 'Apartment Viewing', sub: 'Use it for each place.', sections: [
      ['Check', ['Water pressure and hot water', 'Phone signal', 'Outlets in each room', 'Windows open and lock', 'Signs of mould or pests', 'Noise from neighbours or street']],
      ['Ask', ['What utilities are included?', 'Pets allowed?', 'Parking?', 'Laundry?', 'Lease length and deposit?']]] }));

  A('lease', 'home', 'Lease Details', 'file-text', '#7c5a3a', 'Lease ends in 4 months.',
    'The key facts of your lease: rent, deposit, end date, notice period and landlord contact.',
    'lease details rental agreement rent deposit end date notice landlord',
    records({ key: 'lease', title: 'Lease Details', fields: [['n', 'What'], ['v', 'Detail']], count: '# details', empty: 'Add a detail.',
      seed: [{ n: 'Monthly rent', v: '$1,650, due the 1st' }, { n: 'Lease ends', v: 'June 30' }, { n: 'Notice to leave', v: '60 days' }, { n: 'Deposit', v: '$1,650' }, { n: 'Landlord', v: 'Pat, 555-0142' }] }));

  A('landlord', 'home', 'Repair Requests', 'wrench', '#d93f4c', 'Leaky tap, asked 9 days ago.',
    'Repairs you’ve asked the landlord for, and when, so you can follow up.',
    'landlord repair requests maintenance rental apartment follow up tenant',
    records({ key: 'landlordreq', title: 'Repair Requests', fields: [['n', 'Problem'], ['d', 'Asked on', 'date']], sort: { k: 'd' }, toggle: { k: 'done', on: 'Fixed', note: 'Fixed' }, count: '# requests, % fixed', empty: 'Add a request.',
      seed: [{ n: 'Leaky kitchen tap', d: D(-9) }, { n: 'Bedroom window sticks', d: D(-21) }] }));

  A('energysave', 'home', 'Energy Saving', 'zap', '#3f7d3a', 'Lower the water heater to 120°F.',
    'Easy ways to lower your energy bill. Tick them off as you do them.',
    'energy saving tips lower electric bill heating cooling home efficiency',
    checklist({ key: 'energysave', title: 'Energy Saving', sub: 'Each one saves a little.', sections: [
      ['Free', ['Water heater to 120°F', 'Wash clothes in cold', 'Thermostat 2° lower in winter', 'Unplug unused chargers', 'Close blinds on hot days']],
      ['Cheap', ['LED bulbs everywhere', 'Weatherstrip doors', 'Smart power strip for the TV', 'Low-flow shower head']]] }));

  A('quicktidy', 'home', 'Quick Tidy', 'sparkles', '#0f8a7e', 'Clear the coffee table.',
    'Ten-minute tidy jobs. Tap for one when you have a spare moment.',
    'quick tidy 10 minute cleaning jobs random small chores declutter',
    picker({ key: 'quicktidy', title: 'Quick Tidy', sub: 'Ten minutes or less.', button: 'Give me a job', placeholder: 'Add a job', items: ['Clear the coffee table', 'Wipe the bathroom sink', 'Empty the dishwasher', 'Sort the mail', 'Put shoes away', 'Wipe the microwave', 'Clear the kitchen counter', 'Take out recycling', 'Fold one load', 'Make the beds'] }));

  A('storageunit', 'home', 'Storage Unit', 'package', '#23201b', 'Christmas boxes: back left.',
    'What’s in the storage unit or attic, and where, so you don’t open every box.',
    'storage unit attic basement boxes what is where inventory',
    records({ key: 'storageunit', title: 'Storage Unit', fields: [['n', 'What'], ['w', 'Where, e.g. Back left']], group: 'w', count: '# things stored', empty: 'Add something.',
      seed: [{ n: 'Christmas decorations', w: 'Back left' }, { n: 'Camping gear', w: 'Front right' }, { n: 'Baby clothes', w: 'Back left' }] }));

  A('cleaningsafety', 'home', 'Cleaning Safety', 'lock', '#d93f4c', 'Never mix bleach and ammonia.',
    'Cleaning products you must never mix, and how to stay safe while cleaning.',
    'cleaning safety never mix bleach ammonia vinegar chemicals toxic fumes',
    ref({ title: 'Cleaning Safety', sub: 'Never mix these.', note: 'If you feel ill from fumes, get fresh air and call Poison Control (US: 1-800-222-1222).', sections: [
      ['Never mix', [['Bleach + ammonia', 'Toxic gas'], ['Bleach + vinegar', 'Chlorine gas'], ['Bleach + rubbing alcohol', 'Toxic fumes'], ['Different drain cleaners', 'Can explode']]],
      ['Always', [['Open a window', 'Air it out'], ['Wear gloves', 'For strong cleaners'], ['Store up high', 'Away from kids and pets']]]] }));

  A('naturalcleaners', 'home', 'Natural Cleaners', 'leaf', '#3f7d3a', 'Vinegar and water for windows.',
    'Cheap home cleaners from vinegar, baking soda and lemon.',
    'natural cleaners vinegar baking soda lemon homemade cleaning recipes cheap',
    ref({ title: 'Natural Cleaners', sub: 'Cheap and simple.', note: 'Don’t use vinegar on stone counters.', sections: [
      ['Mixes', [['Glass', '1 part vinegar, 1 part water'], ['All-purpose', 'Vinegar, water, a drop of dish soap'], ['Scrub', 'Baking soda paste'], ['Drains', '½ cup baking soda, 1 cup vinegar, then hot water'], ['Microwave', 'Bowl of water and lemon, 3 minutes'], ['Cutting boards', 'Coarse salt and half a lemon']]]] }));

  A('smellfixes', 'home', 'Smell Fixes', 'sparkles', '#c2417a', 'Baking soda in the fridge.',
    'How to get rid of common smells around the house.',
    'smell fixes odor removal fridge smell carpet shoes garbage disposal',
    ref({ title: 'Smell Fixes', sub: 'Find the source first.', sections: [
      ['Fixes', [['Fridge', 'Open box of baking soda'], ['Garbage disposal', 'Ice cubes and lemon peel'], ['Carpet', 'Sprinkle baking soda, wait, vacuum'], ['Shoes', 'Baking soda overnight'], ['Washing machine', 'Hot cycle with vinegar, leave door open'], ['Trash can', 'Wash, dry, baking soda in the bottom']]]] }));

  return list;
});

/* ---------- Cooking and food ---------- */

add(46, (doc) => {
  const { list, L, G, C, P, K } = kit(doc, 'home');

  P('saladideas', 'Salad Ideas', 'salad', Z.g, 'Greek salad with chickpeas?', 'Salads that make a whole meal. Tap for one, and add your own.',
    'Tonight’s salad.', 'Pick a salad', ['Greek salad with chickpeas', 'Chicken Caesar', 'Taco salad', 'Cobb salad', 'Pasta salad with pesto', 'Quinoa, feta and roast veg', 'Tuna and white bean', 'Asian slaw with peanuts', 'Caprese with bread', 'Steak and blue cheese'], 'Add a salad');
  P('sandwichideas', 'Sandwich Ideas', 'utensils', Z.o, 'Turkey, apple and cheddar.', 'Sandwiches for lunch when you’re stuck. Tap for one.',
    'Lunch, sorted.', 'Pick a sandwich', ['Turkey, apple and cheddar', 'BLT', 'Grilled cheese and tomato', 'Chicken pesto', 'Egg salad', 'Tuna melt', 'Hummus and veggie wrap', 'Ham and Swiss', 'Caprese panini', 'Peanut butter and banana'], 'Add a sandwich');
  P('easydesserts', 'Easy Desserts', 'cake', Z.p, 'Mug brownie, 90 seconds.', 'Desserts with few ingredients and little fuss.',
    'Something sweet.', 'Pick a dessert', ['Mug brownie', 'Banana bread', 'Fruit crumble', 'Chocolate-dipped strawberries', 'Rice pudding', 'No-bake cheesecake cups', 'Baked apples', 'Ice cream sundaes', 'Cookie bars', 'Yogurt parfaits'], 'Add a dessert');
  P('kiddinners', 'Kid-Friendly Dinners', 'baby', Z.y, 'Homemade chicken nuggets.', 'Dinners most kids will actually eat.',
    'Fewer dinner fights.', 'Pick a dinner', ['Chicken nuggets and peas', 'Mac and cheese with broccoli', 'Tacos, build your own', 'Spaghetti and meatballs', 'Homemade pizza', 'Breakfast for dinner', 'Quesadillas', 'Fried rice', 'Sliders', 'Baked potatoes with toppings'], 'Add a dinner');
  P('meatless', 'Meatless Meals', 'leaf', Z.g, 'Black bean burgers tonight.', 'Vegetarian dinners for a night off from meat.',
    'No meat tonight.', 'Pick a meal', ['Black bean burgers', 'Vegetable curry', 'Mushroom risotto', 'Lentil soup', 'Veggie stir-fry with tofu', 'Eggplant parmesan', 'Bean chili', 'Pasta primavera', 'Shakshuka', 'Falafel wraps'], 'Add a meal');
  P('soupideas', 'Soup Ideas', 'utensils', Z.am, 'Chicken noodle soup.', 'Soups for cold nights. Tap for one, and add your own.',
    'A pot of soup.', 'Pick a soup', ['Chicken noodle', 'Tomato with grilled cheese', 'Minestrone', 'Potato leek', 'Split pea', 'Beef and barley', 'Butternut squash', 'Chicken tortilla', 'French onion', 'White bean and kale'], 'Add a soup');

  G('leftovermakeovers', 'Leftover Makeovers', 'repeat', Z.te, 'Roast chicken? Make tacos.', 'What to turn last night’s dinner into.',
    'Second-night ideas.', [['Meat', [['Roast chicken', 'Tacos, soup, chicken salad, fried rice'], ['Steak', 'Steak sandwiches, salad, hash'], ['Pulled pork', 'Quesadillas, nachos, baked potatoes'], ['Ham', 'Omelettes, split pea soup, pasta']]],
      ['Sides', [['Rice', 'Fried rice, rice pudding, stuffed peppers'], ['Mashed potatoes', 'Potato cakes, shepherd’s pie topping'], ['Roast veg', 'Frittata, blended soup, pasta'], ['Pasta', 'Baked pasta, pasta frittata']]],
      ['Bread and more', [['Stale bread', 'French toast, croutons, bread pudding'], ['Chili', 'Chili dogs, baked potatoes, nachos'], ['Ripe bananas', 'Banana bread, smoothies, pancakes']]]]);
  G('knifecuts', 'Knife Cuts', 'scissors', Z.k, 'Dice: even cubes, about 1 cm.', 'What recipes mean by dice, mince, julienne and the rest.',
    'Cut sizes in recipes.', [['Cuts', [['Mince', 'As small as you can, under 3 mm'], ['Fine dice', 'About 3 mm cubes'], ['Small dice', 'About 6 mm cubes'], ['Medium dice', 'About 1 cm cubes'], ['Large dice', 'About 2 cm cubes'], ['Julienne', 'Matchsticks, 3 mm by 5 cm'], ['Chiffonade', 'Roll leaves, slice into thin ribbons'], ['Rough chop', 'Uneven pieces, about 2 cm']]],
      ['Tips', [['Claw grip', 'Tuck fingertips under, knuckles guide the blade'], ['Flat side down', 'Cut a flat side first so food can’t roll'], ['Sharp is safer', 'A dull knife slips more']]]]);
  G('cookingterms', 'Cooking Terms', 'book-open', Z.br, 'Braise: brown, then simmer covered.', 'Plain meanings of words recipes use.',
    'What the recipe means.', [['Heat', [['Simmer', 'Small bubbles, just below boiling'], ['Boil', 'Big rolling bubbles'], ['Sauté', 'Cook fast in a little fat, stirring'], ['Sear', 'Brown the outside over high heat'], ['Braise', 'Brown, then cook slowly covered in liquid'], ['Poach', 'Cook gently in barely moving water'], ['Broil', 'Cook under the top heat of the oven']]],
      ['Mixing', [['Fold', 'Gently lift and turn so air stays in'], ['Cream', 'Beat butter and sugar until fluffy'], ['Whisk', 'Beat fast to add air'], ['Knead', 'Push and fold dough to build stretch']]],
      ['Other', [['Deglaze', 'Add liquid to a hot pan and scrape up the brown bits'], ['Reduce', 'Simmer until thicker and stronger'], ['Rest', 'Let meat sit before cutting so juices stay in'], ['Zest', 'The coloured outer peel of citrus'], ['Blanch', 'Boil briefly, then plunge into cold water']]]]);
  G('spicepairings', 'Spice Pairings', 'sprout', Z.o, 'Chicken: paprika, garlic, thyme.', 'Which herbs and spices go with what.',
    'What goes with what.', [['Meat and fish', [['Chicken', 'Paprika, garlic, thyme, rosemary, cumin'], ['Beef', 'Black pepper, garlic, rosemary, chili'], ['Pork', 'Sage, fennel, mustard, apple spice'], ['Fish', 'Dill, lemon, parsley, paprika'], ['Lamb', 'Rosemary, mint, cumin, garlic']]],
      ['Vegetables', [['Potatoes', 'Rosemary, garlic, paprika, chives'], ['Carrots', 'Cumin, ginger, honey, thyme'], ['Tomatoes', 'Basil, oregano, garlic'], ['Squash', 'Cinnamon, nutmeg, sage'], ['Green beans', 'Garlic, lemon, almonds']]],
      ['Sweet', [['Apples', 'Cinnamon, nutmeg, cloves'], ['Chocolate', 'Vanilla, cinnamon, chili, sea salt'], ['Berries', 'Vanilla, lemon zest, mint']]]]);
  G('mealsfreeze', 'Meals That Freeze Well', 'thermometer', Z.t, 'Chili freezes for 3 months.', 'Dinners you can cook ahead and freeze, and how long they keep.',
    'Cook once, eat twice.', [['Freeze well', [['Chili and stews', 'Up to 3 months'], ['Soups (no cream)', 'Up to 3 months'], ['Lasagna', 'Up to 3 months, freeze before baking'], ['Meatballs', 'Up to 3 months'], ['Burritos', 'Up to 2 months, wrapped one by one'], ['Pancakes and waffles', 'Up to 2 months'], ['Cookie dough', 'Up to 3 months, scooped']]],
      ['Don’t freeze well', [['Fried food', 'Goes soggy'], ['Cream sauces', 'Can split'], ['Raw salad greens', 'Go limp'], ['Cooked pasta alone', 'Turns mushy']]]],
    'Cool food before freezing, label it with the date, and thaw in the fridge.');
  G('bakingratios', 'Baking Ratios', 'scale', Z.y, 'Pie crust: 3 flour, 2 fat, 1 water.', 'The ratios behind basic doughs and batters, by weight.',
    'Parts by weight.', [['Doughs', [['Bread', '5 flour : 3 water, plus salt and yeast'], ['Pie crust', '3 flour : 2 fat : 1 water'], ['Pasta', '3 flour : 2 egg'], ['Biscuits', '3 flour : 1 fat : 2 liquid']]],
      ['Batters', [['Pancakes', '2 flour : 2 milk : 1 egg : ½ butter'], ['Pound cake', '1 flour : 1 butter : 1 egg : 1 sugar'], ['Crêpes', '1 flour : 2 milk : 1 egg']]],
      ['Sauces', [['Vinaigrette', '3 oil : 1 vinegar'], ['Roux', '1 flour : 1 butter'], ['Simple syrup', '1 sugar : 1 water']]]]);
  G('quickpickles', 'Quick Pickles', 'droplet', Z.g, '1 cup vinegar, 1 cup water, 1 tbsp salt.', 'Fridge pickles in under an hour, no canning needed.',
    'Fridge pickles.', [['Brine', [['Vinegar', '1 cup (white, cider or rice)'], ['Water', '1 cup'], ['Salt', '1 tablespoon'], ['Sugar', '1 to 2 tablespoons (optional)']]],
      ['Good to pickle', [['Cucumbers', 'Ready in a day'], ['Red onions', 'Ready in 30 minutes'], ['Carrots', 'Ready in a day'], ['Jalapeños', 'Ready in a few hours'], ['Radishes', 'Ready in an hour']]],
      ['Steps', [['1', 'Slice veg and pack into a clean jar'], ['2', 'Add garlic, dill or peppercorns'], ['3', 'Heat brine until salt dissolves, pour over'], ['4', 'Cool, lid, refrigerate. Keeps about a month.']]]]);
  G('butter', 'Butter Measures', 'calculator', Z.y, '1 stick = ½ cup = 113 g.', 'Sticks, cups, tablespoons and grams of butter.',
    'US butter sticks.', [['Butter', [['1 tablespoon', '14 g'], ['¼ stick', '2 tbsp, 28 g'], ['½ stick', '¼ cup, 57 g'], ['1 stick', '½ cup, 8 tbsp, 113 g'], ['2 sticks', '1 cup, 227 g'], ['4 sticks', '2 cups, 1 lb, 454 g']]],
      ['Swaps', [['1 cup butter', '⅞ cup oil (for cakes and muffins)'], ['Salted for unsalted', 'Cut ¼ tsp salt per stick']]]]);
  G('thawing', 'Thawing Times', 'thermometer', Z.t, 'Whole chicken: 1 to 2 days in the fridge.', 'How long frozen food takes to thaw safely.',
    'In the fridge unless noted.', [['Fridge', [['Ground meat, 1 lb', '1 day'], ['Chicken breasts', '1 day'], ['Whole chicken', '1 to 2 days'], ['Roast, 3 to 4 lb', '1 to 2 days'], ['Turkey', '1 day per 4 to 5 lb'], ['Fish fillets', 'Overnight']]],
      ['Cold water (change every 30 min)', [['Fish fillets', '30 to 60 minutes'], ['1 lb meat', 'About 1 hour'], ['Whole chicken', '2 to 3 hours'], ['Turkey', '30 minutes per lb']]]],
    'Never thaw meat on the counter. Food thawed in cold water or the microwave should be cooked right away.');
  G('eggways', 'Ways to Cook Eggs', 'sun', Z.y, 'Jammy eggs: 6½ minutes.', 'Times and tips for boiled, poached, fried and scrambled eggs.',
    'From boiling water, large eggs.', [['Boiled', [['Runny', '6 minutes'], ['Jammy', '6½ to 7 minutes'], ['Medium', '8 minutes'], ['Hard', '10 to 11 minutes'], ['Tip', 'Into ice water right after, for easy peeling']]],
      ['Other ways', [['Poached', '3 minutes in barely simmering water with a splash of vinegar'], ['Fried, over easy', '2 minutes, flip, 30 seconds'], ['Scrambled', 'Low heat, keep stirring, take off while still glossy'], ['Baked', '12 to 15 min at 375°F in a greased muffin tin']]]]);
  G('pressurecooker', 'Pressure Cooker Times', 'gauge', Z.r, 'Chicken breasts: 10 minutes.', 'Cooking times for an electric pressure cooker, at high pressure.',
    'High pressure, then release.', [['Meat', [['Chicken breasts', '10 min, natural release 5'], ['Chicken thighs', '12 min'], ['Pork shoulder, chunks', '45 min, natural release'], ['Beef stew meat', '35 min'], ['Ribs', '25 min']]],
      ['Beans and grains', [['White rice', '4 min, natural release 10'], ['Brown rice', '22 min'], ['Black beans, dry', '30 min'], ['Chickpeas, dry', '40 min'], ['Lentils', '10 min'], ['Steel-cut oats', '10 min']]],
      ['Other', [['Potatoes, whole', '12 min'], ['Eggs', '5 min, then ice bath'], ['Frozen chicken breasts', '15 min']]]]);
  G('ripening', 'Ripening Guide', 'apple', Z.o, 'Avocado on the counter, then the fridge.', 'Which fruit ripens on the counter, and how to speed it up.',
    'Counter first, fridge once ripe.', [['Ripen on the counter', [['Avocados', '2 to 5 days; fridge once soft'], ['Bananas', 'Keep away from other fruit'], ['Peaches and plums', '1 to 3 days'], ['Pears', 'Ripe when soft near the stem'], ['Tomatoes', 'Never in the fridge'], ['Mangoes', 'Ripe when they give a little']]],
      ['Won’t ripen after picking', [['Berries', 'Fridge, wash just before eating'], ['Grapes', 'Fridge'], ['Citrus', 'Counter for a week, fridge longer'], ['Pineapple', 'Gets softer, not sweeter']]],
      ['Speed it up', [['Paper bag', 'Close it in a bag with a banana or apple']]]]);
  G('producestorage', 'Where to Store Produce', 'carrot', Z.g, 'Onions: cool, dark, not with potatoes.', 'Fridge, counter or cupboard, for fruit and vegetables.',
    'Where each one lasts longest.', [['Fridge', [['Leafy greens', 'In a bag with a paper towel'], ['Carrots', 'Tops off, in a bag'], ['Berries', 'Unwashed, in a vented box'], ['Broccoli', 'Loosely wrapped'], ['Herbs', 'Stems in water, like flowers (not basil)']]],
      ['Counter', [['Tomatoes', 'Stem side down'], ['Basil', 'In a glass of water'], ['Bananas', 'Apart from other fruit']]],
      ['Cool, dark cupboard', [['Potatoes', 'Not with onions'], ['Onions', 'Somewhere airy'], ['Garlic', 'Whole heads keep months'], ['Winter squash', 'Up to 2 months']]]]);

  C('cheeseboard', 'Cheese Board', 'layout-grid', Z.y, '3 cheeses, crackers, fruit, nuts.', 'What to put on a cheese board for guests.',
    'Plan for about 3 oz of cheese a person.', [['Cheese', ['A soft cheese (brie)', 'A hard cheese (aged cheddar)', 'A blue or goat cheese']], ['With it', ['Crackers and sliced baguette', 'Cured meat', 'Grapes or apple slices', 'Dried fruit', 'Nuts', 'Honey or jam', 'Olives or pickles']], ['Set up', ['Take cheese out 30 minutes early', 'A knife for each cheese', 'Small labels']]]);
  C('homebar', 'Home Bar', 'droplet', Z.i, '6 bottles make most drinks.', 'The basics for a home bar, ticked off as you stock it.',
    'The core bottles and tools.', [['Spirits', ['Vodka', 'Gin', 'White rum', 'Bourbon or whiskey', 'Tequila']], ['Mixers', ['Club soda', 'Tonic', 'Ginger beer', 'Cola', 'Fresh limes and lemons', 'Simple syrup', 'Bitters']], ['Tools', ['Shaker', 'Jigger', 'Strainer', 'Bar spoon', 'Ice trays']]]);

  L('usualorders', 'Usual Orders', 'utensils', Z.r, 'Thai place: pad see ew, extra spicy.', 'What everyone gets from the places you order from, so ordering is quick.',
    [['p', 'Place'], ['w', 'Who'], ['o', 'Usual order', 'text']], { group: 'p', sort: { k: 'p' }, count: '# orders saved', seed: [{ p: 'Thai Garden', w: 'Me', o: 'Pad see ew, spicy' }, { p: 'Thai Garden', w: 'Sam', o: 'Green curry' }, { p: 'Pizza place', w: 'Kids', o: 'Large cheese' }] });
  L('coffeeorders', 'Coffee Orders', 'coffee', Z.br, 'Jo: oat latte, no sugar.', 'How everyone takes their coffee or tea, for coffee runs and guests.',
    [['n', 'Person'], ['o', 'How they take it']], { sort: { k: 'n' }, count: '# people', seed: [{ n: 'Jo', o: 'Oat latte, no sugar' }, { n: 'Dad', o: 'Black, large' }] });
  L('smokinglog', 'Smoking Log', 'flame', Z.am, 'Brisket, 12 lb, 14 hours.', 'Each smoke or slow cook: the meat, weight, wood, time and how it turned out.',
    [['m', 'Meat'], ['d', 'Date', 'date'], ['w', 'Weight', 'number', ' lb'], ['h', 'Hours', 'number', ' h'], ['r', 'How it was', 'stars']], { sort: { k: 'd', desc: true }, right: 'r', count: '# cooks', seed: [{ m: 'Brisket', d: D(-20), w: 12, h: 14, r: 4 }, { m: 'Pork butt', d: D(-45), w: 8, h: 10, r: 5 }] });
  L('breadlog', 'Bread Baking Log', 'cake', Z.y, 'Sourdough, 75% water: great crumb.', 'Each loaf you bake, what you changed and how it came out.',
    [['b', 'Bread'], ['d', 'Date', 'date'], ['n', 'What I changed'], ['r', 'Result', 'stars']], { sort: { k: 'd', desc: true }, right: 'r', count: '# loaves', seed: [{ b: 'Sourdough', d: D(-3), n: '75% water', r: 4 }] });
  L('homebrew', 'Home Brew Log', 'droplet', Z.am, 'IPA bottled on Saturday.', 'Brews and batches, with brew day, bottling day and notes.',
    [['n', 'Batch'], ['d', 'Brewed', 'date'], ['b', 'Bottle on', 'date'], ['note', 'Notes']], { sort: { k: 'd', desc: true }, dueIn: 'b', toggle: { k: 'done', on: 'Bottled', note: 'Bottled' }, seed: [{ n: 'Pale ale', d: D(-10), b: D(4), note: 'OG 1.052' }] });
  L('ferments', 'Ferments', 'sprout', Z.te, 'Kimchi ready on Friday.', 'Kombucha, kimchi, sauerkraut and more: when you started and when to check.',
    [['n', 'What'], ['d', 'Started', 'date'], ['c', 'Check on', 'date']], { sort: { k: 'c' }, dueIn: 'c', toggle: { k: 'done', on: 'Done', note: 'Finished' }, seed: [{ n: 'Kimchi', d: D(-3), c: D(2) }, { n: 'Kombucha', d: D(-6), c: D(1) }] });
  L('winecellar', 'Wine Rack', 'droplet', Z.r, '14 bottles, 3 ready to drink.', 'Bottles you have at home, where they are and when to open them.',
    [['n', 'Wine'], ['y', 'Year', 'number'], ['q', 'Bottles', 'number'], ['w', 'Drink by', 'number']], { sort: { k: 'w' }, right: 'q', total: { k: 'q', label: '# wines, $ bottles' }, seed: [{ n: 'Rioja Reserva', y: 2018, q: 2, w: 2028 }, { n: 'Sauvignon Blanc', y: 2023, q: 4, w: 2026 }] });
  L('partymenu', 'Party Menu', 'party-popper', Z.p, 'Dips done, mains Saturday.', 'Every dish for a party, who’s making it and whether it’s ready.',
    [['n', 'Dish'], ['w', 'Who’s making it'], ['c', 'Course']], { group: 'c', toggle: { k: 'done', on: 'Ready', note: 'Ready' }, count: '# dishes, % ready', seed: [{ n: 'Spinach dip', w: 'Me', c: 'Starters' }, { n: 'Lasagna', w: 'Me', c: 'Mains' }, { n: 'Salad', w: 'Ana', c: 'Mains' }, { n: 'Brownies', w: 'Sam', c: 'Dessert' }] });
  L('holidaybaking', 'Holiday Baking', 'gift', Z.r, '6 kinds of cookies, 2 to go.', 'What to bake for the holidays and who it’s for.',
    [['n', 'What to bake'], ['w', 'For'], ['b', 'Bake on', 'date']], { sort: { k: 'b' }, dueIn: 'b', toggle: { k: 'done', on: 'Baked', note: 'Baked' }, count: '# bakes, % done', seed: [{ n: 'Gingerbread', w: 'Neighbours', b: D(3) }, { n: 'Shortbread', w: 'Teachers', b: D(5) }] });
  L('foodwaste', 'Food Waste Log', 'leaf', Z.g, '$18 thrown out this month.', 'What you threw away and why, so you buy less next time.',
    [['n', 'Food'], ['d', 'Date', 'date'], ['a', 'Cost', 'money'], ['w', 'Why']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# things, $ wasted' }, seed: [{ n: 'Spinach', d: D(-2), a: 4, w: 'Went slimy' }, { n: 'Half a loaf', d: D(-6), a: 3, w: 'Mouldy' }] });
  L('usebydates', 'Use-By Dates', 'calendar', Z.o, 'Yogurt by Thursday.', 'Things in the fridge and cupboard, sorted by when they need using.',
    [['n', 'Food'], ['d', 'Use by', 'date']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Used', note: 'Used' }, seed: [{ n: 'Yogurt', d: D(3) }, { n: 'Chicken thighs', d: D(1) }, { n: 'Cream', d: D(6) }] });

  K('recipecost', 'Recipe Cost', 'coins', Z.g, '$2.40 a serving.', 'What a recipe costs to make, in total and per serving.',
    'Add up what the ingredients cost.', f('a', 'Ingredients ($)', 18) + f('s', 'Servings', 6) + f('x', 'Extra (spices, oil) ($)', 1.5, undefined, true),
    R('t', 'Total') + M('p', 'Per serving'), `function go() { const t = v('a') + v('x'); put('t', $$(t)); put('p', v('s') ? $$(t / v('s')) : '–'); }`);
  K('drinksparty', 'Drinks for a Party', 'party-popper', Z.i, '60 drinks, 20 lb of ice.', 'How many drinks and how much ice for a party, by guests and hours.',
    'About 2 drinks the first hour, 1 each hour after.', f('g', 'Guests', 20) + f('h', 'Hours', 3) + f('w', 'Share drinking wine (%)', 50, undefined, true),
    R('d', 'Drinks in all') + R('b', 'Bottles of wine') + R('c', 'Other drinks (cans)') + M('i', 'Ice'),
    `function go() { const d = Math.ceil(v('g') * (2 + Math.max(0, v('h') - 1))); const w = d * v('w') / 100; put('d', d); put('b', Math.ceil(w / 5)); put('c', Math.ceil(d - w)); put('i', Math.ceil(v('g') * 1) + ' lb'); }`);

  return list;
});

/* ---------- Cleaning, clothes, papers and emergencies ---------- */

add(46, (doc) => {
  const { list, L, N, G, C } = kit(doc, 'home');

  C('bathroomclean', 'Bathroom Deep Clean', 'droplets', Z.te, '9 jobs, top to bottom.', 'Every job for a properly clean bathroom, in the right order.',
    'Work top to bottom, dry to wet.', [['First', ['Clear the counters', 'Spray the shower and tub, let it sit', 'Toilet cleaner in the bowl']], ['Clean', ['Mirror and fixtures', 'Counter and sink', 'Shower and tub', 'Toilet, outside then inside', 'Wipe the light switch and handles']], ['Finish', ['Empty the bin', 'Fresh towels', 'Sweep and mop the floor']]]);
  C('kitchenclean', 'Kitchen Deep Clean', 'utensils', Z.o, 'Fridge, oven, cupboards.', 'A deep clean of the kitchen, a little at a time or all at once.',
    'The jobs the daily wipe misses.', [['Appliances', ['Clean out the fridge', 'Oven and racks', 'Microwave (steam a bowl of water and lemon)', 'Dishwasher filter', 'Kettle descale']], ['Surfaces', ['Cupboard fronts and handles', 'Backsplash', 'Range hood filter', 'Top of the fridge and cupboards']], ['Finish', ['Sink and drain', 'Bin, inside and out', 'Floor, including under things']]]);
  C('springclean', 'Spring Cleaning', 'sun', Z.y, 'Windows, curtains, mattresses.', 'The once-a-year jobs, room by room.',
    'Once a year, all through the house.', [['Everywhere', ['Wash windows inside and out', 'Wash curtains or blinds', 'Dust ceiling fans and light fittings', 'Wipe skirting boards', 'Wash walls and doors where marked']], ['Bedrooms', ['Flip or rotate mattresses', 'Wash pillows and duvets', 'Clear out under the beds']], ['Living areas', ['Vacuum the sofa, under cushions', 'Move furniture and clean underneath', 'Shampoo rugs']], ['Outside', ['Sweep the porch', 'Clean outdoor furniture', 'Wash bins']]]);
  C('moveoutclean', 'Move-Out Cleaning', 'house', Z.b, 'Get the deposit back.', 'What landlords check when you move out.',
    'Take photos when you’re done.', [['Kitchen', ['Oven and stovetop', 'Inside the fridge and freezer', 'Inside all cupboards', 'Sink and taps']], ['Bathroom', ['Toilet, shower, tub', 'Grout and caulk', 'Mirror and cabinet']], ['Every room', ['Fill nail holes', 'Wipe walls, switches and doors', 'Inside closets', 'Windows and sills', 'Floors and carpets']], ['Last', ['Remove all rubbish', 'Return every key', 'Photos of each room', 'Note meter readings']]]);
  C('declutter30', '30-Day Declutter', 'package', Z.g, 'Day 12: the junk drawer.', 'One small decluttering job a day for a month.',
    'One a day. Fifteen minutes is enough.', [['Week 1', ['Junk drawer', 'Under the kitchen sink', 'Bathroom cabinet', 'Spice rack', 'Fridge door', 'Coat closet', 'Shoes']], ['Week 2', ['Sock drawer', 'T-shirts', 'Bedside table', 'Handbags and backpacks', 'Linen closet', 'Towels', 'Makeup and toiletries']], ['Week 3', ['Books', 'DVDs and games', 'Cables and chargers', 'Paperwork pile', 'Kids’ toys', 'Craft supplies', 'Mugs and water bottles']], ['Week 4', ['Food containers', 'Pantry', 'Car', 'Garage shelf', 'Phone photos', 'Email inbox', 'Drop off the donations']]]);
  C('digitalcleanup', 'Digital Clean-Up', 'image', Z.v, 'Back up photos, clear the inbox.', 'Tidy your phone, photos, email and accounts.',
    'A few hours, once or twice a year.', [['Phone', ['Delete apps you don’t use', 'Back up photos', 'Delete duplicate and blurry photos', 'Update the operating system']], ['Email', ['Unsubscribe from newsletters', 'Archive old mail', 'Set up filters']], ['Accounts', ['Close accounts you don’t use', 'Cancel unused subscriptions', 'Check who has access to shared files']], ['Computer', ['Empty downloads folder', 'Clear the desktop', 'Back up files']]]);
  C('passwordcheck', 'Password Check-Up', 'lock', Z.k, 'Turn on two-step sign-in.', 'Steps to make your accounts safer. Nothing here stores a password.',
    'Tick off each one. No passwords are saved here.', [['Most important accounts', ['Email: strong, unique password', 'Email: two-step sign-in on', 'Bank: two-step sign-in on', 'Phone carrier: account PIN set', 'Apple or Google account: recovery set up']], ['Everything else', ['Use a password manager', 'Change any reused passwords', 'Check for breaches (haveibeenpwned.com)', 'Remove old devices from accounts']]]);
  C('leavingtrip', 'Leaving the House for a Trip', 'plane', Z.b, 'Bins out, thermostat down.', 'What to do before you leave home for a few days or more.',
    'The night before and the morning you go.', [['Before', ['Pause mail and deliveries', 'Ask a neighbour to watch the house', 'Empty the fridge of things that spoil', 'Water the plants', 'Arrange pet care']], ['Leaving', ['Thermostat down (or up in summer)', 'Unplug small appliances', 'Take the bins out', 'Run the dishwasher, empty it', 'Lights on a timer', 'Lock windows and doors', 'Check the stove is off']]]);
  C('closeup', 'Closing Up for Winter', 'thermometer', Z.t, 'Drain the pipes at the cabin.', 'Closing a cabin, cottage or summer place for the cold months.',
    'Before the first hard freeze.', [['Water', ['Shut off the water main', 'Drain pipes and water heater', 'Antifreeze in drains and toilet', 'Disconnect outdoor hoses']], ['Inside', ['Empty the fridge, prop it open', 'Remove food that attracts pests', 'Strip beds, store bedding sealed', 'Set traps']], ['Outside', ['Store outdoor furniture', 'Clean gutters', 'Cover the grill', 'Lock the shed']]]);
  C('newhome', 'First Week in a New Home', 'key', Z.g, 'Change the locks first.', 'Jobs for your first week after moving in.',
    'Safety first, then comfort.', [['Safety', ['Change or rekey the locks', 'Test smoke and CO alarms', 'Find the water shut-off and breaker panel', 'Check the fire extinguisher']], ['Set up', ['Set up internet', 'Update your address everywhere', 'Register to vote at the new address', 'Find the nearest urgent care']], ['Settle in', ['Unpack the kitchen first', 'Meet the neighbours', 'Learn bin day', 'Deep clean before unpacking everything']]]);
  C('petproof', 'Pet-Proofing', 'paw-print', Z.am, 'Cords tucked, bins lidded.', 'Make the house safe before a new puppy or kitten comes home.',
    'Get down to their eye level and look around.', [['Dangers', ['Tuck away electrical cords', 'Lids on bins', 'Medicines up high', 'Cleaning products in a latched cupboard', 'Check houseplants are pet-safe', 'Chocolate, grapes, onions out of reach']], ['Set up', ['A safe space with a bed', 'Baby gates where needed', 'Toilet lid down', 'Small objects off the floor']]]);
  C('poweroutage', 'Power Outage', 'zap', Z.y, 'Keep the freezer shut.', 'What to do when the power goes out, and after it comes back.',
    'Stay calm and keep the fridge closed.', [['Right away', ['Check if neighbours are out too', 'Report it to the power company', 'Unplug computers and TVs', 'Leave one light switched on']], ['While it’s out', ['Keep fridge and freezer closed', 'Use flashlights, not candles', 'Never run a generator indoors', 'Check on older neighbours']], ['After', ['Throw out food above 40°F for 2+ hours', 'Reset clocks and alarms', 'Restock batteries']]]);
  C('waterleak', 'Water Leak', 'droplet', Z.b, 'Shut off the water first.', 'What to do when a pipe bursts or water comes through the ceiling.',
    'Act fast. Water spreads.', [['Now', ['Turn off the water main', 'Turn off power to wet areas', 'Move valuables out of the way', 'Put down towels and buckets']], ['Next', ['Take photos and video', 'Call a plumber', 'Call your insurer', 'Start drying: fans, dehumidifier, open windows']], ['Within 48 hours', ['Pull up wet rugs', 'Check for mould', 'Keep all receipts']]]);
  C('fallyard', 'Fall Yard Work', 'leaf', Z.am, 'Rake, aerate, clean gutters.', 'Getting the yard ready for winter.',
    'Before the first frost.', [['Lawn', ['Rake or mulch leaves', 'Aerate', 'Overseed bare spots', 'Last mow a bit short', 'Fall fertilizer']], ['Garden', ['Pull spent plants', 'Plant spring bulbs', 'Mulch beds', 'Bring in tender pots']], ['Tools and house', ['Drain and store hoses', 'Clean gutters', 'Empty mower fuel', 'Store patio furniture']]]);
  C('springyard', 'Spring Yard Work', 'sprout', Z.g, 'Prune, edge, first mow.', 'Waking the yard up in spring.',
    'Once the ground dries out.', [['Clean up', ['Rake up winter debris', 'Cut back dead perennials', 'Prune shrubs that bloom in summer']], ['Lawn', ['Sharpen mower blade', 'First mow, high', 'Fill bare patches', 'Weed early']], ['Beds', ['Edge the beds', 'Add compost', 'Fresh mulch', 'Plan what to plant']]]);

  G('cleananything', 'How to Clean Anything', 'sparkles', Z.te, 'Grout: baking soda paste and a brush.', 'Quick ways to clean the tricky things around the house.',
    'Test on a hidden spot first.', [['Kitchen', [['Oven', 'Baking soda paste overnight, wipe, spray vinegar'], ['Microwave', 'Heat a bowl of water and lemon 3 minutes, wipe'], ['Burnt pan', 'Boil water and baking soda, scrape'], ['Stainless steel', 'Wipe with the grain, a drop of oil to finish'], ['Cutting boards', 'Coarse salt and half a lemon']]],
      ['Bathroom', [['Grout', 'Baking soda paste and an old toothbrush'], ['Shower head', 'Bag of vinegar tied on overnight'], ['Glass shower door', 'Vinegar spray, then squeegee'], ['Toilet ring', 'Pumice stone, wet']]],
      ['Around the house', [['Blinds', 'Old sock on your hand, damp'], ['Mattress', 'Baking soda, sit an hour, vacuum'], ['Baseboards', 'Dryer sheet after wiping'], ['Windows', '1 part vinegar to 1 part water, newspaper or microfibre']]]],
    'Never mix bleach with vinegar or ammonia.');
  G('washtemps', 'Wash Temperatures', 'thermometer', Z.b, 'Towels and sheets: hot.', 'Which water temperature to wash what in.',
    'Check the care label first.', [['Hot (130°F / 55°C+)', [['Towels and sheets', 'Kills germs and dust mites'], ['Whites', 'Cotton only'], ['Sick-day laundry', 'Anything a sick person used']]],
      ['Warm (90°F / 32°C)', [['Everyday clothes', 'Cotton, polyester blends'], ['Jeans', 'Inside out'], ['Kids’ clothes', 'Most stains come out']]],
      ['Cold (80°F / 27°C or less)', [['Darks and brights', 'Stops fading'], ['Delicates', 'Wool, silk, lace (gentle cycle)'], ['Blood and protein stains', 'Hot water sets them'], ['Most loads', 'Saves energy; modern detergent works']]]]);
  G('ironing', 'Ironing Temperatures', 'shirt', Z.k, 'Linen: hottest setting, damp.', 'Iron settings by fabric.',
    'Iron the coolest fabrics first.', [['Iron settings', [['Linen', '•••, high, iron while damp'], ['Cotton', '•••, high, with steam'], ['Wool', '••, medium, with a cloth over it'], ['Silk', '•, low, inside out'], ['Polyester', '•, low'], ['Nylon', '•, low'], ['Rayon', '•, low, inside out']]],
      ['Tips', [['Shirts', 'Collar, cuffs, sleeves, back, front'], ['Shiny marks', 'Use a pressing cloth on dark fabric'], ['No iron?', 'Hang in a steamy bathroom']]]]);
  G('shoecare', 'Shoe Care', 'footprints', Z.br, 'Suede: brush, never water.', 'How to clean and look after different shoes.',
    'Shoes last longer with a little care.', [['By material', [['Leather', 'Wipe, condition, polish, use shoe trees'], ['Suede', 'Suede brush and eraser; protect spray'], ['Canvas', 'Brush, then soap and water; air dry'], ['Running shoes', 'Hand wash; never the dryer']]],
      ['Problems', [['Smelly shoes', 'Baking soda overnight'], ['Wet shoes', 'Stuff with newspaper, dry away from heat'], ['Salt stains', '1 part vinegar to 2 parts water']]]]);
  G('paperstokeep', 'Papers to Keep', 'file-text', Z.i, 'Tax returns: 7 years.', 'How long to keep bills, receipts and records, and what to shred.',
    'A rough guide for the US. Check with an accountant for your case.', [['Forever', [['Birth and marriage certificates', 'Safe place'], ['Social Security card', 'Safe place'], ['Wills', 'Safe place, tell someone where'], ['Property deeds', 'Safe place']]],
      ['7 years', [['Tax returns and records', 'Plus receipts that back them up'], ['Records of selling a home or shares', '7 years after selling']]],
      ['1 year', [['Pay stubs', 'Until you check your W-2'], ['Bank statements', 'Unless needed for taxes']]],
      ['Shred soon', [['Receipts', 'Once returns or warranties end'], ['Utility bills', 'After paying, unless for taxes'], ['Credit card offers', 'Right away']]]]);
  G('pruning', 'When to Prune', 'scissors', Z.g, 'Lilacs: right after they bloom.', 'When to cut back common shrubs and trees.',
    'Rule of thumb: spring bloomers after flowering, summer bloomers in late winter.', [['After flowering', [['Lilac', 'Right after blooms fade'], ['Forsythia', 'Right after blooms fade'], ['Azalea', 'Within 3 weeks of flowering'], ['Big-leaf hydrangea', 'Just after flowering, lightly']]],
      ['Late winter', [['Roses', 'When forsythia blooms'], ['Butterfly bush', 'Cut hard, to 12 inches'], ['Panicle hydrangea', 'Late winter'], ['Fruit trees', 'While dormant']]],
      ['Any time', [['Dead or broken branches', 'Cut them out as you see them']]]]);
  G('flowerbulbs', 'Flower Bulbs', 'sprout', Z.p, 'Tulips: plant in fall, 6 inches deep.', 'When and how deep to plant common bulbs.',
    'Plant pointy end up, about 3 times as deep as the bulb is tall.', [['Plant in fall', [['Tulips', '6 to 8 in deep, blooms in spring'], ['Daffodils', '6 in deep, deer leave them alone'], ['Crocus', '3 to 4 in deep'], ['Hyacinth', '6 in deep'], ['Alliums', '6 to 8 in deep']]],
      ['Plant in spring', [['Dahlias', 'After frost, 6 in deep'], ['Gladiolus', '4 to 6 in deep, every 2 weeks'], ['Lilies', '6 to 8 in deep']]]]);
  G('fertilizer', 'Fertilizer Guide', 'leaf', Z.am, '10-10-10: an all-round feed.', 'What the numbers on a fertilizer bag mean and what to use.',
    'N-P-K: nitrogen, phosphorus, potassium.', [['The numbers', [['N (first)', 'Leaves and green growth'], ['P (second)', 'Roots and flowers'], ['K (third)', 'Overall health']]],
      ['What to use', [['Lawn', 'High first number, e.g. 24-0-6'], ['Vegetables', 'Balanced, e.g. 10-10-10'], ['Flowers', 'Higher middle number, e.g. 5-10-5'], ['Houseplants', 'Liquid, half strength, spring and summer']]],
      ['Tips', [['Too much burns', 'Follow the bag; less is safer'], ['Water in', 'Water after granules'], ['Winter', 'Most plants don’t need feeding']]]]);
  G('watering', 'How Much to Water', 'droplets', Z.b, 'Lawns: 1 inch a week.', 'How often and how much to water lawns, gardens and pots.',
    'Water deeply and less often. Early morning is best.', [['Outside', [['Lawn', '1 inch a week, in 1 or 2 waterings'], ['Vegetables', '1 to 2 inches a week'], ['New plants', 'Every day or two for the first 2 weeks'], ['Trees, established', 'Deep soak every 2 weeks in dry spells'], ['Pots', 'Daily in hot weather']]],
      ['Check', [['Finger test', 'Water when the top inch is dry'], ['Tuna can', 'Put one out to measure an inch of sprinkler water']]]]);

  L('mysizes', 'My Sizes', 'shirt', Z.p, 'Jeans 32x30, shoes 10.', 'Your clothing and shoe sizes in different stores, for shopping online.',
    [['n', 'Item'], ['s', 'Size'], ['w', 'Store or brand']], { sort: { k: 'n' }, count: '# sizes', seed: [{ n: 'Jeans', s: '32 x 30', w: 'Levi’s' }, { n: 'Shoes', s: '10', w: 'Nike' }, { n: 'Shirt', s: 'M', w: 'Uniqlo' }] });
  L('jewelry', 'Jewelry Box', 'sparkles', Z.y, '18 pieces, 3 to repair.', 'Your jewelry, where it’s kept and what it’s worth, for insurance too.',
    [['n', 'Piece'], ['w', 'Where it’s kept'], ['a', 'Value', 'money']], { sort: { k: 'n' }, right: 'a', total: { k: 'a', label: '# pieces, $ in all' }, seed: [{ n: 'Grandma’s ring', w: 'Top drawer box', a: 1200 }] });
  L('manuals', 'Product Manuals', 'book-open', Z.t, 'Dishwasher manual saved.', 'Links to manuals for appliances and gadgets, so you can find them fast.',
    [['n', 'Item'], ['u', 'Link or where the paper copy is']], { sort: { k: 'n' }, count: '# manuals', seed: [{ n: 'Dishwasher', u: 'Kitchen drawer' }, { n: 'Furnace', u: 'Taped to the side' }] });
  L('shutoffs', 'Shut-Offs', 'wrench', Z.r, 'Water main: basement, left wall.', 'Where to turn off water, gas and power, written down before you need it.',
    [['n', 'What'], ['w', 'Where it is']], { count: '# shut-offs', seed: [{ n: 'Water main', w: 'Basement, front wall' }, { n: 'Gas', w: 'Outside by the meter' }, { n: 'Breaker panel', w: 'Garage' }] });
  L('breakers', 'Breaker Panel Map', 'zap', Z.y, '12: kitchen outlets.', 'Which breaker controls which room or appliance.',
    [['n', 'Breaker number', 'number'], ['w', 'What it controls']], { sort: { k: 'n' }, count: '# breakers', seed: [{ n: 1, w: 'Kitchen outlets' }, { n: 2, w: 'Fridge' }, { n: 5, w: 'Bedrooms lights' }] });
  L('decorideas', 'Decor Ideas', 'palette', Z.v, 'Sage green for the hallway.', 'Ideas for each room: colours, furniture and things to buy.',
    [['n', 'Idea'], ['r', 'Room'], ['a', 'Cost', 'money']], { group: 'r', right: 'a', toggle: { k: 'done', on: 'Done', note: 'Done' }, seed: [{ n: 'Sage green walls', r: 'Hallway', a: 80 }, { n: 'Floating shelves', r: 'Living room', a: 60 }] });
  L('plantcuttings', 'Plant Cuttings', 'sprout', Z.g, 'Pothos rooting in water.', 'Cuttings and propagations, when you started them and how they’re doing.',
    [['n', 'Plant'], ['d', 'Started', 'date'], ['s', 'Stage, e.g. Roots showing']], { sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Potted', note: 'Potted' }, seed: [{ n: 'Pothos', d: D(-14), s: 'Roots 1 inch' }] });
  L('firewood', 'Firewood', 'flame', Z.am, '1 cord stacked, seasoning.', 'Firewood bought or cut, when, and when it’s dry enough to burn.',
    [['n', 'Batch'], ['d', 'Got it', 'date'], ['a', 'Cost', 'money']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# loads, $ spent' }, seed: [{ n: 'Half cord, oak', d: D(-60), a: 180 }] });

  N('humidity', 'Indoor Humidity', 'droplets', Z.t, '42% in the bedroom.', 'Humidity readings at home. Aim for 30 to 50%.',
    { placeholder: 'Humidity %', unit: '%', goal: 45, note: 'Which room', latest: 'Latest reading' });

  return list;
});

/* ---------- Storms, DIY guides, yard, hosting ---------- */

add(46, (doc) => {
  const { list, L, N, G, C, P, K } = kit(doc, 'home');

  C('earthquake', 'Earthquake Prep', 'house', Z.br, 'Strap the bookcase to the wall.', 'Get your home and family ready for an earthquake.',
    'Drop, cover and hold on.', [['Home', ['Strap tall furniture to walls', 'Secure the water heater', 'Heavy things on low shelves', 'Know how to shut off gas']], ['Supplies', ['Water, 1 gallon per person per day, 3 days', 'Food for 3 days', 'Flashlight and batteries', 'First aid kit', 'Shoes by the bed']], ['Plan', ['Pick a meeting place', 'Out-of-area contact person', 'Practise drop, cover, hold on']]]);
  C('wildfire', 'Wildfire Prep', 'flame', Z.r, 'Clear 5 feet around the house.', 'Protect your home and be ready to leave quickly in fire season.',
    'Leave early if told to.', [['Around the house', ['Clear dead leaves from gutters and roof', 'Nothing that burns within 5 feet of the house', 'Move firewood away from the house', 'Trim branches near the roof']], ['Go bag', ['Masks (N95)', 'Medicines', 'Documents and chargers', 'Water and snacks', 'Pet supplies']], ['Plan', ['Know two ways out', 'Sign up for local alerts', 'Keep the car fuelled']]]);
  C('floodprep', 'Flood Prep', 'waves', Z.b, 'Valuables off the floor.', 'Get ready for heavy rain and flooding.',
    'Never walk or drive through flood water.', [['Before', ['Clear gutters and drains', 'Move valuables upstairs', 'Check the sump pump', 'Photos of belongings for insurance', 'Check if you have flood insurance']], ['When it’s coming', ['Charge phones', 'Fill the car', 'Turn off power if water is rising', 'Move to higher ground if told']], ['After', ['Photos of damage', 'Throw out food that touched flood water', 'Call your insurer']]]);
  C('tornado', 'Tornado Safety', 'cloud-sun', Z.k, 'Basement or an inside room.', 'Know where to go and what to have ready for a tornado.',
    'Lowest floor, inside room, away from windows.', [['Plan', ['Pick your safe room', 'Sign up for weather alerts', 'Know the difference: watch vs warning', 'Practise with the family']], ['Safe room', ['Helmets or pillows', 'Flashlight', 'Weather radio', 'Shoes', 'Water']], ['After', ['Watch for downed lines', 'Check on neighbours', 'Photos of damage']]]);
  C('heatwave', 'Heat Wave Prep', 'sun', Z.o, 'Check on older neighbours.', 'Keep cool and safe when it gets very hot.',
    'Drink water before you’re thirsty.', [['Home', ['Test the air conditioning', 'Close blinds in the day', 'Fans by open windows at night', 'Know a cooling centre nearby']], ['People', ['Check on older relatives and neighbours', 'Never leave kids or pets in a car', 'Plan outdoor work for early morning']], ['Pets', ['Extra water bowls', 'Walk early or late', 'Check pavement with your hand']]]);
  C('mowertune', 'Mower Tune-Up', 'wrench', Z.g, 'New blade, new plug.', 'Spring service for a petrol lawn mower.',
    'Disconnect the spark plug first.', [['Service', ['Change the oil', 'Replace or clean the air filter', 'New spark plug', 'Sharpen or replace the blade', 'Clean under the deck', 'Fresh fuel']], ['Check', ['Tyre pressure or wheels', 'Pull cord', 'Grass bag for holes']]]);
  C('snowblower', 'Snow Blower Prep', 'thermometer', Z.t, 'Fresh fuel and shear pins.', 'Get the snow blower ready before the first storm.',
    'Do it before you need it.', [['Service', ['Fresh fuel with stabilizer', 'Change the oil', 'New spark plug', 'Check belts', 'Spare shear pins on hand']], ['Before snow', ['Start it once', 'Mark the edges of the drive', 'Clear the path of hoses and toys']]]);
  C('poolopen', 'Opening the Pool', 'waves', Z.b, 'Cover off, pump on, shock.', 'Steps to open a pool for summer.',
    'Takes a weekend; swim in a few days.', [['Cover', ['Pump water off the cover', 'Remove, clean and dry the cover']], ['Equipment', ['Reconnect pump and filter', 'Remove winter plugs', 'Top up the water', 'Run the pump']], ['Water', ['Test the water', 'Balance alkalinity and pH', 'Shock it', 'Brush and vacuum', 'Test again before swimming']]]);
  C('poolclose', 'Closing the Pool', 'waves', Z.t, 'Lower the water, blow the lines.', 'Steps to close a pool for winter.',
    'When water stays under 65°F.', [['Water', ['Balance the water', 'Shock it', 'Add winter chemicals', 'Lower the water level']], ['Equipment', ['Blow out the lines', 'Drain pump and filter', 'Winter plugs in', 'Store ladders and toys']], ['Cover', ['Clean the pool', 'Put on the cover', 'Water bags or straps']]]);
  C('afterparty', 'After-Party Clean-Up', 'party-popper', Z.p, 'Bins out, fridge first.', 'Clean up after people come over, in the fastest order.',
    'Fast order, so it’s done in under an hour.', [['First', ['Put food away', 'Collect cups and plates from every room', 'Bag the rubbish and recycling']], ['Then', ['Load the dishwasher', 'Soak pans', 'Wipe tables and counters', 'Spot-clean spills']], ['Last', ['Bins out', 'Quick vacuum', 'Return borrowed dishes']]]);
  C('officesupplies', 'Home Office Supplies', 'briefcase', Z.i, 'Printer ink, sticky notes.', 'Supplies for a home office, ticked off as you stock up.',
    'Restock when you run low.', [['Desk', ['Pens', 'Sticky notes', 'Notebook', 'Stapler and staples', 'Paper clips', 'Scissors', 'Tape']], ['Tech', ['Printer paper', 'Ink or toner', 'Spare charger', 'Batteries', 'USB stick']], ['Comfort', ['Desk lamp', 'Water bottle', 'Headphones']]]);
  C('nursery', 'Nursery Setup', 'baby', Z.p, 'Crib built, monitor on.', 'Getting a baby’s room ready.',
    'Have it done a month before the due date.', [['Furniture', ['Crib with a firm mattress', 'Fitted sheets (3)', 'Changing table or pad', 'Chair for feeding', 'Dresser']], ['Safety', ['Anchor furniture to walls', 'Cords out of reach', 'Nothing soft in the crib', 'Baby monitor', 'Night light']], ['Stock', ['Diapers and wipes', 'Diaper bin', 'Swaddles or sleep sacks', 'Laundry basket']]]);

  G('bulbbrightness', 'Bulb Brightness', 'lightbulb', Z.y, '60 W old bulb = 800 lumens LED.', 'Match old bulb watts to LED lumens, and pick the right colour.',
    'Buy by lumens, not watts.', [['Old bulb → LED', [['40 W', '450 lumens, about 6 W LED'], ['60 W', '800 lumens, about 9 W LED'], ['75 W', '1,100 lumens, about 12 W LED'], ['100 W', '1,600 lumens, about 15 W LED']]],
      ['Colour (Kelvin)', [['2700K', 'Warm white: bedrooms, living rooms'], ['3000K', 'Soft white: kitchens, bathrooms'], ['4000K', 'Cool white: garage, office'], ['5000K+', 'Daylight: workshops, reading']]]]);
  G('extensioncords', 'Extension Cord Guide', 'zap', Z.k, 'Space heater? No cord.', 'Which extension cord to use, and what never to plug into one.',
    'Lower gauge number = thicker cord.', [['Gauge', [['16 gauge', 'Lamps, phone chargers, up to 13 A'], ['14 gauge', 'Power tools, up to 15 A'], ['12 gauge', 'Heavy tools, long runs, up to 20 A']]],
      ['Never plug in', [['Space heaters', 'Wall outlet only'], ['Fridges and freezers', 'Wall outlet only'], ['Microwaves', 'Wall outlet only'], ['Another cord', 'Don’t chain cords']]],
      ['Safety', [['Warm cord', 'Unplug: it’s overloaded'], ['Under rugs', 'Never run cords under rugs'], ['Outside', 'Use cords marked W for outdoor use']]]]);
  G('woodtypes', 'Wood Types', 'hammer', Z.br, 'Pine: cheap, soft, easy to cut.', 'Common woods for projects and what they’re good for.',
    'From the hardware store.', [['Softwoods', [['Pine', 'Cheap, easy to work, dents easily'], ['Cedar', 'Outdoors, resists rot and bugs'], ['Douglas fir', 'Strong, for framing'], ['Pressure-treated', 'Decks and ground contact']]],
      ['Hardwoods', [['Oak', 'Strong, bold grain, furniture and floors'], ['Maple', 'Hard, smooth, cutting boards'], ['Walnut', 'Dark, pricey, fine furniture'], ['Poplar', 'Cheap hardwood, good for painting']]],
      ['Sheet goods', [['Plywood', 'Strong, flat, shelves and cabinets'], ['MDF', 'Smooth, paints well, hates water']]]]);
  G('whichglue', 'Which Glue?', 'droplet', Z.y, 'Wood to wood: wood glue.', 'The right glue for what you’re fixing.',
    'Clean, dry surfaces hold best.', [['By material', [['Wood', 'Wood glue (PVA); clamp 30 min'], ['Ceramic and china', 'Two-part epoxy'], ['Metal', 'Epoxy'], ['Plastic', 'Plastic cement or super glue'], ['Glass', 'UV glue or clear epoxy'], ['Fabric', 'Fabric glue'], ['Paper and card', 'Glue stick or white glue'], ['Shoes and rubber', 'Shoe goo or contact cement']]],
      ['Fast fixes', [['Super glue', 'Small hard things, seconds to set'], ['Hot glue', 'Crafts; weak in heat'], ['Construction adhesive', 'Heavy things, wood to wall']]]]);
  G('whichtape', 'Which Tape?', 'package', Z.o, 'Painting edges: painter’s tape.', 'Duct, painter’s, electrical and more, and when to use each.',
    'Tape for every job.', [['Tapes', [['Painter’s tape', 'Clean edges, peels off walls'], ['Duct tape', 'Strong, temporary fixes, not for ducts'], ['Electrical tape', 'Wrapping wires, stretches'], ['Packing tape', 'Sealing boxes'], ['Masking tape', 'Labels, light holding'], ['Double-sided tape', 'Rugs, light pictures'], ['Foil tape', 'Sealing ducts and vents'], ['Gaffer tape', 'Cords on floors, no sticky mess']]]]);
  G('caulk', 'Caulk and Sealant', 'droplets', Z.te, 'Bathtub: 100% silicone.', 'Which caulk or sealant to use where.',
    'Remove old caulk first. Tape both sides for a neat line.', [['Where', [['Tub and shower', '100% silicone, mould-resistant'], ['Kitchen sink', 'Silicone'], ['Trim and baseboards', 'Paintable acrylic latex'], ['Windows outside', 'Polyurethane or exterior silicone'], ['Concrete cracks', 'Concrete caulk'], ['Gaps around pipes', 'Expanding foam']]]]);
  G('handsewing', 'Hand Sewing Stitches', 'scissors', Z.p, 'Sew on a button in 5 minutes.', 'Basic stitches for buttons, hems and small tears.',
    'A needle, thread and 10 minutes.', [['Stitches', [['Running stitch', 'In and out in a line. Quick seams.'], ['Backstitch', 'Strong seam: each stitch starts behind the last'], ['Slip stitch', 'Invisible hems and closing gaps'], ['Whipstitch', 'Over the edge, for felt and edges']]],
      ['Button', [['1', 'Double the thread, knot the end'], ['2', 'Sew through the holes 6 times, over a pin for slack'], ['3', 'Wind thread around the stitches under the button'], ['4', 'Knot on the back']]]]);
  G('lowlight', 'Low-Light Plants', 'leaf', Z.g, 'Snake plant: thrives on neglect.', 'Houseplants that cope with dim rooms.',
    'For rooms with no direct sun.', [['Easy', [['Snake plant', 'Water every 2 to 3 weeks'], ['ZZ plant', 'Water monthly'], ['Pothos', 'Trails nicely, droops when thirsty'], ['Cast iron plant', 'Almost unkillable'], ['Peace lily', 'Flowers in low light, droops when dry']]],
      ['Pet-safe', [['Parlour palm', 'Slow growing'], ['Spider plant', 'Easy, makes babies'], ['Boston fern', 'Likes humidity']]]]);
  G('deerresistant', 'Deer-Resistant Plants', 'leaf', Z.br, 'Daffodils: deer leave them.', 'Plants deer usually leave alone. No plant is fully deer-proof.',
    'Deer will eat almost anything when hungry.', [['Flowers', [['Daffodils', 'Spring bulbs'], ['Lavender', 'Sun, dry soil'], ['Salvia', 'Long blooming'], ['Peonies', 'Big spring flowers'], ['Catmint', 'Tough, blue flowers']]],
      ['Shrubs', [['Boxwood', 'Evergreen'], ['Barberry', 'Prickly'], ['Spirea', 'Easy flowering shrub']]], ['Herbs', [['Rosemary', 'Strong scent'], ['Sage', 'Strong scent'], ['Mint', 'Spreads fast']]]]);
  G('shadeplants', 'Shade Plants', 'sprout', Z.te, 'Hostas for the north side.', 'Plants for shady yards and beds.',
    'Under trees or on the north side.', [['Perennials', [['Hosta', 'Big leaves, many colours'], ['Astilbe', 'Feathery flowers, moist soil'], ['Coral bells', 'Colourful leaves'], ['Ferns', 'Easy, spreads'], ['Bleeding heart', 'Spring flowers']]],
      ['Annuals', [['Impatiens', 'Bright colour all summer'], ['Begonias', 'Pots and borders'], ['Coleus', 'Grown for leaves']]]]);
  G('pollinators', 'Pollinator Plants', 'sun', Z.y, 'Coneflowers feed bees all summer.', 'Flowers that feed bees, butterflies and hummingbirds.',
    'Plant in groups and skip pesticides.', [['Bees', [['Lavender', 'Summer'], ['Coneflower', 'Summer to fall'], ['Sunflowers', 'Late summer'], ['Bee balm', 'Summer']]],
      ['Butterflies', [['Milkweed', 'Monarch caterpillars need it'], ['Zinnias', 'Easy from seed'], ['Black-eyed Susan', 'Summer to fall'], ['Aster', 'Fall food']]],
      ['Hummingbirds', [['Salvia', 'Red and purple'], ['Honeysuckle (native)', 'Climbing vine'], ['Cardinal flower', 'Bright red']]]]);

  L('furnituresizes', 'Furniture Sizes', 'ruler', Z.br, 'Sofa: 84 x 36 x 32 in.', 'Measurements of your furniture, for moving and new rooms.',
    [['n', 'Piece'], ['w', 'Width', 'number', ' in'], ['d', 'Depth', 'number', ' in'], ['h', 'Height', 'number', ' in']], { sort: { k: 'n' }, count: '# pieces', seed: [{ n: 'Sofa', w: 84, d: 36, h: 32 }, { n: 'Bed (queen frame)', w: 64, d: 86, h: 40 }] });
  L('windowsizes', 'Window Measurements', 'layout-grid', Z.t, 'Bedroom: 35 x 60 in.', 'Window sizes for each room, for blinds and curtains.',
    [['n', 'Window'], ['w', 'Width', 'number', ' in'], ['h', 'Height', 'number', ' in'], ['m', 'Inside or outside mount']], { sort: { k: 'n' }, count: '# windows', seed: [{ n: 'Bedroom', w: 35, h: 60, m: 'Inside' }] });
  L('hottub', 'Hot Tub Log', 'thermometer', Z.b, 'pH 7.4, chlorine 3.', 'Water tests, chemicals added and filter cleans.',
    [['d', 'Date', 'date'], ['p', 'pH', 'number'], ['c', 'Chlorine or bromine', 'number'], ['n', 'Added or done']], { sort: { k: 'd', desc: true }, count: '# tests', seed: [{ d: D(-2), p: 7.4, c: 3, n: 'Cleaned filter' }] });
  L('seedpackets', 'Seed Packets', 'sprout', Z.g, '24 packets, 6 to sow in March.', 'Seeds you have, how old they are and when to sow.',
    [['n', 'Seed'], ['y', 'Packed for year', 'number'], ['s', 'Sow when']], { sort: { k: 'n' }, count: '# packets', toggle: { k: 'done', on: 'Sown', note: 'Sown' }, seed: [{ n: 'Tomato, Cherry', y: 2026, s: 'Indoors, March' }, { n: 'Basil', y: 2025, s: 'After frost' }] });
  L('seating', 'Seating Chart', 'users', Z.p, 'Table 2: the cousins.', 'Who sits where at a dinner, party or wedding.',
    [['n', 'Guest'], ['t', 'Table']], { group: 't', sort: { k: 't' }, count: '# guests seated', seed: [{ n: 'Grandma', t: 'Table 1' }, { n: 'Uncle Joe', t: 'Table 1' }, { n: 'Mia', t: 'Kids’ table' }] });

  N('homevalue', 'Home Value', 'house', Z.g, 'Estimate $412,000.', 'Track estimates of what your home is worth over time.',
    { placeholder: 'Estimate ($)', unit: '', note: 'Source', latest: 'Latest estimate', days: 365 });

  P('chorepicker', 'Chore Picker', 'list-checks', Z.te, 'Today: wipe the fridge.', 'Can’t decide which chore to do? Let it pick a 15-minute one.',
    'One small job, right now.', 'Pick a chore', ['Wipe the fridge shelves', 'Clean the microwave', 'Dust the living room', 'Wash the bathroom mirror', 'Sort the mail pile', 'Vacuum the stairs', 'Wipe light switches', 'Empty the car of rubbish', 'Clean the shower head', 'Fold one load of laundry'], 'Add a chore');

  K('movingtruck', 'Moving Truck Size', 'package', Z.o, '2 bedrooms: a 15 to 16 ft truck.', 'What size moving truck to rent for your home.',
    'A rough guide. Size up if in doubt.', f('r', 'Bedrooms', '2', o([['0', 'Studio'], ['1', '1 bedroom'], ['2', '2 bedrooms'], ['3', '3 bedrooms'], ['4', '4 or more']]), true),
    R('b', 'Boxes, roughly') + M('t', 'Truck size'), `function go() { const r = +$('r').value; put('t', ['10 to 12 ft', '12 to 15 ft', '15 to 17 ft', '20 to 22 ft', '26 ft'][r]); put('b', [15, 30, 50, 70, 100][r] + ' boxes'); }`);
  K('movingboxes', 'Moving Boxes', 'package', Z.br, '18 small, 15 medium, 9 large.', 'How many boxes to get, by number of rooms.',
    'Count bedrooms, living rooms, kitchen and office.', f('r', 'Rooms', 5) + f('l', 'Stuff', '1', o([['0.7', 'Light'], ['1', 'Average'], ['1.4', 'Lots']])),
    R('s', 'Small (books, kitchen)') + R('m', 'Medium (clothes, toys)') + R('lg', 'Large (bedding, lampshades)') + M('t', 'Boxes in all'),
    `function go() { const t = Math.ceil(v('r') * 9 * +$('l').value); put('s', Math.round(t * 0.4)); put('m', Math.round(t * 0.35)); put('lg', Math.round(t * 0.25)); put('t', t); }`);
  K('pavers', 'Patio Pavers', 'layout-grid', Z.k, '144 sq ft: 166 pavers.', 'How many pavers for a patio or path, with 10% extra.',
    '', f('a', 'Patio length (ft)', 12) + f('b', 'Patio width (ft)', 12) + f('c', 'Paver length (in)', 12) + f('d', 'Paver width (in)', 12),
    R('ar', 'Area') + R('sand', 'Base sand, 1 in deep') + M('n', 'Pavers (+10%)'),
    `function go() { const ar = v('a') * v('b'), p = v('c') * v('d') / 144; put('ar', num(ar) + ' sq ft'); put('n', p ? Math.ceil(ar / p * 1.1) : '–'); put('sand', num(ar / 12 / 27, 2) + ' cu yd'); }`);
  K('gardensoil', 'Garden Soil', 'sprout', Z.am, '4 x 8 bed: 32 bags.', 'How much soil to fill a raised bed or garden area.',
    '', f('l', 'Length (ft)', 8) + f('w', 'Width (ft)', 4) + f('d', 'Depth (in)', 12) + f('b', 'Bag size (cu ft)', 1.5),
    R('cf', 'Cubic feet') + R('cy', 'Cubic yards (bulk)') + M('n', 'Bags'),
    `function go() { const cf = v('l') * v('w') * v('d') / 12; put('cf', num(cf)); put('cy', num(cf / 27, 2)); put('n', v('b') ? Math.ceil(cf / v('b')) : '–'); }`);
  K('heatersize', 'Heater Size', 'thermometer', Z.r, '150 sq ft: a 1,500 W heater.', 'What size space heater a room needs.',
    'About 10 watts per square foot with 8 ft ceilings.', f('a', 'Room length (ft)', 12) + f('b', 'Room width (ft)', 12) + f('i', 'Insulation', '10', o([['8', 'Good'], ['10', 'Average'], ['12', 'Poor or drafty']]), true),
    R('ar', 'Area') + R('btu', 'BTU') + M('w', 'Heater watts'), `function go() { const ar = v('a') * v('b'), w = ar * +$('i').value; put('ar', num(ar) + ' sq ft'); put('w', num(w, 0) + ' W'); put('btu', num(w * 3.412, 0)); }`);

  return list;
});

/* ---------- Kitchen know-how, supplies and home costs ---------- */

add(46, (doc) => {
  const { list, L, G, C, P, K } = kit(doc, 'home');

  L('mailtodo', 'Mail to Deal With', 'mail', Z.b, 'Jury form due Friday.', 'Letters and forms that need an answer, with the date they’re due.',
    [['n', 'What it is'], ['d', 'Due', 'date']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Dealt with' }, count: '# letters, % done' });

  C('householdbasics', 'Household Basics', 'shopping-cart', Z.o, 'Bin bags, foil, batteries.', 'Everyday things a home runs out of. Tick what you have.',
    'Untick when you run low.', [['Paper and plastic', ['Toilet paper', 'Paper towels', 'Tissues', 'Bin bags', 'Foil', 'Cling film', 'Freezer bags']], ['Cleaning', ['Dish soap', 'Dishwasher tablets', 'Laundry detergent', 'All-purpose spray', 'Sponges']], ['Odds and ends', ['Batteries (AA, AAA)', 'Light bulbs', 'Matches or lighter', 'Tape']]]);
  C('bathroomsupplies', 'Bathroom Supplies', 'droplets', Z.te, 'Toothpaste low.', 'Toiletries and bathroom stock, so nobody runs out.',
    'Untick when it runs low.', [['Daily', ['Toothpaste', 'Toothbrushes', 'Floss', 'Soap or body wash', 'Shampoo', 'Conditioner', 'Deodorant']], ['Stock', ['Razors', 'Cotton pads', 'Hand soap refill', 'Toilet cleaner', 'Spare toilet roll']], ['Medicine cabinet', ['Pain reliever', 'Plasters', 'Allergy tablets']]]);
  C('firstapartment', 'First Apartment', 'key', Z.g, 'Plunger. Buy the plunger.', 'What you need when you move into your first place.',
    'The things people forget.', [['Kitchen', ['Pots and a pan', 'Knife and cutting board', 'Plates, bowls, mugs, cutlery', 'Can opener', 'Dish rack', 'Tea towels']], ['Bathroom', ['Plunger', 'Shower curtain', 'Towels', 'Bath mat']], ['Home', ['Bed, sheets, pillows', 'Tool kit and tape measure', 'Flashlight', 'Extension cord', 'Vacuum or broom', 'Bin', 'First aid kit']]]);
  C('dorm', 'College Dorm', 'graduation-cap', Z.i, 'Shower caddy, long phone cable.', 'What to pack for a college dorm room.',
    'Check what’s allowed and talk to your roommate.', [['Bed', ['Twin XL sheets (2 sets)', 'Pillow and duvet', 'Mattress topper']], ['Room', ['Desk lamp', 'Power strip', 'Long phone cable', 'Hangers', 'Laundry bag', 'Storage bins']], ['Bathroom', ['Shower caddy', 'Shower shoes', 'Towels', 'Toiletries']], ['Other', ['Water bottle', 'Snacks', 'Basic medicines', 'Door stop']]]);
  C('sellhouse', 'Getting a House Ready to Sell', 'house', Z.am, 'Declutter, paint, fix, photograph.', 'Steps to get a home ready for listing and open houses.',
    'First impressions sell houses.', [['Before listing', ['Declutter every room', 'Pack away personal photos', 'Fix small repairs', 'Paint in neutral colours', 'Deep clean', 'Clean carpets']], ['Curb appeal', ['Mow and edge', 'Fresh mulch', 'Clean the front door', 'New doormat', 'Pots by the door']], ['Showing day', ['Open blinds, lights on', 'Beds made', 'Pets out', 'Bins empty', 'Counters clear']]]);
  C('mealprep', 'Meal Prep Sunday', 'utensils', Z.g, 'Grains, protein, chopped veg.', 'A Sunday routine to make weekday meals easy.',
    'About 2 hours for the week.', [['Plan', ['Pick 3 or 4 meals', 'Check what’s in the fridge', 'Shop']], ['Cook', ['A big pot of grains', 'Roast a tray of veg', 'Cook a protein (chicken, beans, tofu)', 'Make a sauce or dressing', 'Hard-boil eggs']], ['Pack', ['Wash and chop snacks', 'Portion lunches', 'Label with dates']]]);
  C('bedroomreset', 'Bedroom Reset', 'bed', Z.v, 'Fresh sheets and a clear floor.', 'A quick reset to make your bedroom calm again.',
    'About 30 minutes.', [['Reset', ['Clothes in the wash or away', 'Fresh sheets', 'Clear the bedside table', 'Take cups and plates out', 'Open the window for 10 minutes', 'Dust surfaces', 'Vacuum', 'Charge devices outside the room']]]);

  G('cookingoils', 'Cooking Oils', 'droplet', Z.y, 'Searing? Avocado oil.', 'Which oil for frying, roasting and dressings, with smoke points.',
    'Smoke point: where oil starts to burn.', [['High heat', [['Avocado oil', '520°F, searing and frying'], ['Peanut oil', '450°F, deep frying'], ['Canola oil', '400°F, all-purpose'], ['Refined coconut oil', '450°F']]],
      ['Medium heat', [['Olive oil', '375 to 405°F, roasting and sautéing'], ['Butter', '350°F, adds flavour'], ['Sesame oil (light)', '410°F']]],
      ['No heat', [['Extra virgin olive oil', 'Dressings, drizzling'], ['Toasted sesame oil', 'Finishing, a few drops'], ['Walnut oil', 'Dressings']]]]);
  G('cheeseguide', 'Cheese Guide', 'layout-grid', Z.y, 'Melting: mozzarella, Gruyère.', 'Which cheese for melting, grating, slicing and boards.',
    'Cheese for every job.', [['Melting', [['Mozzarella', 'Pizza, lasagna'], ['Gruyère', 'Fondue, grilled cheese'], ['Cheddar', 'Mac and cheese'], ['Monterey Jack', 'Quesadillas']]],
      ['Grating', [['Parmesan', 'Pasta, salads'], ['Pecorino', 'Saltier, Roman pastas']]], ['Crumbling', [['Feta', 'Salads'], ['Goat cheese', 'Salads, toast'], ['Blue cheese', 'Wings, steak']]], ['Boards', [['Brie', 'Soft'], ['Manchego', 'Firm'], ['Aged Gouda', 'Nutty']]]]);
  G('meatcuts', 'Meat Cuts', 'utensils', Z.r, 'Chuck: slow cook. Sirloin: grill.', 'Which cuts of beef and pork to cook fast and which to cook slow.',
    'Tough cuts love low and slow; tender cuts like high and fast.', [['Beef, fast', [['Ribeye', 'Grill or sear'], ['Sirloin', 'Grill'], ['Flank', 'Grill, slice thin across the grain'], ['Tenderloin', 'Roast or sear']]],
      ['Beef, slow', [['Chuck', 'Pot roast, stew'], ['Brisket', 'Smoke or braise'], ['Short ribs', 'Braise']]],
      ['Pork', [['Chops', 'Pan-fry or grill'], ['Tenderloin', 'Roast'], ['Shoulder (butt)', 'Pulled pork, slow'], ['Belly', 'Roast or braise']]]]);
  G('fishguide', 'Fish to Cook', 'waves', Z.t, 'Salmon: 12 to 15 min at 400°F.', 'Common fish, how they taste and how to cook them.',
    'Fish is done when it flakes easily.', [['Mild and flaky', [['Cod', 'Bake, fry, fish tacos'], ['Tilapia', 'Pan-fry'], ['Haddock', 'Fish and chips']]],
      ['Rich', [['Salmon', 'Bake 12 to 15 min at 400°F'], ['Trout', 'Pan-fry whole or fillets'], ['Mackerel', 'Grill']]],
      ['Meaty', [['Tuna steak', 'Sear, pink in the middle'], ['Swordfish', 'Grill'], ['Halibut', 'Bake or grill']]],
      ['Shellfish', [['Shrimp', '2 to 3 min a side, until pink'], ['Mussels', 'Steam until they open; throw out closed ones']]]]);
  G('pastashapes', 'Pasta Shapes', 'utensils', Z.o, 'Penne: chunky sauces.', 'Which pasta shape goes with which sauce.',
    'Match the shape to the sauce.', [['Long', [['Spaghetti', 'Tomato, oil, carbonara'], ['Linguine', 'Seafood, pesto'], ['Fettuccine', 'Cream sauces, Alfredo']]],
      ['Tubes', [['Penne', 'Chunky sauces, baked'], ['Rigatoni', 'Meat sauce, baked']]], ['Shapes', [['Fusilli', 'Pesto, pasta salad'], ['Farfalle', 'Light sauces, salads'], ['Orecchiette', 'Sausage and greens'], ['Shells', 'Mac and cheese']]],
      ['Small', [['Orzo', 'Soups, salads'], ['Ditalini', 'Minestrone']]]]);
  G('driedbeans', 'Dried Beans', 'leaf', Z.br, 'Chickpeas: soak, then 1½ to 2 hours.', 'Soaking and simmering times for dried beans.',
    'Soak overnight in plenty of water. Salt near the end.', [['Simmer times (soaked)', [['Black beans', '1 to 1½ hours'], ['Pinto beans', '1½ to 2 hours'], ['Kidney beans', '1½ hours, boil hard the first 10 min'], ['Chickpeas', '1½ to 2 hours'], ['Cannellini', '1 to 1½ hours']]],
      ['No soak needed', [['Lentils', '20 to 30 minutes'], ['Split peas', '45 minutes']]], ['Yield', [['1 cup dried', 'About 3 cups cooked']]]]);
  G('flourtypes', 'Flour Types', 'cake', Z.y, 'Bread flour: more protein, chewier.', 'Which flour to use for bread, cakes and pastry.',
    'More protein means chewier.', [['Flours', [['All-purpose', 'Most baking'], ['Bread flour', 'Bread and pizza, chewy'], ['Cake flour', 'Soft, light cakes'], ['Pastry flour', 'Tender pie crusts'], ['Self-rising', 'Has baking powder and salt'], ['Whole wheat', 'Nutty, heavier; mix half and half'], ['Almond flour', 'Gluten-free, moist']]],
      ['Make your own', [['Cake flour', '1 cup flour minus 2 tbsp, plus 2 tbsp cornstarch'], ['Self-rising', '1 cup flour + 1½ tsp baking powder + ¼ tsp salt']]]]);
  G('sugartypes', 'Sugar Types', 'cake', Z.p, 'Brown sugar: white plus molasses.', 'The different sugars and how to swap them.',
    'Sugar does more than sweeten.', [['Sugars', [['Granulated', 'Everyday baking'], ['Brown sugar', 'Chewy cookies, moist'], ['Powdered', 'Icing and dusting'], ['Caster (superfine)', 'Meringues, dissolves fast'], ['Honey', 'Use ¾ cup per cup of sugar, less liquid'], ['Maple syrup', 'Use ¾ cup per cup, less liquid']]],
      ['Make your own', [['Brown sugar', '1 cup sugar + 1 tbsp molasses'], ['Powdered', 'Blend 1 cup sugar + 1 tbsp cornstarch']]]]);
  G('apples', 'Apple Varieties', 'apple', Z.r, 'Baking? Granny Smith.', 'Which apples to eat fresh, bake or use for sauce.',
    'Mix two kinds in a pie.', [['Eating', [['Honeycrisp', 'Sweet, very crisp'], ['Fuji', 'Sweet, keeps well'], ['Gala', 'Mild, kids love it'], ['Pink Lady', 'Sweet-tart']]],
      ['Baking', [['Granny Smith', 'Tart, holds shape'], ['Braeburn', 'Holds shape, spicy'], ['Jonagold', 'Sweet, good for pies']]], ['Sauce', [['McIntosh', 'Breaks down soft'], ['Golden Delicious', 'Sweet, smooth sauce']]]]);
  G('potatoes', 'Potato Types', 'carrot', Z.br, 'Mash with Russets or Yukon Golds.', 'Which potato for mashing, roasting, salads and fries.',
    'Starchy is fluffy; waxy holds together.', [['Starchy', [['Russet', 'Baked, fries, fluffy mash']]], ['All-rounder', [['Yukon Gold', 'Mash, roast, soups'], ['Red-skinned', 'Roast, potato salad']]], ['Waxy', [['Fingerling', 'Roast whole'], ['New potatoes', 'Boil, salads']]], ['Sweet potatoes', [['Orange', 'Roast, mash, fries']]]]);
  G('coffeebrew', 'Coffee Brew Methods', 'coffee', Z.br, 'French press: coarse, 4 minutes.', 'Grind size, ratio and time for each way of making coffee.',
    'About 1 g coffee to 16 g water.', [['Methods', [['Drip machine', 'Medium grind, 2 tbsp per 6 oz'], ['French press', 'Coarse, steep 4 minutes'], ['Pour-over', 'Medium-fine, 3 minutes'], ['Espresso', 'Fine, 25 to 30 seconds'], ['Moka pot', 'Fine, low heat'], ['Cold brew', 'Coarse, 1 to 8 ratio, 12 to 18 hours in the fridge'], ['AeroPress', 'Fine-medium, 1 to 2 minutes']]]]);
  G('herbsdried', 'Fresh to Dried Herbs', 'leaf', Z.g, '1 tbsp fresh = 1 tsp dried.', 'How to swap fresh herbs for dried, and which to add when.',
    'Dried herbs are about 3 times stronger.', [['Swap', [['1 tablespoon fresh', '1 teaspoon dried'], ['1 clove garlic', '⅛ tsp garlic powder'], ['1 small onion', '1 tbsp onion powder'], ['1 tsp fresh ginger', '¼ tsp ground ginger']]],
      ['When to add', [['Dried herbs', 'Early, so they soften'], ['Hardy fresh (rosemary, thyme)', 'Early'], ['Soft fresh (basil, parsley, coriander)', 'At the end']]]]);
  G('potsandpans', 'Pots and Pans', 'utensils', Z.k, 'Eggs: nonstick. Steak: cast iron.', 'Which pan to use for what, and how to look after it.',
    'Pans for every job.', [['Pans', [['Nonstick', 'Eggs, pancakes, fish; low to medium heat'], ['Cast iron', 'Searing, cornbread, oven to stove'], ['Stainless steel', 'Browning, pan sauces'], ['Dutch oven', 'Stews, bread, braising'], ['Sheet pan', 'Roasting veg, cookies'], ['Saucepan', 'Rice, sauces, boiling eggs']]],
      ['Care', [['Nonstick', 'No metal tools, hand wash'], ['Stainless', 'Bar Keepers Friend for stains']]]]);
  G('kitchenknives', 'Kitchen Knives', 'scissors', Z.k, 'Chef’s knife does 90% of jobs.', 'Which knife for which job, and how to keep them sharp.',
    'Three good knives beat a block of twelve.', [['Knives', [['Chef’s knife', 'Chopping, slicing, most jobs'], ['Paring knife', 'Peeling, small jobs'], ['Bread knife', 'Bread, tomatoes'], ['Santoku', 'Thin slicing'], ['Boning knife', 'Meat off the bone']]],
      ['Care', [['Hone', 'Steel before each use'], ['Sharpen', 'Every few months'], ['Wash', 'By hand, dry right away'], ['Store', 'Block or magnet, not loose in a drawer']]]]);
  G('foodsafety', 'Food Safety', 'thermometer', Z.r, '2 hours out, then the fridge.', 'Simple rules for keeping food safe.',
    'Clean, separate, cook, chill.', [['Rules', [['2-hour rule', 'Food out over 2 hours (1 hour above 90°F) goes in the bin'], ['Fridge', 'At or below 40°F (4°C)'], ['Freezer', '0°F (−18°C)'], ['Danger zone', '40 to 140°F, bacteria grow fast'], ['Raw meat', 'Bottom shelf, own cutting board'], ['Leftovers', 'Eat within 3 to 4 days'], ['Reheat', 'To 165°F, steaming hot']]]]);
  G('tablesetting', 'Setting the Table', 'utensils', Z.p, 'Forks left, knives and spoons right.', 'Where the plates, cutlery and glasses go.',
    'Work from the outside in.', [['Basic', [['Plate', 'In the middle'], ['Fork', 'Left of the plate'], ['Knife', 'Right, blade facing the plate'], ['Spoon', 'Right of the knife'], ['Glass', 'Above the knife'], ['Napkin', 'On the plate or left of the fork']]],
      ['Fancy dinner', [['Salad fork', 'Outside the dinner fork'], ['Bread plate', 'Top left'], ['Dessert spoon', 'Above the plate'], ['Wine glass', 'Right of the water glass']]]]);
  G('sheetsguide', 'Sheets Guide', 'bed', Z.b, 'Percale: crisp and cool.', 'Sheet fabrics, thread count and how often to wash.',
    'Thread count over 400 is mostly marketing.', [['Fabrics', [['Percale', 'Crisp, cool, good for hot sleepers'], ['Sateen', 'Silky, warmer'], ['Linen', 'Breathable, softens with washing'], ['Flannel', 'Warm, for winter'], ['Jersey', 'Soft like a T-shirt']]],
      ['Care', [['Wash', 'Weekly, warm or hot'], ['Pillows', 'Wash every 6 months'], ['Duvet', 'Wash 2 or 3 times a year']]]]);
  G('floorcare', 'Floor Care', 'house', Z.br, 'Hardwood: damp, never wet.', 'How to clean each kind of floor without damaging it.',
    'Sweep or vacuum first, always.', [['Floors', [['Hardwood', 'Barely damp mop, wood cleaner, no steam'], ['Laminate', 'Damp mop, no standing water'], ['Tile', 'Any mop; scrub grout'], ['Vinyl', 'Mild soap and water'], ['Stone', 'pH-neutral cleaner, no vinegar'], ['Carpet', 'Vacuum weekly, deep clean yearly']]]]);

  P('chickendinners', 'Chicken Dinners', 'utensils', Z.y, 'Lemon garlic chicken thighs.', 'Ways to cook chicken so it’s not the same every week.',
    'Chicken, again, but different.', 'Pick one', ['Lemon garlic thighs', 'Chicken fajitas', 'Honey mustard chicken', 'Chicken parmesan', 'Butter chicken', 'Teriyaki chicken', 'Chicken pot pie', 'Buffalo chicken wraps', 'Roast chicken and veg', 'Chicken stir-fry'], 'Add a dish');
  P('pastadinners', 'Pasta Dinners', 'utensils', Z.r, 'Penne alla vodka.', 'Pasta dinners for busy nights.',
    'Pasta night.', 'Pick one', ['Spaghetti bolognese', 'Penne alla vodka', 'Pesto pasta with peas', 'Carbonara', 'Baked ziti', 'Mac and cheese', 'Shrimp scampi', 'Pasta e fagioli', 'Lasagna', 'Cacio e pepe'], 'Add a dish');
  P('slowcookermeals', 'Slow Cooker Meals', 'timer', Z.am, 'Pulled pork for tacos.', 'Set-and-forget dinners for the slow cooker.',
    'Start it in the morning.', 'Pick one', ['Pulled pork', 'Beef stew', 'Chicken tortilla soup', 'Chili', 'Pot roast', 'Salsa chicken', 'Lentil curry', 'Meatballs in sauce', 'Ham and bean soup', 'Butter chicken'], 'Add a meal');

  K('meatperperson', 'Meat per Person', 'users', Z.r, '10 people: 5 lb boneless.', 'How much meat to buy for a meal, by guests.',
    'About ½ lb boneless or ¾ lb bone-in per adult.', f('a', 'Adults', 8) + f('k', 'Kids', 2) + f('t', 'Cut', '0.5', o([['0.5', 'Boneless'], ['0.75', 'Bone-in'], ['1.25', 'Whole turkey'], ['1', 'Ribs']])),
    M('lb', 'Buy'), `function go() { const lb = (v('a') + v('k') / 2) * +$('t').value; put('lb', num(lb) + ' lb (' + num(lb * 0.4536) + ' kg)'); }`);
  K('twodishes', 'Two Dishes, One Oven', 'flame', Z.o, '350° and 400°? Use 375°.', 'Cook two dishes that want different temperatures at the same time.',
    'Rough guide: meet in the middle and adjust times.', f('a', 'Dish A temp (°F)', 350) + f('ta', 'Dish A time (min)', 40) + f('b', 'Dish B temp (°F)', 400) + f('tb', 'Dish B time (min)', 25),
    R('na', 'Dish A new time') + R('nb', 'Dish B new time') + M('t', 'Set the oven to'),
    `function go() { const t = Math.round((v('a') + v('b')) / 2 / 5) * 5; put('t', t + '°F'); const adj = (T, m) => Math.round(m * (1 + (T - t) / 100 * 0.6)) + ' min'; put('na', adj(v('a'), v('ta'))); put('nb', adj(v('b'), v('tb'))); }`);
  K('costperload', 'Cost per Load', 'shirt', Z.b, '$0.62 a load.', 'What one load of laundry costs, with detergent, water and power.',
    '', f('d', 'Detergent bottle ($)', 14) + f('l', 'Loads per bottle', 64) + f('w', 'Washer energy and water ($)', 0.25) + f('dr', 'Dryer per load ($)', 0.4) + f('n', 'Loads a week', 4, undefined, true),
    R('wk', 'A week') + R('yr', 'A year') + M('c', 'Per load'), `function go() { const c = (v('l') ? v('d') / v('l') : 0) + v('w') + v('dr'); put('c', $$(c)); put('wk', $$(c * v('n'))); put('yr', $$(c * v('n') * 52)); }`);
  K('thermostatsave', 'Thermostat Savings', 'thermometer', Z.te, '7° lower at night: save ~$120.', 'Roughly what turning the heat down saves. About 1% per degree for 8 hours.',
    'A rough estimate.', f('b', 'Yearly heating bill ($)', 1200) + f('d', 'Degrees lower', 7) + f('h', 'Hours a day', 8),
    M('s', 'Saved a year'), `function go() { put('s', $$(v('b') * v('d') * 0.01 * v('h') / 8)); }`);
  K('ledsave', 'LED Bulb Savings', 'lightbulb', Z.y, '20 bulbs: $150 a year.', 'What you save by switching old bulbs to LEDs.',
    '', f('n', 'Bulbs', 20) + f('h', 'Hours a day each', 4) + f('o', 'Old bulb (W)', 60) + f('l', 'LED (W)', 9) + f('r', 'Power price ($/kWh)', 0.17, undefined, true),
    R('k', 'kWh saved a year') + M('s', 'Saved a year'), `function go() { const k = v('n') * v('h') * 365 * (v('o') - v('l')) / 1000; put('k', num(k, 0)); put('s', $$(k * v('r'))); }`);
  K('showerwater', 'Shower Water Use', 'droplets', Z.b, '10 min: 20 gallons.', 'How much water and heat your showers use.',
    'Standard heads use about 2 gallons a minute; low-flow 1.5.', f('m', 'Minutes', 10) + f('g', 'Head (gal/min)', 2) + f('p', 'Showers a week', 7) + f('c', 'Cost per gallon, heated ($)', 0.03),
    R('y', 'Gallons a year') + R('cy', 'Cost a year') + M('s', 'Gallons a shower'), `function go() { const s = v('m') * v('g'); put('s', num(s)); put('y', num(s * v('p') * 52, 0)); put('cy', $$(s * v('p') * 52 * v('c'))); }`);
  K('fansize', 'Ceiling Fan Size', 'repeat', Z.t, '12 x 14 room: 52-inch fan.', 'What size ceiling fan suits a room.',
    '', f('a', 'Room length (ft)', 12) + f('b', 'Room width (ft)', 14),
    R('ar', 'Area') + M('s', 'Fan size'), `function go() { const ar = v('a') * v('b'); put('ar', num(ar) + ' sq ft'); put('s', ar <= 75 ? '29 to 36 in' : ar <= 144 ? '36 to 44 in' : ar <= 225 ? '44 to 52 in' : ar <= 400 ? '52 to 56 in' : '60 in or two fans'); }`);
  K('treesize', 'Christmas Tree Size', 'gift', Z.g, '8 ft ceiling: a 7 ft tree.', 'What height tree fits your ceiling, and how many lights it needs.',
    'Leave room for the stand and topper.', f('c', 'Ceiling height (ft)', 8) + f('s', 'Stand height (in)', 6) + f('t', 'Topper (in)', 10),
    R('l', 'Lights (100 per foot)') + M('h', 'Biggest tree'), `function go() { const h = Math.max(0, v('c') - (v('s') + v('t') + 2) / 12); put('h', num(Math.floor(h * 2) / 2) + ' ft'); put('l', num(Math.round(h) * 100, 0) + ' bulbs'); }`);
  K('wrapping', 'Wrapping Paper', 'gift', Z.p, '12 x 8 x 4 box: 26 x 18 in.', 'How big a piece of paper to cut for a box.',
    'Cut it once, cut it right.', f('l', 'Length (in)', 12) + f('w', 'Width (in)', 8) + f('h', 'Height (in)', 4),
    M('s', 'Cut paper to'), `function go() { const a = 2 * (v('w') + v('h')) + 2, b = v('l') + v('h') + 1; put('s', num(a) + ' × ' + num(b) + ' in'); }`);

  return list;
});
