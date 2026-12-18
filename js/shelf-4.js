// Shelf, part four: fifteen more small, oddly specific tools for the people around you and for yourself.
// Same rules as more-apps.js. Copy inside app code uses ’ so the template strings stay simple.
import { H } from './more-apps.js';

export function shelf4(doc) {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input{min-width:0}';
  const money = `const $$ = (n) => { n = Math.round(n * 100) / 100; return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
`;

  /* ---------------- With people ---------------- */

  A('pocket', 'money', 'Allowance', 'piggy-bank', '#ca8a04',
    'Dishes is a dollar. Bins is fifty cents.',
    'Set what each chore is worth, tap it when a kid does it, and their total adds up. Pay out at the end of the week and it starts again.',
    'pocket money allowance kids children chores chore jobs pay reward family',
    `.kid{padding:16px;margin-top:14px}.kid .h{display:flex;justify-content:space-between;align-items:baseline}.kid h2{font:600 22px var(--serif);margin:0}.kid .b{font:600 28px var(--serif);color:var(--accent)}
.ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.ch button{min-height:40px;padding:8px 12px;font-size:15px}.pay{margin-top:12px;width:100%}.last{font-size:14px;color:var(--mute);margin-top:8px}
h3{font:600 18px var(--serif);margin:24px 0 0}${two}.row2 input:last-child{width:90px;flex:none}`,
    `<h1>Allowance</h1><div class="mute">Tap a chore under whoever did it.</div><div id="kids"></div>
<h3>Chores</h3><form class="add" id="f"><div class="row2"><input id="c" placeholder="Chore"><input id="v" type="number" step="0.25" min="0" placeholder="$"></div><button class="primary">Add</button></form>
<form class="add" id="fk"><input id="k" placeholder="Add a kid"><button>Add</button></form>`,
    money + `let s = load('pocket', { chores: [{ c: 'Dishes', v: 1 }, { c: 'Bins out', v: 0.5 }, { c: 'Make bed', v: 0.25 }, { c: 'Walk the dog', v: 1 }], kids: [{ n: 'Ava', log: [{ c: 'Dishes', v: 1, at: +daysAgo(1) }, { c: 'Make bed', v: 0.25, at: +daysAgo(1) }, { c: 'Walk the dog', v: 1, at: +daysAgo(2) }] }, { n: 'Leo', log: [{ c: 'Bins out', v: 0.5, at: +daysAgo(3) }] }] });
function render() {
  $('kids').innerHTML = s.kids.map((k, i) => { const t = k.log.reduce((a, x) => a + x.v, 0), l = k.log[k.log.length - 1];
    return '<div class="card kid"><div class="h"><h2>' + esc(k.n) + '</h2><span class="b">' + $$(t) + '</span></div><div class="ch">' + s.chores.map((c, j) => '<button data-k="' + i + '" data-c="' + j + '">' + esc(c.c) + ' · ' + $$(c.v) + '</button>').join('') + '</div>' + (l ? '<div class="last">Last: ' + esc(l.c) + ', ' + short(l.at) + '</div>' : '') + (t ? '<button class="primary pay" data-p="' + i + '">Paid ' + $$(t) + '</button>' : '') + '</div>'; }).join('');
}
$('kids').onclick = (e) => { const d = e.target.dataset; if (d.c && s.kids[d.k]) { const c = s.chores[d.c]; s.kids[d.k].log.push({ c: c.c, v: c.v, at: Date.now() }); } if (d.p && s.kids[d.p]) s.kids[d.p].log = []; keep('pocket', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const c = $('c').value.trim(), v = +$('v').value; if (!c || !v) return; s.chores.push({ c, v }); $('c').value = $('v').value = ''; keep('pocket', s); render(); };
$('fk').onsubmit = (e) => { e.preventDefault(); const n = $('k').value.trim(); if (!n) return; s.kids.push({ n, log: [] }); $('k').value = ''; keep('pocket', s); render(); };
render();`);

  /* ---------------- Just for you ---------------- */

  A('glasses', 'health', 'Water Intake', 'droplets', '#0e7490',
    'Five of eight glasses of water today.',
    'Tap once for each glass of water. The jar fills as you go, starts fresh each morning, and shows the past week so you can see the dry days.',
    'water drink drinking hydration hydrate glasses health daily habit',
    `.big{text-align:center;padding:24px 16px;margin-top:18px}.big b{font:600 54px var(--serif)}.dots{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:14px 0}
.dots span{width:26px;height:34px;border-radius:3px 3px 7px 7px;box-shadow:inset 0 0 0 1.5px var(--accent)}.dots span.on{background:var(--accent)}
.r{display:flex;gap:10px}.r button{flex:1}.wk{display:flex;align-items:flex-end;gap:8px;height:90px;margin-top:22px}.wk div{flex:1;text-align:center;font-size:12px;color:var(--mute)}.wk i{display:block;background:var(--accent);border-radius:3px;margin-bottom:4px;opacity:.8}`,
    `<h1>Water Intake</h1><div class="card big"><b id="n"></b><span class="mute" id="of"></span><div class="dots" id="dots"></div><div class="r"><button id="minus">Undo</button><button class="primary" id="plus">+ A glass</button></div></div><div class="wk" id="wk"></div>
<button id="goal" style="width:100%;margin-top:16px">Change the goal</button>`,
    `let s = load('glasses', { goal: 8, days: (() => { const o = {}; [6, 8, 4, 7, 8, 5].forEach((n, i) => (o[dayKey(daysAgo(i + 1))] = n)); o[dayKey()] = 5; return o; })() });
function render() {
  const n = s.days[dayKey()] || 0;
  $('n').textContent = n; $('of').textContent = ' of ' + s.goal + (n >= s.goal ? ', done for today' : '');
  $('dots').innerHTML = Array.from({ length: Math.max(s.goal, n) }, (_, i) => '<span class="' + (i < n ? 'on' : '') + '"></span>').join('');
  $('wk').innerHTML = Array.from({ length: 7 }, (_, i) => { const d = daysAgo(6 - i), v = s.days[dayKey(d)] || 0; return '<div><i style="height:' + Math.min(v / s.goal, 1) * 64 + 'px"></i>' + d.toLocaleDateString(undefined, { weekday: 'narrow' }) + '</div>'; }).join('');
}
const bump = (d) => { const k = dayKey(); s.days[k] = Math.max(0, (s.days[k] || 0) + d); keep('glasses', s); render(); };
$('plus').onclick = () => bump(1); $('minus').onclick = () => bump(-1);
$('goal').onclick = () => { const g = parseInt(prompt('Glasses a day', s.goal)); if (g > 0) { s.goal = g; keep('glasses', s); render(); } };
render();`);

  A('pagepace', 'health', 'Reading Goal', 'bookmark', '#6550e8',
    '18 pages a day to finish by book club.',
    'Add the book you’re reading, how many pages it has and when you want to finish. Update your page and it tells you how many pages a day you need from here.',
    'reading read book books pages book club finish goal pace library',
    `.bk{padding:16px;margin-top:14px}.bk .h{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.bk h2{font:600 20px var(--serif);margin:0}
.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.pace{font-weight:600}
.r{display:flex;gap:8px;margin-top:12px}.r button{flex:1;min-height:42px;padding:8px}.add{flex-wrap:wrap}.add input{flex:1 1 28%}`,
    `<h1>Reading Goal</h1><div class="mute">Pages a day to finish on time.</div><div id="list"></div>
<form class="add" id="f"><input id="t" placeholder="Book"><input id="p" type="number" min="1" placeholder="Pages"><input id="b" type="date" aria-label="Finish by"><button class="primary">Add</button></form>`,
    `let s = load('pagepace', [{ t: 'The Overstory', p: 502, at: 214, by: +daysAgo(-16) }, { t: 'Piranesi', p: 245, at: 40, by: +daysAgo(-30) }]);
function render() {
  $('list').innerHTML = s.map((x, i) => { const left = Math.max(0, x.p - x.at), days = Math.max(1, daysBetween(new Date(), x.by)), done = left === 0;
    return '<div class="card bk"><div class="h"><h2>' + esc(x.t) + '</h2><span class="mute">' + x.at + ' / ' + x.p + '</span></div><div class="bar"><i style="width:' + (x.at / x.p) * 100 + '%"></i></div><div class="' + (done ? 'mute' : 'pace') + '">' + (done ? 'Finished' : Math.ceil(left / days) + ' pages a day to finish by ' + short(x.by)) + '</div><div class="r"><button data-a="' + i + '" data-n="10">+10</button><button data-a="' + i + '" data-n="25">+25</button><button data-g="' + i + '">On page…</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add the book you’re reading.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.a && s[d.a]) s[d.a].at = Math.min(s[d.a].p, s[d.a].at + +d.n); if (d.g && s[d.g]) { const p = parseInt(prompt('What page are you on?', s[d.g].at)); if (p >= 0) s[d.g].at = Math.min(p, s[d.g].p); } if (d.x) s.splice(d.x, 1); keep('pagepace', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const t = $('t').value.trim(), p = +$('p').value; if (!t || !p) return; s.push({ t, p, at: 0, by: $('b').value ? +toDate($('b').value) : +daysAgo(-14) }); $('t').value = $('p').value = $('b').value = ''; keep('pagepace', s); render(); };
render();`);

  A('savingfor', 'money', 'Savings Goals', 'target', '#178a4e',
    '$640 of $1,200 for the new bike.',
    'One jar per thing you’re saving for. Add money as you put it aside and watch each jar fill, with how much is left to go.',
    'saving savings save money goal jar budget target fund holiday bike',
    `.g{padding:16px;margin-top:14px}.g .h{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.g h2{font:600 20px var(--serif);margin:0}
.bar{height:12px;border-radius:6px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.r{display:flex;gap:8px;margin-top:10px}.r button{flex:1;min-height:42px;padding:8px}
${two}.row2 input:last-child{width:110px;flex:none}`,
    `<h1>Savings Goals</h1><div class="mute">Put a little in each time.</div><div id="list"></div>
<form class="add" id="f"><div class="row2"><input id="n" placeholder="Saving for"><input id="g" type="number" min="1" placeholder="Goal $"></div><button class="primary">Add</button></form>`,
    money + `let s = load('savingfor', [{ n: 'New bike', g: 1200, have: 640 }, { n: 'Lisbon in May', g: 2000, have: 350 }, { n: 'Rainy day', g: 1000, have: 1000 }]);
function render() {
  $('list').innerHTML = s.map((x, i) => '<div class="card g"><div class="h"><h2>' + esc(x.n) + '</h2><b>' + $$(x.have) + '</b></div><div class="bar"><i style="width:' + Math.min(x.have / x.g, 1) * 100 + '%"></i></div><small class="mute">' + (x.have >= x.g ? 'There. ' + $$(x.g) + ' saved.' : $$(x.g - x.have) + ' to go of ' + $$(x.g)) + '</small><div class="r"><button data-a="' + i + '" data-v="20">+$20</button><button data-a="' + i + '" data-v="50">+$50</button><button data-o="' + i + '">Other…</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">What are you saving for?</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.a && s[d.a]) s[d.a].have += +d.v; if (d.o && s[d.o]) { const v = parseFloat(prompt('Amount to add (use minus to take out)')); if (v) s[d.o].have = Math.max(0, s[d.o].have + v); } if (d.x) s.splice(d.x, 1); keep('savingfor', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), g = +$('g').value; if (!n || !g) return; s.push({ n, g, have: 0 }); $('n').value = $('g').value = ''; keep('savingfor', s); render(); };
render();`);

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

  A('spending', 'money', 'Spending', 'wallet', '#178a4e',
    '$312 left this month. About $24 a day.',
    'Set a monthly budget and log what you spend as you go. It shows what’s left for the month and how much that leaves for each remaining day. Starts fresh on the 1st.',
    'budget spending money expenses spend month monthly track tracker cash',
    `.big{text-align:center;padding:22px 16px;margin-top:18px}.big b{display:block;font:600 46px var(--serif)}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:14px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}
.over{color:#b8441f}.amt{font-weight:600;white-space:nowrap}.b{margin-top:10px;font-size:14px}.b button{min-height:32px;padding:4px 10px;font-size:14px;margin-left:6px}${two}.row2 input:last-child{width:100px;flex:none}`,
    `<h1>Spending</h1><div class="card big"><span class="mute">Left this month</span><b id="left"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="sub"></span></div><div class="b mute" id="b"></div>
<form class="add" id="f"><div class="row2"><input id="n" placeholder="What, e.g. Groceries"><input id="a" type="number" min="0" step="0.01" placeholder="$"></div><button class="primary">Add</button></form><div class="list" id="list"></div>`,
    money + `let s = load('spending', { budget: 900, items: [{ n: 'Groceries', a: 86.4, at: +daysAgo(1) }, { n: 'Gas', a: 42, at: +daysAgo(2) }, { n: 'Dinner out', a: 58.5, at: +daysAgo(3) }, { n: 'Groceries', a: 112.3, at: +daysAgo(6) }] });
const thisMonth = (t) => { const a = new Date(t), b = new Date(); return a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear(); };
function render() {
  const now = new Date(), mo = s.items.filter((x) => thisMonth(x.at)), spent = mo.reduce((a, x) => a + x.a, 0), left = s.budget - spent;
  const daysLeft = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - now.getDate() + 1;
  $('left').textContent = $$(left); $('left').className = left < 0 ? 'over' : '';
  $('bar').style.width = Math.min(spent / s.budget, 1) * 100 + '%';
  $('sub').textContent = left < 0 ? 'Over budget by ' + $$(-left) : 'About ' + $$(left / daysLeft) + ' a day for ' + dd(daysLeft);
  $('b').innerHTML = $$(spent) + ' spent of ' + $$(s.budget) + '<button id="cb">Change budget</button>';
  $('cb').onclick = () => { const v = parseFloat(prompt('Monthly budget, in dollars', s.budget)); if (v > 0) { s.budget = v; keep('spending', s); render(); } };
  $('list').innerHTML = mo.map((x) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + short(x.at) + '</small></div><span class="amt">' + $$(x.a) + '</span><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('');
}
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s.items = s.items.filter((x) => x.at !== +at); keep('spending', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim() || 'Spent', a = +$('a').value; if (!a) return; s.items.unshift({ n, a, at: Date.now() }); s.items = s.items.filter((x) => Date.now() - x.at < 400 * 864e5); $('n').value = $('a').value = ''; keep('spending', s); render(); };
render();`);

  A('workout', 'health', 'Workout Log', 'dumbbell', '#4338ca',
    'What did I lift last time?',
    'Log each exercise with your sets and weight. Next time, see what you did before you start, and tap Again to log the same thing in one go.',
    'workout gym exercise lifting weights sets reps fitness training log strength',
    `h2{font:600 18px var(--serif);margin:22px 0 0}.add{flex-wrap:wrap}.add input{flex:1 1 40%}`,
    `<h1>Workout Log</h1><div class="mute">Your last time for each exercise.</div><div class="list" id="last"></div>
<form class="add" id="f"><input id="e" placeholder="Exercise, e.g. Squat"><input id="d" placeholder="e.g. 3 x 8 at 60 kg"><button class="primary">Log</button></form><h2>Today</h2><div class="list" id="today"></div>`,
    `let s = load('workout', [{ e: 'Squat', d: '3 x 8 at 60 kg', at: +daysAgo(2) }, { e: 'Bench press', d: '3 x 8 at 45 kg', at: +daysAgo(2) }, { e: 'Deadlift', d: '3 x 5 at 80 kg', at: +daysAgo(4) }, { e: 'Plank', d: '3 x 45 sec', at: +daysAgo(4) }]);
function render() {
  const lastOf = {}; s.forEach((x) => { if (dayKey(x.at) !== dayKey() && (!lastOf[x.e] || lastOf[x.e].at < x.at)) lastOf[x.e] = x; });
  $('last').innerHTML = Object.values(lastOf).sort((a, b) => b.at - a.at).map((x) => '<div class="card item"><div class="t"><b>' + esc(x.e) + '</b><small>' + esc(x.d) + ' · ' + short(x.at) + '</small></div><button data-again="' + x.at + '">Again</button></div>').join('') || '<p class="empty">Nothing logged before today.</p>';
  $('today').innerHTML = s.filter((x) => dayKey(x.at) === dayKey()).map((x) => '<div class="card item"><div class="t"><b>' + esc(x.e) + '</b><small>' + esc(x.d) + '</small></div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Nothing yet today.</p>';
}
$('last').onclick = (e) => { const a = e.target.dataset.again; if (!a) return; const x = s.find((y) => y.at === +a); if (x) { s.push({ e: x.e, d: x.d, at: Date.now() }); keep('workout', s); render(); } };
$('today').onclick = (e) => { const at = e.target.dataset.at; if (at) { s = s.filter((x) => x.at !== +at); keep('workout', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const ex = $('e').value.trim(); if (!ex) return; s.push({ e: ex, d: $('d').value.trim(), at: Date.now() }); $('e').value = $('d').value = ''; keep('workout', s); render(); };
render();`);

  return list;
}
