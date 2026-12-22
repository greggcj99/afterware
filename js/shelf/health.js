// The shelf: health and habits. Each section returns its apps, as { key, cat, name, …, code }.
// Copy inside app code uses ’ so the template strings stay simple.
import { big, checklist, fieldCss, money, numlog, picker, records, ref, seg, timing } from '../engines.js';
import { D, DATE, M, R, calc, f, o, shelfOf, H } from '../kit.js';
import { Z, kit } from '../kit2.js';

export const sections = [];
// Adds a section, with the Afterware version it arrived in.
const add = (since, apps) => sections.push({ since, apps });

/* ---------- Small, personal, oddly specific ---------- */

add(38, (doc) => {
  const app = (meta, css, body, js) => doc(meta, meta.color, css, body, H + js);
  const list = [];
  const add = (o) => list.push(o);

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
});

/* ---------- Oddly specific tools for people and for yourself ---------- */

add(39, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });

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
});

/* ---------- Everyday apps ---------- */

add(41, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input,.row2 select{min-width:0}';
  const big = '.big{text-align:center;padding:24px 16px;margin-top:18px}.big b{display:block;font:600 46px/1.1 var(--serif);margin:6px 0}';
  const hm = `const hm = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
`;
  const beep = `const beep = () => { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination); o.frequency.value = 880; g.gain.value = 0.2; o.start(); o.stop(a.currentTime + 0.5); } catch {} };
const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
`;

  /* ---------------- Health and habits ---------------- */

  A('weight', 'health', 'Weight Log', 'weight', '#2f6fe4',
    'Down 3.4 lb in the last month.',
    'Log your weight whenever you step on the scale. It draws the trend and shows the change over the last month, so one odd day doesn’t throw you.',
    'weight weigh scale lose loss gain body diet health log tracker pounds',
    `${big}.ch{font-weight:600}svg{width:100%;height:120px;margin-top:14px}${two}`,
    `<h1>Weight Log</h1><div class="card big"><span class="mute">Latest</span><b id="now"></b><span class="ch" id="ch"></span><svg id="g" viewBox="0 0 300 100" preserveAspectRatio="none"></svg></div>
<form class="add" id="f"><input id="w" type="number" step="0.1" min="0" placeholder="Today’s weight, lb"><button class="primary">Log</button></form><div class="list" id="list"></div>`,
    `let s = load('weight', [182.4, 181.9, 182.6, 181.2, 180.8, 180.9, 180.1, 179.6, 179.8, 179.0].map((w, i) => ({ at: +daysAgo(36 - i * 4), w })));
function render() {
  s.sort((a, b) => a.at - b.at); const last = s[s.length - 1];
  $('now').textContent = last ? last.w + ' lb' : '–';
  const old = s.find((x) => Date.now() - x.at <= 31 * 864e5);
  const d = last && old && old !== last ? Math.round((last.w - old.w) * 10) / 10 : null;
  $('ch').textContent = d == null ? '' : (d < 0 ? 'Down ' + -d : d > 0 ? 'Up ' + d : 'No change') + (d ? ' lb' : '') + ' in the last month';
  if (s.length > 1) { const ws = s.map((x) => x.w), lo = Math.min(...ws), hi = Math.max(...ws), r = hi - lo || 1;
    $('g').innerHTML = '<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke" points="' + s.map((x, i) => (i / (s.length - 1)) * 300 + ',' + (92 - ((x.w - lo) / r) * 84)).join(' ') + '"/>'; } else $('g').innerHTML = '';
  $('list').innerHTML = s.slice().reverse().slice(0, 12).map((x) => '<div class="card item"><div class="t"><b>' + x.w + ' lb</b><small>' + short(x.at) + '</small></div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('');
}
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s = s.filter((x) => x.at !== +at); keep('weight', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const w = +$('w').value; if (!w) return; s.push({ at: Date.now(), w }); $('w').value = ''; keep('weight', s); render(); };
render();`);

  A('period', 'health', 'Period Tracker', 'heart', '#c2417a',
    'Next period in about 9 days.',
    'Tap when your period starts. It works out your average cycle from your own history and estimates when the next one is due. Everything stays on your phone.',
    'period cycle menstrual menstruation women health tracker calendar ovulation',
    `${big}.r{display:flex;gap:10px;margin-top:12px}.r button{flex:1}`,
    `<h1>Period Tracker</h1><div class="card big"><span class="mute" id="day"></span><b id="next"></b><span class="mute" id="avg"></span></div>
<div class="r"><button class="primary" id="start">Started today</button><button id="pick">Started on…</button></div><input id="d" type="date" style="display:none;margin-top:10px" aria-label="Start date"><div class="list" id="list"></div>`,
    `let s = load('period', [daysAgo(19), daysAgo(48), daysAgo(77), daysAgo(104)].map((d) => dayKey(d)));
function render() {
  s.sort().reverse();
  const gaps = s.slice(0, 6).map((d, i) => (s[i + 1] ? daysBetween(s[i + 1], d) : null)).filter((g) => g && g < 60);
  const avg = gaps.length ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : 28;
  if (!s.length) { $('day').textContent = 'No dates yet'; $('next').textContent = '–'; $('avg').textContent = 'Tap below when your period starts'; }
  else { const day = daysBetween(s[0], new Date()) + 1, left = avg - day + 1;
    $('day').textContent = 'Day ' + day + ' of your cycle';
    $('next').textContent = left > 0 ? 'In ' + dd(left) : left === 0 ? 'Due today' : dd(-left) + ' late';
    $('avg').textContent = 'Average cycle ' + avg + ' days' + (gaps.length ? '' : ' (a guess until you log two)'); }
  $('list').innerHTML = s.slice(0, 12).map((d, i) => '<div class="card item"><div class="t"><b>' + toDate(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + '</b>' + (s[i + 1] ? '<small>' + daysBetween(s[i + 1], d) + '-day cycle</small>' : '') + '</div><button class="x" data-d="' + d + '" aria-label="Remove">✕</button></div>').join('');
}
const add = (k) => { if (!s.includes(k)) s.push(k); keep('period', s); render(); };
$('start').onclick = () => add(dayKey());
$('pick').onclick = () => { $('d').style.display = 'block'; $('d').focus(); };
$('d').onchange = () => { if ($('d').value) add($('d').value); $('d').style.display = 'none'; $('d').value = ''; };
$('list').onclick = (e) => { const d = e.target.dataset.d; if (d) { s = s.filter((x) => x !== d); keep('period', s); render(); } };
render();`);

  A('breathe', 'health', 'Breathing', 'waves', '#0e7490',
    'Breathe in for 4, hold for 4, out for 4.',
    'A calm, guided breathing exercise. Follow the circle: it grows as you breathe in and shrinks as you breathe out. Pick box breathing or the slower 4-7-8.',
    'breathing breathe calm relax relaxation anxiety stress meditation box sleep mindfulness',
    `.stage{height:300px;display:grid;place-items:center;margin-top:10px}.ring{width:120px;height:120px;border-radius:50%;background:var(--accent);opacity:.85;transition:transform 4s ease-in-out;display:grid;place-items:center;color:#fff;font:600 20px var(--serif)}
.ph{text-align:center;font:600 26px var(--serif);min-height:34px}.m{display:flex;gap:8px;margin-top:16px}.m button{flex:1}.m button.on{background:var(--accent);color:#fff}`,
    `<h1>Breathing</h1><div class="mute" id="sub">Find a comfortable spot.</div><div class="stage"><div class="ring" id="ring"></div></div><div class="ph" id="ph"></div>
<div class="m" id="modes"></div><button class="primary" id="go" style="width:100%;margin-top:10px">Start</button>`,
    `const MODES = { box: ['Box, 4-4-4-4', [['Breathe in', 4, 2.2], ['Hold', 4, 2.2], ['Breathe out', 4, 1], ['Hold', 4, 1]]], calm: ['Calm, 4-7-8', [['Breathe in', 4, 2.2], ['Hold', 7, 2.2], ['Breathe out', 8, 1]]] };
let s = load('breathe', { mode: 'box', rounds: 0 }), timer = null, step = 0, left = 0;
function renderModes() { $('modes').innerHTML = Object.entries(MODES).map(([k, [n]]) => '<button data-m="' + k + '" class="' + (k === s.mode ? 'on' : '') + '">' + n + '</button>').join(''); $('sub').textContent = s.rounds ? s.rounds + ' rounds so far' : 'Find a comfortable spot.'; }
function tick() {
  const ph = MODES[s.mode][1];
  if (left <= 0) { if (step === ph.length) { step = 0; s.rounds++; keep('breathe', s); renderModes(); } const [n, sec, scale] = ph[step++]; left = sec; $('ph').textContent = n; $('ring').style.transitionDuration = sec + 's'; $('ring').style.transform = 'scale(' + scale + ')'; }
  $('ring').textContent = left--;
}
function stop() { clearInterval(timer); timer = null; $('go').textContent = 'Start'; $('ph').textContent = ''; $('ring').textContent = ''; $('ring').style.transform = 'scale(1)'; }
$('go').onclick = () => { if (timer) return stop(); step = 0; left = 0; tick(); timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; };
$('modes').onclick = (e) => { const m = e.target.dataset.m; if (m) { s.mode = m; keep('breathe', s); stop(); renderModes(); } };
renderModes();`);

  A('bp', 'health', 'Blood Pressure', 'heart-pulse', '#d93f4c',
    'Your readings, and your average this week.',
    'Log each blood pressure reading with your pulse. It shows your 7-day average and keeps a tidy list to show your doctor. A record, not medical advice.',
    'blood pressure bp heart pulse health doctor log readings systolic diastolic hypertension',
    `${big}.add{flex-wrap:wrap}.add input{flex:1 1 28%}.bpv{font:600 20px var(--serif)}`,
    `<h1>Blood Pressure</h1><div class="card big"><span class="mute">7-day average</span><b id="avg"></b><span class="mute" id="n"></span></div>
<form class="add" id="f"><input id="sy" type="number" placeholder="Top (sys)"><input id="di" type="number" placeholder="Bottom (dia)"><input id="pu" type="number" placeholder="Pulse"><button class="primary">Log</button></form><div class="list" id="list"></div>`,
    hm + `let s = load('bp', [[122, 79, 68], [118, 76, 64], [126, 82, 70], [121, 78, 66], [119, 77, 65]].map(([sy, di, pu], i) => ({ at: +daysAgo(i) - 3600e3 * (i + 1), sy, di, pu })));
function render() {
  s.sort((a, b) => b.at - a.at);
  const wk = s.filter((x) => Date.now() - x.at < 7 * 864e5), av = (k) => Math.round(wk.reduce((a, x) => a + x[k], 0) / wk.length);
  $('avg').textContent = wk.length ? av('sy') + '/' + av('di') : '–'; $('n').textContent = wk.length ? 'from ' + wk.length + ' reading' + (wk.length > 1 ? 's' : '') + (wk.some((x) => x.pu) ? ' · pulse ' + av('pu') : '') : 'No readings this week';
  $('list').innerHTML = s.slice(0, 30).map((x) => '<div class="card item"><div class="t"><span class="bpv">' + x.sy + '/' + x.di + '</span><small>' + (x.pu ? ' · pulse ' + x.pu : '') + '<br>' + short(x.at) + ', ' + hm(x.at) + '</small></div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('');
}
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s = s.filter((x) => x.at !== +at); keep('bp', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const sy = +$('sy').value, di = +$('di').value; if (!sy || !di) return; s.push({ at: Date.now(), sy, di, pu: +$('pu').value || 0 }); $('sy').value = $('di').value = $('pu').value = ''; keep('bp', s); render(); };
render();`);

  A('interval', 'health', 'Interval Timer', 'activity', '#ea580c',
    '40 seconds on, 20 off, 8 rounds.',
    'A workout timer for intervals. Set the work time, rest time and rounds, then follow the big countdown. It beeps at every switch so you don’t have to watch.',
    'interval timer hiit tabata workout exercise rounds rest work circuit fitness',
    `.big{text-align:center;padding:26px 16px;margin-top:18px;transition:background .3s}.big b{display:block;font:600 72px/1 var(--serif);font-variant-numeric:tabular-nums;margin:8px 0}.big.work{background:var(--accent);color:#fff}.big.work .mute{color:rgba(255,255,255,.85)}
.set{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}.set label{font-size:13px;color:var(--mute)}.set input{margin-top:4px;text-align:center}`,
    `<h1>Interval Timer</h1><div class="card big" id="box"><span class="mute" id="ph">Ready</span><b id="t"></b><span class="mute" id="rd"></span></div>
<div class="set"><label>Work (sec)<input id="w" type="number" min="1"></label><label>Rest (sec)<input id="r" type="number" min="0"></label><label>Rounds<input id="n" type="number" min="1"></label></div>
<button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>`,
    beep + `let s = load('interval', { w: 40, r: 20, n: 8 }), timer = null, round = 0, work = true, left = 0;
function show() { $('t').textContent = mmss(left); $('rd').textContent = timer ? 'Round ' + round + ' of ' + s.n : s.n + ' rounds'; $('box').className = 'card big' + (timer && work ? ' work' : ''); }
function phase(w) { work = w; left = w ? s.w : s.r; $('ph').textContent = w ? 'Work' : 'Rest'; beep(); }
function tick() {
  if (--left > 0) return show();
  if (work && s.r > 0 && round < s.n) phase(false);
  else if (round < s.n) { round++; phase(true); }
  else { stop(); $('ph').textContent = 'Done. Nice work.'; beep(); }
  show();
}
function stop() { clearInterval(timer); timer = null; $('go').textContent = 'Start'; left = s.w; show(); }
$('go').onclick = () => { if (timer) { stop(); $('ph').textContent = 'Ready'; return; } round = 1; phase(true); timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; show(); };
['w', 'r', 'n'].forEach((k) => { $(k).value = s[k]; $(k).onchange = () => { s[k] = Math.max(k === 'r' ? 0 : 1, +$(k).value || 0); keep('interval', s); if (!timer) { left = s.w; show(); } }; });
left = s.w; show();`);

  A('calories', 'health', 'Calorie Counter', 'apple', '#3f7d3a',
    '1,240 eaten, 760 left today.',
    'Set a daily goal and add what you eat. Foods you’ve logged before come back as one-tap buttons, so most days take a few seconds. Starts fresh every morning.',
    'calories calorie counter food diet eating nutrition track daily goal meals',
    `${big}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.over{color:#b8441f}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.chips button{min-height:38px;padding:7px 11px;font-size:14px}${two}.row2 input:last-child{width:90px;flex:none}.cal{font-weight:600}`,
    `<h1>Calorie Counter</h1><div class="card big"><span class="mute">Left today</span><b id="left"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="sub"></span></div>
<form class="add" id="f"><div class="row2"><input id="n" placeholder="Food"><input id="c" type="number" min="0" placeholder="Cal"></div><button class="primary">Add</button></form><div class="chips" id="chips"></div><div class="list" id="list"></div>
<button id="goal" style="width:100%;margin-top:16px">Change daily goal</button>`,
    `let s = load('calories', { goal: 2000, log: [{ n: 'Oatmeal with banana', c: 350, at: Date.now() - 5 * 36e5 }, { n: 'Turkey sandwich', c: 520, at: Date.now() - 2 * 36e5 }, { n: 'Latte', c: 190, at: Date.now() - 36e5 }, { n: 'Apple', c: 95, at: Date.now() - 30 * 6e4 }] });
function render() {
  const today = s.log.filter((x) => dayKey(x.at) === dayKey()), eaten = today.reduce((a, x) => a + x.c, 0), left = s.goal - eaten;
  $('left').textContent = Math.abs(left).toLocaleString(); $('left').className = left < 0 ? 'over' : '';
  $('bar').style.width = Math.min(eaten / s.goal, 1) * 100 + '%';
  $('sub').textContent = (left < 0 ? 'over · ' : '') + eaten.toLocaleString() + ' eaten of ' + s.goal.toLocaleString();
  const seen = {}; s.log.slice().reverse().forEach((x) => { if (!seen[x.n]) seen[x.n] = x.c; });
  $('chips').innerHTML = Object.entries(seen).slice(0, 8).map(([n, c]) => '<button data-n="' + esc(n) + '" data-c="' + c + '">' + esc(n) + ' · ' + c + '</button>').join('');
  $('list').innerHTML = today.slice().reverse().map((x) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b></div><span class="cal">' + x.c + '</span><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Nothing yet today.</p>';
}
const add = (n, c) => { s.log.push({ n, c, at: Date.now() }); s.log = s.log.filter((x) => Date.now() - x.at < 60 * 864e5); keep('calories', s); render(); };
$('chips').onclick = (e) => { const d = e.target.dataset; if (d.c) add(d.n, +d.c); };
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s.log = s.log.filter((x) => x.at !== +at); keep('calories', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), c = +$('c').value; if (!n || !c) return; add(n, c); $('n').value = $('c').value = ''; };
$('goal').onclick = () => { const g = parseInt(prompt('Daily calorie goal', s.goal)); if (g > 0) { s.goal = g; keep('calories', s); render(); } };
render();`);

  A('focus', 'health', 'Focus Timer', 'brain', '#6550e8',
    '25 minutes on, 5 minutes off.',
    'Work in focused 25-minute blocks with short breaks in between (the Pomodoro method). It counts how many blocks you finish each day.',
    'focus timer pomodoro work study productivity concentrate break tomato',
    `.big{text-align:center;padding:26px 16px;margin-top:18px}.big b{display:block;font:600 72px/1 var(--serif);font-variant-numeric:tabular-nums;margin:8px 0}
.r{display:flex;gap:10px;margin-top:14px}.r button{flex:1}.dots{display:flex;justify-content:center;gap:8px;margin-top:14px}.dots span{width:14px;height:14px;border-radius:50%;background:var(--accent)}`,
    `<h1>Focus Timer</h1><div class="card big"><span class="mute" id="ph"></span><b id="t"></b><div class="dots" id="dots"></div><small class="mute" id="n"></small></div>
<div class="r"><button class="primary" id="go">Start</button><button id="reset">Reset</button><button id="skip">Skip</button></div>`,
    beep + `let s = load('focus', { days: { [dayKey()]: 3 } }), work = true, left = 25 * 60, timer = null;
function show() { $('t').textContent = mmss(left); $('ph').textContent = work ? 'Focus' : 'Break'; const n = s.days[dayKey()] || 0; $('dots').innerHTML = '<span></span>'.repeat(Math.min(n, 12)); $('n').textContent = n ? n + ' done today' : 'None yet today'; }
function next() { if (work) { s.days[dayKey()] = (s.days[dayKey()] || 0) + 1; keep('focus', s); } work = !work; left = (work ? 25 : 5) * 60; beep(); show(); }
function tick() { if (--left <= 0) next(); else show(); }
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; $('go').textContent = 'Resume'; } else { timer = setInterval(tick, 1000); $('go').textContent = 'Pause'; } };
$('reset').onclick = () => { clearInterval(timer); timer = null; work = true; left = 25 * 60; $('go').textContent = 'Start'; show(); };
$('skip').onclick = () => { work = !work; left = (work ? 25 : 5) * 60; show(); };
show();`.replace("{ [dayKey()]: 3 }", "(() => { const o = {}; o[dayKey()] = 3; return o; })()"));

  return list;
});

/* ---------- More everyday apps ---------- */

add(42, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Health and habits ---------------- */

  A('steps', 'health', 'Step Count', 'footprints', '#178a4e', '8,400 steps today, goal 10,000.',
    'Write down your steps from your phone or watch at the end of each day. It shows your weekly average against your goal and the trend over time.',
    'steps walking walk pedometer step count goal 10000 fitness daily',
    numlog({ key: 'steps', title: 'Step Count', placeholder: 'Steps', unit: '', goal: 10000, latest: 'Last logged', seed: [[6, 7200], [5, 9100], [4, 10400], [3, 6800], [2, 11200], [1, 8400]] }));

  A('bloodsugar', 'health', 'Blood Sugar', 'droplet', '#d93f4c', 'Your readings, before and after meals.',
    'Log each blood glucose reading with a note like “before breakfast”. It shows the 7-day average and a trend line to share with your doctor. A record, not medical advice.',
    'blood sugar glucose diabetes reading log mg/dl a1c insulin health',
    numlog({ key: 'bloodsugar', title: 'Blood Sugar', placeholder: 'mg/dL', unit: 'mg/dL', note: 'e.g. Before breakfast', seed: [[3, 104, 'Before breakfast'], [2.7, 142, 'After lunch'], [2, 98, 'Before breakfast'], [1.6, 131, 'After dinner'], [1, 101, 'Before breakfast']] }));

  A('fever', 'health', 'Fever Log', 'thermometer', '#ea580c', '101.2° at 2 pm, gave Tylenol.',
    'When someone’s sick, log each temperature with a note of any medicine given and when. Handy when the doctor asks how the night went.',
    'fever temperature sick illness kids child medicine tylenol ibuprofen log thermometer',
    numlog({ key: 'fever', title: 'Fever Log', placeholder: '°F', unit: '°F', days: 2, latest: 'Latest temperature', note: 'Medicine given, or a note', seed: [[0.6, 101.8, 'Gave ibuprofen'], [0.45, 100.9, ''], [0.3, 101.2, 'Gave Tylenol'], [0.1, 99.6, 'Ate some toast']] }));

  A('running', 'health', 'Running Log', 'zap', '#e4532c', '12.4 miles this week, best pace 8:52.',
    'Log each run with distance and time. It works out your pace and adds up the week and the month.',
    'running run runs jog jogging log distance pace miles km training marathon 5k',
    {
      css: `.st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.st div{padding:14px}.st b{display:block;font:600 26px var(--serif)}.st small{color:var(--mute);font-size:13px}.add input{min-width:0}`,
      body: `<h1>Running Log</h1><div class="st" id="st"></div><form class="add" id="f"><input id="d" type="number" step="0.01" min="0" placeholder="Miles"><input id="t" placeholder="Time, e.g. 28:30"><button class="primary">Log</button></form><div class="list" id="list"></div>`,
      js: `let s = load('running', [[6, 3.1, 1720], [4, 4, 2280], [2, 5.3, 3010], [0, 3.1, 1650]].map(([d, mi, sec]) => ({ at: +daysAgo(d), mi, sec })));
const secs = (t) => t.split(':').reduce((a, x) => a * 60 + (+x || 0), 0);
const clock = (s) => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
function render() {
  s.sort((a, b) => b.at - a.at);
  const wk = s.filter((x) => Date.now() - x.at < 7 * 864e5), mo = s.filter((x) => Date.now() - x.at < 30 * 864e5), sum = (l) => l.reduce((a, x) => a + x.mi, 0);
  const best = s.length ? Math.min(...s.map((x) => x.sec / x.mi)) : 0;
  $('st').innerHTML = '<div class="card"><b>' + sum(wk).toFixed(1) + '</b><small>miles, last 7 days</small></div><div class="card"><b>' + sum(mo).toFixed(1) + '</b><small>miles, last 30 days</small></div><div class="card"><b>' + s.length + '</b><small>runs logged</small></div><div class="card"><b>' + (best ? clock(best) : '–') + '</b><small>best pace a mile</small></div>';
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + x.mi + ' mi in ' + clock(x.sec) + '</b><small>' + short(x.at) + ' · ' + clock(x.sec / x.mi) + ' a mile</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Log your first run.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('running', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const mi = +$('d').value, sec = secs($('t').value); if (!mi || !sec) return; s.push({ at: Date.now(), mi, sec }); $('d').value = $('t').value = ''; keep('running', s); render(); };
render();`,
    });

  A('symptoms', 'health', 'Symptom Diary', 'notebook-pen', '#a63fc9', 'What you felt, when, and how bad.',
    'Write down symptoms as they happen, with a rating from 1 to 5. When you see the doctor, you have dates and details instead of guesses.',
    'symptoms symptom diary health doctor pain headache allergy log journal notes',
    records({ key: 'symptoms', title: 'Symptom Diary', fields: [['n', 'Symptom, e.g. Headache'], ['d', 'Date', 'date'], ['sev', 'How bad, 1–5', 'stars'], ['note', 'Notes']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Nothing logged. Good.',
      seed: [{ n: 'Headache', d: D(-2), sev: 3, note: 'After a long screen day' }, { n: 'Sore throat', d: D(-6), sev: 2, note: '' }, { n: 'Lower back pain', d: D(-11), sev: 4, note: 'After moving boxes' }] }));

  A('appointments', 'health', 'Appointments', 'bell', '#2f6fe4', 'Dentist Tuesday at 3:30.',
    'Doctor, dentist, vet and haircut appointments in one list, soonest first, with how many days away each one is.',
    'appointments appointment doctor dentist vet schedule upcoming reminder visits',
    records({ key: 'appointments', title: 'Appointments', fields: [['n', 'What, e.g. Dentist'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['note', 'Where or note']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# appointments', empty: 'No appointments coming up.',
      seed: [{ n: 'Dentist cleaning', d: D(4), t: '15:30', note: 'Dr. Lee' }, { n: 'Annual physical', d: D(19), t: '09:00', note: 'Bring insurance card' }, { n: 'Vet, Biscuit', d: D(33), t: '11:15', note: 'Vaccines' }] }));

  A('medicalid', 'health', 'Medical Info', 'stethoscope', '#d93f4c', 'Allergies, medicines, blood type.',
    'The medical details you’d want a doctor or paramedic to know: allergies, conditions, medicines, blood type and an emergency contact. Easy to show when filling in forms too.',
    'medical id info information allergies blood type conditions medications emergency contact ice health',
    records({ key: 'medicalid', title: 'Medical Info', fields: [['n', 'Heading, e.g. Allergies'], ['v', 'Details']], count: 'Show this to a doctor or paramedic.', empty: 'Add your allergies and medicines.',
      seed: [{ n: 'Allergies', v: 'Penicillin, peanuts' }, { n: 'Conditions', v: 'Asthma' }, { n: 'Medicines', v: 'Albuterol inhaler as needed' }, { n: 'Blood type', v: 'O positive' }, { n: 'Emergency contact', v: 'Sam, 555-0142' }] }));

  A('stretch', 'health', 'Stretch Break', 'activity', '#0e7490', 'Five stretches, 30 seconds each.',
    'A short guided stretch routine. It shows each stretch for 30 seconds, beeps when it’s time to switch, and you can edit the list.',
    'stretch stretching break desk routine flexibility mobility back neck timer guided',
    {
      css: `${big}.big b{font-size:34px}.t{font:600 60px var(--serif);font-variant-numeric:tabular-nums}.add input{min-width:0}`,
      body: `<h1>Stretch Break</h1><div class="card big"><span class="mute" id="pos"></span><b id="name"></b><div class="t" id="t"></div></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Add a stretch"><button>Add</button></form>`,
      js: timing + `let s = load('stretch', ['Neck rolls', 'Shoulder shrugs', 'Reach for the sky', 'Touch your toes', 'Hip circles']), i = 0, left = 30, timer = null;
function show() { $('pos').textContent = timer ? (i + 1) + ' of ' + s.length : s.length + ' stretches, 30 seconds each'; $('name').textContent = timer ? s[i] : 'Ready'; $('t').textContent = timer ? left : ''; $('list').innerHTML = s.map((x, j) => '<div class="card item"><div class="t" style="font:inherit"><b>' + esc(x) + '</b></div><button class="x" data-x="' + j + '" aria-label="Remove">✕</button></div>').join(''); }
function tick() { if (--left > 0) return show(); beep(); if (++i >= s.length) { stop(); $('name').textContent = 'All done'; return; } left = 30; show(); }
function stop() { clearInterval(timer); timer = null; $('go').textContent = 'Start'; show(); }
$('go').onclick = () => { if (timer) return stop(); if (!s.length) return; i = 0; left = 30; timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; show(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('stretch', s); show(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push(n); $('n').value = ''; keep('stretch', s); show(); };
show();`,
    });

  A('fasting', 'health', 'Fasting Timer', 'hourglass', '#6550e8', '14 hours in. 2 to go.',
    'Tap when you start fasting and when you eat again. It shows how long you’ve been going against your goal, like 16 hours, and keeps a history.',
    'fasting fast intermittent fasting 16:8 timer eat window diet health',
    {
      css: `${big}.bar{height:12px;border-radius:6px;background:rgba(35,32,27,.08);margin:14px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}${seg}`,
      body: `<h1>Fasting Timer</h1><div class="card big"><span class="mute" id="st"></span><b id="t"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="end"></span></div>
<button class="primary" id="go" style="width:100%;margin-top:14px"></button><div class="seg" id="goals"></div><div class="list" id="list"></div>`,
      js: timing + `let s = load('fasting', { goal: 16, start: Date.now() - 14 * 36e5, log: [{ a: Date.now() - 38 * 36e5, b: Date.now() - 22 * 36e5 }, { a: Date.now() - 62 * 36e5, b: Date.now() - 46.5 * 36e5 }] });
const hrs = (ms) => Math.floor(ms / 36e5) + 'h ' + String(Math.floor((ms % 36e5) / 6e4)).padStart(2, '0') + 'm';
function render() {
  const on = s.start, el = on ? Date.now() - on : 0;
  $('st').textContent = on ? 'Fasting since ' + hm(on) : 'Not fasting'; $('t').textContent = on ? hrs(el) : '–';
  $('bar').style.width = Math.min(1, el / (s.goal * 36e5)) * 100 + '%';
  $('end').textContent = on ? (el >= s.goal * 36e5 ? 'Goal reached' : 'Goal at ' + hm(on + s.goal * 36e5)) : s.goal + '-hour goal';
  $('go').textContent = on ? 'End fast' : 'Start fasting';
  $('goals').innerHTML = [12, 14, 16, 18].map((g) => '<button data-g="' + g + '" class="' + (g === s.goal ? 'on' : '') + '">' + g + 'h</button>').join('');
  $('list').innerHTML = s.log.slice().reverse().slice(0, 14).map((x) => '<div class="card item"><div class="t"><b>' + hrs(x.b - x.a) + '</b><small>' + short(x.a) + ', ' + hm(x.a) + ' to ' + hm(x.b) + '</small></div></div>').join('');
}
$('go').onclick = () => { if (s.start) { s.log.push({ a: s.start, b: Date.now() }); s.start = null; } else s.start = Date.now(); keep('fasting', s); render(); };
$('goals').onclick = (e) => { const g = e.target.dataset.g; if (g) { s.goal = +g; keep('fasting', s); render(); } };
render(); setInterval(render, 30000);`,
    });

  A('eyebreak', 'health', 'Eye Break', 'lightbulb', '#0f8a7e', 'Every 20 minutes, look 20 feet away.',
    'Screen strain helper using the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Leave it running while you work and it beeps when it’s time.',
    'eye break eyes screen strain 20 20 20 rule computer work timer reminder',
    {
      css: `${big}.big b{font-size:64px;font-variant-numeric:tabular-nums}.look{background:var(--accent);color:#fff}.look .mute{color:rgba(255,255,255,.85)}`,
      body: `<h1>Eye Break</h1><div class="card big" id="box"><span class="mute" id="ph">Ready</span><b id="t"></b><span class="mute" id="n"></span></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>`,
      js: timing + `let s = load('eyebreak', { days: {} }), timer = null, look = false, left = 1200;
function show() { $('t').textContent = mmss(left); $('ph').textContent = !timer ? 'Ready' : look ? 'Look at something far away' : 'Next break in'; $('box').className = 'card big' + (look ? ' look' : ''); const n = s.days[dayKey()] || 0; $('n').textContent = n + ' break' + (n === 1 ? '' : 's') + ' today'; }
function tick() { if (--left > 0) return show(); beep(); if (look) { s.days[dayKey()] = (s.days[dayKey()] || 0) + 1; keep('eyebreak', s); } look = !look; left = look ? 20 : 1200; show(); }
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; look = false; left = 1200; $('go').textContent = 'Start'; } else { timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; } show(); };
show();`,
    });

  A('gratitude', 'health', 'Gratitude Journal', 'sticky-note', '#ca8a04', 'Three good things, every day.',
    'Each day, write down three things you’re grateful for. It takes a minute, and scrolling back through old days is a lift on a hard one.',
    'gratitude journal diary thankful grateful happiness wellbeing mental health daily writing',
    {
      css: `.today{padding:16px;margin-top:18px}.today input{margin-top:8px}.day{padding:14px 16px}.day b{font:600 16px var(--serif)}.day ol{margin:6px 0 0;padding-left:20px}.n{font:600 26px var(--serif)}`,
      body: `<h1>Gratitude Journal</h1><div class="mute"><span class="n" id="n"></span> days written</div><form class="card today" id="f"><b id="dt"></b><input id="a" placeholder="1."><input id="b" placeholder="2."><input id="c" placeholder="3."><button class="primary" style="width:100%;margin-top:10px">Save today</button></form><div class="list" id="list"></div>`,
      js: `let s = load('gratitude', { '${D(-1)}': ['Long call with my sister', 'Sun came out at lunch', 'Finished the book'], '${D(-2)}': ['Good coffee', 'Kids laughing at dinner', 'Got the report done'] });
function render() {
  const k = dayKey(), t = s[k] || ['', '', ''];
  $('dt').textContent = 'Today, ' + new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }); ['a', 'b', 'c'].forEach((id, i) => { if (document.activeElement !== $(id)) $(id).value = t[i] || ''; });
  $('n').textContent = Object.keys(s).length;
  $('list').innerHTML = Object.keys(s).filter((d) => d !== k).sort().reverse().map((d) => '<div class="card day"><b>' + toDate(d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) + '</b><ol>' + s[d].filter(Boolean).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol></div>').join('');
}
$('f').onsubmit = (e) => { e.preventDefault(); const v = ['a', 'b', 'c'].map((id) => $(id).value.trim()); if (!v.some(Boolean)) return; s[dayKey()] = v; keep('gratitude', s); render(); };
render();`,
    });

  A('drinks', 'health', 'Drinks This Week', 'hash', '#a16207', '6 of your 10-drink limit this week.',
    'Count alcoholic drinks with one tap and set a weekly limit. It shows where you are for the week, which days were dry, and starts fresh every Monday.',
    'alcohol drinks drinking beer wine limit weekly count sober dry cut back health',
    {
      css: `${big}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.over{color:#b8441f}
.r{display:flex;gap:10px;margin-top:14px}.r button{flex:1}.wk{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:18px;text-align:center;font-size:13px;color:var(--mute)}.wk b{display:block;font:600 20px var(--serif);color:var(--fg);padding:10px 0;border-radius:5px;background:var(--card);margin-bottom:4px}.wk b.dry{color:#178a4e}`,
      body: `<h1>Drinks This Week</h1><div class="card big"><span class="mute">This week</span><b id="n"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="sub"></span></div>
<div class="r"><button id="minus">Undo</button><button class="primary" id="plus">+ A drink</button></div><div class="wk" id="wk"></div><button id="lim" style="width:100%;margin-top:16px">Change weekly limit</button>`,
      js: `const mon = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
let s = load('drinks', { limit: 10, days: (() => { const o = {}, m = mon(); [2, 0, 1, 0, 3, 0, 0].forEach((n, i) => { const d = new Date(m); d.setDate(d.getDate() + i); if (d <= new Date() && n) o[dayKey(d)] = n; }); return o; })() });
function render() {
  const m = mon(), days = Array.from({ length: 7 }, (_, i) => { const d = new Date(m); d.setDate(d.getDate() + i); return d; });
  const n = days.reduce((a, d) => a + (s.days[dayKey(d)] || 0), 0);
  $('n').textContent = n; $('n').className = n > s.limit ? 'over' : ''; $('bar').style.width = Math.min(1, n / s.limit) * 100 + '%';
  $('sub').textContent = n > s.limit ? (n - s.limit) + ' over your limit of ' + s.limit : (s.limit - n) + ' left of your limit of ' + s.limit;
  $('wk').innerHTML = days.map((d) => { const v = s.days[dayKey(d)] || 0, fut = d > new Date(); return '<div><b class="' + (!v && !fut ? 'dry' : '') + '">' + (fut ? '·' : v || '✓') + '</b>' + d.toLocaleDateString(undefined, { weekday: 'short' }) + '</div>'; }).join('');
}
const bump = (x) => { const k = dayKey(); s.days[k] = Math.max(0, (s.days[k] || 0) + x); keep('drinks', s); render(); };
$('plus').onclick = () => bump(1); $('minus').onclick = () => bump(-1);
$('lim').onclick = () => { const l = parseInt(prompt('Weekly limit', s.limit)); if (l >= 0) { s.limit = l; keep('drinks', s); render(); } };
render();`,
    });

  A('quitsmoking', 'health', 'Quit Smoking', 'leaf', '#178a4e', '23 days smoke-free. $184 saved.',
    'Set the day you quit and what you used to spend. It counts the smoke-free days and the money you’ve kept, and you can reset if you slip without losing your best run.',
    'quit smoking stop cigarettes vaping vape nicotine smoke free days money saved sober',
    {
      css: `${big}.big b{font-size:60px}.st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.st div{padding:14px;text-align:center}.st b{display:block;font:600 24px var(--serif)}.st small{color:var(--mute);font-size:13px}${fieldCss}`,
      body: `<h1>Quit Smoking</h1><div class="card big"><span class="mute">Smoke-free for</span><b id="d"></b><span class="mute">days</span></div><div class="st" id="st"></div>
<div class="fl"><label>Quit on<input id="q" type="date"></label><label>Spent a day, $<input id="c" type="number" step="0.01" min="0"></label></div><button id="slip" style="width:100%;margin-top:16px">I slipped, start again today</button>`,
      js: money + `let s = load('quitsmoking', { quit: '${D(-23)}', cost: 8, best: 23 });
function render() {
  const d = Math.max(0, daysBetween(s.quit, new Date())); s.best = Math.max(s.best || 0, d);
  $('d').textContent = d; $('q').value = s.quit; if (document.activeElement !== $('c')) $('c').value = s.cost;
  $('st').innerHTML = '<div class="card"><b>' + $$(d * s.cost) + '</b><small>saved so far</small></div><div class="card"><b>' + s.best + '</b><small>days, best run</small></div>';
}
$('q').onchange = () => { if ($('q').value) { s.quit = $('q').value; keep('quitsmoking', s); render(); } };
$('c').oninput = () => { s.cost = +$('c').value || 0; keep('quitsmoking', s); render(); };
$('slip').onclick = () => { if (confirm('Start counting again from today?')) { s.quit = dayKey(); keep('quitsmoking', s); render(); } };
render();`,
    });

  return list;
});

/* ---------- Everyday apps, mostly built on the engines ---------- */

add(43, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Health and habits ---------------- */

  A('restinghr', 'health', 'Resting Heart Rate', 'heart-pulse', '#d93f4c', '62 bpm this morning.',
    'Log your resting heart rate each morning from your watch or by counting. A steady drop often means you’re getting fitter, and a sudden rise can mean you need rest.',
    'resting heart rate pulse bpm fitness health watch morning log trend',
    numlog({ key: 'restinghr', title: 'Resting Heart Rate', placeholder: 'bpm', unit: 'bpm', latest: 'This morning', seed: [[7, 66], [6, 65], [5, 64], [4, 66], [3, 63], [2, 62], [1, 62]] }));

  A('pregnancy', 'health', 'Pregnancy Weeks', 'baby', '#c2417a', 'Week 24. Second trimester.',
    'Enter your due date and it shows how many weeks along you are, the trimester and how many days to go.',
    'pregnancy pregnant due date weeks trimester baby countdown expecting',
    {
      css: `${big}${fieldCss}.bar{height:12px;border-radius:6px;background:rgba(35,32,27,.08);margin:14px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}`,
      body: `<h1>Pregnancy Weeks</h1><div class="card big"><span class="mute" id="tri"></span><b id="wk"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="left"></span></div><div class="fl"><label class="w">Due date<input id="due" type="date"></label></div>`,
      js: `let s = load('pregnancy', { due: '${D(112)}' });
function render() { $('due').value = s.due; const left = daysBetween(new Date(), s.due), along = 280 - left, w = Math.floor(along / 7), d = along % 7;
  $('wk').textContent = along < 0 ? '–' : 'Week ' + w + (d ? ' + ' + d : ''); $('tri').textContent = along < 0 ? '' : w < 13 ? 'First trimester' : w < 27 ? 'Second trimester' : 'Third trimester';
  $('bar').style.width = Math.min(1, Math.max(0, along / 280)) * 100 + '%'; $('left').textContent = left > 0 ? dd(left) + ' to go' : left === 0 ? 'Due today' : dd(-left) + ' past the due date'; }
$('due').onchange = () => { if ($('due').value) { s.due = $('due').value; keep('pregnancy', s); render(); } };
render();`,
    });

  A('contractions', 'health', 'Contraction Timer', 'timer', '#d93f4c', '5 minutes apart, 1 minute long.',
    'Tap when a contraction starts and when it stops. It shows how long each lasts and how far apart they are, the numbers your midwife or doctor will ask for.',
    'contraction timer labor labour pregnancy birth contractions apart duration midwife hospital',
    {
      css: `${big}.st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.st div{padding:14px;text-align:center}.st b{display:block;font:600 24px var(--serif)}.st small{color:var(--mute);font-size:13px}.on{background:var(--accent);color:#fff}`,
      body: `<h1>Contraction Timer</h1><button class="primary" id="go" style="width:100%;min-height:90px;font-size:22px;margin-top:16px"></button><div class="st" id="st"></div><div class="list" id="list"></div><button id="clear" style="width:100%;margin-top:14px">Clear all</button>`,
      js: timing + `let s = load('contractions', [{ a: Date.now() - 16 * 6e4, b: Date.now() - 15 * 6e4 }, { a: Date.now() - 11 * 6e4, b: Date.now() - 10 * 6e4 + 5e3 }, { a: Date.now() - 6 * 6e4, b: Date.now() - 5 * 6e4 + 1e4 }]);
const mm = (ms) => mmss(Math.round(ms / 1000));
function render() {
  const open = s.length && !s[s.length - 1].b; $('go').textContent = open ? 'Stopped (' + mm(Date.now() - s[s.length - 1].a) + ')' : 'Contraction started';
  const done = s.filter((x) => x.b).slice(-6), gaps = done.slice(1).map((x, i) => x.a - done[i].a), avg = (l) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);
  $('st').innerHTML = '<div class="card"><b>' + (gaps.length ? mm(avg(gaps)) : '–') + '</b><small>apart, on average</small></div><div class="card"><b>' + (done.length ? mm(avg(done.map((x) => x.b - x.a))) : '–') + '</b><small>long, on average</small></div>';
  $('list').innerHTML = s.slice().reverse().map((x, i, r) => '<div class="card item"><div class="t"><b>' + hm(x.a) + (x.b ? ' · ' + mm(x.b - x.a) + ' long' : ' · going') + '</b>' + (r[i + 1] ? '<small>' + mm(x.a - r[i + 1].a) + ' after the one before</small>' : '') + '</div></div>').join('');
}
$('go').onclick = () => { const l = s[s.length - 1]; if (l && !l.b) l.b = Date.now(); else s.push({ a: Date.now(), b: 0 }); keep('contractions', s); render(); };
$('clear').onclick = () => { if (confirm('Clear every contraction?')) { s = []; keep('contractions', s); render(); } };
render(); setInterval(render, 1000);`,
    });

  A('measurements', 'health', 'Body Measurements', 'ruler', '#6550e8', 'Waist down an inch since March.',
    'Log your waist, hips, chest and arms now and then. It shows the change since your first entry, which often tells you more than the scale.',
    'body measurements waist hips chest arms inches tape fitness progress weight loss',
    records({ key: 'measurements', title: 'Body Measurements', fields: [['d', 'Date', 'date'], ['waist', 'Waist', 'number', ' in waist'], ['hips', 'Hips', 'number', ' in hips'], ['chest', 'Chest', 'number', ' in chest']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Add your first measurements.',
      seed: [{ d: D(-90), waist: 36, hips: 41, chest: 42 }, { d: D(-45), waist: 35.5, hips: 40.5, chest: 41.5 }, { d: D(-3), waist: 35, hips: 40, chest: 41.5 }] }));

  A('labs', 'health', 'Lab Results', 'stethoscope', '#0f8a7e', 'Cholesterol 182, down from 205.',
    'Keep your blood test and lab results in one place: cholesterol, A1C, vitamin D and the rest. Compare with last time before your appointment.',
    'lab results blood test cholesterol a1c vitamin d thyroid health records doctor numbers',
    records({ key: 'labs', title: 'Lab Results', fields: [['n', 'Test, e.g. Cholesterol'], ['v', 'Result'], ['d', 'Date', 'date']], group: 'n', sort: { k: 'd', desc: true }, count: '# results', empty: 'Add a lab result.',
      seed: [{ n: 'Total cholesterol', v: '182 mg/dL', d: D(-20) }, { n: 'Total cholesterol', v: '205 mg/dL', d: D(-380) }, { n: 'A1C', v: '5.4%', d: D(-20) }, { n: 'Vitamin D', v: '32 ng/mL', d: D(-20) }] }));

  A('vaccines', 'health', 'Vaccination Record', 'heart', '#2f6fe4', 'When was my last tetanus shot?',
    'Your family’s vaccinations with the date and any booster due. Handy for travel, school forms and doctor visits.',
    'vaccines vaccination record shots immunization tetanus flu covid booster travel school',
    records({ key: 'vaccines', title: 'Vaccination Record', fields: [['n', 'Vaccine'], ['who', 'Who'], ['d', 'Date given', 'date'], ['next', 'Booster due']], group: 'who', sort: { k: 'd', desc: true }, count: '# vaccines', empty: 'Add a vaccine.',
      seed: [{ n: 'Flu shot', who: 'Me', d: D(-60), next: 'Next fall' }, { n: 'Tetanus (Tdap)', who: 'Me', d: D(-1500), next: 'In 2031' }, { n: 'MMR, 2nd dose', who: 'Ava', d: D(-700), next: '' }] }));

  A('skincare', 'health', 'Skincare Routine', 'sun', '#ca8a04', 'Cleanser, serum, moisturizer, SPF.',
    'Your morning and evening skincare steps in order, to tick off as you go. Uncheck everything to start fresh tomorrow.',
    'skincare skin care routine morning night evening spf sunscreen moisturizer serum steps',
    checklist({ key: 'skincare', title: 'Skincare Routine', sub: 'In order. Uncheck everything tomorrow.', sections: [['Morning', ['Cleanser', 'Vitamin C serum', 'Moisturizer', 'Sunscreen SPF 30+']], ['Evening', ['Remove makeup', 'Cleanser', 'Retinol (3 nights a week)', 'Night cream']]] }));

  A('therapynotes', 'health', 'Therapy Notes', 'message-circle', '#6550e8', 'Things to bring up on Thursday.',
    'Jot things down as they come up during the week, so you remember them in your next therapy or counselling session. Tick them off once you’ve talked about them.',
    'therapy counselling counseling notes session mental health topics therapist talk about',
    records({ key: 'therapynotes', title: 'Therapy Notes', fields: [['n', 'Something to bring up'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Talked about', note: 'Talked about it' }, count: '# notes', empty: 'Write down what’s on your mind.', stamp: '',
      seed: [{ n: 'Feeling stretched at work since the reorg', d: D(-4), done: 0 }, { n: 'The call with Dad went better', d: D(-2), done: 0 }, { n: 'Sleep has been off', d: D(-10), done: 1 }] }));

  A('goals', 'health', 'Yearly Goals', 'target', '#178a4e', 'Read 20 books: 14 done.',
    'Your goals for the year, each with a number to hit. Add progress as you go and see how far along you are compared with how far through the year it is.',
    'goals goal new year resolutions yearly targets progress tracker habits personal',
    {
      css: `.g{padding:14px 16px}.g .h{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.g small{color:var(--mute)}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:10px 0 6px;overflow:hidden;position:relative}.bar i{display:block;height:100%;background:var(--accent)}.bar u{position:absolute;top:0;bottom:0;width:2px;background:var(--fg);opacity:.5}
.g .r{display:flex;gap:8px;margin-top:8px}.g .r button{min-height:38px;padding:6px 12px}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}.ahead{color:#178a4e}.behind{color:#b8441f}`,
      body: `<h1>Yearly Goals</h1><div class="mute" id="sub"></div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Goal, e.g. Read books"><input id="t" type="number" min="1" placeholder="Target number"><button class="primary">Add</button></form>`,
      js: `let s = load('goals', [{ n: 'Read books', t: 20, v: 14 }, { n: 'Run 300 miles', t: 300, v: 236 }, { n: 'Try new recipes', t: 24, v: 9 }, { n: 'Save $5,000', t: 5000, v: 4200 }]);
function render() {
  const now = new Date(), yr = (now - new Date(now.getFullYear(), 0, 1)) / (365 * 864e5);
  $('sub').textContent = Math.round(yr * 100) + '% of the way through ' + now.getFullYear() + '. The line shows where you’d be on pace.';
  $('list').innerHTML = s.map((g, i) => { const p = Math.min(1, g.v / g.t), diff = p - yr;
    return '<div class="card g"><div class="h"><b>' + esc(g.n) + '</b><span>' + g.v.toLocaleString() + ' / ' + g.t.toLocaleString() + '</span></div><div class="bar"><i style="width:' + p * 100 + '%"></i><u style="left:' + yr * 100 + '%"></u></div><small class="' + (p >= 1 ? 'ahead' : diff >= 0 ? 'ahead' : 'behind') + '">' + (p >= 1 ? 'Done!' : diff >= 0 ? 'Ahead of pace' : 'Behind pace') + '</small><div class="r"><button class="primary" data-a="' + i + '">+1</button><button data-o="' + i + '">Add more…</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add a goal for the year.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.a && s[d.a]) s[d.a].v++; if (d.o && s[d.o]) { const v = parseFloat(prompt('How much to add?')); if (v) s[d.o].v = Math.max(0, s[d.o].v + v); } if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('goals', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), t = +$('t').value; if (!n || !t) return; s.push({ n, t, v: 0 }); $('n').value = $('t').value = ''; keep('goals', s); render(); };
render();`,
    });

  A('journal', 'health', 'Daily Journal', 'notebook', '#7c5a3a', 'A few lines a day.',
    'A simple diary: one entry a day, with a gentle prompt if you’re stuck. Scroll back through past days any time.',
    'journal diary daily writing entries reflect notes day life private',
    {
      css: `.today{padding:16px;margin-top:16px}.today textarea{font:inherit;width:100%;min-height:140px;border:0;background:none;color:var(--fg);outline:none;resize:vertical;margin-top:6px;font-family:var(--serif);font-size:19px;line-height:1.45}.day{padding:14px 16px}.day b{font:600 16px var(--serif)}.day p{margin:6px 0 0;white-space:pre-wrap}.pr{font-style:italic}`,
      body: `<h1>Daily Journal</h1><div class="card today"><b id="dt"></b><div class="mute pr" id="pr"></div><textarea id="t" placeholder="Write a few lines…"></textarea><div class="mute" id="saved" style="font-size:13px"></div></div><div class="list" id="list"></div>`,
      js: `const P = ['What went well today?', 'What’s on your mind?', 'What are you looking forward to?', 'What did you learn today?', 'Who made your day better?', 'What would you do differently?', 'What made you laugh?'];
let s = load('journal', { '${D(-1)}': 'Quiet day. Finished the shelves in the hall and they look great. Pizza with the kids.', '${D(-3)}': 'Hard meeting in the morning, but a good walk at lunch reset things.' });
function render() { const k = dayKey(); $('dt').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }); $('pr').textContent = P[new Date().getDate() % P.length]; if (document.activeElement !== $('t')) $('t').value = s[k] || '';
  $('list').innerHTML = Object.keys(s).filter((d) => d !== k && s[d]).sort().reverse().map((d) => '<div class="card day"><b>' + toDate(d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) + '</b><p>' + esc(s[d]) + '</p></div>').join(''); }
let tm; $('t').oninput = () => { s[dayKey()] = $('t').value; clearTimeout(tm); tm = setTimeout(() => { keep('journal', s); $('saved').textContent = 'Saved'; }, 500); };
render();`,
    });

  A('workoutplan', 'health', 'Workout Plan', 'dumbbell', '#4338ca', 'Monday legs, Wednesday arms.',
    'Your weekly workout plan, day by day. Tick off each exercise as you do it, and uncheck everything to start the next week.',
    'workout plan weekly schedule gym routine exercises training split program days',
    checklist({ key: 'workoutplan', title: 'Workout Plan', sub: 'Uncheck everything each Monday.', sections: [['Monday · legs', ['Squats 3 × 8', 'Lunges 3 × 10', 'Calf raises 3 × 15']], ['Wednesday · upper body', ['Push-ups 3 × 12', 'Rows 3 × 10', 'Shoulder press 3 × 10']], ['Friday · cardio and core', ['Run or bike 30 min', 'Plank 3 × 45 sec', 'Crunches 3 × 15']]] }));

  A('personalbests', 'health', 'Personal Bests', 'trophy', '#e4532c', 'Deadlift 225 lb. 5K in 24:10.',
    'Your best lifts, fastest times and longest distances, with the date you set each one. Update it when you beat it.',
    'personal best records pr pb lifting running fastest heaviest fitness achievements',
    records({ key: 'personalbests', title: 'Personal Bests', fields: [['n', 'What, e.g. 5K'], ['v', 'Best'], ['d', 'Set on', 'date']], right: 'v', sort: { k: 'd', desc: true }, count: '# records', empty: 'Add your first personal best.',
      seed: [{ n: 'Deadlift', v: '225 lb', d: D(-12) }, { n: '5K', v: '24:10', d: D(-40) }, { n: 'Plank', v: '3:05', d: D(-5) }, { n: 'Pull-ups', v: '8 in a row', d: D(-70) }] }));

  A('eyerx', 'health', 'Eye Prescription', 'lightbulb', '#0e7490', 'Your glasses and contact lens numbers.',
    'Your glasses and contact lens prescriptions, written down for ordering online. Ask your optician for the pupillary distance (PD) too.',
    'eye prescription glasses contacts contact lenses optician pd sphere cylinder axis vision order online',
    records({ key: 'eyerx', title: 'Eye Prescription', fields: [['n', 'Line, e.g. Right eye (OD)'], ['v', 'Numbers']], count: 'From your last eye test.', empty: 'Add your prescription.',
      seed: [{ n: 'Right eye (OD)', v: 'SPH −2.25 · CYL −0.50 · AXIS 180' }, { n: 'Left eye (OS)', v: 'SPH −2.00 · CYL −0.75 · AXIS 170' }, { n: 'Pupillary distance', v: '63 mm' }, { n: 'Contacts', v: 'Base curve 8.6, diameter 14.2' }, { n: 'Tested', v: 'March, next test in 2 years' }] }));

  A('c25k', 'health', 'Couch to 5K', 'footprints', '#178a4e', 'Week 3, run 2. You’ve got this.',
    'A nine-week plan that takes you from walking to running 5K, three runs a week. Tick off each run as you do it.',
    'couch to 5k c25k running beginner plan program run walk weeks training',
    checklist({ key: 'c25k', title: 'Couch to 5K', sub: 'Three runs a week. Warm up with a 5-minute walk each time.', sections: [
      ['Week 1', ['Run 1: 60 s run, 90 s walk × 8', 'Run 2: same', 'Run 3: same']], ['Week 2', ['Run 1: 90 s run, 2 min walk × 6', 'Run 2: same', 'Run 3: same']],
      ['Week 3', ['Run 1: 90 s, 3 min run, with walks, × 2', 'Run 2: same', 'Run 3: same']], ['Week 4', ['Run 1: 3, 5, 3, 5 min runs with walks', 'Run 2: same', 'Run 3: same']],
      ['Week 5', ['Run 1: 5 min × 3', 'Run 2: 8 min × 2', 'Run 3: 20 min, no walking']], ['Week 6', ['Run 1: 5, 8, 5 min', 'Run 2: 10 min × 2', 'Run 3: 25 min']],
      ['Week 7', ['Run 1: 25 min', 'Run 2: 25 min', 'Run 3: 25 min']], ['Week 8', ['Run 1: 28 min', 'Run 2: 28 min', 'Run 3: 28 min']], ['Week 9', ['Run 1: 30 min', 'Run 2: 30 min', 'Run 3: 30 min, that’s 5K!']]] }));

  A('firstaid', 'health', 'First Aid Basics', 'heart-pulse', '#d93f4c', 'What to do for burns, cuts and choking.',
    'Plain first aid steps for everyday injuries: cuts, burns, nosebleeds, sprains and choking. Not a replacement for training, and call 911 in an emergency.',
    'first aid basics cuts burns nosebleed sprain choking emergency injury help guide',
    ref({ title: 'First Aid Basics', sub: 'In an emergency, call 911 first.', note: 'A guide only. A first aid course is the best way to be ready.', sections: [
      ['Cuts and scrapes', [['Bleeding', 'Press firmly with a clean cloth for 10 minutes without peeking'], ['Cleaning', 'Rinse with clean water, then cover with a bandage'], ['Get help if', 'It won’t stop bleeding, is deep or gaping, or from an animal bite']]],
      ['Burns', [['Minor burn', 'Cool under running water for 20 minutes. No ice, no butter'], ['Cover', 'Loosely with cling film or a clean dressing'], ['Get help if', 'Larger than your palm, on the face or hands, or the skin is white or charred']]],
      ['Other', [['Nosebleed', 'Sit up, lean forward, pinch the soft part of the nose for 10 minutes'], ['Sprain', 'Rest, ice wrapped in a cloth for 20 minutes, compress, raise it'], ['Choking adult', 'Encourage coughing. If they can’t, 5 back blows, then 5 abdominal thrusts, and call 911']]]] }));

  A('doctorqs', 'health', 'Questions for the Doctor', 'stethoscope', '#2f6fe4', 'Don’t forget to ask about the rash.',
    'Write down questions as you think of them before an appointment, then tick each one off as you ask it. Add the answer so you remember it.',
    'doctor questions appointment ask list health visit physician notes answers',
    records({ key: 'doctorqs', title: 'Questions for the Doctor', fields: [['n', 'Question'], ['a', 'Answer, once asked']], toggle: { k: 'asked', on: 'Asked', note: 'Asked' }, count: '# questions', empty: 'Add a question to ask.',
      seed: [{ n: 'Is the rash on my arm anything to worry about?', a: '', asked: 0 }, { n: 'Should I keep taking vitamin D in summer?', a: '', asked: 0 }, { n: 'When is my next blood test due?', a: 'In 6 months', asked: 1 }] }));

  A('doselog', 'health', 'Dose Log', 'pill', '#a63fc9', 'Ibuprofen at 2 pm. Next at 8.',
    'Log each dose of as-needed medicine like pain relief or fever reducer. It shows when the last dose was and when the next one is allowed, by the gap you set. Always follow the label.',
    'dose log medicine medication ibuprofen tylenol acetaminophen as needed when next dose kids fever pain',
    {
      css: `.m{padding:14px 16px}.m .h{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.m b{font-size:18px}.m small{color:var(--mute)}.ok{color:#178a4e;font-weight:600}.wait{color:#b8441f;font-weight:600}.m .r{display:flex;gap:8px;margin-top:10px}.m .r button{min-height:40px;padding:6px 12px}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Dose Log</h1><div class="mute">Always follow the label or your doctor.</div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Medicine, e.g. Ibuprofen"><input id="g" type="number" min="1" step="0.5" placeholder="Hours between doses"><button class="primary">Add</button></form>`,
      js: timing + `let s = load('doselog', [{ n: 'Ibuprofen', g: 6, log: [Date.now() - 3 * 36e5] }, { n: 'Acetaminophen', g: 4, log: [Date.now() - 5 * 36e5] }]);
function render() {
  $('list').innerHTML = s.map((m, i) => { const last = m.log[m.log.length - 1], next = last ? last + m.g * 36e5 : 0, ok = !last || Date.now() >= next, today = m.log.filter((t) => Date.now() - t < 864e5).length;
    return '<div class="card m"><div class="h"><b>' + esc(m.n) + '</b><span class="' + (ok ? 'ok' : 'wait') + '">' + (ok ? 'OK to take' : 'Next at ' + hm(next)) + '</span></div><small>' + (last ? 'Last dose ' + hm(last) + (new Date(last).toDateString() !== new Date().toDateString() ? ', ' + short(last) : '') : 'No doses yet') + ' · every ' + m.g + 'h · ' + today + ' in the last 24h</small><div class="r"><button class="primary" data-t="' + i + '">Took a dose</button><button data-u="' + i + '">Undo</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add a medicine.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.t && s[d.t]) s[d.t].log.push(Date.now()); if (d.u && s[d.u]) s[d.u].log.pop(); if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); s.forEach((m) => (m.log = m.log.filter((t) => Date.now() - t < 7 * 864e5))); keep('doselog', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, g: +$('g').value || 6, log: [] }); $('n').value = $('g').value = ''; keep('doselog', s); render(); };
render(); setInterval(render, 60000);`,
    });

  return list;
});

/* ---------- Everyday apps, more of them ---------- */

add(44, (doc) => {
  const { list, A } = shelfOf(doc);

  A('allergydiary', 'health', 'Allergy Diary', 'leaf', '#3f7d3a', 'Sneezy on high-pollen days.',
    'Log allergy symptoms, how bad they were and what might have set them off, to spot patterns and show your doctor.',
    'allergy diary hay fever pollen symptoms sneezing log seasonal allergies triggers',
    records({ key: 'allergydiary', title: 'Allergy Diary', fields: [['d', 'Date', 'date'], ['n', 'Symptoms'], ['r', 'How bad 1-5', 'stars'], ['t', 'Possible trigger']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Log how you feel.',
      seed: [{ d: D(-2), n: 'Itchy eyes, sneezing', r: 3, t: 'High pollen' }, { d: D(-5), n: 'Stuffy nose', r: 2, t: 'Cut the grass' }] }));

  A('headache', 'health', 'Headache Log', 'brain', '#6550e8', 'Three this month, mostly Mondays.',
    'Log headaches and migraines: when, how bad, what you took and what might have caused it.',
    'headache migraine log diary pain triggers tracker doctor',
    records({ key: 'headache', title: 'Headache Log', fields: [['d', 'Date', 'date'], ['n', 'What happened, e.g. Migraine, 4 hours'], ['r', 'How bad 1-5', 'stars'], ['t', 'Took, or trigger']], sort: { k: 'd', desc: true }, count: '# headaches logged', empty: 'Log a headache.',
      seed: [{ d: D(-3), n: 'Tension headache, afternoon', r: 2, t: 'Skipped lunch' }, { d: D(-10), n: 'Migraine, 5 hours', r: 4, t: 'Took ibuprofen' }] }));

  A('painlog', 'health', 'Pain Scale', 'activity', '#d93f4c', 'Back pain down to a 3 this week.',
    'Rate your pain from 0 to 10 once or twice a day and see the trend. Useful for physio and doctor visits.',
    'pain scale log chronic pain back knee rating 0 10 trend physio doctor',
    numlog({ key: 'painlog', title: 'Pain Scale', placeholder: '0 to 10', unit: '/10', latest: 'Latest', note: 'Where, or what helped', seed: [[6, 6, 'Lower back'], [4, 5, ''], [2, 4, 'After stretching'], [0, 3, '']] }));

  A('coffeecups', 'health', 'Caffeine Log', 'coffee', '#7c5a3a', 'Coffee at 8, tea at 2.',
    'Log each coffee, tea or energy drink in milligrams, to see how much and how late you have caffeine. Most adults are advised to stay under about 400 mg a day.',
    'caffeine coffee tea energy drink intake mg daily limit tracker',
    numlog({ key: 'coffeecups', title: 'Caffeine Log', placeholder: 'mg (coffee ≈ 95)', unit: 'mg', days: 1, latest: 'Last drink', note: 'What', seed: [[0.3, 95, 'Coffee'], [0.15, 95, 'Coffee'], [0.05, 47, 'Black tea']] }));

  A('protein', 'health', 'Protein Tracker', 'salad', '#3f7d3a', '25 to 30 grams a meal.',
    'Log grams of protein at each meal and see how close you get to a 30-gram-a-meal goal.',
    'protein tracker grams daily goal diet fitness muscle nutrition log',
    numlog({ key: 'protein', title: 'Protein Tracker', placeholder: 'Grams', unit: 'g', goal: 30, days: 1, latest: 'Last meal', note: 'Food', seed: [[0.3, 25, 'Greek yogurt'], [0.12, 35, 'Chicken salad'], [0.02, 22, 'Eggs']] }));

  A('supplements', 'health', 'Vitamins and Supplements', 'pill', '#ca8a04', 'Vitamin D with breakfast.',
    'Your vitamins and supplements, the dose, and when you take them. Tick each off today.',
    'vitamins supplements daily dose vitamin d fish oil magnesium routine',
    records({ key: 'supplements', title: 'Vitamins and Supplements', fields: [['n', 'Name'], ['s', 'Dose'], ['w', 'When, e.g. Breakfast']], group: 'w', toggle: { k: 'took', on: 'Taken', note: 'Taken' }, count: '# supplements, % taken', empty: 'Add a supplement.',
      seed: [{ n: 'Vitamin D', s: '1000 IU', w: 'Breakfast' }, { n: 'Fish oil', s: '1 capsule', w: 'Breakfast' }, { n: 'Magnesium', s: '200 mg', w: 'Bedtime' }] }));

  A('oxygen', 'health', 'Oxygen Level', 'heart-pulse', '#2f6fe4', 'SpO2 97% this morning.',
    'Log readings from a pulse oximeter. Normal is usually 95% or higher; follow your doctor’s advice for your own range.',
    'oxygen level spo2 pulse oximeter saturation readings log breathing',
    numlog({ key: 'oxygen', title: 'Oxygen Level', placeholder: 'SpO2 %', unit: '%', latest: 'Latest reading', note: 'Pulse or note', seed: [[3, 97, ''], [2, 96, ''], [1, 98, ''], [0, 97, 'Pulse 68']] }));

  A('meditation', 'health', 'Meditation Timer', 'moon', '#4338ca', 'Ten quiet minutes.',
    'A simple meditation timer with a soft bell at the start and end, and a count of minutes this week.',
    'meditation timer mindfulness bell calm quiet minutes sit breathe practice',
    {
      css: `${big}${seg}.big b{font-size:72px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Meditation Timer</h1><div class="seg" id="seg"></div><div class="card big"><span class="mute" id="k"></span><b id="t"></b><span class="mute" id="wk"></span></div><button class="primary" id="go" style="width:100%;margin-top:14px">Begin</button>`,
      js: `const bell = () => { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = 528; g.gain.setValueAtTime(0.25, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 3); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 3); } catch {} };
const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const O = [3, 5, 10, 15, 20];
let s = load('meditation', { m: 10, log: [] }), left = s.m * 60, timer = null;
function show() { $('t').textContent = mmss(left); $('k').textContent = timer ? 'Breathe' : 'Sit comfortably';
  const wk = s.log.filter((x) => Date.now() - x.at < 7 * 864e5).reduce((a, x) => a + x.m, 0); $('wk').textContent = wk + ' minutes this week';
  $('seg').innerHTML = O.map((x) => '<button data-m="' + x + '" class="' + (x === s.m ? 'on' : '') + '">' + x + 'm</button>').join(''); }
$('seg').onclick = (e) => { const m = +e.target.dataset.m; if (!m || timer) return; s.m = m; left = m * 60; keep('meditation', s); show(); };
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; left = s.m * 60; $('go').textContent = 'Begin'; return show(); }
  bell(); left = s.m * 60; $('go').textContent = 'End early';
  timer = setInterval(() => { left--; if (left <= 0) { clearInterval(timer); timer = null; left = s.m * 60; bell(); s.log.push({ at: Date.now(), m: s.m }); s.log = s.log.slice(-200); keep('meditation', s); $('go').textContent = 'Begin'; } show(); }, 1000); show(); };
show();`,
    });

  A('yogaposes', 'health', 'Beginner Yoga Poses', 'heart', '#c2417a', 'Child’s pose, downward dog…',
    'A short list of beginner yoga poses with what each is good for. Go gently and skip anything that hurts.',
    'yoga poses beginner stretches flexibility downward dog child pose routine',
    ref({ title: 'Beginner Yoga Poses', sub: 'Hold each for 5 slow breaths.', note: 'Move gently, and stop if anything hurts.', sections: [
      ['Warm up', [['Cat-cow', 'Loosens the spine'], ['Child’s pose', 'Rest and stretch the back'], ['Downward dog', 'Hamstrings, calves and shoulders']]],
      ['Standing', [['Mountain', 'Posture and balance'], ['Warrior II', 'Legs and hips'], ['Tree', 'Balance'], ['Forward fold', 'Hamstrings and back']]],
      ['Floor', [['Bridge', 'Glutes and lower back'], ['Seated twist', 'Spine'], ['Legs up the wall', 'Calming, tired legs'], ['Corpse pose', 'Rest at the end']]]] }));

  A('planktimes', 'health', 'Plank Times', 'timer', '#ea7a24', 'Up to 1 minute 30.',
    'Log how long you held a plank, in seconds, and watch it climb.',
    'plank times core workout seconds hold challenge log progress',
    numlog({ key: 'planktimes', title: 'Plank Times', placeholder: 'Seconds', unit: 's', latest: 'Last plank', days: 14, seed: [[12, 45], [9, 55], [6, 60], [3, 75], [0, 90]] }));

  A('pushups', 'health', 'Push-Up Count', 'dumbbell', '#d93f4c', '25 in a row today.',
    'Log push-ups each day and see your weekly average and trend.',
    'push ups pushups count strength workout log daily challenge',
    numlog({ key: 'pushups', title: 'Push-Up Count', placeholder: 'How many', unit: '', latest: 'Last set', goal: 30, seed: [[6, 15], [5, 18], [3, 20], [1, 22], [0, 25]] }));

  A('sevenmin', 'health', '7-Minute Workout', 'zap', '#0e7490', '12 moves, 30 seconds each.',
    'The classic quick bodyweight circuit: twelve exercises, 30 seconds each with 10 seconds rest. It talks you through it with beeps.',
    'seven minute workout 7 min circuit hiit bodyweight quick exercise timer',
    {
      css: `${big}.big b{font-size:64px;font-variant-numeric:tabular-nums}.big h2{font:600 26px var(--serif);margin:4px 0 0}.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);overflow:hidden;margin-top:12px}.bar i{display:block;height:100%;background:var(--accent)}`,
      body: `<h1>7-Minute Workout</h1><div class="card big"><span class="mute" id="k">Ready?</span><h2 id="ex"></h2><b id="t"></b><div class="bar"><i id="bar"></i></div></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button><div class="mute" id="next" style="margin-top:12px;text-align:center"></div>`,
      js: timing + `const X = ['Jumping jacks', 'Wall sit', 'Push-ups', 'Crunches', 'Step-ups onto a chair', 'Squats', 'Triceps dips on a chair', 'Plank', 'High knees', 'Lunges', 'Push-up and rotate', 'Side plank'];
let i = 0, rest = false, left = 30, timer = null;
function show() { $('ex').textContent = rest ? 'Rest' : X[i]; $('t').textContent = mmss(left); $('k').textContent = timer ? (rest ? 'Next: ' + X[i] : (i + 1) + ' of 12') : 'Ready?';
  $('bar').style.width = ((i + (rest ? 0 : 1 - left / 30)) / 12) * 100 + '%'; $('next').textContent = !rest && X[i + 1] ? 'Then: ' + X[i + 1] : ''; }
function tick() { left--; if (left <= 3 && left > 0) beep(); if (left > 0) return show();
  if (!rest) { if (i === 11) { clearInterval(timer); timer = null; i = 0; left = 30; $('go').textContent = 'Start'; $('ex').textContent = 'Done. Well done!'; $('t').textContent = ''; return; } rest = true; i++; left = 10; }
  else { rest = false; left = 30; } beep(); show(); }
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; i = 0; rest = false; left = 30; $('go').textContent = 'Start'; return show(); } i = 0; rest = false; left = 30; timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; beep(); show(); };
show();`,
    });

  A('morningstretch', 'health', 'Morning Stretches', 'sun', '#ca8a04', 'Five minutes before coffee.',
    'A short stretch routine to wake up stiff muscles. Tick off each one, and it resets for tomorrow.',
    'morning stretches routine stretching flexibility wake up stiff back neck',
    checklist({ key: 'morningstretch', title: 'Morning Stretches', sub: 'About 30 seconds each.', sections: [
      ['Upper body', ['Neck rolls', 'Shoulder rolls', 'Reach for the ceiling', 'Chest opener, hands behind back']],
      ['Lower body', ['Forward fold', 'Hip circles', 'Quad stretch, each leg', 'Calf stretch against a wall']],
      ['Back', ['Cat-cow', 'Knee to chest, each side', 'Gentle twist']]] }));

  A('swimlog', 'health', 'Swim Log', 'waves', '#0e7490', '40 lengths this morning.',
    'Log swims: lengths or distance, time and how it felt.',
    'swim log swimming laps lengths pool distance time fitness',
    records({ key: 'swimlog', title: 'Swim Log', fields: [['d', 'Date', 'date'], ['n', 'Lengths or distance'], ['m', 'Minutes', 'number', ' min'], ['note', 'Note']], sort: { k: 'd', desc: true }, count: '# swims', empty: 'Log a swim.',
      seed: [{ d: D(-1), n: '40 lengths', m: 35, note: 'Freestyle' }, { d: D(-4), n: '1 km', m: 30, note: '' }] }));

  A('bikerides', 'health', 'Bike Rides', 'bike', '#3f7d3a', '62 miles this month.',
    'Log bike rides with distance and time, and see your total distance.',
    'bike rides cycling log miles distance ride bicycle fitness total',
    records({ key: 'bikerides', title: 'Bike Rides', fields: [['n', 'Route'], ['d', 'Date', 'date'], ['mi', 'Miles', 'number', ' mi'], ['m', 'Minutes', 'number', ' min']], sort: { k: 'd', desc: true }, right: 'mi', total: { k: 'mi', label: '# rides' }, empty: 'Log a ride.',
      seed: [{ n: 'River trail loop', d: D(-2), mi: 18, m: 75 }, { n: 'To work and back', d: D(-5), mi: 12, m: 50 }] }));

  A('hikes', 'health', 'Hikes', 'mountain', '#7c5a3a', 'Eagle Peak, 6.2 miles.',
    'Log hikes: the trail, distance, climb and how it went.',
    'hikes hiking log trails miles elevation outdoors walk nature',
    records({ key: 'hikes', title: 'Hikes', fields: [['n', 'Trail'], ['d', 'Date', 'date'], ['mi', 'Miles', 'number', ' mi'], ['r', 'Rating', 'stars']], sort: { k: 'd', desc: true }, count: '# hikes', empty: 'Log a hike.',
      seed: [{ n: 'Eagle Peak', d: D(-8), mi: 6.2, r: 5 }, { n: 'Lakeside loop', d: D(-20), mi: 3, r: 3 }] }));

  A('sleeptips', 'health', 'Better Sleep Checklist', 'bed', '#4338ca', 'Phone out of the bedroom.',
    'Simple sleep habits worth checking off each evening.',
    'better sleep checklist sleep hygiene habits insomnia bedtime routine tips',
    checklist({ key: 'sleeptips', title: 'Better Sleep Checklist', sub: 'Tonight’s wind-down.', sections: [
      ['Daytime', ['Daylight in the morning', 'No caffeine after 2 pm', 'Some exercise']],
      ['Evening', ['Lighter dinner', 'Dim the lights an hour before bed', 'Screens off 30 minutes before']],
      ['Bedroom', ['Cool, dark and quiet', 'Phone out of reach', 'Same bedtime as last night']]] }));

  A('screenings', 'health', 'Checkup Guide', 'stethoscope', '#0e7490', 'When to get what checked.',
    'Common checkups and screenings for adults and how often they’re usually suggested. Your doctor may advise differently.',
    'checkup screenings health guide adults physical dental eye blood pressure cholesterol',
    ref({ title: 'Checkup Guide', sub: 'Typical adult guidance in the US.', note: 'A general guide only. Ask your doctor what’s right for you.', sections: [
      ['Every year or two', [['Physical / wellness visit', 'Yearly'], ['Blood pressure', 'At least every 2 years, yearly from 40'], ['Flu shot', 'Every fall'], ['Skin check', 'Ask your doctor']]],
      ['Regularly', [['Dental cleaning', 'Every 6 months'], ['Eye exam', 'Every 1–2 years'], ['Cholesterol', 'Every 4–6 years, more often with risk']]],
      ['By age', [['Colorectal screening', 'From 45'], ['Mammogram', 'Every 2 years from 40'], ['Cervical screening', '21 to 65'], ['Bone density', 'Women from 65']]]] }));

  A('energy', 'health', 'Energy Level', 'zap', '#ca8a04', 'A 7 out of 10 today.',
    'Rate your energy from 1 to 10 each day to see what helps and what drains you.',
    'energy level tracker tired fatigue rating daily mood log',
    numlog({ key: 'energy', title: 'Energy Level', placeholder: '1 to 10', unit: '/10', latest: 'Today', note: 'What helped or hurt', seed: [[4, 5, 'Bad sleep'], [3, 6, ''], [2, 8, 'Went for a run'], [1, 7, ''], [0, 7, '']] }));

  A('stress', 'health', 'Stress Check', 'brain', '#6550e8', 'Down to a 4 after the weekend.',
    'Rate your stress from 1 to 10 and note what’s on your mind. Seeing the trend helps.',
    'stress check level tracker anxiety rating mental health log',
    numlog({ key: 'stress', title: 'Stress Check', placeholder: '1 to 10', unit: '/10', latest: 'Latest', note: 'What’s on your mind', seed: [[5, 7, 'Deadline'], [3, 6, ''], [1, 4, 'Weekend off'], [0, 4, '']] }));

  A('sobriety', 'health', 'Sober Days', 'sun', '#0f8a7e', '127 days and counting.',
    'Count the days since you stopped drinking (or anything else), with milestones and money saved.',
    'sober days sobriety counter alcohol free quit drinking recovery milestones',
    {
      css: `${big}.big b{font-size:72px}.fl2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.fl2 label{font-size:13px;color:var(--mute)}.fl2 input{margin-top:4px;width:100%}.ms{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}.ms span{padding:5px 10px;border-radius:6px;font-size:14px;background:var(--card);box-shadow:inset 0 0 0 1px var(--rule);color:var(--mute)}.ms span.on{background:var(--accent);color:#fff;box-shadow:none}`,
      body: `<h1>Sober Days</h1><div class="card big"><span class="mute" id="k">days</span><b id="n"></b><span class="mute" id="sv"></span></div><div class="ms" id="ms"></div>
<div class="fl2"><label>Since<input id="d" type="date"></label><label>Saved per week ($)<input id="w" type="number" min="0" step="any"></label></div><button id="reset" style="width:100%;margin-top:12px">Start again from today</button>`,
      js: `let s = load('sobriety', { d: dayKey(daysAgo(127)), w: 60 });
const MS = [1, 7, 30, 60, 90, 180, 365, 730];
function render() { const n = Math.max(0, daysBetween(s.d, new Date())); $('n').textContent = n.toLocaleString(); $('k').textContent = 'days since ' + short(toDate(s.d));
  $('sv').textContent = s.w ? '$' + Math.round((n / 7) * s.w).toLocaleString() + ' saved' : '';
  $('ms').innerHTML = MS.map((m) => '<span class="' + (n >= m ? 'on' : '') + '">' + (m < 30 ? dd(m) : m < 365 ? m / 30 + (m === 30 ? ' month' : ' months') : m / 365 + (m === 365 ? ' year' : ' years')) + '</span>').join('');
  $('d').value = s.d; $('w').value = s.w; }
$('d').onchange = () => { if ($('d').value) { s.d = $('d').value; keep('sobriety', s); render(); } };
$('w').oninput = () => { s.w = +$('w').value || 0; keep('sobriety', s); render(); };
$('reset').onclick = () => { if (confirm('Start counting again from today? That’s okay. Every day counts.')) { s.d = dayKey(); keep('sobriety', s); render(); } };
render();`,
    });

  A('fooddiary', 'health', 'Food Diary', 'apple', '#3f7d3a', 'What you ate and how you felt.',
    'Write down meals and how you felt afterwards, to find foods that don’t agree with you.',
    'food diary journal meals log symptoms bloating intolerance ibs what i ate',
    records({ key: 'fooddiary', title: 'Food Diary', fields: [['n', 'What you ate'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['f', 'How you felt after']], sort: { k: 'd', desc: true }, count: '# meals logged', empty: 'Log a meal.',
      seed: [{ n: 'Oatmeal with berries', d: D(0), t: '08:00', f: 'Fine' }, { n: 'Pizza', d: D(-1), t: '19:30', f: 'Bloated' }] }));

  A('handwash', 'health', 'Handwashing Timer', 'droplets', '#2f6fe4', '20 seconds, with bubbles.',
    'A 20-second handwashing timer for kids, with the steps on screen so they get every bit.',
    'handwashing timer kids 20 seconds wash hands soap hygiene germs',
    {
      css: `${big}.big b{font-size:90px;font-variant-numeric:tabular-nums}.st{font:600 22px var(--serif);margin-top:6px}`,
      body: `<h1>Handwashing Timer</h1><div class="card big"><span class="mute">Scrub for</span><b id="t">20</b><div class="st" id="st">Wet hands, add soap</div></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start scrubbing</button>`,
      js: timing + `const S = ['Palms', 'Backs of hands', 'Between fingers', 'Thumbs', 'Fingertips', 'Wrists'];
let left = 20, timer = null;
function show() { $('t').textContent = left; $('st').textContent = !timer ? (left === 0 ? 'Rinse and dry. Great job!' : 'Wet hands, add soap') : S[Math.min(5, Math.floor((20 - left) / 3.4))]; }
$('go').onclick = () => { if (timer) return; left = 20; timer = setInterval(() => { left--; if (left <= 0) { left = 0; clearInterval(timer); timer = null; beep(); $('go').textContent = 'Again'; } show(); }, 1000); show(); };
show();`,
    });

  A('calorieneeds', 'health', 'Daily Calorie Needs', 'flame', '#ea7a24', 'About 2,100 a day to stay level.',
    'Estimate the calories your body uses in a day from your age, size and activity, using the Mifflin-St Jeor formula.',
    'calorie needs tdee bmr calculator maintenance weight loss daily calories',
    calc('calorieneeds', 'Daily Calorie Needs', 'An estimate. Everyone is a bit different.',
      f('sex', 'Body', '', o([['m', 'Male'], ['f', 'Female']])) + f('age', 'Age', 40) + f('w', 'Weight (lb)', 170) + f('h', 'Height (in)', 68) + f('act', 'Activity', '', o([['1.2', 'Mostly sitting'], ['1.375', 'Light exercise'], ['1.55', 'Exercise 3–5 days'], ['1.725', 'Very active']]), true),
      R('bmr', 'At rest') + R('lose', 'To lose about 1 lb a week') + M('tdee', 'To stay the same'),
      `function go() { const kg = v('w') * 0.4536, cm = v('h') * 2.54, b = 10 * kg + 6.25 * cm - 5 * v('age') + ($('sex').value === 'm' ? 5 : -161), t = b * (+$('act').value);
  put('bmr', Math.round(b).toLocaleString() + ' cal'); put('tdee', Math.round(t).toLocaleString() + ' cal'); put('lose', Math.round(Math.max(1200, t - 500)).toLocaleString() + ' cal'); }`));

  A('watergoal', 'health', 'Water Goal', 'droplet', '#0e7490', 'About 85 oz for you.',
    'A rough daily water goal from your weight and how much you exercise. Food and other drinks count too.',
    'water goal how much water drink per day hydration ounces calculator',
    calc('watergoal', 'Water Goal', 'A common rule of thumb.',
      f('w', 'Weight (lb)', 170) + f('ex', 'Exercise (minutes a day)', 30),
      R('l', 'In litres') + R('g', 'Glasses (8 oz)') + M('oz', 'Each day'),
      `function go() { const oz = v('w') * 0.5 + (v('ex') / 30) * 12; put('oz', Math.round(oz) + ' oz'); put('l', num(oz * 0.0296) + ' L'); put('g', Math.round(oz / 8) + ''); }`));

  A('onerepmax', 'health', 'One-Rep Max', 'dumbbell', '#23201b', '185 × 5 means about 215.',
    'Estimate your one-rep max from a weight you lifted for several reps, with training weights by percentage.',
    'one rep max 1rm calculator lifting strength training bench squat deadlift',
    calc('onerepmax', 'One-Rep Max', 'Epley formula. Best with 2–10 reps.',
      f('w', 'Weight lifted', 185) + f('r', 'Reps', 5),
      R('p90', '90%') + R('p80', '80%') + R('p70', '70%') + M('m', 'Estimated max'),
      `function go() { const m = v('r') <= 1 ? v('w') : v('w') * (1 + v('r') / 30); put('m', Math.round(m) + ''); [90, 80, 70].forEach((p) => put('p' + p, Math.round((m * p) / 100) + '')); }`));

  A('macros', 'health', 'Macro Split', 'chart-bar', '#6550e8', 'Protein, carbs and fat in grams.',
    'Turn a daily calorie target into grams of protein, carbs and fat for a split you choose.',
    'macros macro calculator protein carbs fat grams split diet calories',
    calc('macros', 'Macro Split', 'Protein and carbs are 4 cal a gram, fat is 9.',
      f('cal', 'Calories a day', 2000) + f('sp', 'Split', '', o([['30-40-30', 'Balanced 30/40/30'], ['40-30-30', 'Higher protein 40/30/30'], ['25-50-25', 'Higher carb 25/50/25'], ['30-20-50', 'Lower carb 30/20/50']])),
      R('p', 'Protein') + R('c', 'Carbs') + M('fa', 'Fat'),
      `function go() { const [p, c, fa] = $('sp').value.split('-').map(Number), cal = v('cal'); put('p', Math.round((cal * p) / 100 / 4) + ' g'); put('c', Math.round((cal * c) / 100 / 4) + ' g'); put('fa', Math.round((cal * fa) / 100 / 9) + ' g'); }`));

  A('stepsmiles', 'health', 'Steps to Miles', 'footprints', '#3f7d3a', '10,000 steps is about 4.7 miles.',
    'Turn a step count into miles and kilometres, using your height to estimate your stride.',
    'steps to miles converter distance walking stride length km pedometer',
    calc('stepsmiles', 'Steps to Miles', 'Stride is estimated from height.',
      f('s', 'Steps', 10000) + f('h', 'Height (in)', 68),
      R('km', 'Kilometres') + M('mi', 'Miles'),
      `function go() { const ft = (v('h') * 0.415) / 12, mi = (v('s') * ft) / 5280; put('mi', num(mi, 2)); put('km', num(mi * 1.609, 2)); }`));

  A('squat30', 'health', '30-Day Squat Challenge', 'target', '#d93f4c', 'Day 12: 70 squats.',
    'A 30-day squat challenge with a number for each day. Check off each day as you go.',
    'squat challenge 30 day fitness legs glutes daily workout plan',
    checklist({ key: 'squat30', title: '30-Day Squat Challenge', sub: 'Rest days are part of it.', sections: [
      ['Week 1', ['Day 1: 50', 'Day 2: 55', 'Day 3: 60', 'Day 4: rest', 'Day 5: 70', 'Day 6: 75', 'Day 7: 80']],
      ['Week 2', ['Day 8: rest', 'Day 9: 100', 'Day 10: 105', 'Day 11: 110', 'Day 12: rest', 'Day 13: 130', 'Day 14: 135']],
      ['Week 3', ['Day 15: 140', 'Day 16: rest', 'Day 17: 150', 'Day 18: 155', 'Day 19: 160', 'Day 20: rest', 'Day 21: 180']],
      ['Weeks 4–5', ['Day 22: 185', 'Day 23: 190', 'Day 24: rest', 'Day 25: 220', 'Day 26: 225', 'Day 27: 230', 'Day 28: rest', 'Day 29: 240', 'Day 30: 250']]] }));

  A('selfcare', 'health', 'Self-Care Ideas', 'smile', '#c2417a', 'Something kind for yourself.',
    'When you need a break, tap for a small, kind thing to do for yourself. Add your own.',
    'self care ideas relax wellbeing mental health break random kind yourself',
    picker({ key: 'selfcare', title: 'Self-Care Ideas', sub: 'Tap for something small and kind.', button: 'What should I do?', items: ['Go for a 10-minute walk', 'Call a friend', 'Take a long shower', 'Read a chapter of a book', 'Make a cup of tea and sit outside', 'Tidy one small space', 'Listen to a favourite album', 'Stretch for five minutes', 'Write down three good things', 'Go to bed early'] }));

  A('waistheight', 'health', 'Waist-to-Height Ratio', 'ruler', '#0e7490', 'Keep your waist under half your height.',
    'A simple health measure: your waist should be less than half your height. Measure your waist at the belly button.',
    'waist to height ratio health measure belly fat calculator',
    calc('waistheight', 'Waist-to-Height Ratio', 'Under 0.5 is the usual healthy target.',
      f('w', 'Waist (in)', 34) + f('h', 'Height (in)', 68),
      R('t', 'Healthy waist up to') + M('r', 'Your ratio'),
      `function go() { const r = v('h') ? v('w') / v('h') : 0; put('r', r.toFixed(2) + (r && r < 0.5 ? ', healthy range' : r ? ', above 0.5' : '')); put('t', num(v('h') / 2) + ' in'); }`));

  A('shoemiles', 'health', 'Shoe Mileage', 'footprints', '#ea7a24', 'Time for new running shoes?',
    'Track miles on each pair of running or walking shoes. Most need replacing around 300 to 500 miles.',
    'shoe mileage running shoes miles replace sneakers tracker',
    records({ key: 'shoemiles', title: 'Shoe Mileage', sub: 'Most shoes last 300–500 miles.', fields: [['n', 'Shoes'], ['mi', 'Miles so far', 'number', ' mi'], ['d', 'Bought', 'date']], sort: { k: 'mi', desc: true }, right: 'mi', count: '# pairs', empty: 'Add a pair of shoes.',
      seed: [{ n: 'Daily trainers', mi: 412, d: D(-240) }, { n: 'Race shoes', mi: 96, d: D(-90) }] }));

  A('blooddonation', 'health', 'Blood Donations', 'heart', '#d93f4c', 'You can give again in 3 weeks.',
    'Log your blood donations and see when you’re next eligible. Whole blood is usually every 56 days in the US.',
    'blood donation donor give blood eligible next date red cross log',
    records({ key: 'blooddonation', title: 'Blood Donations', sub: 'Next date is usually 56 days after whole blood.', fields: [['d', 'Donated on', 'date'], ['k', 'Type, e.g. Whole blood'], ['nx', 'Next eligible', 'date']], sort: { k: 'd', desc: true }, count: '# donations, thank you', empty: 'Log a donation.',
      seed: [{ d: D(-35), k: 'Whole blood', nx: D(21) }, { d: D(-120), k: 'Whole blood', nx: D(-64) }] }));

  A('lenses', 'health', 'Contact Lenses', 'scan-barcode', '#2f6fe4', 'New pair due on the 14th.',
    'When to swap your contact lenses and case, and your prescription for reordering.',
    'contact lenses replace schedule monthly two weekly case prescription reorder',
    records({ key: 'lenses', title: 'Contact Lenses', fields: [['n', 'What, e.g. Monthly lenses'], ['d', 'Replace by', 'date'], ['note', 'Prescription or brand']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Replaced', note: 'Replaced' }, count: '# things to swap', empty: 'Add your lenses.',
      seed: [{ n: 'Monthly lenses', d: D(9), note: 'Air Optix, −2.25 both' }, { n: 'Lens case', d: D(30), note: '' }] }));

  A('healthysnacks', 'health', 'Healthy Snack Ideas', 'apple', '#3f7d3a', 'Apple and peanut butter?',
    'Hungry between meals? Tap for a healthy snack idea, and add the ones you like.',
    'healthy snacks ideas snack between meals nutrition random picker',
    picker({ key: 'healthysnacks', title: 'Healthy Snack Ideas', sub: 'Tap for a snack.', button: 'Snack idea', items: ['Apple with peanut butter', 'Greek yogurt and berries', 'Hummus and carrots', 'A handful of almonds', 'Hard-boiled egg', 'Cheese and whole-grain crackers', 'Banana', 'Popcorn', 'Cottage cheese and pineapple', 'Edamame'] }));

  A('gymbag', 'health', 'Gym Bag', 'briefcase', '#4338ca', 'Did you pack a towel?',
    'What to pack in your gym bag so nothing’s left at home.',
    'gym bag packing checklist workout towel shoes water bottle lock',
    checklist({ key: 'gymbag', title: 'Gym Bag', sub: 'Pack the night before.', sections: [
      ['Wear', ['Workout clothes', 'Shoes', 'Socks']],
      ['Bring', ['Water bottle', 'Towel', 'Headphones', 'Lock', 'Gym card', 'Snack']],
      ['After', ['Change of clothes', 'Shower things', 'Deodorant', 'Bag for wet clothes']]] }));

  return list;
});

/* ---------- Logs, trackers and calculators ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);
  const log = (key, name, icon, color, blurb, about, tags, fields, extra = {}) =>
    A(key, 'health', name, icon, color, blurb, about, tags, records({ key, title: name, sort: { k: 'd', desc: true }, empty: 'Add an entry.', fields, ...extra }));

  log('inhaler', 'Inhaler Use', 'activity', '#0e7490', 'Rescue inhaler twice this week.',
    'Each time you use a rescue inhaler and why, to share with your doctor.',
    'inhaler use asthma rescue puffs log triggers doctor',
    [['d', 'Date', 'date'], ['p', 'Puffs', 'number', ' puffs'], ['w', 'Why, e.g. Running']],
    { count: '# uses', seed: [{ d: D(-1), p: 2, w: 'Cold air' }, { d: D(-4), p: 2, w: 'Running' }] });

  A('peakflow', 'health', 'Peak Flow', 'gauge', '#2f6fe4', '480 this morning.',
    'Log peak flow readings, morning and evening, and see the trend.',
    'peak flow meter readings asthma lung log trend',
    numlog({ key: 'peakflow', title: 'Peak Flow', placeholder: 'L/min', unit: 'L/min', latest: 'Latest', note: 'Morning or evening', seed: [[6, 470, 'AM'], [4, 455, 'AM'], [2, 490, 'PM'], [0, 480, 'AM']] }));

  A('triggerfoods', 'health', 'Trigger Foods', 'apple', '#d93f4c', 'Dairy: bloating, every time.',
    'Foods that seem to upset your stomach or cause symptoms, and how sure you are.',
    'trigger foods ibs intolerance bloating symptoms food sensitivity',
    records({ key: 'triggerfoods', title: 'Trigger Foods', fields: [['n', 'Food'], ['s', 'Symptom'], ['c', 'Sure? (1-5)', 'stars']], sort: { k: 'c', desc: true }, right: 'c', count: '# foods', empty: 'Add a food.',
      seed: [{ n: 'Milk', s: 'Bloating', c: 4 }, { n: 'Onions', s: 'Stomach ache', c: 3 }] }));

  A('fiber', 'health', 'Fibre Tracker', 'leaf', '#3f7d3a', '22 g of 30 today.',
    'Add up your fibre for the day. Most adults should aim for 25 to 35 g.',
    'fiber fibre tracker grams daily goal diet digestion',
    numlog({ key: 'fiber', title: 'Fibre Tracker', placeholder: 'Grams today', unit: 'g', goal: 30, latest: 'Latest day', note: 'Main sources', seed: [[3, 18, ''], [2, 24, 'Oats, beans'], [1, 27, ''], [0, 22, '']] }));

  A('sugar', 'health', 'Added Sugar', 'cake', '#c2417a', '32 g today.',
    'Log added sugar each day. Guidelines suggest under about 25 g (women) or 36 g (men).',
    'added sugar tracker grams daily limit diet',
    numlog({ key: 'sugar', title: 'Added Sugar', placeholder: 'Grams today', unit: 'g', goal: 25, latest: 'Latest day', note: 'Where from', seed: [[3, 40, 'Soda'], [2, 28, ''], [1, 22, ''], [0, 32, 'Dessert']] }));

  A('sodium', 'health', 'Sodium', 'scale', '#7c5a3a', '1,900 mg today.',
    'Daily sodium (salt) intake. The usual limit is 2,300 mg a day.',
    'sodium salt tracker mg daily limit blood pressure diet',
    numlog({ key: 'sodium', title: 'Sodium', placeholder: 'mg today', unit: 'mg', goal: 2300, latest: 'Latest day', note: '', seed: [[3, 2600], [2, 2100], [1, 1800], [0, 1900]] }));

  A('fruitveg', 'health', 'Fruit and Veg', 'carrot', '#ea7a24', '4 of 5 a day.',
    'How many servings of fruit and vegetables you ate each day.',
    'fruit and vegetables servings five a day tracker healthy eating',
    numlog({ key: 'fruitveg', title: 'Fruit and Veg', placeholder: 'Servings', unit: '', goal: 5, latest: 'Latest day', note: '', seed: [[3, 3], [2, 5], [1, 4], [0, 4]] }));

  log('walkinglog', 'Walking Log', 'footprints', '#0f8a7e', '14 miles this week.',
    'Walks you took, how far and how long.',
    'walking log walks miles minutes distance exercise',
    [['d', 'Date', 'date'], ['mi', 'Miles', 'number', ' mi'], ['m', 'Minutes', 'number', ' min']],
    { right: 'mi', total: { k: 'mi', label: '# walks, $ miles' }, seed: [{ d: D(0), mi: 2.1, m: 40 }, { d: D(-1), mi: 3, m: 55 }] });

  log('yogalog', 'Yoga Sessions', 'heart', '#6550e8', '3 sessions this week.',
    'Yoga sessions: what kind, how long and how it felt.',
    'yoga sessions log practice minutes class style',
    [['d', 'Date', 'date'], ['k', 'Kind, e.g. Flow'], ['m', 'Minutes', 'number', ' min']],
    { total: { k: 'm', label: '# sessions, $ minutes' }, seed: [{ d: D(-1), k: 'Gentle flow', m: 30 }, { d: D(-3), k: 'Yin', m: 45 }] });

  log('classlog', 'Gym Classes', 'dumbbell', '#d93f4c', 'Spin on Tuesday, Pilates Thursday.',
    'Fitness classes you went to: spin, Pilates, boxing, dance.',
    'gym classes log fitness spin pilates boxing attendance',
    [['d', 'Date', 'date'], ['n', 'Class'], ['r', 'How hard (1-5)', 'stars']],
    { right: 'r', count: '# classes', seed: [{ d: D(-2), n: 'Spin', r: 4 }, { d: D(-4), n: 'Pilates', r: 3 }] });

  log('climbing', 'Climbing Log', 'mountain', '#b45309', 'Sent a V4!',
    'Climbing sessions and routes or problems you sent, with grades.',
    'climbing log bouldering routes grades sent gym v grade',
    [['d', 'Date', 'date'], ['n', 'Route or problem'], ['g', 'Grade']],
    { toggle: { k: 'sent', on: 'Sent', note: 'Sent' }, count: '# climbs, % sent', seed: [{ d: D(-1), n: 'Blue overhang', g: 'V4' }, { d: D(-1), n: 'Slab corner', g: 'V3' }] });

  log('racketmatches', 'Tennis and Pickleball', 'trophy', '#3f7d3a', 'Won 11–7, 11–9.',
    'Matches you played, who against and the score.',
    'tennis pickleball badminton matches log scores wins losses',
    [['d', 'Date', 'date'], ['n', 'Against'], ['s', 'Score']],
    { toggle: { k: 'won', on: 'Won', note: 'Won' }, count: '# matches, % won', seed: [{ d: D(-2), n: 'Sam', s: '11–7, 11–9' }, { d: D(-6), n: 'Jo and Lee', s: '8–11, 11–6, 9–11' }] });

  log('skidays', 'Ski Days', 'mountain', '#2f6fe4', '9 days on the mountain.',
    'Days skiing or snowboarding: where, the snow, and best run.',
    'ski days snowboard log mountain season snow conditions',
    [['d', 'Date', 'date'], ['n', 'Mountain'], ['s', 'Snow']],
    { count: '# days this season', seed: [{ d: D(-5), n: 'Big Peak', s: 'Fresh powder' }, { d: D(-12), n: 'Local hill', s: 'Icy' }] });

  A('ptexercises', 'health', 'Physio Exercises', 'activity', '#0e7490', '3 sets of 10, twice a day.',
    'Exercises from your physical therapist, with sets and reps, ticked off each day.',
    'physical therapy physio exercises home program sets reps rehab',
    records({ key: 'ptexercises', title: 'Physio Exercises', sub: 'Untick them all each morning.', fields: [['n', 'Exercise'], ['r', 'Sets and reps']], toggle: { k: 'done', on: 'Done', note: 'Done today' }, count: '# exercises, % done', empty: 'Add an exercise.',
      seed: [{ n: 'Heel slides', r: '3 × 10' }, { n: 'Straight leg raise', r: '3 × 10' }, { n: 'Clamshells', r: '2 × 15' }] }));

  log('injuries', 'Injury Log', 'heart-pulse', '#d93f4c', 'Rolled ankle, 3 weeks ago.',
    'Injuries, how they happened, and how recovery is going.',
    'injury log sprain strain recovery sports history',
    [['d', 'Date', 'date'], ['n', 'Injury'], ['h', 'How it happened']],
    { toggle: { k: 'ok', on: 'Healed', note: 'Healed' }, count: '# injuries', seed: [{ d: D(-21), n: 'Rolled ankle', h: 'Trail run' }] });

  A('medcabinet', 'health', 'Medicine Cabinet', 'pill', '#c2417a', 'Cough syrup expired.',
    'What’s in the medicine cabinet and when it expires. Expired ones show in red.',
    'medicine cabinet expiry dates expired pills first aid stock',
    records({ key: 'medcabinet', title: 'Medicine Cabinet', fields: [['n', 'Medicine'], ['d', 'Expires', 'date']], sort: { k: 'd' }, dueIn: 'd', count: '# medicines', empty: 'Add a medicine.',
      seed: [{ n: 'Cough syrup', d: D(-10) }, { n: 'Pain relief', d: D(200) }, { n: 'Allergy tablets', d: D(400) }] }));

  A('refills', 'health', 'Prescription Refills', 'pill', '#2f6fe4', 'Refill due in 5 days.',
    'When each prescription needs refilling, and refills left.',
    'prescription refills due pharmacy medication reminder renew',
    records({ key: 'refills', title: 'Prescription Refills', fields: [['n', 'Medicine'], ['d', 'Refill by', 'date'], ['l', 'Refills left', 'number', ' left']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Refilled', note: 'Refilled' }, count: '# prescriptions', empty: 'Add a prescription.',
      seed: [{ n: 'Blood pressure pill', d: D(5), l: 3 }, { n: 'Inhaler', d: D(30), l: 1 }] }));

  A('mydoctors', 'health', 'My Doctors', 'stethoscope', '#0f8a7e', 'Dentist: Dr Kim, 555-0190.',
    'Your doctors, dentist and specialists, with phone numbers.',
    'my doctors list dentist specialist phone numbers contacts healthcare',
    records({ key: 'mydoctors', title: 'My Doctors', fields: [['n', 'Doctor'], ['k', 'For, e.g. Dentist'], ['p', 'Phone', 'tel']], sort: { k: 'k' }, count: '# doctors', empty: 'Add a doctor.',
      seed: [{ n: 'Dr Patel', k: 'Family doctor', p: '555-0101' }, { n: 'Dr Kim', k: 'Dentist', p: '555-0190' }] }));

  A('skincheck', 'health', 'Skin Check', 'sun', '#ca8a04', 'Mole on left arm: 4 mm, no change.',
    'Moles and spots to keep an eye on, with size and any change. Show your doctor anything that changes.',
    'skin check moles spots size change dermatologist monthly',
    records({ key: 'skincheck', title: 'Skin Check', sub: 'See a doctor about spots that change, bleed or look different.', fields: [['n', 'Spot and where'], ['s', 'Size, e.g. 4 mm'], ['d', 'Checked', 'date']], sort: { k: 'd', desc: true }, count: '# spots', empty: 'Add a spot.',
      seed: [{ n: 'Mole, left forearm', s: '4 mm', d: D(-30) }] }));

  log('menopause', 'Menopause Symptoms', 'thermometer', '#c2417a', '3 hot flashes today.',
    'Hot flashes, sleep and mood, to spot patterns and share with your doctor.',
    'menopause perimenopause symptoms hot flashes night sweats log',
    [['d', 'Date', 'date'], ['n', 'Symptom'], ['r', 'How bad (1-5)', 'stars']],
    { right: 'r', count: '# entries', seed: [{ d: D(0), n: 'Hot flashes ×3', r: 3 }, { d: D(-1), n: 'Night sweats', r: 4 }] });

  A('kickcounter', 'health', 'Kick Counter', 'baby', '#c2417a', '10 kicks in 24 minutes.',
    'Count baby’s movements in late pregnancy. Most count how long 10 movements take. Call your midwife if things change.',
    'kick counter baby movements pregnancy count kicks third trimester',
    {
      css: '.big{text-align:center;padding:26px 16px;margin-top:16px}.big b{display:block;font:600 60px/1 var(--serif);margin:8px 0}.tap{width:100%;min-height:110px;font:600 26px var(--serif);margin-top:12px}',
      body: '<h1>Kick Counter</h1><div class="mute">If movements slow down or change, call your midwife or doctor.</div><div class="card big"><span class="mute" id="t">Tap below at each movement</span><b id="n">0</b><span class="mute">of 10</span></div><button class="primary tap" id="k">Kick!</button><button id="rs" style="width:100%;margin-top:10px">Start again</button><div class="list" id="list"></div>',
      js: `let s = load('kickcounter', { start: 0, n: 0, past: [] }), t;
const mm = (ms) => Math.round(ms / 60000) + ' min';
function show() { $('n').textContent = s.n; $('t').textContent = s.start ? (s.n >= 10 ? '10 movements in ' + mm(s.end - s.start) : 'Counting for ' + mm(Date.now() - s.start)) : 'Tap below at each movement';
  $('list').innerHTML = s.past.slice(0, 10).map((p) => '<div class="card item"><div class="t"><b>' + mm(p.ms) + '</b><small>' + short(p.at) + '</small></div></div>').join(''); }
$('k').onclick = () => { if (s.n >= 10) return; if (!s.start) s.start = Date.now(); s.n++; if (s.n === 10) { s.end = Date.now(); s.past.unshift({ at: s.start, ms: s.end - s.start }); } keep('kickcounter', s); show(); };
$('rs').onclick = () => { s.start = 0; s.n = 0; keep('kickcounter', s); show(); };
setInterval(show, 30000); show();`,
    });

  A('worryjournal', 'health', 'Worry Journal', 'notebook-pen', '#4338ca', 'Did it happen? Mostly no.',
    'Write down a worry, then later mark whether it came true. Seeing how few do can ease anxiety.',
    'worry journal anxiety worries came true cbt write down',
    records({ key: 'worryjournal', title: 'Worry Journal', sub: 'Later, mark the ones that actually happened.', fields: [['n', 'The worry'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, toggle: { k: 'came', on: 'It happened', note: 'It happened' }, count: '# worries, % happened', empty: 'Write a worry down.',
      seed: [{ n: 'The presentation will go badly', d: D(-10) }, { n: 'We’ll miss the flight', d: D(-30) }] }));

  A('thoughtrecord', 'health', 'Thought Record', 'brain', '#6550e8', 'A kinder way to see it.',
    'Write down a hard thought, the evidence for and against it, and a more balanced thought. A common CBT tool.',
    'thought record cbt cognitive behavioral negative thoughts balanced reframe anxiety',
    records({ key: 'thoughtrecord', title: 'Thought Record', fields: [['n', 'The thought'], ['ev', 'Evidence against it'], ['b', 'A more balanced thought']], count: '# thoughts', empty: 'Add a thought.',
      seed: [{ n: 'I always mess things up', ev: 'The project last month went well', b: 'I made one mistake, and I can fix it' }] }));

  log('smallwins', 'Small Wins', 'star', '#ca8a04', 'Called the dentist. Win!',
    'Write down small wins each day. Good for hard weeks.',
    'small wins journal daily achievements positive progress mood',
    [['n', 'The win'], ['d', 'Date', 'date']],
    { count: '# wins', seed: [{ n: 'Called the dentist', d: D(0) }, { n: 'Walked at lunch', d: D(-1) }, { n: 'Cleared my inbox', d: D(-2) }] });

  log('dreams', 'Dream Journal', 'moon', '#4338ca', 'Flying over the old school.',
    'Write down dreams as soon as you wake, before they fade.',
    'dream journal dreams log sleep remember write morning',
    [['n', 'The dream'], ['d', 'Date', 'date']],
    { count: '# dreams', seed: [{ n: 'Flying over my old school', d: D(-1) }, { n: 'Late for an exam I didn’t study for', d: D(-6) }] });

  A('activeminutes', 'health', 'Active Minutes', 'activity', '#3f7d3a', '120 of 150 this week.',
    'Minutes of exercise each day. Guidelines suggest 150 minutes a week of moderate activity.',
    'active minutes exercise weekly 150 minutes moderate activity goal',
    records({ key: 'activeminutes', title: 'Active Minutes', sub: 'Goal: 150 a week.', fields: [['n', 'Activity'], ['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min']], sort: { k: 'd', desc: true }, right: 'm', total: { k: 'm', label: '# sessions, $ minutes' }, empty: 'Log some activity.',
      seed: [{ n: 'Brisk walk', d: D(0), m: 30 }, { n: 'Bike ride', d: D(-2), m: 45 }, { n: 'Yoga', d: D(-4), m: 45 }] }));

  A('supportcontacts', 'health', 'Support Contacts', 'phone', '#0e7490', 'People to call on a hard day.',
    'People and lines you can call when things are hard. In the US you can call or text 988 any time.',
    'support contacts mental health crisis call text 988 friends helpline',
    records({ key: 'supportcontacts', title: 'Support Contacts', sub: 'US: call or text 988 any time. In danger: call 911.', fields: [['n', 'Who'], ['p', 'Phone', 'tel']], count: '# contacts', empty: 'Add someone.',
      seed: [{ n: '988 Suicide and Crisis Lifeline', p: '988' }, { n: 'Best friend', p: '' }] }));

  A('platecalc', 'health', 'Barbell Plates', 'dumbbell', '#23201b', '225 lb: a 45 and 45 each side.',
    'Which plates to put on each side of the bar for a target weight.',
    'barbell plate calculator plates each side weight lifting 45 lb bar',
    calc('platecalc', 'Barbell Plates', '',
      f('w', 'Target weight', 225) + f('u', 'Units', '', o([['lb', 'lb (45 bar)'], ['kg', 'kg (20 bar)']])),
      M('p', 'Each side'),
      `function go() { const kg = $('u').value === 'kg', bar = kg ? 20 : 45, P = kg ? [25, 20, 15, 10, 5, 2.5, 1.25] : [45, 35, 25, 10, 5, 2.5]; let side = (v('w') - bar) / 2; if (side < 0) { put('p', 'Less than the bar'); return; } const out = [];
  P.forEach((p) => { while (side >= p - 1e-9) { out.push(p); side -= p; } }); put('p', (out.length ? out.join(' + ') : 'Just the bar') + (side > 0.01 ? ' (' + num(side * 2, 2) + ' short)' : '')); }`));

  A('warmupsets', 'health', 'Warm-Up Sets', 'flame', '#ea7a24', 'Bar ×10, 95 ×5, 135 ×3…',
    'Warm-up sets building up to your working weight.',
    'warm up sets lifting progression working weight squat bench',
    calc('warmupsets', 'Warm-Up Sets', '',
      f('w', 'Working weight', 225) + f('b', 'Bar weight', 45),
      R('s1', 'Set 1') + R('s2', 'Set 2 (40%)') + R('s3', 'Set 3 (60%)') + R('s4', 'Set 4 (80%)') + M('s5', 'Work sets'),
      `function go() { const w = v('w'), r = (p) => Math.max(v('b'), Math.round((w * p) / 5) * 5); put('s1', 'Bar × 10'); put('s2', r(0.4) + ' × 5'); put('s3', r(0.6) + ' × 3'); put('s4', r(0.8) + ' × 2'); put('s5', w); }`));

  A('racepredict', 'health', 'Race Time Predictor', 'timer', '#d93f4c', '5K in 25:00 → 10K in about 52:08.',
    'Predict a race time from a recent one, using a well-known running formula.',
    'race time predictor running 5k 10k half marathon riegel formula',
    calc('racepredict', 'Race Time Predictor', 'A guide. Training and course matter.',
      f('d1', 'Recent race', '', o([['5', '5K'], ['10', '10K'], ['21.0975', 'Half marathon'], ['42.195', 'Marathon']])) + f('m', 'Minutes', 25) + f('s', 'Seconds', 0) + f('d2', 'Predict for', '', o([['10', '10K'], ['5', '5K'], ['21.0975', 'Half marathon'], ['42.195', 'Marathon']])),
      R('pace', 'Pace per mile') + M('t', 'Predicted time'),
      `function go() { const t1 = v('m') * 60 + v('s'), t2 = t1 * Math.pow(+$('d2').value / +$('d1').value, 1.06); const f = (x) => { x = Math.round(x); const h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60), s = x % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); };
  put('t', f(t2)); put('pace', f(t2 / (+$('d2').value / 1.60934))); }`));

  A('swimpace', 'health', 'Swim Pace', 'waves', '#0e7490', '2:05 per 100.',
    'Your swim pace per 100 yards or metres from a distance and time.',
    'swim pace per 100 calculator yards metres time distance',
    calc('swimpace', 'Swim Pace', '',
      f('d', 'Distance', 1000) + f('m', 'Minutes', 21) + f('s', 'Seconds', 0) + f('u', 'Units', '', o([['m', 'metres'], ['yd', 'yards']])),
      M('p', 'Pace per 100'),
      `function go() { const t = (v('m') * 60 + v('s')) / Math.max(1, v('d')) * 100; put('p', Math.floor(t / 60) + ':' + String(Math.round(t % 60)).padStart(2, '0') + ' per 100 ' + $('u').value); }`));

  A('weightgoal', 'health', 'Weight Goal Timeline', 'calendar', '#3f7d3a', 'About 20 weeks at 1 lb a week.',
    'Roughly how long to reach a weight goal at a steady, healthy rate of about 0.5 to 1 lb a week.',
    'weight goal timeline weeks lose gain healthy rate per week',
    calc('weightgoal', 'Weight Goal Timeline', 'Slow and steady lasts.',
      f('n', 'Weight now', 190) + f('g', 'Goal weight', 170) + f('r', 'Change a week', '', o([['1', '1 lb'], ['0.5', '½ lb'], ['1.5', '1½ lb']])),
      R('d', 'Around') + M('w', 'Time'),
      `function go() { const w = Math.abs(v('n') - v('g')) / +$('r').value, d = new Date(); d.setDate(d.getDate() + Math.round(w * 7)); put('w', num(w, 0) + ' weeks'); put('d', d.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })); }`));

  A('caffeinecutoff', 'health', 'Caffeine Cut-Off', 'coffee', '#7c5a3a', 'Last coffee by 2 pm.',
    'When to have your last coffee so it doesn’t keep you up. Caffeine takes hours to wear off.',
    'caffeine cutoff last coffee time sleep bedtime hours before',
    calc('caffeinecutoff', 'Caffeine Cut-Off', 'About 8 hours before bed is a common rule.',
      f('b', 'Bedtime (hour, 24 h)', 22) + f('h', 'Hours before bed', 8),
      M('t', 'Last caffeine by'),
      `function go() { let x = v('b') - v('h'); if (x < 0) x += 24; const d = new Date(); d.setHours(Math.floor(x), Math.round((x % 1) * 60), 0); put('t', d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })); }`));

  A('iceheat', 'health', 'Ice or Heat?', 'thermometer', '#2f6fe4', 'New injury: ice. Stiff muscles: heat.',
    'When to use ice and when to use heat for aches and injuries.',
    'ice or heat injury sprain sore muscles stiffness swelling when to use',
    ref({ title: 'Ice or Heat?', sub: '15–20 minutes at a time, with a cloth between.', note: 'See a doctor for severe pain, numbness or a possible break.', sections: [
      ['Ice', [['New injury (first 2 days)', 'Sprains, bumps, swelling'], ['After exercise', 'Sore joint flaring up']]],
      ['Heat', [['Stiff muscles', 'Tight back or neck'], ['Old aches', 'Ongoing soreness, no swelling'], ['Before stretching', 'Loosens up']]],
      ['Never', [['Heat on swelling', 'Makes it worse'], ['Ice straight on skin', 'Can burn']]]] }));

  return list;
});

/* ---------- Guides, routines and calm ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);
  const G = (key, name, icon, color, blurb, about, tags, sub, sections, note) =>
    A(key, 'health', name, icon, color, blurb, about, tags, ref({ title: name, sub, sections, note }));
  const C = (key, name, icon, color, blurb, about, tags, sub, sections) =>
    A(key, 'health', name, icon, color, blurb, about, tags, checklist({ key, title: name, sub, sections }));

  A('grounding', 'health', 'Grounding 5-4-3-2-1', 'leaf', '#0f8a7e', '5 things you can see…',
    'A calming exercise for anxious moments: notice 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.',
    'grounding 5 4 3 2 1 anxiety panic calm senses exercise',
    {
      css: '.big{text-align:center;padding:34px 18px;margin-top:16px}.big b{display:block;font:600 64px/1 var(--serif);margin:6px 0}.big p{font:500 22px/1.3 var(--serif);margin:10px 0 0}',
      body: '<h1>Grounding 5-4-3-2-1</h1><div class="mute">Take your time with each one.</div><div class="card big"><b id="n">5</b><p id="t"></p></div><button class="primary" id="nx" style="width:100%;margin-top:14px">Next</button>',
      js: `const S = [[5, 'things you can see'], [4, 'things you can touch'], [3, 'things you can hear'], [2, 'things you can smell'], [1, 'thing you can taste'], ['', 'Take a slow breath. You’re here.']]; let i = 0;
const show = () => { $('n').textContent = S[i][0]; $('t').textContent = S[i][1]; $('nx').textContent = i === S.length - 1 ? 'Start again' : 'Next'; };
$('nx').onclick = () => { i = (i + 1) % S.length; show(); }; show();`,
    });

  A('affirmations', 'health', 'Affirmations', 'heart', '#c2417a', 'I am doing my best, and that’s enough.',
    'Kind things to tell yourself. Tap for one, and add your own.',
    'affirmations positive self talk daily kind words confidence',
    picker({ key: 'affirmations', title: 'Affirmations', sub: 'Say it slowly.', button: 'Give me one', placeholder: 'Add your own', items: ['I am doing my best, and that’s enough.', 'I can handle hard things.', 'I’m allowed to rest.', 'Progress, not perfection.', 'I am learning and growing.', 'This feeling will pass.', 'I deserve kindness, including from me.', 'One step at a time.', 'I am proud of how far I’ve come.'] }));

  G('bodyscan', 'Body Scan', 'brain', '#6550e8', 'Start at your toes.',
    'A simple body scan to relax before sleep or during a stressful day.',
    'body scan relaxation meditation sleep tension release mindfulness',
    'Spend a few breaths on each part.', [
      ['Steps', [['1', 'Lie or sit comfortably, eyes closed'], ['2', 'Notice your feet and toes. Let them soften.'], ['3', 'Calves and knees'], ['4', 'Thighs and hips'], ['5', 'Belly and lower back. Breathe slowly.'], ['6', 'Chest and shoulders. Let them drop.'], ['7', 'Arms and hands'], ['8', 'Neck, jaw and face. Unclench your jaw.'], ['9', 'Notice your whole body breathing']]]]);

  C('winddown', 'Wind-Down Routine', 'moon', '#4338ca', 'Screens off at 10.',
    'An evening routine to help you fall asleep more easily.',
    'wind down routine bedtime evening sleep habits screens off relax',
    'Start an hour before bed.', [
      ['Evening', ['Dim the lights', 'Screens off', 'Set out tomorrow’s clothes', 'Write down tomorrow’s to-dos', 'Warm shower', 'Read a few pages', 'Lights out at the same time']]]);

  C('digitaldetox', 'Phone Break', 'phone', '#23201b', 'Notifications off, one week.',
    'Ways to spend less time on your phone. Tick the ones you’ve set up.',
    'digital detox phone break screen time less social media notifications',
    'Pick a few.', [
      ['Set up', ['Turn off non-human notifications', 'Move social apps off the home screen', 'Grayscale mode in the evening', 'Phone charges outside the bedroom', 'Use an alarm clock']],
      ['Habits', ['No phone for the first hour', 'Phone away at meals', 'One screen-free day a week']]]);

  G('feelings', 'Feelings Words', 'smile', '#ea7a24', 'Not just “fine”.',
    'Words for feelings, to help you name what you feel more exactly. Good for kids and grown-ups.',
    'feelings words emotions list feelings wheel name your feelings',
    'Naming it can help.', [
      ['Happy', [['Mild', 'content, calm, pleased'], ['Strong', 'joyful, excited, proud']]],
      ['Sad', [['Mild', 'down, disappointed, lonely'], ['Strong', 'heartbroken, hopeless, grieving']]],
      ['Angry', [['Mild', 'annoyed, frustrated, irritated'], ['Strong', 'furious, resentful']]],
      ['Scared', [['Mild', 'nervous, unsure, worried'], ['Strong', 'anxious, panicked, overwhelmed']]],
      ['Other', [['', 'tired, bored, embarrassed, jealous, grateful, hopeful']]]]);

  G('beginnerstrength', 'Beginner Strength Plan', 'dumbbell', '#d93f4c', 'Three days a week, full body.',
    'A simple full-body strength plan for beginners, three days a week.',
    'beginner strength training plan full body workout three days gym',
    'Mon, Wed, Fri. Add a little weight when it feels easy.', [
      ['Day A', [['Squat', '3 × 8'], ['Push-up or bench press', '3 × 8'], ['Row', '3 × 10'], ['Plank', '3 × 30 s']]],
      ['Day B', [['Deadlift or hip hinge', '3 × 8'], ['Overhead press', '3 × 8'], ['Lunges', '3 × 10 each leg'], ['Side plank', '3 × 20 s each']]]],
    'Alternate A and B. Ask a trainer to check your form.');

  G('bodyweight', 'Bodyweight Exercises', 'activity', '#3f7d3a', 'No gym needed.',
    'Exercises you can do anywhere with no equipment, with easier and harder versions.',
    'bodyweight exercises home workout no equipment push up squat plank',
    'Easier · harder.', [
      ['Upper', [['Push-up', 'Knees or wall · feet raised'], ['Dips (chair)', 'Bent knees · straight legs']]],
      ['Lower', [['Squat', 'To a chair · jump squat'], ['Lunge', 'Hold a wall · walking lunge'], ['Glute bridge', 'Two legs · one leg'], ['Calf raise', 'Two feet · one foot']]],
      ['Core', [['Plank', 'Knees · lift a leg'], ['Dead bug', 'Arms only · arms and legs'], ['Bird dog', '']]]]);

  C('warmup', 'Warm-Up Routine', 'flame', '#ea7a24', '5 minutes before you start.',
    'A five-minute warm-up before exercise.',
    'warm up routine before exercise dynamic stretches 5 minutes',
    'About 30 seconds each.', [
      ['Warm-up', ['March or jog on the spot', 'Arm circles', 'Leg swings', 'Hip circles', 'Bodyweight squats', 'Walking lunges', 'Torso twists']]]);

  G('foamroll', 'Foam Rolling', 'activity', '#0e7490', 'Roll slowly, pause on tight spots.',
    'How to foam roll the main muscle groups.',
    'foam rolling guide muscles recovery tight sore how to',
    '30–60 seconds per area. Avoid joints and the lower back.', [
      ['Areas', [['Calves', 'Sit, roller under calves, roll ankle to knee'], ['Hamstrings', 'Back of thighs'], ['Quads', 'Face down, front of thighs'], ['IT band side', 'Side of the thigh, gently'], ['Glutes', 'Sit on it, cross one ankle over'], ['Upper back', 'Hands behind head, roll mid-back']]]]);

  G('healthyswaps', 'Healthy Swaps', 'apple', '#3f7d3a', 'Sparkling water for soda.',
    'Easy swaps to eat a little better without giving up what you like.',
    'healthy swaps food substitutions eat better diet small changes',
    'Swap · for.', [
      ['Swaps', [['Soda', 'Sparkling water with fruit'], ['White bread', 'Whole grain'], ['Chips', 'Popcorn or nuts'], ['Sour cream', 'Greek yogurt'], ['Ice cream', 'Frozen banana blended'], ['Sugary cereal', 'Oats with fruit'], ['Fried', 'Air-fried or baked'], ['Creamy dressing', 'Olive oil and lemon']]]]);

  G('portions', 'Portion Sizes by Hand', 'utensils', '#ca8a04', 'Protein: your palm.',
    'Judge portions with your hand, no scales needed.',
    'portion sizes hand guide palm fist thumb serving size',
    'Per meal, roughly.', [
      ['Your hand', [['Palm', 'Protein: meat, fish, tofu'], ['Fist', 'Vegetables (1–2 fists)'], ['Cupped hand', 'Carbs: rice, pasta, potatoes'], ['Thumb', 'Fats: oil, butter, nut butter'], ['Two fingers', 'Cheese']]]]);

  G('nutrients', 'Where Nutrients Come From', 'carrot', '#d93f4c', 'Iron: beans, spinach, red meat.',
    'Good food sources of key vitamins and minerals.',
    'nutrients food sources iron calcium fiber vitamin d potassium b12',
    'Some good sources.', [
      ['Minerals', [['Iron', 'Red meat, beans, lentils, spinach, fortified cereal'], ['Calcium', 'Dairy, fortified plant milk, tofu, kale'], ['Potassium', 'Bananas, potatoes, beans, yogurt'], ['Magnesium', 'Nuts, seeds, whole grains']]],
      ['Vitamins', [['Vitamin D', 'Sunlight, oily fish, eggs, fortified milk'], ['Vitamin C', 'Citrus, peppers, strawberries, broccoli'], ['B12', 'Meat, fish, eggs, dairy, fortified foods'], ['Folate', 'Leafy greens, beans']]],
      ['Fibre', [['Best', 'Beans, oats, berries, whole grains, veg']]]]);

  G('allergens', 'Food Allergens', 'bell', '#d93f4c', 'The big nine.',
    'The nine major food allergens that US labels must list, and where they hide.',
    'food allergens major nine peanuts tree nuts milk eggs soy wheat fish shellfish sesame labels',
    'Labels must list these in the US.', [
      ['Allergens', [['Milk', 'Butter, cheese, whey, casein'], ['Eggs', 'Baked goods, mayo, pasta'], ['Peanuts', 'Sauces, candy, baked goods'], ['Tree nuts', 'Pesto, desserts, cereals'], ['Wheat', 'Bread, pasta, sauces, soy sauce'], ['Soy', 'Many packaged foods'], ['Fish', 'Worcestershire, Caesar dressing'], ['Shellfish', 'Shrimp, crab, lobster'], ['Sesame', 'Hummus, buns, dressings']]]],
    'Always read the label. Recipes change.');

  G('glutenfree', 'Gluten-Free Swaps', 'leaf', '#b45309', 'Tamari for soy sauce.',
    'Gluten-free swaps for everyday foods, and hidden sources of gluten.',
    'gluten free swaps celiac substitutes hidden gluten foods',
    'Swap · for.', [
      ['Swaps', [['Pasta', 'Rice, corn or lentil pasta'], ['Soy sauce', 'Tamari'], ['Flour', 'Gluten-free blend, almond flour'], ['Breadcrumbs', 'Crushed rice crackers'], ['Beer', 'Gluten-free beer, cider']]],
      ['Watch for', [['Hidden gluten', 'Soups, sauces, gravy, malt, some oats']]]]);

  G('labels', 'Reading Food Labels', 'file-text', '#4338ca', 'Check the serving size first.',
    'How to read a nutrition label quickly.',
    'reading nutrition labels food label how to serving size percent daily value',
    'Top to bottom.', [
      ['Steps', [['Serving size', 'Everything is per serving. How many are you eating?'], ['Calories', 'Per serving'], ['% Daily Value', '5% or less is low, 20% or more is high'], ['Want less', 'Saturated fat, sodium, added sugars'], ['Want more', 'Fibre, protein, vitamin D, calcium, iron, potassium'], ['Ingredients', 'Listed most to least']]]]);

  G('hungerscale', 'Hunger Scale', 'gauge', '#ca8a04', 'Eat at 3, stop at 6.',
    'A 1 to 10 hunger scale to help you notice when you’re hungry and when you’re full.',
    'hunger scale mindful eating full hungry 1 to 10',
    'Try eating around 3–4 and stopping at 6–7.', [
      ['Scale', [['1–2', 'Starving, shaky, irritable'], ['3–4', 'Hungry, ready to eat'], ['5', 'Neutral'], ['6–7', 'Satisfied, comfortable'], ['8', 'Full'], ['9–10', 'Stuffed, uncomfortable']]]]);

  G('vitals', 'Normal Vital Signs', 'heart-pulse', '#d93f4c', 'Resting pulse: 60 to 100.',
    'Typical ranges for adult vital signs: pulse, breathing, temperature, blood pressure, oxygen.',
    'normal vital signs adult pulse heart rate breathing temperature blood pressure oxygen',
    'Typical adult ranges at rest.', [
      ['Adults', [['Heart rate', '60–100 beats a minute'], ['Breathing', '12–20 breaths a minute'], ['Temperature', '97–99°F / 36.1–37.2°C'], ['Blood pressure', 'Under 120/80'], ['Oxygen (SpO2)', '95–100%']]]],
    'Athletes often have lower heart rates. Ask your doctor what’s normal for you.');

  G('whentohelp', 'When to Get Help Fast', 'bell', '#d93f4c', 'Face drooping? Call 911.',
    'Warning signs that need emergency care right away.',
    'emergency warning signs stroke heart attack call 911 when to go to er',
    'Call 911 (or your local number). Don’t drive yourself.', [
      ['Stroke (BE FAST)', [['Balance', 'Sudden loss'], ['Eyes', 'Sudden vision change'], ['Face', 'Drooping'], ['Arms', 'Weakness on one side'], ['Speech', 'Slurred or strange'], ['Time', 'Call now']]],
      ['Heart attack', [['Signs', 'Chest pressure, pain in arm, jaw or back, short of breath, cold sweat, nausea']]],
      ['Also call', [['', 'Trouble breathing, severe bleeding, fainting, severe allergic reaction, thoughts of self-harm (988)']]]]);

  C('hospitalstay', 'Hospital Stay Bag', 'shopping-bag', '#0e7490', 'Long charger, own pillow.',
    'What to pack for a planned hospital stay.',
    'hospital stay bag packing adult surgery overnight checklist',
    'For a planned stay.', [
      ['Papers', ['ID and insurance card', 'List of medicines', 'Doctor’s contact']],
      ['Comfort', ['Long phone charger', 'Own pillow', 'Slippers with grip', 'Loose clothes to go home in', 'Earplugs and eye mask', 'Lip balm']],
      ['Leave at home', ['Jewellery', 'Cash']]]);

  C('surgeryprep', 'Before Surgery', 'stethoscope', '#6550e8', 'Nothing to eat after midnight.',
    'Common things to sort out before a planned surgery. Follow your care team’s instructions first.',
    'surgery prep before operation checklist fasting ride home recovery',
    'Your surgeon’s instructions come first.', [
      ['Before', ['Ask which medicines to stop', 'Arrange a ride home', 'Someone to stay the first night', 'Stock easy meals', 'Set up a recovery spot']],
      ['Day before', ['Fasting time confirmed', 'Shower as instructed', 'Remove nail polish and jewellery']]]);

  G('coldflu', 'Cold and Flu Care', 'thermometer', '#2f6fe4', 'Rest, fluids, honey for the cough.',
    'Home care for colds and flu, and when to see a doctor.',
    'cold flu care home remedies rest fluids fever when to see doctor',
    'Most colds pass in 7–10 days.', [
      ['Home care', [['Rest', 'As much as you can'], ['Fluids', 'Water, tea, soup'], ['Sore throat', 'Warm salt-water gargle, honey (not under 1 year)'], ['Stuffy nose', 'Steam, saline spray'], ['Fever and aches', 'Ask a pharmacist which pain reliever fits']]],
      ['See a doctor', [['', 'Trouble breathing, fever over 3 days, chest pain, getting better then worse, dehydration']]]]);

  G('tickcheck', 'Tick Check', 'leaf', '#3f7d3a', 'Check behind the knees.',
    'Where to check for ticks after being outdoors, and how to remove one.',
    'tick check removal lyme disease hiking outdoors where to look',
    'After every hike or yard work.', [
      ['Check', [['Places', 'Hairline, behind ears, armpits, waist, behind knees, between legs'], ['Also', 'Pets and gear']]],
      ['Remove', [['1', 'Fine tweezers, grip close to the skin'], ['2', 'Pull straight up, steady'], ['3', 'Clean with alcohol or soap'], ['4', 'Note the date']]],
      ['Call a doctor', [['', 'Rash or fever in the weeks after']]]]);

  G('posture', 'Posture Tips', 'activity', '#7c5a3a', 'Ears over shoulders.',
    'Simple posture cues for sitting, standing and using your phone.',
    'posture tips sitting standing phone neck back alignment',
    'Check in a few times a day.', [
      ['Standing', [['Ears', 'Over shoulders'], ['Shoulders', 'Down and back'], ['Weight', 'Even on both feet']]],
      ['Sitting', [['Feet', 'Flat on the floor'], ['Back', 'Against the chair'], ['Hips', 'Slightly above knees']]],
      ['Phone', [['Raise it', 'To eye level, not your head down']]]]);

  G('desksetup', 'Desk Setup', 'briefcase', '#4338ca', 'Top of screen at eye level.',
    'How to set up a desk so your neck, back and wrists don’t ache.',
    'desk setup ergonomics monitor height chair keyboard home office',
    'Small changes help.', [
      ['Setup', [['Screen', 'Arm’s length, top at eye level'], ['Chair', 'Feet flat, knees about 90°'], ['Keyboard', 'Elbows at 90°, wrists straight'], ['Laptop', 'Raise it and use a separate keyboard'], ['Light', 'Window to the side, not behind the screen']]],
      ['Habits', [['Move', 'Stand up every 30–60 minutes'], ['Eyes', 'Every 20 min, look 20 ft away for 20 s']]]]);

  C('morningroutine', 'Morning Routine', 'sun', '#ca8a04', 'Water before coffee.',
    'A simple morning routine to start the day well. Make it yours.',
    'morning routine habits start the day checklist wake up',
    'Untick it all each night.', [
      ['Morning', ['Glass of water', 'Make the bed', 'Stretch for 5 minutes', 'Daylight or a short walk', 'Breakfast with protein', 'Look at today’s plan']]]);

  C('weeklyreset', 'Weekly Reset', 'repeat', '#0f8a7e', 'Sunday: plan the week.',
    'A Sunday routine to start the week organised and calm.',
    'weekly reset sunday routine plan week meal prep laundry calendar',
    'An hour on Sunday.', [
      ['Plan', ['Check the calendar', 'Plan meals', 'Grocery list', 'Plan workouts']],
      ['Reset', ['Laundry', 'Clean sheets', 'Clear the fridge', 'Tidy the bag or car']],
      ['You', ['Something fun booked', 'Early night']]]);

  A('movemore', 'health', 'Ways to Move More', 'footprints', '#3f7d3a', 'Take the stairs.',
    'Small ways to fit more movement into your day. Tap for one.',
    'ways to move more activity ideas steps walk daily movement',
    picker({ key: 'movemore', title: 'Ways to Move More', sub: 'Tap for one.', button: 'Give me an idea', placeholder: 'Add an idea', items: ['Take the stairs', 'Walk while on a phone call', 'Park farther away', '10 squats while the kettle boils', 'Walk after dinner', 'Dance to one song', 'Stretch during TV ads', 'Walk to a coworker instead of messaging', 'Carry groceries in two trips'] }));

  A('stressrelief', 'health', 'Stress Relief Ideas', 'leaf', '#6550e8', 'Five slow breaths.',
    'Quick things to do when you feel stressed. Tap for one.',
    'stress relief ideas calm down quick anxiety relax tips',
    picker({ key: 'stressrelief', title: 'Stress Relief Ideas', sub: 'Tap for one.', button: 'Help me calm down', placeholder: 'Add an idea', items: ['Five slow breaths, out longer than in', 'Step outside for 2 minutes', 'Splash cold water on your face', 'Text a friend', 'Write down what’s on your mind', 'Stretch your shoulders and neck', 'Listen to one favourite song', 'Tidy one small thing', 'Make a warm drink'] }));

  A('kegel', 'health', 'Pelvic Floor Timer', 'timer', '#c2417a', 'Squeeze 5, relax 5, ten times.',
    'A timer for pelvic floor (Kegel) exercises: squeeze, then relax, for a set number of reps.',
    'kegel pelvic floor exercises timer squeeze relax reps postpartum',
    {
      css: '.big{text-align:center;padding:34px 16px;margin-top:16px}.big b{display:block;font:600 48px/1.1 var(--serif);margin:8px 0}.sq b{color:var(--accent)}',
      body: '<h1>Pelvic Floor Timer</h1><div class="mute">Squeeze 5 seconds, relax 5 seconds, 10 times.</div><div class="card big" id="c"><span class="mute" id="r">Ready</span><b id="t">Start</b><span class="mute" id="s"></span></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>',
      js: timing + `let t = null;
$('go').onclick = () => { if (t) { clearInterval(t); t = null; $('go').textContent = 'Start'; $('t').textContent = 'Stopped'; return; } let rep = 1, sq = true, left = 5; $('go').textContent = 'Stop';
  const show = () => { $('t').textContent = sq ? 'Squeeze' : 'Relax'; $('c').className = 'card big' + (sq ? ' sq' : ''); $('s').textContent = left + ' s'; $('r').textContent = 'Rep ' + rep + ' of 10'; }; show();
  t = setInterval(() => { left--; if (left <= 0) { if (!sq) rep++; sq = !sq; left = 5; if (rep > 10) { clearInterval(t); t = null; beep(); $('t').textContent = 'Done!'; $('s').textContent = ''; $('go').textContent = 'Start'; return; } } show(); }, 1000); };`,
    });

  G('neckstretches', 'Neck and Shoulder Stretches', 'activity', '#0e7490', 'Ear to shoulder, 20 seconds.',
    'Gentle stretches for a stiff neck and shoulders, good for desk days.',
    'neck shoulder stretches stiff desk tension relief gentle',
    'Gently, no bouncing. 20–30 seconds each.', [
      ['Stretches', [['Ear to shoulder', 'Each side'], ['Chin tuck', 'Pull chin straight back, hold 5 s, ×10'], ['Look over shoulder', 'Each side'], ['Shoulder rolls', 'Backwards ×10'], ['Doorway chest stretch', 'Forearms on the frame, lean through'], ['Upper back hug', 'Hug yourself, round your back']]]],
    'Stop if anything causes sharp pain or tingling.');

  G('backstretches', 'Lower Back Stretches', 'activity', '#7c5a3a', 'Knees to chest.',
    'Gentle stretches for a stiff lower back.',
    'lower back stretches pain stiffness relief knees to chest cat cow',
    'Slowly. 20–30 seconds or 10 reps.', [
      ['Stretches', [['Knees to chest', 'Lying on your back'], ['Cat-cow', 'On hands and knees, arch then round'], ['Child’s pose', 'Sit back on heels, arms forward'], ['Lying twist', 'Knees to one side, then the other'], ['Pelvic tilt', 'Flatten the back to the floor, ×10'], ['Figure-four', 'Ankle on opposite knee, pull gently']]]],
    'See a doctor for back pain with numbness, weakness or after a fall.');

  G('balance', 'Balance Exercises', 'activity', '#3f7d3a', 'Stand on one foot, hold the counter.',
    'Simple balance exercises to help prevent falls, especially as we get older.',
    'balance exercises fall prevention seniors older adults stability',
    'Stand by a counter or sturdy chair.', [
      ['Exercises', [['One-leg stand', '10–30 s each side'], ['Heel-to-toe walk', '20 steps along a counter'], ['Sit to stand', 'Without hands, ×10'], ['Heel raises', '×15'], ['Side leg raise', '×10 each side']]]]);

  G('bpcategories', 'Blood Pressure Numbers', 'heart-pulse', '#d93f4c', '120/80 or under is normal.',
    'What blood pressure readings mean, by the American Heart Association’s categories.',
    'blood pressure categories numbers normal elevated stage 1 stage 2 hypertension',
    'Top / bottom number.', [
      ['Categories', [['Normal', 'Under 120 and under 80'], ['Elevated', '120–129 and under 80'], ['Stage 1 high', '130–139 or 80–89'], ['Stage 2 high', '140+ or 90+'], ['Crisis', 'Over 180 and/or over 120: get help now']]]],
    'One high reading isn’t a diagnosis. Talk to your doctor.');

  G('heatillness', 'Heat Illness Signs', 'sun', '#ea7a24', 'Confused and hot? Call 911.',
    'Signs of heat exhaustion and heat stroke, and what to do.',
    'heat exhaustion heat stroke signs symptoms hot weather what to do',
    'Act fast in hot weather.', [
      ['Heat exhaustion', [['Signs', 'Heavy sweating, cold clammy skin, dizziness, nausea, cramps'], ['Do', 'Cool place, loosen clothes, sip water, cool cloths']]],
      ['Heat stroke (emergency)', [['Signs', 'Very hot skin, confusion, fainting, fast pulse'], ['Do', 'Call 911, cool them fast while you wait']]]]);

  G('runnerstretches', 'Stretches for Runners', 'footprints', '#2f6fe4', 'Calves after every run.',
    'Stretches to do after a run.',
    'stretches for runners after run calves hamstrings quads hips cool down',
    '30 seconds each side, after the run.', [
      ['After running', [['Calf', 'Hands on a wall, back leg straight'], ['Hamstring', 'Heel on a low step, lean forward'], ['Quad', 'Hold your ankle behind you'], ['Hip flexor', 'Lunge, back knee down'], ['Glute', 'Figure-four, seated or lying'], ['IT band', 'Cross legs, lean to the side']]]]);

  return list;
});

/* ---------- Numbers over time, and health logs ---------- */

add(46, (doc) => {
  const { list, L, N } = kit(doc, 'health');
  const log = (k, n, i, c, b, a, fields, x = {}) => L(k, n, i, c, b, a, fields, { sort: { k: 'd', desc: true }, count: '# entries', ...x });

  N('hrv', 'Heart Rate Variability', 'heart-pulse', Z.r, '52 ms this morning.', 'Log HRV from your watch or ring. Higher usually means better recovered.',
    { placeholder: 'HRV (ms)', unit: 'ms', latest: 'Latest', note: 'Note', days: 7 });
  N('bodyfatlog', 'Body Fat Log', 'scale', Z.o, '22.4% this month.', 'Track body fat percentage over time, from a scale or measurements.',
    { placeholder: 'Body fat %', unit: '%', latest: 'Latest', note: 'How measured', days: 90 });
  N('cholesterol', 'Cholesterol', 'heart-pulse', Z.y, 'Total 188, LDL 104.', 'Log cholesterol results from blood tests. Note LDL and HDL in the note.',
    { placeholder: 'Total (mg/dL)', unit: 'mg/dL', goal: 200, latest: 'Latest total', note: 'LDL, HDL', days: 365 });
  N('a1c', 'A1C', 'droplet', Z.b, '5.9% at last check.', 'Track A1C results over time.',
    { placeholder: 'A1C %', unit: '%', goal: 5.7, latest: 'Latest', note: 'Note', days: 365 });
  N('anxiety', 'Anxiety Level', 'brain', Z.v, '3 out of 10 today.', 'Rate anxiety from 0 to 10 and note what was going on, to spot patterns.',
    { placeholder: '0 to 10', unit: '', latest: 'Latest', note: 'What was going on', days: 7 });
  N('miletime', 'Mile Time', 'footprints', Z.g, '8:42 → 8:15 this year.', 'Log your mile time in minutes (8.5 = 8:30) to watch it drop.',
    { placeholder: 'Minutes, e.g. 8.5', unit: 'min', latest: 'Latest mile', note: 'Where', days: 90 });
  N('fivek', '5K Times', 'trophy', Z.o, 'PB 26:10.', 'Your 5K times in minutes, from races or solo runs.',
    { placeholder: 'Minutes, e.g. 27.5', unit: 'min', latest: 'Latest 5K', note: 'Race or route', days: 180 });
  N('carbs', 'Carb Count', 'apple', Z.am, '142 g today.', 'Daily carbohydrate total in grams.',
    { placeholder: 'Grams today', unit: 'g', latest: 'Latest day', note: 'Note', days: 7 });
  N('outdoors', 'Time Outdoors', 'sun', Z.g, '75 minutes outside today.', 'Minutes spent outside each day. Daylight helps sleep and mood.',
    { placeholder: 'Minutes', unit: 'min', goal: 60, latest: 'Latest day', note: 'What you did', days: 7 });
  N('pullups', 'Pull-Ups', 'dumbbell', Z.k, '8 in a row.', 'Your best set of pull-ups, to track strength.',
    { placeholder: 'Reps', unit: 'reps', latest: 'Latest best set', note: 'Note', days: 30 });
  N('sitreach', 'Sit and Reach', 'activity', Z.te, '+3 inches past your toes.', 'A simple flexibility test. Log how far past (or short of) your toes you reach.',
    { placeholder: 'Inches (− if short)', unit: 'in', latest: 'Latest', note: 'Note', days: 30 });
  N('jumpcount', 'Jump Rope Count', 'activity', Z.p, '320 skips without stopping.', 'Your best number of skips in a row.',
    { placeholder: 'Skips', unit: '', latest: 'Latest best', note: 'Note', days: 30 });
  N('onelegbalance', 'One-Leg Balance', 'footprints', Z.b, '42 seconds, eyes open.', 'How long you can stand on one leg. A simple balance check.',
    { placeholder: 'Seconds', unit: 's', latest: 'Latest', note: 'Left or right, eyes open or closed', days: 30 });

  log('bathroomlog', 'Bathroom Log', 'droplets', Z.br, 'Normal today.', 'A private log of bowel habits for IBS or a doctor’s visit, using the Bristol scale (1 to 7).',
    [['d', 'Date', 'date'], ['t', 'Time', 'time'], ['b', 'Bristol type (1–7)', 'number'], ['n', 'Notes']], { seed: [] });
  log('insulin', 'Insulin Log', 'droplet', Z.b, '6 units with lunch.', 'Insulin doses, with time and what they were for. Follow your care team’s plan.',
    [['d', 'Date', 'date'], ['t', 'Time', 'time'], ['u', 'Units', 'number', ' u'], ['w', 'Type and meal']], { seed: [] });
  log('allergyshots', 'Allergy Shots', 'heart-pulse', Z.te, 'Next shot Thursday.', 'Allergy shot dates, dose and any reaction.',
    [['d', 'Date', 'date'], ['dose', 'Dose'], ['r', 'Reaction, if any']], { seed: [] });
  log('ervisits', 'Urgent Care Visits', 'heart-pulse', Z.r, '2 visits this year.', 'ER and urgent care visits: why, where and what they said.',
    [['d', 'Date', 'date'], ['w', 'Why'], ['p', 'Where'], ['n', 'What they said']], { seed: [] });
  log('surgeries', 'Surgeries and Procedures', 'stethoscope', Z.k, 'Knee scope, 2021.', 'Your own surgeries and procedures, for medical forms.',
    [['n', 'Procedure'], ['d', 'Date', 'date'], ['w', 'Where and doctor']], { seed: [] });
  log('sideeffects', 'Side Effects', 'pill', Z.y, 'New tablet: mild headache.', 'Side effects from medicines, to tell your doctor or pharmacist.',
    [['m', 'Medicine'], ['d', 'Date', 'date'], ['s', 'Side effect'], ['r', 'How bad (1–5)', 'stars']], { seed: [] });
  log('foodexperiments', 'Food Experiments', 'apple', Z.g, 'No dairy 2 weeks: less bloating.', 'Diet changes you try, how long, and what happened.',
    [['n', 'What I changed'], ['d', 'Started', 'date'], ['r', 'Result']], { seed: [] });
  log('kidssick', 'Kids’ Sick Days', 'thermometer', Z.p, 'Leo: 3 sick days this term.', 'When the kids are ill: symptoms, temperature and days off school.',
    [['w', 'Who'], ['d', 'Date', 'date'], ['s', 'Symptoms'], ['t', 'Temperature', 'number', '°']], { seed: [] });
  log('nightwakings', 'Night Wakings', 'moon', Z.v, 'Woke twice, 2 am and 4 am.', 'How often you (or the baby) wake at night, and why.',
    [['d', 'Date', 'date'], ['c', 'Times woken', 'number'], ['w', 'Why, if you know']], { seed: [] });
  log('seizures', 'Seizure Log', 'brain', Z.r, 'Last: 23 days ago.', 'Seizure date, time, length and notes, to share with a neurologist.',
    [['d', 'Date', 'date'], ['t', 'Time', 'time'], ['len', 'Length (seconds)', 'number', ' s'], ['n', 'What happened before and after']], { seed: [] });
  log('skinflares', 'Skin Flare-Ups', 'sun', Z.o, 'Eczema on hands after cold snap.', 'Eczema, psoriasis or rash flare-ups, where, and possible triggers.',
    [['d', 'Date', 'date'], ['w', 'Where on the body'], ['t', 'Possible trigger'], ['s', 'How bad (1–5)', 'stars']], { seed: [] });
  log('coldplunge', 'Cold Plunges', 'thermometer', Z.t, '3 minutes at 50°F.', 'Cold showers and plunges: water temperature and time.',
    [['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min'], ['t', 'Water temp', 'number', '°F']], { right: 'm', seed: [] });
  log('sauna', 'Sauna Sessions', 'flame', Z.am, '15 minutes, 3 rounds.', 'Sauna or steam sessions: time and how you felt.',
    [['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min'], ['n', 'How I felt']], { right: 'm', seed: [] });

  return list;
});

/* ---------- Appointments, routines, seasons and plain-English health guides ---------- */

add(46, (doc) => {
  const { list, G, C } = kit(doc, 'health');

  C('physicalprep', 'Annual Physical Prep', 'stethoscope', Z.b, 'Bring your medicine list.', 'Get the most out of a yearly check-up.',
    'Write things down before you go.', [['Bring', ['List of medicines and supplements', 'Insurance card and ID', 'Questions written down', 'Family health changes', 'Home BP or sugar readings']], ['Ask about', ['Screenings due for your age', 'Vaccines due', 'Blood tests', 'Anything that’s been bothering you']], ['Before', ['Fast if blood work is planned', 'Check what’s covered']]]);
  C('colonoscopy', 'Colonoscopy Prep', 'stethoscope', Z.k, 'Clear liquids the day before.', 'A checklist for colonoscopy prep. Follow your doctor’s exact instructions.',
    'Your clinic’s instructions come first.', [['A week before', ['Pick up the prep kit', 'Ask about stopping blood thinners or iron', 'Arrange a ride home', 'Stock clear liquids and wipes']], ['3 days before', ['Low-fibre food: no seeds, nuts, raw veg']], ['Day before', ['Clear liquids only (nothing red or purple)', 'Start the prep at the time given', 'Stay near a bathroom']], ['Day of', ['Nothing by mouth as told', 'Bring ID and insurance', 'Wear comfy clothes']]]);
  C('bloodtest', 'Blood Test Prep', 'droplet', Z.r, 'Fast 8 to 12 hours if told.', 'Getting ready for a blood draw.',
    'Ask if you need to fast.', [['Before', ['Check if fasting is needed', 'Drink water (it’s allowed and helps)', 'Ask about taking morning medicines', 'Wear short or loose sleeves']], ['Bring', ['Lab order', 'Insurance card and ID', 'Snack for after']], ['Tips', ['Tell them if you faint easily', 'Press on the spot for a few minutes after']]]);
  C('mriprep', 'MRI Prep', 'stethoscope', Z.i, 'No metal. Ask for earplugs.', 'Getting ready for an MRI scan.',
    'Tell them about any implants.', [['Tell them about', ['Pacemaker or implants', 'Metal fragments or surgery clips', 'Pregnancy', 'Claustrophobia']], ['On the day', ['Remove jewellery and piercings', 'No metal on clothes', 'Leave cards and phone outside', 'Ask for earplugs or music', 'Ask if you can have something to relax']]]);
  C('teethroutine', 'Teeth Care Routine', 'smile', Z.te, 'Brush 2 min, twice a day.', 'A daily routine for healthy teeth and gums.',
    'Tick it off morning and night.', [['Morning', ['Brush 2 minutes', 'Tongue', 'Water after breakfast']], ['Night', ['Floss', 'Brush 2 minutes', 'Fluoride rinse (optional)', 'Nothing to eat after']], ['Every few months', ['New toothbrush or head', 'Dental cleaning']]]);
  C('healthygrocery', 'Healthy Grocery List', 'shopping-cart', Z.g, 'Greens, beans, oats, eggs.', 'A healthy shopping list to tick off in the store.',
    'Shop the edges of the store first.', [['Produce', ['Leafy greens', 'Berries', 'Bananas', 'Onions and garlic', 'Peppers', 'Sweet potatoes', 'Frozen veg']], ['Protein', ['Eggs', 'Chicken or fish', 'Beans or lentils', 'Greek yogurt', 'Tofu']], ['Pantry', ['Oats', 'Brown rice or quinoa', 'Whole-grain bread', 'Nuts', 'Olive oil', 'Canned tomatoes']]]);
  C('raceday', 'Race Day Checklist', 'trophy', Z.o, 'Bib, pins, gels, nothing new.', 'What to pack and do before a running race.',
    'Nothing new on race day.', [['Night before', ['Lay out kit', 'Pin on bib', 'Charge watch', 'Plan route to start', 'Carb-rich dinner']], ['Bring', ['Bib and pins', 'Shoes you’ve trained in', 'Gels or snacks', 'Water', 'Throwaway layer', 'Anti-chafe', 'Change of clothes']], ['Morning', ['Familiar breakfast 2 to 3 hours before', 'Toilet early', 'Easy warm-up', 'Start slower than you think']]]);
  C('headbump', 'After a Head Bump', 'bell', Z.r, 'Watch for 24 hours.', 'What to watch for after a knock to the head. Get help fast if signs appear.',
    'Call 911 or go to the ER if any red flags appear.', [['Red flags: get help now', ['Passed out', 'Vomiting more than once', 'Worsening headache', 'Confusion or very sleepy', 'Slurred speech', 'Weakness or numbness', 'Seizure', 'Unequal pupils']], ['Next 24 hours', ['Rest', 'Someone stays with them', 'No alcohol', 'No sports until cleared']]]);
  C('fluseason', 'Flu Season Prep', 'thermometer', Z.t, 'Get the flu shot in the fall.', 'Getting ready for cold and flu season.',
    'Early fall is the best time for a flu shot.', [['Prevent', ['Flu shot for everyone 6 months+', 'Check COVID booster advice', 'Hand soap at every sink', 'Sanitiser in bags']], ['Stock up', ['Thermometer that works', 'Fever reducer', 'Tissues', 'Soup and electrolyte drinks', 'Cough drops']], ['Plan', ['Backup childcare for sick days', 'Know your telehealth option']]]);
  C('allergyseason', 'Allergy Season Prep', 'leaf', Z.g, 'Start meds two weeks early.', 'Get ahead of spring and fall allergies.',
    'Check the pollen forecast.', [['Before', ['Start allergy medicine 2 weeks before your season', 'New HVAC filter', 'Refill prescriptions']], ['Daily', ['Windows closed on high pollen days', 'Shower and change after being outside', 'Rinse sinuses with saline', 'Sunglasses outside']], ['Weekly', ['Wash bedding hot', 'Vacuum with a HEPA filter', 'Bathe pets']]]);
  C('mentalhealthday', 'Mental Health Day', 'heart', Z.v, 'Phone off. Walk. Nap.', 'Ideas for a day off to rest and reset.',
    'Pick a few. Doing nothing counts.', [['Rest', ['Sleep in', 'Nap', 'Phone on do not disturb', 'No work email']], ['Recharge', ['A walk outside', 'Favourite meal', 'Movie or book', 'Bath or long shower', 'Call someone you love', 'Write down what’s on your mind']], ['Tomorrow', ['One small thing to make tomorrow easier']]]);
  C('drinkingless', 'Drinking Less', 'droplet', Z.b, 'Alcohol-free days: Mon to Thu.', 'Practical steps to cut back on alcohol.',
    'If you drink heavily, talk to a doctor before stopping.', [['Plan', ['Pick alcohol-free days', 'Set a weekly limit', 'Stock alcohol-free drinks you like', 'Tell a friend your goal']], ['On the night', ['Eat first', 'Alternate with water', 'Smaller glasses', 'Have a “no thanks” line ready', 'Plan your last drink']], ['Notice', ['How you sleep', 'Money saved', 'Mood']]]);
  C('periodkit', 'Period Kit', 'heart', Z.p, 'Pads, pain reliever, spare underwear.', 'A small kit for your bag, locker or a daughter’s backpack.',
    'Keep one in your bag and one at work or school.', [['Kit', ['Pads or tampons (a few)', 'Pain reliever', 'Spare underwear', 'Wipes', 'Small bag for disposal', 'Hair tie and lip balm', 'Snack']]]);
  C('newgym', 'First Day at a New Gym', 'dumbbell', Z.k, 'Ask for the tour.', 'Make a new gym less intimidating.',
    'Everyone was new once.', [['Before', ['Pick a quiet time', 'Plan a simple workout', 'Pack water, towel, lock, headphones']], ['There', ['Take the tour', 'Ask how machines work', 'Wipe equipment after', 'Re-rack weights', 'Try a class']], ['After', ['Note what you did', 'Book your next visit']]]);
  C('sleepreset', 'Fix My Sleep Schedule', 'moon', Z.v, 'Same wake time every day.', 'Steps to reset a messed-up sleep schedule over a week or two.',
    'Wake time matters more than bedtime.', [['Daily', ['Same wake time, weekends too', 'Daylight within an hour of waking', 'Caffeine before noon only', 'Exercise, but not late', 'Dim lights 2 hours before bed', 'Screens off 1 hour before bed']], ['Bedtime', ['Shift 15 minutes earlier every few days', 'Cool, dark room', 'Get up if awake 20 minutes']]]);
  C('workday', 'Healthy Workday', 'briefcase', Z.te, 'Stand up every hour.', 'Small habits for a healthier day at a desk.',
    'Tick them off through the day.', [['Through the day', ['Water bottle on the desk', 'Stand or walk every hour', '20-20-20 eye breaks', 'Proper lunch away from the screen', 'Walk during one call', 'Stretch neck and shoulders', 'Step outside for daylight']], ['End of day', ['Write tomorrow’s top 3', 'Close the laptop', 'Move for 20 minutes']]]);
  C('telehealth', 'Telehealth Visit Prep', 'phone', Z.b, 'Good light, quiet room.', 'Getting ready for a video doctor’s appointment.',
    'Log in 10 minutes early.', [['Tech', ['Test the app or link', 'Charge your device', 'Good Wi-Fi spot', 'Light in front of you, not behind']], ['Have ready', ['List of symptoms with dates', 'Medicines list', 'Thermometer or BP readings', 'Pharmacy details', 'Questions']], ['Room', ['Quiet and private', 'Headphones']]]);
  C('newdoctor', 'New Doctor First Visit', 'stethoscope', Z.g, 'Have old records sent ahead.', 'What to bring and ask at a first visit with a new doctor.',
    'Arrive early for paperwork.', [['Before', ['Request records from your old doctor', 'Check they’re in network', 'Fill in forms online if you can']], ['Bring', ['ID and insurance card', 'Medicines list', 'Your health history and surgeries', 'Family health history', 'Vaccine records']], ['Ask', ['How to reach them between visits', 'How results are shared', 'Who covers when they’re away']]]);

  G('urinecolour', 'Hydration Check', 'droplets', Z.y, 'Pale straw: well hydrated.', 'What urine colour says about how hydrated you are.',
    'Some vitamins and foods change the colour.', [['Colours', [['Clear', 'Possibly drinking more than needed'], ['Pale straw', 'Well hydrated'], ['Light yellow', 'Fine'], ['Dark yellow', 'Drink some water'], ['Amber or honey', 'Dehydrated; drink now'], ['Brown, red or pink', 'Could be food or medicine; see a doctor if it continues']]]],
    'See a doctor for blood in urine or very dark urine that doesn’t clear up.');
  G('hearingprotection', 'Hearing Protection', 'headphones', Z.k, 'Over 85 dB: protect your ears.', 'How loud everyday sounds are, and when to protect your hearing.',
    'Damage depends on loudness and how long.', [['Sound levels', [['Normal talk', '60 dB'], ['Busy traffic', '80 to 85 dB'], ['Lawn mower', '90 dB, about 2 hours safe'], ['Concert', '100 to 110 dB, minutes safe'], ['Fireworks', '140 dB+']]],
      ['Protect', [['Earplugs', 'Foam or musician’s plugs'], ['Earbuds', '60% volume for 60 minutes'], ['Kids', 'Ear defenders at events']]]]);
  G('sunsafety', 'Sun Safety', 'sun', Z.o, 'SPF 30+, reapply every 2 hours.', 'How to protect your skin from the sun.',
    'UV is strongest 10 am to 4 pm.', [['Protect', [['Sunscreen', 'SPF 30+, broad spectrum, reapply every 2 hours and after swimming'], ['Amount', 'About a shot glass for the body'], ['Shade', 'Midday especially'], ['Clothing', 'Hat, sunglasses, UPF clothes'], ['Babies', 'Under 6 months: shade, not sunscreen']]],
      ['Sunburn', [['Cool', 'Cool showers, aloe'], ['Drink', 'Extra water'], ['Doctor', 'Blisters over large areas, fever, chills']]]]);
  G('pregnancyfoods', 'Foods to Avoid in Pregnancy', 'apple', Z.p, 'Deli meats: heat until steaming.', 'Common foods to avoid or limit while pregnant. Ask your midwife or doctor.',
    'Guidance varies; check with your care team.', [['Avoid', [['Raw or undercooked meat and eggs', ''], ['Unpasteurised milk and cheese', 'Soft cheeses unless pasteurised'], ['High-mercury fish', 'Shark, swordfish, king mackerel, bigeye tuna'], ['Raw fish and shellfish', ''], ['Alcohol', 'No known safe amount']]],
      ['Limit', [['Caffeine', 'Under 200 mg a day (about 1 to 2 cups of coffee)'], ['Tuna', 'Light tuna 2 to 3 servings a week'], ['Deli meats', 'Only if heated until steaming']]]]);
  G('burnout', 'Burnout Warning Signs', 'brain', Z.r, 'Dreading every Monday?', 'Signs of burnout and first steps to recover.',
    'If you feel hopeless, talk to someone today.', [['Signs', [['Exhausted', 'Even after rest'], ['Cynical', 'Detached, irritable at work'], ['Less effective', 'Hard to concentrate'], ['Body', 'Headaches, poor sleep, getting sick often'], ['Escape', 'More alcohol, scrolling, or numbing out']]],
      ['First steps', [['Talk', 'To your manager, a friend or a doctor'], ['Boundaries', 'Work hours and notifications'], ['Basics', 'Sleep, food, movement'], ['Time off', 'Use your leave'], ['Support', 'Therapist or employee assistance program']]]]);
  G('supportfriend', 'Supporting a Friend Who’s Struggling', 'heart', Z.te, 'Ask directly. Listen. Stay.', 'How to help someone going through a hard time.',
    'In the US, call or text 988 for the Suicide & Crisis Lifeline.', [['Do', [['Reach out', '“I’ve noticed you seem down. How are you really?”'], ['Listen', 'Without fixing or judging'], ['Ask directly', 'If you’re worried, ask if they’re thinking of suicide; it doesn’t put the idea there'], ['Help them get support', 'Offer to sit with them while they call'], ['Check in', 'Again and again']]],
      ['If in danger now', [['Stay with them', 'Remove anything dangerous if safe'], ['Call', '911 or 988']]]]);
  G('panicattack', 'Getting Through a Panic Attack', 'brain', Z.v, 'It will pass, usually in minutes.', 'What to do during a panic attack.',
    'Panic attacks feel scary but aren’t dangerous. See a doctor if they keep happening.', [['During', [['Name it', '“This is panic. It will pass.”'], ['Breathe out slowly', 'In for 4, out for 6 to 8'], ['Ground', 'Feet on the floor; name 5 things you can see'], ['Cold', 'Cold water on face or hands'], ['Don’t fight it', 'Let it rise and fall']]],
      ['After', [['Be kind to yourself', 'Rest'], ['Notice triggers', 'Write down what happened'], ['Help', 'Therapy works very well for panic']]]]);
  G('selfcompassion', 'Self-Compassion', 'heart', Z.p, 'Talk to yourself like a friend.', 'Simple ways to be kinder to yourself.',
    'Not letting yourself off the hook: just not beating yourself up.', [['Try', [['Friend test', 'What would you say to a friend in the same spot?'], ['Name it', '“This is a hard moment.”'], ['Common humanity', 'Everyone struggles sometimes'], ['Hand on heart', 'A small physical comfort helps'], ['Replace “should”', 'With “could”']]]]);
  G('buildinghabits', 'Building Habits', 'repeat', Z.g, 'Make it tiny, attach it to a habit you have.', 'Tips that make new habits stick.',
    'Start smaller than feels useful.', [['Tips', [['Tiny', 'Two push-ups, one page'], ['Stack it', '“After I pour coffee, I’ll stretch.”'], ['Make it easy', 'Shoes by the door'], ['Make it obvious', 'Put the cue where you’ll see it'], ['Track it', 'Don’t break the chain'], ['Never miss twice', 'One miss is fine; get back on'], ['Celebrate', 'A small “yes!” after']]]]);
  G('powernaps', 'Power Naps', 'bed', Z.b, '20 minutes, before 3 pm.', 'How long to nap and when, so you wake up refreshed.',
    'Set an alarm.', [['Lengths', [['10 to 20 minutes', 'Refreshing, no grogginess'], ['30 minutes', 'May feel groggy for a bit'], ['60 minutes', 'Helps memory, grogginess likely'], ['90 minutes', 'A full cycle; good if you slept badly']]], ['Tips', [['Time', 'Early afternoon, before 3 pm'], ['Coffee nap', 'Coffee then a 20-minute nap'], ['Dark and cool', 'Eye mask helps']]]]);
  G('caffeinedrinks', 'Caffeine in Drinks', 'coffee', Z.br, 'Drip coffee: about 95 mg.', 'How much caffeine is in common drinks.',
    'Most adults: up to 400 mg a day is considered OK.', [['Drinks (8 oz unless noted)', [['Drip coffee', '95 mg'], ['Espresso (1 shot)', '64 mg'], ['Cold brew', '150 to 200 mg'], ['Black tea', '47 mg'], ['Green tea', '28 mg'], ['Cola (12 oz)', '34 mg'], ['Energy drink (16 oz)', '160 to 300 mg'], ['Decaf coffee', '2 to 7 mg'], ['Dark chocolate (1 oz)', '24 mg']]]]);
  G('standarddrinks', 'Standard Drinks', 'droplet', Z.r, 'A pint of beer is 1.3 drinks.', 'What counts as one drink (US: 14 g of alcohol).',
    'Guidelines: up to 1 a day for women, 2 for men, or less.', [['One standard drink', [['Beer, 5%', '12 oz'], ['Wine, 12%', '5 oz'], ['Spirits, 40%', '1.5 oz'], ['Malt liquor, 7%', '8 to 9 oz']]], ['Often more than one', [['Pint of IPA, 7%', 'About 2 drinks'], ['Large glass of wine (9 oz)', 'About 2 drinks'], ['Margarita', '1.5 to 2 drinks']]]]);
  G('bloodsugartargets', 'Blood Sugar Ranges', 'droplet', Z.b, 'Fasting under 100 is normal.', 'Common blood sugar ranges. Your doctor may set different targets.',
    'mg/dL, for people without diabetes unless noted.', [['Without diabetes', [['Fasting', '70 to 99'], ['2 hours after eating', 'Under 140'], ['A1C', 'Under 5.7%']]], ['Prediabetes', [['Fasting', '100 to 125'], ['A1C', '5.7% to 6.4%']]], ['Common diabetes targets', [['Before meals', '80 to 130'], ['2 hours after', 'Under 180'], ['Low', 'Under 70: treat with fast sugar']]]]);
  G('cholesterolnumbers', 'Cholesterol Numbers', 'heart-pulse', Z.y, 'LDL under 100 is ideal.', 'What cholesterol test results mean.',
    'mg/dL. Your doctor looks at your whole risk.', [['Results', [['Total', 'Under 200 desirable'], ['LDL (“bad”)', 'Under 100 ideal; 160+ high'], ['HDL (“good”)', '60+ protective; under 40 (men) or 50 (women) low'], ['Triglycerides', 'Under 150']]], ['Improve', [['Food', 'More fibre, less saturated fat'], ['Move', '150 minutes a week'], ['Other', 'Don’t smoke; medicines if advised']]]]);

  return list;
});

/* ---------- Plain-English exercise guides and workout plans ---------- */

add(46, (doc) => {
  const { list, G, C } = kit(doc, 'health');
  const moves = (k, n, i, c, b, a, sub, rows, note) => G(k, n, i, c, b, a, sub, rows, note || 'Stop if anything hurts sharply. Ask a doctor or physio if you have an injury.');

  moves('hipstretches', 'Hip Stretches', 'activity', Z.o, 'Pigeon, lunge, figure four.', 'Stretches for tight hips from sitting all day.',
    'Hold each 30 seconds a side. Breathe slowly.', [['Stretches', [['Kneeling hip flexor', 'One knee down, push hips forward'], ['Figure four', 'On your back, ankle over knee, pull in'], ['Pigeon', 'Front shin across, back leg long'], ['Butterfly', 'Soles together, knees down'], ['Frog', 'Knees wide on all fours, sit back'], ['90-90', 'Both legs bent at 90°, lean over the front shin']]]]);
  moves('wriststretches', 'Wrist and Hand Stretches', 'activity', Z.b, 'For typing and phones.', 'Quick stretches for wrists, hands and fingers after typing or scrolling.',
    'Do these every hour or two at a desk.', [['Stretches', [['Wrist flexor', 'Arm out, palm up, pull fingers down'], ['Wrist extensor', 'Arm out, palm down, pull hand down'], ['Prayer', 'Palms together, lower hands to waist'], ['Fist to fan', 'Make a fist, spread fingers wide, 10 times'], ['Thumb stretch', 'Thumb across palm, bend wrist down'], ['Shake out', '10 seconds']]]]);
  moves('coreworkout', 'Core Workout', 'dumbbell', Z.r, '6 moves, 10 minutes.', 'A simple core routine you can do on the floor at home.',
    '3 rounds. Rest 30 seconds between moves.', [['Round', [['Dead bug', '10 each side'], ['Plank', '30 seconds'], ['Side plank', '20 seconds each side'], ['Glute bridge', '12'], ['Bird dog', '10 each side'], ['Hollow hold', '20 seconds (knees bent is fine)']]]]);
  moves('gluteworkout', 'Glute Workout', 'dumbbell', Z.p, 'Bridges, squats, kickbacks.', 'Strengthen your glutes at home, good for knees and back.',
    '3 rounds. Add a band or weight to make it harder.', [['Round', [['Glute bridge', '15'], ['Squat', '12'], ['Reverse lunge', '10 each leg'], ['Donkey kick', '12 each leg'], ['Side-lying leg raise', '12 each side'], ['Clamshell', '15 each side']]]]);
  moves('armworkout', 'Arm Workout', 'dumbbell', Z.i, 'Curls, press, dips.', 'A short arm routine with dumbbells or water bottles.',
    '3 sets of 10 to 12. Pick a weight where the last 2 are hard.', [['Moves', [['Bicep curl', 'Elbows by your sides'], ['Overhead press', 'Don’t arch your back'], ['Chair dips', 'Hands on a sturdy chair'], ['Bent-over row', 'Flat back, pull to your hip'], ['Hammer curl', 'Palms facing in'], ['Push-ups', 'On knees or a wall is fine']]]]);
  moves('lowimpact', 'Low-Impact Cardio', 'heart-pulse', Z.r, 'No jumping, still sweaty.', 'Cardio that’s easy on knees, for small spaces and quiet neighbours.',
    '40 seconds each, 20 seconds rest, 3 rounds.', [['Moves', [['March in place', 'Lift knees high'], ['Step jacks', 'Step out instead of jumping'], ['Standing knee to elbow', 'Alternate sides'], ['Squat to calf raise', 'Slow and steady'], ['Skater steps', 'Step side to side'], ['Shadow boxing', 'Punch fast, stay light']]], ['Other ideas', [['Walking', 'Brisk, hills if you can'], ['Cycling', 'Indoor or outdoor'], ['Swimming', ''], ['Rowing', ''], ['Elliptical', '']]]]);
  moves('chairexercises', 'Chair Exercises', 'activity', Z.te, 'Sit and get moving.', 'Seated exercises for limited mobility, long days at a desk or recovery.',
    'Use a sturdy chair without wheels. 10 of each.', [['Seated', [['Seated march', 'Lift knees one at a time'], ['Leg extensions', 'Straighten one leg, hold 2 seconds'], ['Arm circles', 'Small then big'], ['Seated twist', 'Hand on opposite knee'], ['Heel and toe raises', ''], ['Sit to stand', 'Stand up and sit down slowly']]]]);
  moves('pregnancyexercise', 'Pregnancy Exercise', 'baby', Z.p, 'Walking, swimming, prenatal yoga.', 'Safe ways to stay active while pregnant. Check with your midwife or doctor.',
    'You should be able to talk while exercising.', [['Good choices', [['Walking', ''], ['Swimming and water aerobics', ''], ['Stationary bike', ''], ['Prenatal yoga and Pilates', ''], ['Light strength training', '']]], ['Avoid', [['Lying flat on your back', 'After the first trimester'], ['Contact sports', ''], ['Fall risks', 'Skiing, horse riding'], ['Hot yoga', ''], ['Scuba diving', '']]], ['Stop and call if', [['Bleeding, fluid, dizziness, chest pain, calf swelling or contractions', '']]]]);
  moves('seniorexercise', 'Exercises for Older Adults', 'footprints', Z.g, 'Strength, balance, walking.', 'Simple exercises that keep older adults strong and steady.',
    'Aim for 150 minutes of activity a week, plus strength twice.', [['Strength', [['Sit to stand', '10 times'], ['Wall push-ups', '10 times'], ['Heel raises', 'Holding a counter'], ['Step-ups', 'On the bottom stair']]], ['Balance', [['Stand on one foot', 'Hold the counter, 10 seconds'], ['Heel-to-toe walk', 'Along a hallway'], ['Tai chi', 'Great for falls prevention']]], ['Moving', [['Daily walk', ''], ['Swimming or water walking', '']]]]);
  moves('kettlebell', 'Kettlebell Basics', 'dumbbell', Z.k, 'Swing, goblet squat, deadlift.', 'Five kettlebell moves to start with, and how to do them safely.',
    'Learn the hip hinge first. Start light.', [['Moves', [['Deadlift', 'Hinge at hips, flat back, stand tall'], ['Swing', 'Power from the hips, not the arms'], ['Goblet squat', 'Hold at chest, sit between heels'], ['One-arm row', 'Hand on a bench'], ['Halo', 'Circle the bell round your head'], ['Farmer carry', 'Walk tall, 30 seconds']]], ['Starting weight', [['Many women', '8 to 12 kg'], ['Many men', '12 to 16 kg']]]]);
  moves('resistanceband', 'Resistance Band Workout', 'activity', Z.y, 'Full body with one band.', 'A full-body workout with a long or loop band, good for travel.',
    '3 rounds of 12. Pick a band you can control.', [['Moves', [['Banded squat', 'Loop above knees'], ['Row', 'Anchor at a door, pull to ribs'], ['Chest press', 'Band behind your back'], ['Pull-apart', 'Arms straight, pull to chest'], ['Glute bridge', 'Loop above knees'], ['Lateral walk', '10 steps each way'], ['Bicep curl', 'Stand on the band']]]]);
  moves('yogasleep', 'Yoga for Sleep', 'moon', Z.v, 'Legs up the wall, child’s pose.', 'Slow, gentle poses to wind down before bed.',
    'Hold each 1 to 2 minutes and breathe out slowly.', [['Poses', [['Child’s pose', 'Knees wide, forehead down'], ['Cat-cow', 'Slow, with your breath'], ['Seated forward fold', 'Bend your knees'], ['Reclined butterfly', 'Soles together on your back'], ['Supine twist', 'Knees to one side'], ['Legs up the wall', '5 minutes'], ['Corpse pose', 'Lie still, breathe']]]]);
  moves('pilatesbasics', 'Pilates Basics', 'activity', Z.p, 'The hundred, roll-up, leg circles.', 'Beginner mat Pilates moves for core and posture.',
    'Slow and controlled. Breathe out on the effort.', [['Moves', [['The hundred', 'Pump arms, 100 counts'], ['Roll-up', 'Peel up one bone at a time'], ['Single leg circles', '5 each way'], ['Rolling like a ball', '6 times'], ['Single leg stretch', '10 each side'], ['Swimming', 'Face down, flutter arms and legs'], ['Side kicks', '10 each side']]]]);
  moves('walkinghealth', 'Walking for Health', 'footprints', Z.g, '30 minutes, 5 days a week.', 'How to get the most out of walking, from first steps to brisk.',
    'Brisk means you can talk but not sing.', [['Build up', [['Week 1', '10 minutes a day'], ['Week 2', '15 minutes'], ['Week 3', '20 minutes'], ['Week 4+', '30 minutes, add hills']]], ['Tips', [['Shoes', 'Comfortable, supportive'], ['Posture', 'Tall, eyes ahead, swing arms'], ['After meals', 'A 10-minute walk helps blood sugar'], ['Company', 'A friend or podcast makes it stick']]]]);
  moves('swimstrokes', 'Swimming Strokes', 'waves', Z.b, 'Freestyle, backstroke, breaststroke.', 'The four main swimming strokes and a tip for each.',
    'Breaststroke and backstroke are easiest to start.', [['Strokes', [['Freestyle', 'Breathe to the side every 2 or 3 strokes'], ['Backstroke', 'Ears in the water, hips up'], ['Breaststroke', 'Pull, breathe, kick, glide'], ['Butterfly', 'Kick from the chest, hardest of all']]], ['Starting', [['Kickboard', 'For leg practice'], ['Pull buoy', 'For arm practice'], ['Rest', 'At the wall between lengths']]]]);
  moves('runningform', 'Running Form', 'footprints', Z.o, 'Short steps, tall posture.', 'Simple cues for easier, less injury-prone running.',
    'Change one thing at a time.', [['Cues', [['Posture', 'Tall, slight lean from the ankles'], ['Feet', 'Land under your hips, not out front'], ['Cadence', 'Short, quick steps (around 165 to 180 a minute)'], ['Arms', 'Bent 90°, swing front to back'], ['Hands', 'Relaxed, not fists'], ['Breathing', 'Easy runs: you can talk'], ['Shoulders', 'Down and loose']]]]);
  moves('rpescale', 'Effort Scale (RPE)', 'gauge', Z.r, '1 is resting, 10 is all-out.', 'How hard am I working? The rate of perceived exertion scale.',
    'Most training should feel 3 to 5.', [['Scale', [['1', 'Resting'], ['2 to 3', 'Easy; you could go all day'], ['4 to 5', 'Steady; can talk in sentences'], ['6 to 7', 'Hard; a few words at a time'], ['8 to 9', 'Very hard; can’t talk'], ['10', 'All-out, can’t keep going']]], ['Lifting', [['RPE 8', '2 more reps in the tank'], ['RPE 9', '1 more rep'], ['RPE 10', 'Nothing left']]]]);
  moves('recoverytips', 'Workout Recovery', 'bed', Z.v, 'Sleep is the best recovery.', 'What actually helps your body recover between workouts.',
    'Rest days are when you get stronger.', [['What helps', [['Sleep', '7 to 9 hours'], ['Protein', 'Spread through the day'], ['Water', 'Drink to thirst, more when hot'], ['Easy movement', 'Walk or light cycling on rest days'], ['Rest days', '1 to 2 a week'], ['Stretching or foam rolling', 'Feels good, may help mobility']]], ['Signs you need more rest', [['Tired all the time', ''], ['Sleep getting worse', ''], ['Performance dropping', ''], ['Aches that linger', '']]]]);
  moves('soreness', 'Sore Muscles', 'activity', Z.o, 'Normal: peaks at 24 to 72 hours.', 'Telling normal muscle soreness from an injury.',
    'See a doctor for dark urine with severe soreness.', [['Normal soreness', [['When', 'Starts a day later, peaks at 1 to 3 days'], ['Feels', 'Dull, achy, both sides'], ['Helps', 'Gentle movement, warm bath, sleep']]], ['Could be injury', [['Sharp or sudden pain', ''], ['One side or one spot', ''], ['Swelling or bruising', ''], ['Pain getting worse after 3 days', '']]]]);
  moves('kneecare', 'Knee Care', 'activity', Z.b, 'Strong hips, strong knees.', 'Exercises and habits that help achy knees.',
    'See a doctor for swelling, locking or giving way.', [['Strengthen', [['Straight leg raise', 'Lying down, 10 each'], ['Wall sit', '20 to 30 seconds'], ['Step-ups', 'Low step, slow'], ['Clamshell', 'For hips'], ['Glute bridge', '']]], ['Habits', [['Gradual increases', '10% a week'], ['Good shoes', ''], ['Low impact days', 'Bike or swim'], ['Weight', 'Each pound lost takes about 4 off the knees']]]]);
  moves('footpain', 'Foot Pain Relief', 'footprints', Z.br, 'Roll a frozen bottle underfoot.', 'Simple relief for sore feet and heels.',
    'Morning heel pain is a sign of plantar fasciitis.', [['Relief', [['Frozen bottle roll', '5 minutes, underfoot'], ['Calf stretch', 'Against a wall, 30 seconds'], ['Towel scrunches', 'Grab a towel with your toes'], ['Toe stretch', 'Pull toes back gently'], ['Supportive shoes', 'Avoid flat flip-flops and bare feet on hard floors'], ['Rest', 'Swap running for swimming a while']]]]);
  moves('neckpain', 'Neck Pain Relief', 'activity', Z.t, 'Chin tucks and side bends.', 'Gentle moves and fixes for a stiff neck.',
    'Get help fast for neck pain with fever, numbness or after a fall.', [['Moves', [['Chin tucks', 'Make a double chin, 10 times'], ['Side bend', 'Ear to shoulder, 20 seconds'], ['Rotation', 'Look over each shoulder'], ['Shoulder shrugs', 'Up, back, down']]], ['Fixes', [['Screen height', 'Top at eye level'], ['Phone', 'Hold it up, don’t look down'], ['Pillow', 'Keeps neck level'], ['Heat', 'Warm shower or pack']]]]);
  moves('lowbackpain', 'Low Back Pain Relief', 'activity', Z.g, 'Keep moving, gently.', 'What helps a sore lower back, and when to get it checked.',
    'Most back pain gets better in a few weeks.', [['Helps', [['Keep moving', 'Short walks beat bed rest'], ['Heat', 'Warm pack or bath'], ['Knee to chest', 'One leg at a time'], ['Pelvic tilt', 'Flatten your back to the floor'], ['Cat-cow', 'Slowly'], ['Sleeping', 'Pillow between or under knees']]], ['Get help now', [['Numbness in groin or buttocks', ''], ['Trouble controlling bladder or bowels', ''], ['Weakness in legs', ''], ['After a fall or with fever', '']]]]);
  moves('mobility10', '10-Minute Mobility', 'activity', Z.te, 'Every joint, head to toe.', 'A quick daily routine to keep joints moving.',
    '10 slow reps or 30 seconds each.', [['Routine', [['Neck circles', ''], ['Shoulder circles', ''], ['Cat-cow', ''], ['World’s greatest stretch', 'Lunge, twist, reach'], ['Hip circles', 'On all fours'], ['Deep squat hold', 'Hold a door frame'], ['Ankle circles', ''], ['Wrist circles', '']]]]);
  moves('stairsworkout', 'Stairs Workout', 'footprints', Z.r, 'Up fast, down slow.', 'A cardio and leg workout on any staircase.',
    'Hold the rail on the way down.', [['Workout', [['Warm up', 'Walk up and down 3 times'], ['Step-ups', '10 each leg on the bottom stair'], ['Climb', 'Walk up fast, down slowly, 5 times'], ['Every other stair', '3 times'], ['Calf raises', '15 on the edge'], ['Incline push-ups', 'Hands on a stair, 10'], ['Cool down', 'Walk 3 times slowly']]]]);
  moves('pushupprogress', 'Push-Up Progression', 'dumbbell', Z.k, 'Wall, counter, knees, floor.', 'Steps from your first wall push-up to full push-ups.',
    'When you can do 3 sets of 12, move to the next step.', [['Steps', [['1. Wall', 'Hands on a wall'], ['2. Counter', 'Hands on a kitchen counter'], ['3. Chair or bench', 'Hands on something sturdy'], ['4. Knees', 'On the floor'], ['5. Full', 'Body in a straight line'], ['6. Feet raised', 'Feet on a step']]]]);
  moves('pullupprogress', 'Pull-Up Progression', 'dumbbell', Z.i, 'Hang, negatives, then reps.', 'Steps toward your first pull-up.',
    'Do this 2 to 3 times a week.', [['Steps', [['1. Dead hang', 'Build to 30 seconds'], ['2. Scapular pulls', 'Shoulders down while hanging'], ['3. Rows', 'Under a table or with a band'], ['4. Negatives', 'Jump up, lower for 5 seconds'], ['5. Band assisted', 'Loop a band on the bar'], ['6. Full pull-up', 'Chin over bar']]]]);
  moves('squatform', 'Squat Form', 'dumbbell', Z.o, 'Chest up, knees out.', 'How to squat well, with fixes for common problems.',
    'Film yourself from the side.', [['Cues', [['Feet', 'Shoulder width, toes slightly out'], ['Brace', 'Breathe in, tighten your belly'], ['Down', 'Sit back and down'], ['Knees', 'Follow your toes'], ['Depth', 'As low as you can with a flat back'], ['Up', 'Push the floor away']]], ['Fixes', [['Heels lift', 'Small plates under heels, work on ankles'], ['Knees cave in', 'Push them out, band above knees'], ['Lean too far', 'Hold a weight at your chest (goblet)']]]]);
  moves('deadliftform', 'Deadlift Form', 'dumbbell', Z.br, 'Push the floor, flat back.', 'How to deadlift safely, step by step.',
    'Start light. Form before weight.', [['Steps', [['Stand', 'Bar over mid-foot'], ['Hinge', 'Push hips back, grab the bar'], ['Set', 'Flat back, chest up, arms long'], ['Tighten', 'Pull the slack out of the bar'], ['Lift', 'Push the floor away, bar close'], ['Lock out', 'Stand tall, don’t lean back'], ['Lower', 'Hips back first']]]]);
  moves('gymmachines', 'Gym Machines Guide', 'dumbbell', Z.b, 'What each machine works.', 'The common gym machines and what muscles they train.',
    'Adjust the seat so the pivot lines up with your joint.', [['Machines', [['Leg press', 'Thighs and glutes'], ['Leg extension', 'Front of thighs'], ['Leg curl', 'Back of thighs'], ['Chest press', 'Chest, shoulders, triceps'], ['Lat pulldown', 'Back and biceps'], ['Seated row', 'Back'], ['Shoulder press', 'Shoulders'], ['Cable machine', 'Almost everything']]], ['Cardio', [['Treadmill', 'Walk or run'], ['Elliptical', 'Low impact'], ['Rower', 'Full body'], ['Stair climber', 'Legs and lungs']]]]);
  moves('warmupcooldown', 'Cool Down Routine', 'heart-pulse', Z.v, '5 minutes after every workout.', 'A short cool down to bring your heart rate down and loosen up.',
    'Breathe slowly through your nose.', [['Routine', [['Easy walk or spin', '3 minutes'], ['Quad stretch', '30 seconds each'], ['Hamstring stretch', '30 seconds each'], ['Calf stretch', '30 seconds each'], ['Chest opener', 'Hands behind back'], ['Child’s pose', '1 minute'], ['Deep breaths', '5 slow ones']]]]);
  moves('cyclingtips', 'Cycling for Fitness', 'bike', Z.g, 'Saddle height: slight knee bend.', 'Getting started with cycling for exercise.',
    'Wear a helmet. Lights front and back.', [['Bike fit', [['Saddle height', 'Leg almost straight at the bottom'], ['Reach', 'Slight bend in elbows'], ['Tyres', 'Pumped to the number on the side']]], ['Plan', [['Start', '20 to 30 minutes easy'], ['Build', 'Add 10 minutes a week'], ['Intervals', '1 minute hard, 2 easy'], ['Cadence', 'Spin fast in an easy gear']]]]);
  moves('hiitbasics', 'HIIT Basics', 'zap', Z.r, '20 seconds on, 10 off.', 'How high-intensity interval training works, with two starter plans.',
    'Two or three HIIT sessions a week is plenty.', [['Formats', [['Tabata', '20 on, 10 off, 8 rounds (4 minutes)'], ['EMOM', 'A set every minute on the minute'], ['30/30', '30 hard, 30 easy, 10 rounds'], ['Beginner', '20 on, 40 off']]], ['Moves', [['Squat jumps or squats', ''], ['Mountain climbers', ''], ['Burpees or step-back burpees', ''], ['High knees', ''], ['Bike or rower sprints', '']]]]);
  moves('flexibility', 'Flexibility Routine', 'activity', Z.p, 'Touch your toes in a month.', 'A daily stretch plan to get more flexible.',
    'Stretch when warm. Hold 30 to 60 seconds. Never bounce.', [['Daily', [['Standing forward fold', 'Bend knees at first'], ['Seated hamstring', 'One leg at a time'], ['Lizard lunge', 'Hips low'], ['Butterfly', ''], ['Chest opener', 'Hands clasped behind'], ['Overhead side bend', ''], ['Puppy pose', 'Hips high, chest down']]]]);
  moves('outdoorworkout', 'Park Workout', 'leaf', Z.g, 'Bench, hill and a path.', 'A full workout at the park with just a bench.',
    '3 rounds. Jog between stations.', [['Stations', [['Bench step-ups', '10 each leg'], ['Incline push-ups', 'Hands on bench, 10'], ['Bench dips', '10'], ['Walking lunges', '20 steps'], ['Hill sprint', 'Walk back down'], ['Plank', '30 seconds']]]]);
  moves('dumbbellbody', 'Dumbbell Full Body', 'dumbbell', Z.k, 'Two dumbbells, 30 minutes.', 'A full-body strength workout with a pair of dumbbells.',
    '3 sets of 10. Rest 60 seconds.', [['Workout', [['Goblet squat', ''], ['Romanian deadlift', 'Hinge, weights down your thighs'], ['Floor press', 'On your back'], ['Bent-over row', ''], ['Overhead press', ''], ['Reverse lunge', ''], ['Farmer carry', '30 seconds']]]]);
  moves('jointfriendly', 'Exercise with Arthritis', 'activity', Z.te, 'Move more, gently.', 'Ways to stay active with achy, stiff joints.',
    'Some discomfort is normal; pain lasting 2 hours after means do less.', [['Good options', [['Water exercise', 'Warm pools are best'], ['Walking', 'Flat routes'], ['Cycling', 'Stationary bike'], ['Tai chi and gentle yoga', ''], ['Strength', 'Light weights or bands']]], ['Tips', [['Warm up', 'Warm shower first'], ['Bad days', 'Do range-of-motion only'], ['Ice after', 'If joints swell']]]]);

  C('homeworkout20', '20-Minute Home Workout', 'dumbbell', Z.o, 'No equipment. 4 rounds.', 'A no-equipment workout to tick off as you go.',
    '40 seconds work, 20 seconds rest.', [['Round 1', ['Squats', 'Push-ups', 'Mountain climbers', 'Glute bridges', 'Plank']], ['Round 2', ['Squats', 'Push-ups', 'Mountain climbers', 'Glute bridges', 'Plank']], ['Round 3', ['Squats', 'Push-ups', 'Mountain climbers', 'Glute bridges', 'Plank']], ['Round 4', ['Squats', 'Push-ups', 'Mountain climbers', 'Glute bridges', 'Plank']]]);
  C('legday', 'Leg Day', 'dumbbell', Z.r, 'Squat, hinge, lunge, calves.', 'A leg day plan to tick off at the gym.',
    '3 to 4 sets of 8 to 12.', [['Workout', ['Warm-up: 5 minutes bike', 'Squats', 'Romanian deadlifts', 'Walking lunges', 'Leg curls', 'Calf raises', 'Stretch quads and hamstrings']]]);
  C('upperbody', 'Upper Body Day', 'dumbbell', Z.i, 'Push and pull, balanced.', 'An upper body plan to tick off at the gym.',
    '3 sets of 8 to 12.', [['Workout', ['Warm-up: band pull-aparts', 'Bench or chest press', 'Lat pulldown or pull-ups', 'Shoulder press', 'Seated row', 'Bicep curls', 'Tricep pushdowns', 'Face pulls']]]);
  C('restday', 'Active Rest Day', 'bed', Z.v, 'Walk, stretch, sleep early.', 'Things to do on a rest day that help recovery.',
    'Rest is part of the plan.', [['Today', ['Easy walk 20 to 30 minutes', 'Foam roll or stretch 10 minutes', 'Protein at each meal', 'Plenty of water', 'In bed on time']]]);

  return list;
});

/* ---------- Food guides and health calculators ---------- */

add(46, (doc) => {
  const { list, G, K } = kit(doc, 'health');
  const dd = `const day = (id) => { const x = $(id).value; return x ? new Date(x + 'T00:00') : null; };
const fmt = (d) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });`;
  const food = (k, n, i, c, b, a, sub, rows, note) => G(k, n, i, c, b, a, sub, rows, note || 'Talk to a doctor or dietitian about your own needs.');

  food('proteinsources', 'Protein Sources', 'utensils', Z.r, 'Chicken breast: 31 g per 100 g.', 'How much protein is in everyday foods.',
    'Grams of protein, roughly.', [['Animal', [['Chicken breast (100 g cooked)', '31 g'], ['Canned tuna (100 g)', '25 g'], ['Salmon (100 g)', '22 g'], ['Lean beef mince (100 g)', '26 g'], ['Egg (1 large)', '6 g'], ['Greek yogurt (170 g)', '17 g'], ['Cottage cheese (1/2 cup)', '12 g'], ['Milk (1 cup)', '8 g']]], ['Plant', [['Lentils (1 cup cooked)', '18 g'], ['Chickpeas (1 cup)', '15 g'], ['Tofu, firm (100 g)', '15 g'], ['Edamame (1 cup)', '17 g'], ['Peanut butter (2 tbsp)', '7 g'], ['Oats (1/2 cup dry)', '5 g']]]]);
  food('ironfoods', 'Iron-Rich Foods', 'utensils', Z.br, 'Pair with vitamin C.', 'Foods high in iron and how to absorb more of it.',
    'Vitamin C helps; tea and coffee with meals make it harder.', [['Best sources', [['Red meat', 'Easiest to absorb'], ['Liver', 'Very high (avoid in pregnancy)'], ['Mussels and clams', ''], ['Lentils and beans', ''], ['Tofu', ''], ['Spinach and kale', ''], ['Fortified cereal', ''], ['Pumpkin seeds', '']]], ['Absorb more', [['Add vitamin C', 'Peppers, citrus, tomatoes'], ['Tea and coffee', 'Between meals, not with'], ['Cast iron pan', 'Adds a little']]]]);
  food('calciumfoods', 'Calcium-Rich Foods', 'utensils', Z.b, 'Adults need about 1,000 mg.', 'Where to get calcium, with and without dairy.',
    'Milligrams, roughly.', [['Dairy', [['Milk (1 cup)', '300 mg'], ['Yogurt (1 cup)', '300 to 450 mg'], ['Cheddar (30 g)', '200 mg']]], ['Non-dairy', [['Fortified plant milk (1 cup)', '300 mg'], ['Canned salmon with bones (85 g)', '180 mg'], ['Firm tofu set with calcium (1/2 cup)', '250 to 400 mg'], ['Kale (1 cup cooked)', '180 mg'], ['Almonds (30 g)', '75 mg'], ['White beans (1 cup)', '160 mg']]]]);
  food('fibrefoods', 'High-Fibre Foods', 'salad', Z.g, 'Aim for 25 to 35 g a day.', 'Foods packed with fibre, and how to add more without discomfort.',
    'Add fibre slowly and drink more water.', [['Foods', [['Lentils (1 cup cooked)', '15 g'], ['Black beans (1 cup)', '15 g'], ['Raspberries (1 cup)', '8 g'], ['Pear with skin', '6 g'], ['Oats (1 cup cooked)', '4 g'], ['Chia seeds (1 tbsp)', '4 g'], ['Broccoli (1 cup)', '5 g'], ['Whole-wheat pasta (1 cup)', '6 g'], ['Avocado (half)', '5 g'], ['Popcorn (3 cups)', '3.5 g']]]]);
  food('mediterranean', 'Mediterranean Diet', 'salad', Z.te, 'Olive oil, fish, veg, beans.', 'What the Mediterranean way of eating looks like day to day.',
    'One of the best-studied ways to eat for heart health.', [['Every day', [['Vegetables and fruit', 'Lots'], ['Whole grains', 'Bread, pasta, rice'], ['Olive oil', 'Main fat'], ['Beans, nuts, seeds', ''], ['Herbs and spices', 'Instead of salt']]], ['Weekly', [['Fish and seafood', 'Twice a week or more'], ['Poultry, eggs, cheese, yogurt', 'Moderate']]], ['Sometimes', [['Red meat', 'A few times a month'], ['Sweets', 'Special occasions']]]]);
  food('dashdiet', 'DASH Diet', 'heart-pulse', Z.r, 'For lower blood pressure.', 'The DASH eating plan for blood pressure, in servings a day.',
    'Based on about 2,000 calories a day.', [['Daily servings', [['Grains', '6 to 8 (mostly whole)'], ['Vegetables', '4 to 5'], ['Fruit', '4 to 5'], ['Low-fat dairy', '2 to 3'], ['Lean meat, fish, poultry', '6 oz or less'], ['Fats and oils', '2 to 3']]], ['Weekly', [['Nuts, seeds, beans', '4 to 5'], ['Sweets', '5 or fewer']]], ['Salt', [['Limit', '2,300 mg a day, ideally 1,500 mg']]]]);
  food('antiinflammatory', 'Anti-Inflammatory Foods', 'leaf', Z.g, 'Berries, oily fish, greens.', 'Foods often recommended for an anti-inflammatory way of eating.',
    'Overall pattern matters more than any one food.', [['Eat more', [['Oily fish', 'Salmon, sardines, mackerel'], ['Berries', ''], ['Leafy greens', ''], ['Olive oil', ''], ['Nuts', 'Walnuts, almonds'], ['Beans and lentils', ''], ['Turmeric and ginger', ''], ['Whole grains', '']]], ['Eat less', [['Sugary drinks', ''], ['Processed meats', ''], ['Refined carbs', 'White bread, pastries'], ['Fried foods', '']]]]);
  food('guthealth', 'Gut Health Foods', 'leaf', Z.y, 'Fibre plus fermented foods.', 'Foods that feed a healthy gut.',
    'Aim for 30 different plants a week (herbs and spices count).', [['Probiotic (fermented)', [['Yogurt with live cultures', ''], ['Kefir', ''], ['Sauerkraut (unpasteurised)', ''], ['Kimchi', ''], ['Miso', ''], ['Kombucha', 'Watch the sugar']]], ['Prebiotic (fibre)', [['Onions, garlic, leeks', ''], ['Bananas (slightly green)', ''], ['Oats', ''], ['Beans and lentils', ''], ['Asparagus', '']]]]);
  food('electrolytes', 'Electrolytes', 'droplets', Z.b, 'Long sweaty workouts? Add salt.', 'When you need electrolytes, and simple ways to get them.',
    'For most workouts under an hour, water is enough.', [['When', [['Exercise over 60 to 90 minutes', ''], ['Heavy sweating or heat', ''], ['Vomiting or diarrhoea', 'Oral rehydration solution'], ['Hangover', '']]], ['Sources', [['Sodium', 'Salty snacks, broth, sports drinks'], ['Potassium', 'Bananas, potatoes, coconut water'], ['Magnesium', 'Nuts, seeds, dark chocolate']]], ['DIY drink', [['1 litre water + 1/4 tsp salt + a splash of juice', '']]]]);
  food('preworkoutfood', 'What to Eat Around Workouts', 'apple', Z.o, 'Banana 30 minutes before.', 'Simple food timing before and after exercise.',
    'Eat what sits well with you.', [['Before', [['2 to 3 hours', 'Normal meal'], ['1 hour', 'Toast with honey, yogurt'], ['30 minutes', 'Banana, a few crackers']]], ['During (over 60 to 90 minutes)', [['30 to 60 g carbs an hour', 'Gels, chews, sports drink']]], ['After', [['Within 2 hours', 'Protein plus carbs'], ['Ideas', 'Chocolate milk, eggs on toast, rice and chicken']]]]);
  food('sleeppositions', 'Best Sleep Positions', 'bed', Z.v, 'Side sleeping for snoring.', 'Which sleep position helps with back pain, snoring, reflux and more.',
    'The best position is the one you sleep well in.', [['By problem', [['Snoring or sleep apnoea', 'Side'], ['Acid reflux', 'Left side, head raised'], ['Low back pain', 'Back with a pillow under knees, or side with pillow between knees'], ['Neck pain', 'Back or side, supportive pillow'], ['Pregnancy', 'Side, ideally left'], ['Shoulder pain', 'Back, or the other side']]]]);
  food('sugarnames', 'Hidden Sugar Names', 'scan-barcode', Z.p, 'Dextrose, maltose, syrup…', 'The many names sugar goes by on food labels.',
    'Ingredients are listed by weight, biggest first.', [['Names', [['Anything ending in -ose', 'Sucrose, glucose, fructose, dextrose, maltose'], ['Syrups', 'Corn syrup, rice syrup, maple, agave'], ['Juice concentrate', ''], ['Honey and molasses', ''], ['Cane juice, evaporated cane', ''], ['Malt', 'Barley malt, maltodextrin']]], ['Limits', [['Added sugar', 'Under 25 g a day (women), 36 g (men) per AHA'], ['4 g', '= 1 teaspoon']]]]);
  food('omega3', 'Omega-3 Foods', 'heart', Z.t, 'Oily fish twice a week.', 'Where to find omega-3 fats.',
    'Fish sources (EPA and DHA) are the most useful.', [['Fish', [['Salmon', ''], ['Mackerel', ''], ['Sardines', ''], ['Herring', ''], ['Trout', ''], ['Anchovies', '']]], ['Plant (ALA)', [['Walnuts', ''], ['Chia seeds', ''], ['Ground flaxseed', ''], ['Hemp seeds', ''], ['Algae oil', 'Vegan source of DHA']]]]);
  food('vitaminguide', 'Vitamins: What They Do', 'pill', Z.y, 'Vitamin D: bones and immunity.', 'What each vitamin does and where to find it.',
    'Most people get enough from food. Ask before taking high doses.', [['Vitamins', [['A', 'Eyes and skin. Carrots, sweet potato'], ['B12', 'Nerves and blood. Meat, dairy, fortified foods'], ['Folate', 'Cells, pregnancy. Leafy greens, beans'], ['C', 'Healing, iron. Citrus, peppers'], ['D', 'Bones. Sunlight, oily fish'], ['E', 'Antioxidant. Nuts, seeds'], ['K', 'Clotting. Leafy greens']]]]);
  food('mineralguide', 'Minerals: What They Do', 'pill', Z.br, 'Magnesium: muscles and sleep.', 'What key minerals do and where to find them.',
    'Ask a doctor before starting supplements.', [['Minerals', [['Calcium', 'Bones. Dairy, tofu'], ['Iron', 'Blood. Meat, beans'], ['Magnesium', 'Muscles, nerves. Nuts, greens'], ['Potassium', 'Blood pressure. Bananas, potatoes'], ['Zinc', 'Immunity. Meat, seeds'], ['Iodine', 'Thyroid. Iodised salt, fish, dairy'], ['Selenium', 'Antioxidant. Brazil nuts (1 or 2 is plenty)']]]]);
  food('plantprotein', 'Plant-Based Basics', 'sprout', Z.g, 'Beans, tofu, lentils, nuts.', 'Getting enough protein, B12 and iron on a plant-based diet.',
    'Vegans need a B12 supplement.', [['Protein', [['Every meal', 'Beans, lentils, tofu, tempeh, seitan'], ['Snacks', 'Nuts, seeds, edamame, hummus']]], ['Watch', [['B12', 'Supplement or fortified foods'], ['Iron', 'Beans + vitamin C'], ['Calcium', 'Fortified milk, calcium tofu'], ['Omega-3', 'Walnuts, flax, algae oil'], ['Vitamin D', 'Especially in winter'], ['Iodine', 'Iodised salt']]]]);
  food('caffeinelist', 'Caffeine in Foods', 'coffee', Z.br, 'Dark chocolate has some too.', 'Hidden caffeine in foods and medicines, not just drinks.',
    'Up to 400 mg a day is fine for most adults.', [['Foods', [['Dark chocolate (30 g)', '20 to 25 mg'], ['Milk chocolate (30 g)', '5 to 10 mg'], ['Coffee ice cream (1 cup)', '30 to 45 mg'], ['Tiramisu', '10 to 30 mg'], ['Decaf coffee', '2 to 15 mg']]], ['Medicines', [['Some headache pills', '65 mg per tablet'], ['Some cold medicines', 'Check the label']]]]);
  food('lowsodium', 'Lower Salt Swaps', 'utensils', Z.t, 'Lemon and herbs, not salt.', 'Easy ways to cut salt without bland food.',
    'Most salt comes from packaged and restaurant food.', [['Swaps', [['Salt at the table', 'Pepper, lemon, vinegar'], ['Canned beans and veg', 'Rinse, or buy no-salt-added'], ['Stock', 'Low-sodium version'], ['Deli meat', 'Roast your own chicken'], ['Soy sauce', 'Reduced-salt'], ['Snacks', 'Unsalted nuts, fruit']]], ['Watch out for', [['Bread', ''], ['Pizza', ''], ['Soup', ''], ['Sauces', ''], ['Cheese', '']]]]);
  food('healthyfats', 'Healthy Fats', 'heart', Z.y, 'Olive oil, avocado, nuts.', 'Which fats to eat more of and which to limit.',
    'Swap rather than cut.', [['Eat more', [['Olive and rapeseed oil', ''], ['Avocado', ''], ['Nuts and seeds', ''], ['Oily fish', '']]], ['Limit', [['Butter and lard', ''], ['Fatty and processed meat', ''], ['Coconut and palm oil', ''], ['Pastries and cakes', '']]], ['Avoid', [['Trans fats', '“Partially hydrogenated” on labels']]]]);
  food('wholegrains', 'Whole Grains Guide', 'leaf', Z.br, 'Oats, brown rice, quinoa.', 'Whole grains to try and how to cook them.',
    'Look for “whole” as the first ingredient.', [['Grains', [['Oats', 'Porridge, overnight oats'], ['Brown rice', '45 minutes'], ['Quinoa', '15 minutes, rinse first'], ['Barley', 'Great in soup'], ['Bulgur', 'Just soak'], ['Farro', 'Nutty, chewy'], ['Whole-wheat pasta', ''], ['Popcorn', 'Yes, it counts']]]]);
  food('safeweightloss', 'Safe Weight Loss', 'scale', Z.g, 'About 0.5 to 1 kg a week.', 'What sensible weight loss looks like.',
    'Talk to a doctor before big changes.', [['Basics', [['Pace', '0.5 to 1 kg (1 to 2 lb) a week'], ['Deficit', 'About 500 calories a day'], ['Protein', 'Keeps you full and protects muscle'], ['Strength training', '2 to 3 times a week'], ['Sleep', 'Poor sleep makes you hungrier'], ['Plateaus', 'Normal; check portions and be patient']]]]);

  K('healthyweight', 'Healthy Weight Range', 'scale', Z.g, '5 ft 7 in: 118 to 159 lb.', 'The weight range for a healthy BMI at your height.',
    'BMI 18.5 to 24.9. A rough guide only; it ignores muscle.', f('ft', 'Height (feet)', 5) + f('in', 'Inches', 7),
    R('lo', 'From') + M('hi', 'To'), `function go() { const m = (v('ft') * 12 + v('in')) * 0.0254; if (!m) return; put('lo', num(18.5 * m * m * 2.2046, 0) + ' lb (' + num(18.5 * m * m, 0) + ' kg)'); put('hi', num(24.9 * m * m * 2.2046, 0) + ' lb (' + num(24.9 * m * m, 0) + ' kg)'); }`);
  K('waisthip', 'Waist-to-Hip Ratio', 'ruler', Z.o, '0.82: lower risk.', 'Your waist-to-hip ratio and what it suggests about heart risk.',
    'Measure waist at the narrowest, hips at the widest.', f('w', 'Waist', 32) + f('h', 'Hips', 39) + f('s', 'Sex', 'f', o([['f', 'Female'], ['m', 'Male']])),
    M('r', 'Ratio') + R('k', 'Risk'), `function go() { if (!v('h')) return; const r = v('w') / v('h'), cut = $('s').value === 'f' ? 0.85 : 0.9; put('r', num(r, 2)); put('k', r < cut ? 'Lower' : 'Higher'); }`);
  K('drinkcalories', 'Calories in Drinks', 'coffee', Z.br, 'A latte a day: 69,000 a year.', 'How many calories your regular drinks add up to.',
    '', f('d', 'Drink', '190', o([['190', 'Latte (16 oz)'], ['250', 'Mocha (16 oz)'], ['140', 'Soda (12 oz can)'], ['110', 'Orange juice (8 oz)'], ['125', 'Glass of wine (5 oz)'], ['150', 'Beer (12 oz)'], ['300', 'Frappé (16 oz)'], ['200', 'Smoothie (12 oz)']])) + f('n', 'How many a week', 7),
    R('w', 'A week') + M('y', 'A year') + R('lb', 'About'), `function go() { const w = +$('d').value * v('n'); put('w', num(w, 0)); put('y', num(w * 52, 0)); put('lb', num(w * 52 / 3500, 1) + ' lb of body fat'); }`);
  K('fertilewindow', 'Fertile Window', 'calendar', Z.p, 'Most fertile: day 12 to 16.', 'An estimate of your fertile days from your last period. Not birth control.',
    'Estimate only. Cycles vary.', f('l', 'First day of last period', D(-10), DATE, true) + f('c', 'Cycle length (days)', 28),
    R('s', 'Fertile from') + R('e', 'To') + M('ov', 'Likely ovulation'), dd + `
function go() { const l = day('l'); if (!l) return; const c = v('c') || 28, ov = new Date(l); ov.setDate(ov.getDate() + c - 14); const s = new Date(ov); s.setDate(s.getDate() - 5); const e = new Date(ov); e.setDate(e.getDate() + 1); put('s', fmt(s)); put('e', fmt(e)); put('ov', fmt(ov)); }`);
  K('rowsplit', 'Rowing Split', 'timer', Z.b, '2,000 m in 8:00 = 2:00/500 m.', 'Your rowing pace per 500 metres from a distance and time.',
    '', f('d', 'Metres', 2000) + f('m', 'Minutes', 8) + f('s', 'Seconds', 0),
    M('p', 'Split (/500 m)') + R('w', 'Approx. watts'), `function go() { const t = v('m') * 60 + v('s'); if (!t || !v('d')) return; const sp = t / v('d') * 500, pace = sp / 500; put('p', Math.floor(sp / 60) + ':' + String(Math.round(sp % 60)).padStart(2, '0')); put('w', num(2.8 / Math.pow(pace, 3), 0)); }`);
  K('treadmillpace', 'Treadmill Pace', 'gauge', Z.r, '6.0 mph = 10:00 a mile.', 'Turn treadmill speed into pace per mile and per km.',
    '', f('s', 'Speed', 6) + f('u', 'Unit', 'mph', o([['mph', 'mph'], ['kph', 'km/h']])),
    M('mi', 'Per mile') + R('km', 'Per km') + R('5k', '5K time'), `function go() { const mph = $('u').value === 'mph' ? v('s') : v('s') / 1.609; if (!mph) return; const t = (x) => Math.floor(x / 60) + ':' + String(Math.round(x % 60)).padStart(2, '0'), mi = 3600 / mph, km = mi / 1.609; put('mi', t(mi)); put('km', t(km)); put('5k', t(km * 5)); }`);
  K('dosetimes', 'Dose Times', 'pill', Z.t, 'Every 6 hours from 7 am.', 'When to take a medicine that’s due every few hours.',
    'Follow the label or your doctor.', f('st', 'First dose', '07:00', 'type="time"') + f('e', 'Every (hours)', 6) + f('n', 'Doses a day', 4),
    M('t', 'Times'), `function go() { const [h, m] = ($('st').value || '07:00').split(':').map(Number), out = []; for (let i = 0; i < Math.min(v('n'), 24); i++) { const d = new Date(2000, 0, 1, h, m + i * v('e') * 60); out.push(d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })); } put('t', out.join(', ')); }`);
  K('leanmass', 'Lean Body Mass', 'scale', Z.i, '160 lb at 25% fat: 120 lb lean.', 'Your lean mass (everything but fat) from weight and body fat %.',
    '', f('w', 'Weight (lb or kg)', 160) + f('b', 'Body fat %', 25),
    M('l', 'Lean mass') + R('f', 'Fat mass'), `function go() { const f = v('w') * v('b') / 100; put('l', num(v('w') - f, 1)); put('f', num(f, 1)); }`);
  K('sweatrate', 'Sweat Rate', 'droplets', Z.b, 'Lost 1 lb in an hour: drink 16 oz.', 'How much fluid you lose per hour of exercise, so you know how much to drink.',
    'Weigh before and after a workout, no clothes, towel dry.', f('a', 'Weight before (lb)', 170) + f('b', 'Weight after (lb)', 169) + f('d', 'Drank during (oz)', 8) + f('m', 'Minutes', 60),
    M('r', 'Sweat rate') + R('t', 'Drink about'), `function go() { if (!v('m')) return; const oz = ((v('a') - v('b')) * 16 + v('d')) / v('m') * 60; put('r', num(oz, 0) + ' oz an hour'); put('t', num(oz * 0.75, 0) + ' to ' + num(oz, 0) + ' oz an hour'); }`);
  K('stepstocals', 'Steps to Calories', 'footprints', Z.g, '10,000 steps: about 400 kcal.', 'A rough estimate of calories burned by walking a number of steps.',
    'Estimate based on body weight.', f('s', 'Steps', 10000) + f('w', 'Weight (lb)', 160),
    M('c', 'Calories') + R('mi', 'Distance'), `function go() { const mi = v('s') / 2100; put('c', num(mi * v('w') * 0.53, 0) + ' kcal'); put('mi', num(mi, 1) + ' miles (' + num(mi * 1.609, 1) + ' km)'); }`);
  K('proteinneed', 'Daily Protein Need', 'utensils', Z.r, '150 lb active: 82 to 109 g.', 'How much protein you might aim for in a day.',
    '', f('w', 'Weight (lb)', 150) + f('a', 'Activity', '1.0', o([['0.8', 'Not very active'], ['1.0', 'Active'], ['1.3', 'Lifting weights'], ['1.6', 'Building muscle hard']])),
    M('p', 'Protein a day') + R('m', 'Per meal (3 meals)'), `function go() { const kg = v('w') / 2.2046, a = +$('a').value, lo = kg * a, hi = kg * (a + 0.4); put('p', num(lo, 0) + ' to ' + num(hi, 0) + ' g'); put('m', num(lo / 3, 0) + ' to ' + num(hi / 3, 0) + ' g'); }`);
  K('ovenkcal', 'Calories Per Serving', 'utensils', Z.y, 'Whole dish 2,400 kcal / 6.', 'Divide a recipe’s total calories into servings.',
    'Add up calories from each ingredient’s label.', f('t', 'Total calories', 2400) + f('s', 'Servings', 6),
    M('c', 'Per serving'), `function go() { put('c', v('s') ? num(v('t') / v('s'), 0) + ' kcal' : '–'); }`);

  return list;
});

/* ---------- Training plans and body checks ---------- */

add(46, (doc) => {
  const h = kit(doc, 'health');

  h.K('pulsecount', 'Pulse Counter', 'heart-pulse', Z.r, '18 beats in 15 seconds: 72 bpm.', 'Count your pulse for 15 or 30 seconds and get beats per minute.',
    'Find the pulse at your wrist or neck. Resting adults: usually 60 to 100 bpm.', f('b', 'Beats counted', 18) + f('s', 'Seconds counted', '15', o([['15', '15 seconds'], ['30', '30 seconds'], ['60', '60 seconds'], ['10', '10 seconds']])),
    M('r', 'Beats per minute') + R('n', 'Resting range'), `function go() { const b = v('b') * 60 / +$('s').value; put('r', Math.round(b)); put('n', b < 60 ? 'Below 60 (common in fit people)' : b <= 100 ? 'Normal (60 to 100)' : 'Above 100: rest and recheck'); }`);
  h.K('sleepdebt', 'Sleep Debt', 'moon', Z.v, '6 h a night: 7 h short a week.', 'How much sleep you’re missing over a week compared with what you need.',
    'Most adults need 7 to 9 hours.', f('n', 'Hours you need', 8) + f('a', 'Average hours you get', 6.5) + f('d', 'Over how many days', 7),
    M('r', 'Sleep debt') + R('t', 'To catch up'), `function go() { const debt = Math.max(0, (v('n') - v('a')) * v('d')); put('r', num(debt, 1) + ' hours'); put('t', debt ? 'Go to bed ' + Math.round(Math.min(60, debt * 60 / 14)) + ' min earlier for 2 weeks' : 'You’re on track'); }`);
  h.G('plankprogress', 'Plank Progression', 'dumbbell', Z.k, 'From 10 seconds to 2 minutes.', 'Steps to build a stronger plank, from knees to full and beyond.',
    'Hold good form: straight line, belly tight, no sagging.', [['Steps', [['1. Wall plank', 'Forearms on a wall, 30 seconds'], ['2. Knee plank', 'Build to 45 seconds'], ['3. Forearm plank', '20 seconds, add 5 a session'], ['4. High plank', 'On hands, 45 seconds'], ['5. Side plank', '20 seconds a side'], ['6. Shoulder taps', 'Plank and tap each shoulder'], ['7. Long-lever plank', 'Elbows further forward']]]]);
  h.C('tenkplan', '10K Training Plan', 'footprints', Z.o, '8 weeks from 5K to 10K.', 'An 8-week plan to go from running 5K to 10K. Tick off each week.',
    '3 runs a week, one of them longer. Easy pace on most runs.', [['Weeks 1 to 2', ['Run 3 miles easy ×2', 'Long run 3.5 miles']], ['Weeks 3 to 4', ['Run 3 miles easy', 'Run 3 miles with 4 fast minutes', 'Long run 4.5 miles']], ['Weeks 5 to 6', ['Run 3.5 miles easy', 'Run 3.5 miles with 6 fast minutes', 'Long run 5.5 miles']], ['Week 7', ['Run 4 miles easy ×2', 'Long run 6 miles']], ['Week 8', ['Run 3 miles easy', 'Run 2 miles easy', 'Race day: 10K']]]);
  h.C('halfplan', 'Half Marathon Plan', 'trophy', Z.r, '12 weeks to 13.1 miles.', 'A 12-week beginner half marathon plan. Tick off each block.',
    'You should be able to run 3 miles before starting.', [['Weeks 1 to 3', ['3 runs of 3 miles each week', 'Long runs: 4, 5, 5 miles']], ['Weeks 4 to 6', ['Midweek runs of 3 to 4 miles', 'Long runs: 6, 7, 6 miles']], ['Weeks 7 to 9', ['Midweek runs of 4 to 5 miles', 'One run with tempo miles', 'Long runs: 8, 9, 10 miles']], ['Weeks 10 to 11', ['Midweek 4 to 5 miles', 'Long runs: 11, then 8 miles']], ['Week 12', ['Two easy 3-mile runs', 'Rest 2 days before', 'Race day: 13.1 miles']]]);
  h.C('swimplan', 'Learn to Swim Laps', 'waves', Z.b, 'From 1 length to 20.', 'A plan to build up to swimming laps without stopping.',
    'Rest at the wall as long as you need between lengths.', [['Weeks 1 to 2', ['10 × 1 length, rest between', 'Kickboard 4 lengths']], ['Weeks 3 to 4', ['8 × 2 lengths', 'Pull buoy 4 lengths']], ['Weeks 5 to 6', ['5 × 4 lengths', 'Practise breathing every 3 strokes']], ['Weeks 7 to 8', ['3 × 6 lengths', '10 lengths without stopping']], ['Goal', ['20 lengths (500 m) non-stop']]]);
  h.C('footcheck', 'Daily Foot Check', 'footprints', Z.te, 'Look, feel, moisturise.', 'A daily foot check, especially important with diabetes or poor circulation.',
    'Call your doctor about sores that don’t heal.', [['Every day', ['Look at tops, soles and between toes (use a mirror)', 'Check for cuts, blisters, redness or swelling', 'Feel for hot or cold spots', 'Wash in warm, not hot, water', 'Dry between toes', 'Moisturise (not between toes)', 'Clean socks', 'Check shoes for stones before putting on']], ['Regularly', ['Cut nails straight across', 'Foot exam at doctor visits']]]);
  h.C('breastcheck', 'Breast Self-Check', 'heart', Z.p, 'Once a month, same time.', 'A monthly breast self-check, to learn what’s normal for you.',
    'See a doctor about any new lump or change. Most aren’t cancer, but get them checked.', [['Look (mirror)', ['Arms down, then raised', 'Changes in size or shape', 'Dimpling or puckering', 'Nipple changes or discharge', 'Redness or rash']], ['Feel (lying down)', ['Flat fingers, small circles', 'Whole breast, collarbone to bra line', 'Up into the armpit', 'Light, medium and firm pressure']], ['When', ['A few days after your period ends', 'Same day each month if no periods']]]);
  h.C('testicularcheck', 'Testicular Self-Check', 'heart', Z.b, 'Once a month, after a shower.', 'A monthly testicular self-check, to learn what’s normal for you.',
    'See a doctor about any lump, swelling, heaviness or ache.', [['How', ['After a warm shower', 'One at a time', 'Roll gently between thumb and fingers', 'Feel for lumps, hard spots or size changes', 'The soft tube at the back is normal']], ['See a doctor if', ['A new lump or swelling', 'A heavy feeling', 'A dull ache that stays']]]);
  h.G('meddisposal', 'Getting Rid of Old Medicines', 'pill', Z.t, 'Take-back boxes at pharmacies.', 'How to safely get rid of expired or unused medicines.',
    'Never share prescription medicines.', [['Best', [['Take-back box', 'Many pharmacies and police stations'], ['Take-back days', 'Twice a year in the US'], ['Mail-back envelopes', 'Ask your pharmacy']]], ['If none nearby', [['Household trash', 'Mix with coffee grounds or cat litter in a sealed bag'], ['Scratch off labels', 'Protect your info'], ['Flush only', 'If the label says to (some strong painkillers)']]], ['Sharps', [['Needles', 'Sharps container, never loose in the bin']]]]);
  h.C('hearingaids', 'Hearing Aid Care', 'headphones', Z.k, 'Wipe daily, open the battery door at night.', 'Daily and weekly care to keep hearing aids working well.',
    '', [['Daily', ['Wipe with a dry cloth', 'Brush wax from openings', 'Open battery door or charge overnight', 'Keep away from water and hairspray']], ['Weekly', ['Change wax guards or filters', 'Check tubes for cracks', 'Use a drying box']], ['Yearly', ['Hearing test', 'Professional clean and check']]]);
  h.C('cpap', 'CPAP Cleaning', 'bed', Z.v, 'Mask daily, tube weekly.', 'A cleaning routine for a CPAP machine, mask and tubing.',
    'Follow your machine’s manual.', [['Daily', ['Wipe the mask cushion', 'Empty and air-dry the water tank', 'Fill with distilled water']], ['Weekly', ['Wash mask, tube and tank in warm soapy water', 'Rinse and air-dry out of the sun', 'Check the filter']], ['Replace', ['Cushions every 1 to 3 months', 'Filters every 2 weeks to 6 months', 'Tubing every 3 months', 'Mask every 6 months']]]);
  h.G('crutches', 'Using Crutches', 'activity', Z.br, 'Up with the good, down with the bad.', 'How to walk, sit and use stairs safely on crutches.',
    'Weight goes through your hands, not your armpits.', [['Fit', [['Top', '2 finger-widths below armpits'], ['Handles', 'At your hip, elbows slightly bent']]], ['Walking', [['Move', 'Crutches forward, then step through'], ['Look', 'Ahead, not at your feet']]], ['Stairs', [['Going up', 'Good leg first, then crutches and bad leg'], ['Going down', 'Crutches and bad leg first, then good leg'], ['Rail', 'Use it, with both crutches in the other hand']]], ['Sitting', [['Back up to the chair', 'Both crutches in one hand, lower slowly']]]]);

  return h.list;
});
