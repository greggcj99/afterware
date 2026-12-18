// Shelf, part five: everyday apps for the house, health and money. Plain names, simple screens.
// Copy inside app code uses ’ so the template strings stay simple.
import { H } from './more-apps.js';

export function shelf5(doc) {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input,.row2 select{min-width:0}';
  const sel = 'select{font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule)}';
  const big = '.big{text-align:center;padding:24px 16px;margin-top:18px}.big b{display:block;font:600 46px/1.1 var(--serif);margin:6px 0}';
  const money = `const $$ = (n) => { n = Math.round(n * 100) / 100; return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
`;
  const hm = `const hm = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
`;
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

  /* ---------------- Money ---------------- */

  A('bills', 'money', 'Bills Due', 'credit-card', '#4338ca',
    'Rent on the 1st, phone on the 15th.',
    'Your monthly bills with the day each is due. It shows what’s coming up next and what’s left to pay this month. Tick each one off when it’s paid.',
    'bills bill due pay payment monthly rent utilities reminders money budget',
    `${big}.paid{opacity:.5}.paid b{text-decoration:line-through}.amt{font-weight:600;white-space:nowrap}.soon{color:#b8441f;font-weight:600}.add{flex-wrap:wrap}.add input{flex:1 1 28%}`,
    `<h1>Bills Due</h1><div class="card big"><span class="mute">Left to pay this month</span><b id="left"></b><span class="mute" id="sub"></span></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Bill"><input id="a" type="number" step="0.01" min="0" placeholder="$"><input id="d" type="number" min="1" max="31" placeholder="Due day"><button class="primary">Add</button></form>`,
    money + `const mk = () => { const d = new Date(); return d.getFullYear() + '-' + d.getMonth(); };
let s = load('bills', { paid: {}, bills: [{ n: 'Rent', a: 1650, d: 1 }, { n: 'Electric', a: 92, d: 12 }, { n: 'Phone', a: 65, d: 15 }, { n: 'Internet', a: 60, d: 22 }, { n: 'Car insurance', a: 118, d: 28 }] });
function render() {
  const m = mk(), paid = s.paid[m] || [], today = new Date().getDate();
  const isPaid = (b) => paid.includes(b.n);
  s.bills.sort((a, b) => isPaid(a) - isPaid(b) || a.d - b.d);
  const due = s.bills.filter((b) => !isPaid(b));
  $('left').textContent = $$(due.reduce((a, b) => a + b.a, 0)); $('sub').textContent = due.length + ' of ' + s.bills.length + ' bills unpaid';
  $('list').innerHTML = s.bills.map((b, i) => { const p = isPaid(b), late = !p && b.d < today, soon = !p && b.d - today <= 3;
    return '<div class="card item' + (p ? ' paid' : '') + '"><div class="t"><b>' + esc(b.n) + '</b><small class="' + (late || soon ? 'soon' : '') + '">' + (p ? 'Paid' : late ? 'Was due on the ' + b.d + 'th' : b.d === today ? 'Due today' : 'Due on the ' + b.d + 'th') + '</small></div><span class="amt">' + $$(b.a) + '</span><button data-p="' + i + '">' + (p ? 'Undo' : 'Paid') + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('').replace(/\\b(\\d*1)th/g, '$1st').replace(/\\b(\\d*2)th/g, '$1nd').replace(/\\b(\\d*3)th/g, '$1rd').replace(/\\b(1[123])(st|nd|rd)/g, '$1th') || '<p class="empty">Add your first bill.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset, m = mk(); if (d.p && s.bills[d.p]) { const n = s.bills[d.p].n, l = (s.paid[m] = s.paid[m] || []); l.includes(n) ? l.splice(l.indexOf(n), 1) : l.push(n); } if (d.x) s.bills.splice(d.x, 1); keep('bills', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), a = +$('a').value, d = Math.min(31, Math.max(1, +$('d').value || 1)); if (!n) return; s.bills.push({ n, a, d }); $('n').value = $('a').value = $('d').value = ''; keep('bills', s); render(); };
render();`);

  A('subs', 'money', 'Subscriptions', 'tv', '#a63fc9',
    'You pay $87 a month for these.',
    'List every subscription with what it costs, monthly or yearly. It adds them up per month and per year, which is usually the push you need to cancel one.',
    'subscriptions subscription streaming netflix spotify gym monthly yearly cost money cancel recurring',
    `${big}.amt{font-weight:600;white-space:nowrap}.add{flex-wrap:wrap}.add input{flex:1 1 40%}${sel}`,
    `<h1>Subscriptions</h1><div class="card big"><span class="mute">Every month</span><b id="mo"></b><span class="mute" id="yr"></span></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Name"><input id="c" type="number" step="0.01" min="0" placeholder="$"><select id="y"><option value="m">a month</option><option value="y">a year</option></select><button class="primary">Add</button></form>`,
    money + `let s = load('subs', [{ n: 'Streaming', c: 15.49, y: 'm' }, { n: 'Music', c: 11.99, y: 'm' }, { n: 'Cloud storage', c: 2.99, y: 'm' }, { n: 'Gym', c: 45, y: 'm' }, { n: 'News app', c: 120, y: 'y' }]);
const perMo = (x) => (x.y === 'y' ? x.c / 12 : x.c);
function render() {
  s.sort((a, b) => perMo(b) - perMo(a)); const t = s.reduce((a, x) => a + perMo(x), 0);
  $('mo').textContent = $$(t); $('yr').textContent = $$(t * 12) + ' a year';
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + (x.y === 'y' ? $$(x.c) + ' a year' : $$(x.c * 12) + ' a year') + '</small></div><span class="amt">' + $$(x.c) + (x.y === 'y' ? '/yr' : '/mo') + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add your first subscription.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('subs', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), c = +$('c').value; if (!n || !c) return; s.push({ n, c, y: $('y').value }); $('n').value = $('c').value = ''; keep('subs', s); render(); };
render();`);

  A('split', 'money', 'Split the Bill', 'calculator', '#178a4e',
    'Tip included, $34.50 each.',
    'Type the bill, pick the tip and say how many people. It shows the tip, the total and what each person pays, rounded up if you like.',
    'split bill tip tipping restaurant dinner calculator share friends check divide',
    `.lbl{font-size:13px;color:var(--mute);margin:16px 0 6px}.tips{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.tips button{padding:10px 0}.tips button.on{background:var(--accent);color:#fff}
.ppl{display:flex;align-items:center;gap:14px}.ppl b{font:600 28px var(--serif);min-width:40px;text-align:center}.ppl button{width:52px}
.res{padding:18px;margin-top:20px}.res div{display:flex;justify-content:space-between;padding:4px 0}.res .each{font:600 32px var(--serif);border-top:1px solid var(--rule);margin-top:8px;padding-top:12px}.rnd{display:flex;align-items:center;gap:8px;margin-top:12px}.rnd input{width:22px;height:22px;accent-color:var(--accent)}`,
    `<h1>Split the Bill</h1><div class="lbl">Bill</div><input id="b" type="number" step="0.01" min="0" placeholder="$0.00" inputmode="decimal">
<div class="lbl">Tip</div><div class="tips" id="tips"></div><div class="lbl">People</div><div class="ppl"><button id="minus">–</button><b id="n"></b><button id="plus">+</button></div>
<div class="card res"><div><span class="mute">Tip</span><span id="tip"></span></div><div><span class="mute">Total</span><span id="tot"></span></div><div class="each"><span>Each</span><span id="each"></span></div></div>
<label class="rnd"><input type="checkbox" id="r"> Round each share up to the dollar</label>`,
    money + `let s = load('split', { b: 138, tip: 20, n: 4, r: false });
function render() {
  $('b').value = s.b || ''; $('n').textContent = s.n; $('r').checked = s.r;
  $('tips').innerHTML = [0, 15, 18, 20, 25].map((t) => '<button data-t="' + t + '" class="' + (t === s.tip ? 'on' : '') + '">' + t + '%</button>').join('');
  const tip = (s.b * s.tip) / 100, tot = s.b + tip; let each = tot / s.n; if (s.r) each = Math.ceil(each);
  $('tip').textContent = $$(tip); $('tot').textContent = $$(tot); $('each').textContent = $$(each);
}
const save = () => { keep('split', s); render(); };
$('b').oninput = () => { s.b = +$('b').value || 0; keep('split', s); const tip = (s.b * s.tip) / 100, tot = s.b + tip; let each = tot / s.n; if (s.r) each = Math.ceil(each); $('tip').textContent = $$(tip); $('tot').textContent = $$(tot); $('each').textContent = $$(each); };
$('tips').onclick = (e) => { const t = e.target.dataset.t; if (t != null) { s.tip = +t; save(); } };
$('minus').onclick = () => { s.n = Math.max(1, s.n - 1); save(); }; $('plus').onclick = () => { s.n++; save(); };
$('r').onchange = () => { s.r = $('r').checked; save(); };
render();`);

  A('unitprice', 'money', 'Unit Price', 'tag', '#ca8a04',
    'Is the big box really cheaper?',
    'Comparing two sizes in the shop? Type each price and size, and it shows the price per ounce (or per anything) and marks the better deal.',
    'unit price compare comparison shopping grocery cheaper deal value per ounce size bulk',
    `.it{display:flex;gap:8px;align-items:center;padding:10px 10px 10px 14px}.it input{min-width:0}.it .pp{width:96px;text-align:right;font-weight:600;font-size:15px}.it.best{box-shadow:inset 3px 0 0 var(--accent),0 0 0 .5px rgba(35,32,27,.16)}.it.best .pp{color:var(--accent)}
.u{display:flex;align-items:center;gap:8px;margin-top:14px}.u input{width:110px}.hint{font-size:14px;margin-top:6px}`,
    `<h1>Unit Price</h1><div class="mute">Type the price and size of each.</div><div class="u"><span class="mute">Size in</span><input id="u" placeholder="oz"></div><div class="list" id="list"></div>
<button id="add" style="width:100%;margin-top:12px">Add another</button><button id="clear" style="width:100%;margin-top:8px">Start over</button>`,
    money + `let s = load('unitprice', { u: 'oz', rows: [{ p: 3.49, q: 16 }, { p: 5.99, q: 32 }] });
function render() {
  $('u').value = s.u;
  const per = s.rows.map((r) => (r.p > 0 && r.q > 0 ? r.p / r.q : null)), best = Math.min(...per.filter((x) => x != null));
  $('list').innerHTML = s.rows.map((r, i) => '<div class="card it' + (per[i] === best && per.filter((x) => x != null).length > 1 ? ' best' : '') + '"><input type="number" step="0.01" min="0" placeholder="$" data-i="' + i + '" data-k="p" value="' + (r.p || '') + '"><input type="number" step="any" min="0" placeholder="Size" data-i="' + i + '" data-k="q" value="' + (r.q || '') + '"><span class="pp">' + (per[i] != null ? '$' + per[i].toFixed(3) + '/' + esc(s.u || 'unit') : '') + '</span></div>').join('');
}
$('list').onchange = (e) => { const d = e.target.dataset; if (d.i) { s.rows[d.i][d.k] = +e.target.value; keep('unitprice', s); render(); } };
$('u').onchange = () => { s.u = $('u').value.trim(); keep('unitprice', s); render(); };
$('add').onclick = () => { s.rows.push({ p: 0, q: 0 }); keep('unitprice', s); render(); };
$('clear').onclick = () => { s.rows = [{ p: 0, q: 0 }, { p: 0, q: 0 }]; keep('unitprice', s); render(); };
render();`);

  A('hours', 'money', 'Hours Worked', 'clock', '#0f8a7e',
    '32.5 hours this week, $617.50.',
    'Clock in and out with one tap, or add a shift by hand. It totals your hours and pay for the week, at your hourly rate.',
    'hours worked work shifts shift clock in out timesheet hourly pay wage job time tracker',
    `${big}.r{display:flex;gap:10px;margin-top:12px}.r button{flex:1}.rate{margin-top:10px;font-size:14px}.rate button{min-height:32px;padding:4px 10px;font-size:14px;margin-left:6px}.on{color:#178a4e;font-weight:600}`,
    `<h1>Hours Worked</h1><div class="card big"><span class="mute">This week</span><b id="h"></b><span class="mute" id="pay"></span></div><div class="rate mute" id="rate"></div>
<button class="primary" id="clock" style="width:100%;margin-top:14px"></button><div class="list" id="list"></div>`,
    money + hm + `const wkStart = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return +d; };
let s = load('hours', { rate: 19, open: null, shifts: [[3, 9, 17.5], [2, 9, 17], [1, 12, 20.5]].map(([a, h1, h2]) => { const d = daysAgo(a); d.setHours(0, 0, 0, 0); return { in: +d + h1 * 36e5, out: +d + h2 * 36e5 }; }) });
const hrs = (x) => ((x.out || Date.now()) - x.in) / 36e5;
function render() {
  const wk = s.shifts.filter((x) => x.in >= wkStart()), h = wk.reduce((a, x) => a + hrs(x), 0) + (s.open ? hrs({ in: s.open }) : 0);
  $('h').textContent = (Math.round(h * 10) / 10) + ' h'; $('pay').textContent = $$(h * s.rate) + ' at ' + $$(s.rate) + ' an hour';
  $('rate').innerHTML = 'Hourly rate<button id="cr">Change</button>';
  $('cr').onclick = () => { const r = parseFloat(prompt('Hourly rate, in dollars', s.rate)); if (r > 0) { s.rate = r; keep('hours', s); render(); } };
  $('clock').textContent = s.open ? 'Clock out (in since ' + hm(s.open) + ')' : 'Clock in';
  $('list').innerHTML = s.shifts.slice().sort((a, b) => b.in - a.in).slice(0, 20).map((x) => '<div class="card item"><div class="t"><b>' + short(x.in) + ' · ' + (Math.round(hrs(x) * 10) / 10) + ' h</b><small>' + hm(x.in) + ' to ' + hm(x.out) + '</small></div><button class="x" data-in="' + x.in + '" aria-label="Remove">✕</button></div>').join('');
}
$('clock').onclick = () => { if (s.open) { s.shifts.push({ in: s.open, out: Date.now() }); s.open = null; } else s.open = Date.now(); keep('hours', s); render(); };
$('list').onclick = (e) => { const i = e.target.dataset.in; if (i) { s.shifts = s.shifts.filter((x) => x.in !== +i); keep('hours', s); render(); } };
render(); setInterval(render, 60000);`);

  A('wishlist', 'money', 'Wish List', 'star', '#e4532c',
    'Things you want, and what they cost.',
    'Park the things you want to buy instead of buying them now. Add the price, and see the total. Waiting a week is often enough to know if you still want it.',
    'wish list wishlist want buy later shopping save money impulse price',
    `.got{opacity:.5}.got b{text-decoration:line-through}.amt{font-weight:600;white-space:nowrap}.tot{margin-top:6px}${two}.row2 input:last-child{width:100px;flex:none}`,
    `<h1>Wish List</h1><div class="mute tot" id="tot"></div><div class="list" id="list"></div>
<form class="add" id="f"><div class="row2"><input id="n" placeholder="What you want"><input id="p" type="number" step="0.01" min="0" placeholder="$"></div><button class="primary">Add</button></form>`,
    money + `let s = load('wishlist', [{ n: 'Noise-cancelling headphones', p: 249, at: +daysAgo(20), got: false }, { n: 'Cast iron pan', p: 45, at: +daysAgo(6), got: false }, { n: 'Rain jacket', p: 120, at: +daysAgo(30), got: true }, { n: 'Board game', p: 39.99, at: +daysAgo(2), got: false }]);
function render() {
  s.sort((a, b) => a.got - b.got || a.at - b.at); const want = s.filter((x) => !x.got);
  $('tot').textContent = want.length + ' things, ' + $$(want.reduce((a, x) => a + x.p, 0)) + ' in all';
  $('list').innerHTML = s.map((x, i) => '<div class="card item' + (x.got ? ' got' : '') + '"><div class="t"><b>' + esc(x.n) + '</b><small>' + (x.got ? 'Bought' : 'Wanted for ' + dd(daysBetween(x.at, new Date()))) + '</small></div><span class="amt">' + (x.p ? $$(x.p) : '') + '</span><button data-g="' + i + '">' + (x.got ? 'Undo' : 'Got it') + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add something you want.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.g && s[d.g]) s[d.g].got = !s[d.g].got; if (d.x) s.splice(d.x, 1); keep('wishlist', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, p: +$('p').value || 0, at: Date.now(), got: false }); $('n').value = $('p').value = ''; keep('wishlist', s); render(); };
render();`);

  return list;
}
