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

  /* ---------------- With people ---------------- */

  add({ key: 'borrowed', cat: 'people', name: 'Lent Out', icon: 'book-open', color: '#a63fc9',
    blurb: 'Who has my good drill?',
    about: 'Books, tools, the nice dish from the party. Note what you lent or borrowed, and who has it. It shows how long things have been out, so they find their way home.',
    tags: 'lent lend borrowed borrow book tools drill dish who has return friends neighbour',
    code: app({ name: 'Lent Out', icon: 'book-open', color: '#a63fc9' }, `
.seg{display:flex;gap:6px;margin-top:16px}.seg button{flex:1;min-height:40px;padding:8px}.seg button.on{background:var(--accent);color:#fff}`,
    `<h1>Lent Out</h1><div class="seg" id="seg"><button data-m="out" class="on">I lent</button><button data-m="in">I borrowed</button></div><div class="list" id="list"></div>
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

  add({ key: 'movies', cat: 'people', name: 'Watchlist', icon: 'film', color: '#4338ca',
    blurb: 'Pick from the list, no more scrolling.',
    about: 'Everyone adds films they want to watch, with their name on it. When it is time, pick one at random from what nobody has seen, or choose, and tick it off.',
    tags: 'movie movies film films watch watchlist tv shows random pick decide night group couple',
    code: app({ name: 'Watchlist', icon: 'film', color: '#4338ca' }, `
.big{text-align:center;padding:22px 16px;margin-top:18px}.big b{display:block;font:600 28px/1.15 var(--serif);margin:6px 0 12px}.seen{opacity:.45}`,
    `<h1>Watchlist</h1><div class="card big"><span class="mute">Tonight</span><b id="pick">–</b><button class="primary" id="roll">Pick one</button></div><div class="list" id="list"></div>
<form class="add" id="f" style="flex-wrap:wrap"><input id="n" placeholder="Film"><input id="w" placeholder="Whose idea" style="width:130px;flex:none"><button class="primary">Add</button></form>`,
    `let s = load('movies', [{ n: 'Paddington 2', w: 'Jo' }, { n: 'Arrival', w: 'Sam' }, { n: 'Spirited Away', w: 'Jo' }, { n: 'Knives Out', w: 'Alex', seen: true }]);
function render() { $('list').innerHTML = s.map((x, i) => '<div class="card item' + (x.seen ? ' seen' : '') + '"><div class="t"><b>' + esc(x.n) + '</b><small>' + esc(x.w) + "'s idea" + (x.seen ? ' · seen' : '') + '</small></div><button data-s="' + i + '">' + (x.seen ? 'Unsee' : 'Seen') + '</button></div>').join(''); }
$('roll').onclick = () => { const left = s.filter((x) => !x.seen); $('pick').textContent = left.length ? left[Math.floor(Math.random() * left.length)].n : 'You have seen them all'; };
$('list').onclick = (e) => { const i = e.target.dataset.s; if (i) { s[i].seen = !s[i].seen; keep('movies', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('n').value.trim()) return; s.unshift({ n: $('n').value.trim(), w: $('w').value.trim() || 'Someone' }); $('n').value = ''; keep('movies', s); render(); };
render();`) });

  /* ---------------- Just for you ---------------- */

  add({ key: 'mood', cat: 'health', name: 'Mood Tracker', icon: 'sun', color: '#ca8a04',
    blurb: 'One tap a day. See your month at a glance.',
    about: 'Each day, tap how it went, from rough to great. The month fills in as a grid of colored dots, so patterns show up without writing a word.',
    tags: 'mood moods feeling feelings day journal diary mental health tracker month colour color',
    code: app({ name: 'Mood Tracker', icon: 'sun', color: '#ca8a04' }, `
.moods{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:18px}.moods button{min-height:58px;padding:6px;font-size:13px;color:#fff;font-weight:600}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-top:22px}.cal span{aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--rule);display:grid;place-items:center;font-size:12px;color:var(--mute)}
h2{font:600 20px var(--serif);margin:24px 0 0}`,
    `<h1>Mood Tracker</h1><div class="mute" id="q">How was today?</div><div class="moods" id="moods"></div><h2 id="mon"></h2><div class="cal" id="cal"></div>`,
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

  add({ key: 'pills', cat: 'health', name: 'Medication', icon: 'pill', color: '#d93f4c',
    blurb: 'Refill before you run out.',
    about: 'Enter how many tablets are in the pack and how many you take a day. It counts them down and tells you the date to order a refill, a week before you run out.',
    tags: 'pills pill tablets medicine medication meds prescription refill pharmacy run out count',
    code: app({ name: 'Medication', icon: 'pill', color: '#d93f4c' }, `
.pc{padding:16px}.pc .h{display:flex;justify-content:space-between;align-items:baseline}.pc b{font:600 20px var(--serif)}.big{font:600 30px var(--serif)}
.warn{color:#c8322b;font-weight:700}.pc .r{display:flex;gap:8px;margin-top:12px}.pc .r button{flex:1}`,
    `<h1>Medication</h1><div class="mute">Order the refill in time.</div><div class="list" id="list"></div>
<form class="add" id="f" style="flex-wrap:wrap"><input id="n" placeholder="Medicine, e.g. Vitamin D" style="flex:1 1 100%"><input id="c" type="number" placeholder="Pills in pack" style="flex:1"><input id="d" type="number" placeholder="Per day" style="flex:1"><button class="primary">Add</button></form>`,
    `let s = load('pills', [{ n: 'Vitamin D', count: 60, per: 1, from: +daysAgo(50) }, { n: 'Allergy tablets', count: 30, per: 1, from: +daysAgo(10) }]);
const left = (p) => Math.max(0, p.count - daysBetween(p.from, new Date()) * p.per);
function render() {
  $('list').innerHTML = s.map((p, i) => { const l = left(p), days = Math.floor(l / p.per), order = daysAgo(-(days - 7));
    return '<div class="card pc"><div class="h"><b>' + esc(p.n) + '</b><span class="big">' + l + '</span></div><div class="' + (days <= 7 ? 'warn' : 'mute') + '">' + (days <= 0 ? 'Run out. Refill now.' : days <= 7 ? 'Order a refill now, ' + dd(days) + ' left' : 'Order a refill by ' + short(order) + ' · ' + dd(days) + ' left') + '</div><div class="r"><button data-r="' + i + '">New pack</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add a medicine below.</p>';
}
$('list').onclick = (e) => { const r = e.target.dataset.r, x = e.target.dataset.x; if (r) { const c = +prompt('Tablets in the new pack', s[r].count); if (c) { s[r].count = left(s[r]) + c; s[r].from = Date.now(); } } if (x) s.splice(x, 1); keep('pills', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const c = +$('c').value, d = +$('d').value || 1; if (!$('n').value.trim() || !c) return; s.push({ n: $('n').value.trim(), count: c, per: d, from: Date.now() }); $('n').value = $('c').value = $('d').value = ''; keep('pills', s); render(); };
render();`) });

  add({ key: 'streak', cat: 'health', name: 'Habit Streak', icon: 'flame', color: '#e4532c',
    blurb: 'Build a habit one day at a time.',
    about: 'Pick one thing you are doing, or not doing, every day. Mark each day you kept it up. It shows the current run, your best ever, and the last few weeks at a glance.',
    tags: 'streak habit habits daily goal days row quit stop start tracker no sugar phone exercise',
    code: app({ name: 'Habit Streak', icon: 'flame', color: '#e4532c' }, `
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

  add({ key: 'sleep', cat: 'health', name: 'Sleep Log', icon: 'moon', color: '#4338ca',
    blurb: 'Bed at 11:40, up at 7. Again.',
    about: 'Tap when you go to bed and when you get up. It draws each night as a line and shows your average over the last week, no watch needed.',
    tags: 'sleep bed bedtime wake up night tired rest hours average log insomnia tracker',
    code: app({ name: 'Sleep Log', icon: 'moon', color: '#4338ca' }, `
.stat{display:flex;gap:10px;margin-top:18px}.stat .card{flex:1;padding:14px}.stat b{display:block;font:600 26px var(--serif)}
.n{display:flex;align-items:center;gap:10px;padding:8px 0;font-size:14px}.n span:first-child{width:54px;color:var(--mute)}.bar{flex:1;height:10px;position:relative;background:rgba(35,32,27,.06);border-radius:5px}
.bar i{position:absolute;top:0;bottom:0;background:var(--accent);border-radius:5px}`,
    `<h1>Sleep Log</h1><div class="stat"><div class="card"><span class="mute">Last 7 nights</span><b id="avg">–</b></div><div class="card"><span class="mute">Last night</span><b id="last">–</b></div></div>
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
