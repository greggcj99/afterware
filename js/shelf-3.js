// Shelf, part three: fourteen more small, oddly specific tools for the house and for out and about.
// Same rules as more-apps.js. Copy inside app code uses ’ so the template strings stay simple.
import { H } from './more-apps.js';

export function shelf3(doc) {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const hm = `const hm = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
`;
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input{min-width:0}';

  /* ---------------- Around the house ---------------- */

  A('laundry', 'home', 'Wash Timer', 'timer', '#2f6fe4',
    'Is the wash done yet?',
    'Tap the cycle when you start the machine. It shows the time it will be done and counts down, so the wet towels don’t sit there overnight.',
    'laundry washing machine dryer wash clothes timer cycle towels',
    `.big{text-align:center;padding:26px 20px;margin-top:18px}.big b{display:block;font:600 40px/1.1 var(--serif);margin:8px 0 14px}
.cy{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.cy button{text-align:left}.cy small{display:block;color:var(--mute);font-size:14px}
${two}.row2 input:last-child{width:84px;flex:none}`,
    `<h1>Wash Timer</h1><div class="mute">Tap a cycle when you start it.</div><div class="card big" id="big"></div><div class="cy" id="cy"></div>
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

  A('filters', 'home', 'Filter Swaps', 'wrench', '#0f8a7e',
    'Furnace filter: 16 x 25 x 1, due in 2 weeks.',
    'The things you swap every few months: furnace filter, fridge water filter, smoke alarm batteries. It keeps the exact size or model so you buy the right one, and tells you when each is due.',
    'filter furnace hvac smoke alarm battery batteries fridge water replace maintenance size model',
    `.due{color:#b8441f;font-weight:600}.sz{display:inline-block;margin-top:4px;font-size:13px;padding:2px 7px;border-radius:4px;background:rgba(35,32,27,.07)}
.add{flex-wrap:wrap}.add input{flex:1 1 40%}`,
    `<h1>Filter Swaps</h1><div class="mute">Soonest first. The size is there for when you shop.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Thing, e.g. Hood filter"><input id="z" placeholder="Size or model"><input id="m" type="number" min="1" placeholder="Every … months"><button class="primary">Add</button></form>`,
    `let s = load('filters', [{ n: 'Furnace filter', z: '16 x 25 x 1, MERV 8', m: 3, last: +daysAgo(78) }, { n: 'Fridge water filter', z: 'LT700P', m: 6, last: +daysAgo(40) }, { n: 'Smoke alarm batteries', z: '9V x 3', m: 12, last: +daysAgo(300) }]);
const dueIn = (x) => Math.round((x.last + x.m * 30.44 * 864e5 - Date.now()) / 864e5);
function render() {
  s.sort((a, b) => dueIn(a) - dueIn(b));
  $('list').innerHTML = s.map((x, i) => { const d = dueIn(x);
    return '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small class="' + (d <= 14 ? 'due' : '') + '">' + (d < 0 ? 'Overdue by ' + dd(-d) : d === 0 ? 'Due today' : d <= 14 ? 'Due in ' + dd(d) : 'Due ' + short(Date.now() + d * 864e5)) + '</small>' + (x.z ? '<br><span class="sz">' + esc(x.z) + '</span>' : '') + '</div><button data-w="' + i + '">Swapped</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add the first thing you swap.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.w && s[d.w]) s[d.w].last = Date.now(); if (d.x) s.splice(d.x, 1); keep('filters', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, z: $('z').value.trim(), m: +$('m').value || 3, last: Date.now() }); $('n').value = $('z').value = $('m').value = ''; keep('filters', s); render(); };
render();`);

  A('measure', 'home', 'Measure Once', 'ruler', '#a16207',
    'How wide is the hall window again?',
    'Every measurement you might need in a shop: windows for blinds, the gap for a new fridge, the bed, the car boot. Search it when you’re standing in the store.',
    'measure measurements size sizes window blinds curtains fridge gap furniture tape ruler width height',
    `.m{font:600 20px/1.2 var(--serif);white-space:nowrap}${two}`,
    `<h1>Measure Once</h1><input id="q" placeholder="Search, e.g. window" style="margin-top:12px"><div class="list" id="list"></div>
<form class="add" id="f"><div class="row2"><input id="n" placeholder="What"><input id="v" placeholder="Size, e.g. 34 x 61 in"></div><button class="primary">Add</button></form>`,
    `let s = load('measure', [{ n: 'Hall window (inside frame)', v: '34 x 61 in' }, { n: 'Fridge gap', v: '30¼ w x 69 h x 28 d in' }, { n: 'Bed', v: 'Queen, 60 x 80 in' }, { n: 'Car boot opening', v: '39 x 27 in' }, { n: 'Bathroom mirror space', v: '24 x 36 in' }]);
function render() {
  const q = $('q').value.trim().toLowerCase();
  $('list').innerHTML = s.map((x, i) => [x, i]).filter(([x]) => !q || (x.n + ' ' + x.v).toLowerCase().includes(q)).map(([x, i]) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b></div><span class="m">' + esc(x.v) + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">' + (q ? 'Nothing matches.' : 'Add your first measurement.') + '</p>';
}
$('q').oninput = render;
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('measure', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), v = $('v').value.trim(); if (!n || !v) return; s.unshift({ n, v }); $('n').value = $('v').value = ''; keep('measure', s); render(); };
render();`);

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

  A('warranty', 'home', 'Warranty Box', 'briefcase', '#6550e8',
    'Is the dishwasher still covered?',
    'Add big purchases with the date you bought them and how long the warranty lasts. It shows what’s still covered and warns you before a warranty runs out, while you can still claim.',
    'warranty guarantee appliance receipt covered repair claim electronics purchase',
    `.ok{color:#178a4e}.soon{color:#b8441f;font-weight:600}.gone{opacity:.55}.add{flex-wrap:wrap}.add input{flex:1 1 40%}`,
    `<h1>Warranty Box</h1><div class="mute">Running out soonest at the top.</div><div class="list" id="list"></div>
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

  A('paint', 'home', 'Paint Colours', 'palette', '#c2417a',
    'Which white did we use in the hall?',
    'Room by room, the exact paint you used: the name, the code and the finish, with a swatch. For touch-ups, and for the day you repaint.',
    'paint color colour room walls decorating touch up finish swatch code diy',
    `.sw{width:46px;height:46px;border-radius:5px;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}.add{flex-wrap:wrap}.add input{flex:1 1 40%}.add input[type=color]{flex:0 0 54px;padding:4px;height:50px}`,
    `<h1>Paint Colours</h1><div class="mute">What’s on the walls, room by room.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="r" placeholder="Room or wall"><input id="p" placeholder="Paint, e.g. Swiss Coffee OC-45, eggshell"><input id="c" type="color" value="#efe9dc" aria-label="Swatch"><button class="primary">Add</button></form>`,
    `let s = load('paint', [{ r: 'Hall and stairs', p: 'Swiss Coffee OC-45, eggshell', c: '#efe9dc' }, { r: 'Kitchen', p: 'Sage Tint 2144-50, satin', c: '#c9d3bd' }, { r: 'Front door', p: 'Hale Navy HC-154, gloss', c: '#2f3a4a' }, { r: 'Bedroom ceiling', p: 'Chantilly Lace, flat', c: '#f5f4ee' }]);
function render() {
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><span class="sw" style="background:' + esc(x.c) + '"></span><div class="t"><b>' + esc(x.r) + '</b><small>' + esc(x.p) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add the first room.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('paint', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const r = $('r').value.trim(); if (!r) return; s.push({ r, p: $('p').value.trim(), c: $('c').value }); $('r').value = $('p').value = ''; keep('paint', s); render(); };
render();`);

  A('dogday', 'home', 'Dog Day', 'dog', '#7c5a3a',
    'Has anyone fed the dog yet?',
    'One tap when you walk, feed or medicate the dog, so the whole house can see what’s been done today and nobody feeds her twice.',
    'dog pet puppy walk walked fed feed feeding meds household family cat',
    `.top{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:18px}.top button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px 6px}
.top small{font-size:13px;color:var(--mute)}.top button.done small{color:#178a4e;font-weight:600}h2{font:600 20px var(--serif);margin:24px 0 0}`,
    `<h1>Dog Day</h1><div class="mute" id="sub"></div><div class="top" id="top"></div><h2>Today</h2><div class="list" id="list"></div>`,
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

  /* ---------------- Out and about ---------------- */

  A('busagain', 'out', 'Bus Again', 'bus', '#d93f4c',
    'The 42 is late 4 days out of 5.',
    'Log how late your bus or train was each morning with one tap. It works out the average and the worst, so you know how early you really need to be at the stop.',
    'bus train commute late delay transit public transport stop morning average',
    `.stats{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:18px}.stats div{padding:14px;text-align:center}.stats b{display:block;font:600 26px var(--serif)}.stats small{color:var(--mute);font-size:13px}
.taps{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}.taps button{padding:12px 4px}.late{color:#b8441f}`,
    `<h1 id="title">Bus Again</h1><div class="mute">How late was it today?</div><div class="taps" id="taps"></div><div class="stats" id="stats"></div><div class="list" id="list"></div>`,
    `const T = [[0, 'On time'], [3, '+3 min'], [5, '+5 min'], [10, '+10 min'], [15, '+15 min'], [-1, 'Never came']];
let s = load('busagain', [0, 4, 7, 3, 12, 5, 0, 6, -1, 8].map((l, i) => ({ at: +daysAgo(i + 1), l })));
function render() {
  $('taps').innerHTML = T.map(([l, t]) => '<button data-l="' + l + '"' + (l < 0 ? ' class="late"' : '') + '>' + t + '</button>').join('');
  const came = s.filter((x) => x.l >= 0), avg = came.length ? came.reduce((a, x) => a + x.l, 0) / came.length : 0;
  const lateDays = s.filter((x) => x.l !== 0).length;
  $('stats').innerHTML = '<div class="card"><b>' + avg.toFixed(1) + '</b><small>min late on average</small></div><div class="card"><b>' + (came.length ? Math.max(...came.map((x) => x.l)) : 0) + '</b><small>min, the worst</small></div><div class="card"><b>' + lateDays + '/' + s.length + '</b><small>days not on time</small></div>';
  $('list').innerHTML = s.slice(0, 20).map((x, i) => '<div class="card item"><div class="t"><b>' + (x.l < 0 ? 'Never came' : x.l === 0 ? 'On time' : x.l + ' min late') + '</b><small>' + short(x.at) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
}
$('taps').onclick = (e) => { const l = e.target.dataset.l; if (l == null) return; s.unshift({ at: Date.now(), l: +l }); keep('busagain', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('busagain', s); render(); } };
render();`);

  A('renew', 'out', 'Renew By', 'plane', '#0e7490',
    'Passport: renew by March, not June.',
    'Passports, licences and ID cards, with the date you should renew, not just the expiry. Many countries want six months left on a passport, so it counts back from that.',
    'passport license licence driving id card visa expiry expire renew travel document',
    `.soon{color:#b8441f;font-weight:600}.add{flex-wrap:wrap}.add input{flex:1 1 40%}`,
    `<h1>Renew By</h1><div class="mute">Renew-by dates, soonest first.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Document, e.g. Passport (Sam)"><input id="d" type="date" aria-label="Expires"><input id="a" type="number" min="0" placeholder="Months ahead (6)"><button class="primary">Add</button></form>`,
    `let s = load('renew', [{ n: 'Passport', exp: +daysAgo(-330), a: 6 }, { n: 'Driving licence', exp: +daysAgo(-900), a: 1 }, { n: 'Global Entry', exp: +daysAgo(-120), a: 3 }]);
const by = (x) => { const d = new Date(x.exp); d.setMonth(d.getMonth() - x.a); return d; };
function render() {
  s.sort((a, b) => by(a) - by(b));
  $('list').innerHTML = s.map((x, i) => { const d = daysBetween(new Date(), by(x));
    return '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small class="' + (d <= 60 ? 'soon' : '') + '">' + (d < 0 ? 'Renew now. ' : 'Renew by ' + by(x).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + ' · ') + 'expires ' + new Date(x.exp).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add a passport or licence.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('renew', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n || !$('d').value) return; s.push({ n, exp: +toDate($('d').value), a: $('a').value === '' ? 6 : +$('a').value }); $('n').value = $('d').value = $('a').value = ''; keep('renew', s); render(); };
render();`);

  A('haircut', 'out', 'Haircut Notes', 'scissors', '#3f7d3a',
    'Number 2 on the sides, leave the top.',
    'What to say in the chair, word for word, so every cut comes out the same. It also tracks how long since the last one and when you’re due.',
    'haircut hair barber salon cut style hairdresser trim appointment',
    `.say{padding:20px;margin-top:18px}.say textarea{width:100%;min-height:110px;border:0;background:none;font:500 22px/1.35 var(--serif);color:var(--fg);resize:vertical;outline:none;padding:0}
.lbl{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin-bottom:6px}.st{margin-top:16px;padding:14px 16px;display:flex;align-items:center;gap:12px}.st .t{flex:1}`,
    `<h1>Haircut Notes</h1><div class="card say"><div class="lbl">Tell them</div><textarea id="say"></textarea></div>
<div class="card st"><div class="t"><b id="last"></b><br><small class="mute" id="next"></small></div><button class="primary" id="cut">Just had one</button></div><div class="list" id="list"></div>`,
    `let s = load('haircut', { say: 'Number 2 on the sides, tapered at the back. Leave about an inch on top, textured, no fringe. Tidy the neck.', every: 5, cuts: [+daysAgo(29), +daysAgo(64), +daysAgo(98)] });
function render() {
  $('say').value = s.say; const l = s.cuts[0];
  const ago = l ? daysBetween(l, new Date()) : null, due = l ? s.every * 7 - ago : 0;
  $('last').textContent = l ? 'Last cut ' + (ago < 14 ? dd(ago) : Math.round(ago / 7) + ' weeks') + ' ago' : 'No cuts yet';
  $('next').textContent = l ? (due > 0 ? 'Due in about ' + dd(due) : 'Due now') + ' · every ' + s.every + ' weeks' : '';
  $('list').innerHTML = s.cuts.slice(0, 8).map((c, i) => '<div class="card item"><div class="t"><b>' + short(c) + '</b>' + (s.cuts[i + 1] ? '<small>' + Math.round(daysBetween(s.cuts[i + 1], c) / 7) + ' weeks after the one before</small>' : '') + '</div></div>').join('');
}
$('say').oninput = () => { s.say = $('say').value; keep('haircut', s); };
$('cut').onclick = () => { s.cuts.unshift(Date.now()); keep('haircut', s); render(); };
render();`);

  A('coffeerun', 'out', 'Coffee Run', 'coffee', '#b45309',
    'Everyone’s usual, ready to read out.',
    'Keep the office or team coffee orders in one place. Tick who’s in today and it writes the order out, with the doubles grouped, ready to read to the barista.',
    'coffee run order orders office team work cafe barista drinks latte',
    `.p{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 14px}.p input[type=checkbox]{width:24px;height:24px;flex:none;accent-color:var(--accent)}.p .t{flex:1}.p small{color:var(--mute);font-size:14px}
.ord{padding:18px;margin-top:18px;font:500 19px/1.5 var(--serif);white-space:pre-line}${two}`,
    `<h1>Coffee Run</h1><div class="mute">Tick who’s in.</div><div class="list" id="list"></div><div class="card ord" id="ord"></div>
<button class="primary" id="copy" style="width:100%;margin-top:10px">Copy the order</button>
<form class="add" id="f"><div class="row2"><input id="w" placeholder="Who"><input id="o" placeholder="Their usual"></div><button class="primary">Add</button></form>`,
    `let s = load('coffeerun', [{ w: 'Maya', o: 'Oat flat white', in: true }, { w: 'Theo', o: 'Large Americano, splash of milk', in: true }, { w: 'Priya', o: 'Oat flat white', in: true }, { w: 'Jon', o: 'Chai latte', in: false }]);
function text() { const c = {}; s.filter((x) => x.in).forEach((x) => (c[x.o] = (c[x.o] || 0) + 1)); return Object.entries(c).map(([o, n]) => n + ' × ' + o).join('\\n'); }
function render() {
  $('list').innerHTML = s.map((x, i) => '<label class="card p"><input type="checkbox" data-i="' + i + '"' + (x.in ? ' checked' : '') + '><div class="t"><b>' + esc(x.w) + '</b><br><small>' + esc(x.o) + '</small></div><button type="button" class="x" data-x="' + i + '" aria-label="Remove">✕</button></label>').join('');
  $('ord').textContent = text() || 'Nobody’s in yet.';
}
$('list').onchange = (e) => { const i = e.target.dataset.i; if (i) { s[i].in = e.target.checked; keep('coffeerun', s); render(); } };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { e.preventDefault(); s.splice(x, 1); keep('coffeerun', s); render(); } };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(text()); $('copy').textContent = 'Copied'; } catch { $('copy').textContent = 'Copy not allowed here'; } setTimeout(() => ($('copy').textContent = 'Copy the order'), 1500); };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(), o = $('o').value.trim(); if (!w || !o) return; s.push({ w, o, in: true }); $('w').value = $('o').value = ''; keep('coffeerun', s); render(); };
render();`);

  A('gym', 'out', 'Machine Settings', 'dumbbell', '#4338ca',
    'Seat at 4, back pad at 2, 35 kg.',
    'The seat height, pad position and weight for each machine at your gym, so you stop guessing every session. Tap a weight to bump it up when it gets easy.',
    'gym machine machines settings seat weight weights workout lifting exercise fitness',
    `.w{font:600 20px var(--serif);white-space:nowrap}.add{flex-wrap:wrap}.add input{flex:1 1 40%}`,
    `<h1>Machine Settings</h1><div class="mute">Tap a weight to change it.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Machine, e.g. Leg press"><input id="c" placeholder="Settings, e.g. Seat 4"><input id="w" placeholder="Weight"><button class="primary">Add</button></form>`,
    `let s = load('gym', [{ n: 'Chest press', c: 'Seat 4, handles 2', w: '35 kg' }, { n: 'Leg press', c: 'Back pad at 6, feet high', w: '90 kg' }, { n: 'Lat pulldown', c: 'Thigh pad 3', w: '40 kg' }, { n: 'Seated row', c: 'Chest pad 5', w: '32.5 kg' }]);
function render() {
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + esc(x.c) + '</small></div><button class="w" data-w="' + i + '">' + esc(x.w || '–') + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add your first machine.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.w && s[d.w]) { const v = prompt('Weight on ' + s[d.w].n, s[d.w].w); if (v) s[d.w].w = v; } if (d.x) s.splice(d.x, 1); keep('gym', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, c: $('c').value.trim(), w: $('w').value.trim() }); $('n').value = $('c').value = $('w').value = ''; keep('gym', s); render(); };
render();`);

  A('workmiles', 'out', 'Work Miles', 'map', '#2f6fe4',
    '142 miles this month, $99.40 to claim.',
    'Log the miles you drive for work as you go. It adds up the month and works out what to claim at your rate, so the expense form takes a minute.',
    'mileage miles expenses expense work business drive driving claim reimburse rate tax',
    `.tot{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.tot div{padding:14px}.tot b{display:block;font:600 26px var(--serif)}.tot small{color:var(--mute);font-size:13px}
.rate{margin-top:10px;font-size:14px}.rate button{min-height:32px;padding:4px 10px;font-size:14px;margin-left:6px}${two}.row2 input:last-child{width:90px;flex:none}`,
    `<h1>Work Miles</h1><div class="tot" id="tot"></div><div class="rate mute" id="rate"></div><div class="list" id="list"></div>
<form class="add" id="f"><div class="row2"><input id="w" placeholder="Where, e.g. Client in Newark"><input id="m" type="number" min="0" step="0.1" placeholder="Miles"></div><button class="primary">Log</button></form>`,
    `let s = load('workmiles', { rate: 0.7, trips: [{ at: +daysAgo(1), w: 'Site visit, Paterson', m: 38 }, { at: +daysAgo(3), w: 'Client lunch, Hoboken', m: 22 }, { at: +daysAgo(8), w: 'Warehouse and back', m: 61 }, { at: +daysAgo(12), w: 'Bank, then the print shop', m: 21 }] });
function render() {
  const n = new Date(), mo = s.trips.filter((t) => new Date(t.at).getMonth() === n.getMonth() && new Date(t.at).getFullYear() === n.getFullYear());
  const mi = mo.reduce((a, t) => a + t.m, 0);
  $('tot').innerHTML = '<div class="card"><b>' + mi.toFixed(1).replace('.0', '') + '</b><small>miles this month</small></div><div class="card"><b>$' + (mi * s.rate).toFixed(2) + '</b><small>to claim</small></div>';
  $('rate').innerHTML = 'At $' + s.rate.toFixed(3).replace(/0$/, '') + ' a mile<button id="r">Change</button>';
  $('r').onclick = () => { const r = parseFloat(prompt('Rate per mile, in dollars', s.rate)); if (r > 0) { s.rate = r; keep('workmiles', s); render(); } };
  $('list').innerHTML = s.trips.map((t, i) => '<div class="card item"><div class="t"><b>' + esc(t.w) + '</b><small>' + short(t.at) + ' · ' + t.m + ' mi</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.trips.splice(x, 1); keep('workmiles', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(), m = +$('m').value; if (!w || !m) return; s.trips.unshift({ at: Date.now(), w, m }); $('w').value = $('m').value = ''; keep('workmiles', s); render(); };
render();`);

  A('spotted', 'out', 'Spotted', 'leaf', '#178a4e',
    'Your own bird list, and where you saw them.',
    'Every bird (or butterfly, or rare car) you’ve spotted, with where and when you first saw it. Tap Again each time you see one, and watch the list grow.',
    'birds bird birdwatching birding spotted spotting wildlife nature list sightings butterflies',
    `.n{font:600 34px var(--serif)}.c{min-width:40px;text-align:center;font-weight:600}${two}`,
    `<h1>Spotted</h1><div class="mute"><span class="n" id="n"></span> kinds so far</div><div class="list" id="list"></div>
<form class="add" id="f"><div class="row2"><input id="w" placeholder="What, e.g. Blue jay"><input id="p" placeholder="Where"></div><button class="primary">Add</button></form>`,
    `let s = load('spotted', [{ w: 'Red-tailed hawk', p: 'Over the highway', at: +daysAgo(2), c: 3 }, { w: 'Northern cardinal', p: 'Back fence', at: +daysAgo(40), c: 11 }, { w: 'Great blue heron', p: 'Reservoir path', at: +daysAgo(75), c: 2 }, { w: 'Cedar waxwing', p: 'Park, by the holly', at: +daysAgo(9), c: 1 }]);
function render() {
  $('n').textContent = s.length;
  s.sort((a, b) => b.at - a.at);
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.w) + '</b><small>First seen ' + short(x.at) + (x.p ? ' · ' + esc(x.p) : '') + '</small></div><span class="c">' + x.c + '×</span><button data-a="' + i + '">Again</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add the first thing you spot.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.a && s[d.a]) s[d.a].c++; if (d.x) s.splice(d.x, 1); keep('spotted', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(); if (!w) return; s.push({ w, p: $('p').value.trim(), at: Date.now(), c: 1 }); $('w').value = $('p').value = ''; keep('spotted', s); render(); };
render();`);

  return list;
}
