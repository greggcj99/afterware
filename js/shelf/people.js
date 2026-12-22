// The shelf: family and friends. Each section returns its apps, as { key, cat, name, …, code }.
// Copy inside app code uses ’ so the template strings stay simple.
import { big, checklist, numlog, picker, records, ref, timing } from '../engines.js';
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
const ago = (t) => { const m = Math.round((Date.now() - t) / 6e4); return m < 60 ? m + ' min ago' : Math.floor(m / 60) + 'h ' + (m % 60) + 'm ago'; };
`;
  const seg = '.seg{display:flex;gap:6px;margin-top:14px}.seg button{flex:1;min-height:42px;padding:8px}.seg button.on{background:var(--accent);color:#fff}';

  /* ---------------- Family and friends ---------------- */

  A('birthdays', 'people', 'Birthdays', 'cake', '#c2417a',
    'Mom turns 62 in 12 days.',
    'Everyone’s birthday in one list, with how many days until each and how old they’re turning. The next one is always at the top.',
    'birthday birthdays age family friends dates reminder anniversary cake party',
    `.ev{display:flex;align-items:center;gap:14px;padding:14px 12px 14px 16px}.ev .n{font:600 28px/1 var(--serif);min-width:56px;text-align:center}.ev .n small{display:block;font-size:12px;color:var(--mute);margin-top:4px}.ev .t{flex:1}.ev .t small{color:var(--mute);font-size:14px}.ev.today{box-shadow:inset 3px 0 0 var(--accent),0 0 0 .5px rgba(35,32,27,.16)}${two}.row2 input:last-child{width:150px;flex:none}`,
    `<h1>Birthdays</h1><div class="mute">Next one first.</div><div class="list" id="list"></div>
<form class="add" id="f"><div class="row2"><input id="n" placeholder="Name"><input id="d" type="date" aria-label="Birthday"></div><button class="primary">Add</button></form>`,
    `const ymd = (d) => dayKey(d);
let s = load('birthdays', [{ n: 'Mom', d: (() => { const d = daysAgo(-12); d.setFullYear(d.getFullYear() - 62); return ymd(d); })() }, { n: 'Sam', d: (() => { const d = daysAgo(-40); d.setFullYear(d.getFullYear() - 34); return ymd(d); })() }, { n: 'Ava', d: (() => { const d = daysAgo(-95); d.setFullYear(d.getFullYear() - 7); return ymd(d); })() }]);
function next(x) { const b = toDate(x.d), now = new Date(), n = new Date(now.getFullYear(), b.getMonth(), b.getDate()); if (daysBetween(now, n) < 0) n.setFullYear(n.getFullYear() + 1); return n; }
function render() {
  const now = new Date();
  s.sort((a, b) => next(a) - next(b));
  $('list').innerHTML = s.map((x, i) => { const n = next(x), d = daysBetween(now, n), age = n.getFullYear() - toDate(x.d).getFullYear();
    return '<div class="card ev' + (d === 0 ? ' today' : '') + '"><div class="n">' + (d === 0 ? '🎂'.slice(0, 0) + 'Today' : d) + (d ? '<small>' + (d === 1 ? 'day' : 'days') + '</small>' : '') + '</div><div class="t"><b>' + esc(x.n) + '</b><br><small>' + (age > 0 && age < 120 ? 'Turns ' + age + ' · ' : '') + n.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add the first birthday.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('birthdays', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), d = $('d').value; if (!n || !d) return; s.push({ n, d }); $('n').value = $('d').value = ''; keep('birthdays', s); render(); };
render();`.replace("'🎂'.slice(0, 0) + ", ''));

  A('chorechart', 'people', 'Chore Chart', 'list-checks', '#6550e8',
    'Who does what this week.',
    'Give each chore to someone in the house. Everyone ticks theirs off during the week, and the chart starts fresh every Monday.',
    'chores chore chart kids family housemates roommates cleaning jobs weekly rota schedule',
    `.p{padding:14px 16px;margin-top:14px}.p .h{display:flex;justify-content:space-between;align-items:baseline}.p h2{font:600 20px var(--serif);margin:0}
.c{display:flex;align-items:center;gap:12px;padding:8px 0;border-top:1px solid var(--rule);margin-top:8px}.c input{width:24px;height:24px;accent-color:var(--accent);flex:none}.c span{flex:1}.c.done span{text-decoration:line-through;color:var(--mute)}.c .x{min-height:30px}
${two}.row2 input:last-child{width:110px;flex:none}`,
    `<h1>Chore Chart</h1><div class="mute">Starts fresh every Monday.</div><div id="list"></div>
<form class="add" id="f"><div class="row2"><input id="c" placeholder="Chore"><input id="w" placeholder="Who"></div><button class="primary">Add</button></form>`,
    `const wk = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dayKey(d); };
let s = load('chorechart', { wk: wk(), chores: [{ c: 'Dishes', w: 'Ava', done: true }, { c: 'Take out the trash', w: 'Leo', done: false }, { c: 'Vacuum the living room', w: 'Sam', done: false }, { c: 'Feed the cat', w: 'Ava', done: false }, { c: 'Clean the bathroom', w: 'Sam', done: true }] });
if (s.wk !== wk()) { s.wk = wk(); s.chores.forEach((c) => (c.done = false)); keep('chorechart', s); }
function render() {
  const who = [...new Set(s.chores.map((c) => c.w))];
  $('list').innerHTML = who.map((w) => { const mine = s.chores.map((c, i) => [c, i]).filter(([c]) => c.w === w);
    return '<div class="card p"><div class="h"><h2>' + esc(w) + '</h2><span class="mute">' + mine.filter(([c]) => c.done).length + ' of ' + mine.length + '</span></div>' + mine.map(([c, i]) => '<label class="c' + (c.done ? ' done' : '') + '"><input type="checkbox" data-i="' + i + '"' + (c.done ? ' checked' : '') + '><span>' + esc(c.c) + '</span><button type="button" class="x" data-x="' + i + '" aria-label="Remove">✕</button></label>').join('') + '</div>'; }).join('') || '<p class="empty">Add a chore and who does it.</p>';
}
$('list').onchange = (e) => { const i = e.target.dataset.i; if (i) { s.chores[i].done = e.target.checked; keep('chorechart', s); render(); } };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { e.preventDefault(); s.chores.splice(x, 1); keep('chorechart', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const c = $('c').value.trim(), w = $('w').value.trim() || 'Anyone'; if (!c) return; s.chores.push({ c, w, done: false }); $('c').value = ''; keep('chorechart', s); render(); };
render();`);

  A('routine', 'people', 'Kids’ Routine', 'smile', '#ca8a04',
    'Teeth, pajamas, story, lights out.',
    'A morning and a bedtime checklist kids can tick off themselves, with big buttons and a cheer at the end. It resets every day.',
    'kids children routine morning bedtime checklist toddler school chart family',
    `${seg}.st{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:16px;font-size:20px;font-weight:600;margin-top:10px}.st i{width:30px;height:30px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 2px var(--accent);font-style:normal;display:grid;place-items:center;color:#fff}
.st.done{opacity:.6}.st.done i{background:var(--accent)}.yay{text-align:center;font:600 28px var(--serif);margin:22px 0;color:var(--accent)}${two}`,
    `<h1>Kids’ Routine</h1><div class="seg" id="tabs"></div><div id="list"></div><div class="yay" id="yay"></div>
<form class="add" id="f"><input id="t" placeholder="Add a step"><button class="primary">Add</button></form>`,
    `let s = load('routine', { tab: 'bed', day: dayKey(), done: {}, steps: { morning: ['Get dressed', 'Breakfast', 'Brush teeth', 'Shoes and backpack'], bed: ['Bath', 'Pajamas', 'Brush teeth', 'Story', 'Lights out'] } });
if (s.day !== dayKey()) { s.day = dayKey(); s.done = {}; }
function render() {
  $('tabs').innerHTML = [['morning', 'Morning'], ['bed', 'Bedtime']].map(([k, n]) => '<button data-tab="' + k + '" class="' + (k === s.tab ? 'on' : '') + '">' + n + '</button>').join('');
  const st = s.steps[s.tab], dn = s.done[s.tab] || [];
  $('list').innerHTML = st.map((x, i) => '<button class="card st' + (dn.includes(i) ? ' done' : '') + '" data-i="' + i + '"><i>' + (dn.includes(i) ? '✓' : '') + '</i>' + esc(x) + '</button>').join('');
  $('yay').textContent = st.length && dn.length === st.length ? 'All done. Great job!' : '';
}
$('tabs').onclick = (e) => { const t = e.target.dataset.tab; if (t) { s.tab = t; keep('routine', s); render(); } };
$('list').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i, d = (s.done[s.tab] = s.done[s.tab] || []); d.includes(i) ? d.splice(d.indexOf(i), 1) : d.push(i); keep('routine', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const t = $('t').value.trim(); if (!t) return; s.steps[s.tab].push(t); $('t').value = ''; keep('routine', s); render(); };
render();`);

  A('guestlist', 'people', 'Guest List', 'party-popper', '#a63fc9',
    '14 coming, 3 maybe, 2 can’t make it.',
    'Keep track of who’s coming to your party. Tap a name to switch between coming, maybe and can’t come, and see the head count at a glance.',
    'guest list party rsvp invite invites event wedding birthday headcount who is coming',
    `.cnt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}.cnt div{padding:12px;text-align:center}.cnt b{display:block;font:600 28px var(--serif)}.cnt small{color:var(--mute);font-size:13px}
.g{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px}.g .t{flex:1}.g button.s{min-width:110px}.yes{background:#178a4e!important;color:#fff}.maybe{background:#ca8a04!important;color:#fff}.no{color:var(--mute)}
.ev{background:none;border:0;padding:0;font:600 22px var(--serif);margin-top:6px}`,
    `<h1>Guest List</h1><input class="ev" id="ev" aria-label="Event"><div class="cnt" id="cnt"></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Add a guest"><button class="primary">Add</button></form>`,
    `const ST = [null, 'yes', 'maybe', 'no'], LB = { null: 'Invited', yes: 'Coming', maybe: 'Maybe', no: 'Can’t come' };
let s = load('guestlist', { ev: 'Birthday dinner, Saturday', g: [['Maya', 'yes'], ['Theo', 'yes'], ['Priya', 'maybe'], ['Jon', null], ['Rosa', 'yes'], ['Dev', 'no'], ['Kim', 'yes']].map(([n, r]) => ({ n, r })) });
function render() {
  $('ev').value = s.ev; const c = (r) => s.g.filter((x) => x.r === r).length;
  $('cnt').innerHTML = '<div class="card"><b>' + c('yes') + '</b><small>coming</small></div><div class="card"><b>' + c('maybe') + '</b><small>maybe</small></div><div class="card"><b>' + c(null) + '</b><small>no answer</small></div>';
  $('list').innerHTML = s.g.map((x, i) => '<div class="card g"><div class="t"><b>' + esc(x.n) + '</b></div><button class="s ' + (x.r || '') + '" data-i="' + i + '">' + LB[x.r] + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add your first guest.</p>';
}
$('ev').onchange = () => { s.ev = $('ev').value; keep('guestlist', s); };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.i && s.g[d.i]) { const g = s.g[d.i]; g.r = ST[(ST.indexOf(g.r) + 1) % ST.length]; } if (d.x) s.g.splice(d.x, 1); keep('guestlist', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.g.push({ n, r: null }); $('n').value = ''; keep('guestlist', s); render(); };
render();`);

  A('babylog', 'people', 'Baby Log', 'baby', '#0e7490',
    'Last feed 2h 10m ago, left side.',
    'One tap for each feed, diaper and nap. It shows how long since the last feed and which side, which is exactly what you can’t remember at 3 in the morning.',
    'baby newborn infant feed feeding breastfeeding bottle diaper nappy sleep nap log tracker parents',
    `${big}.b{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}.b button{padding:12px 4px}.cnt{display:flex;justify-content:space-around;margin-top:14px;font-size:14px}`,
    `<h1>Baby Log</h1><div class="card big"><span class="mute">Last feed</span><b id="last"></b><span class="mute" id="side"></span></div>
<div class="b" id="btns"></div><div class="cnt mute" id="cnt"></div><div class="list" id="list"></div>`,
    hm + `const B = [['Feed', 'Left'], ['Feed', 'Right'], ['Feed', 'Bottle'], ['Diaper', 'Wet'], ['Diaper', 'Dirty'], ['Nap', '']];
let s = load('babylog', [{ k: 'Feed', d: 'Right', at: Date.now() - 5.2 * 36e5 }, { k: 'Diaper', d: 'Wet', at: Date.now() - 4.5 * 36e5 }, { k: 'Nap', d: '', at: Date.now() - 3.5 * 36e5 }, { k: 'Feed', d: 'Left', at: Date.now() - 2.2 * 36e5 }, { k: 'Diaper', d: 'Dirty', at: Date.now() - 1.8 * 36e5 }]);
function render() {
  s.sort((a, b) => a.at - b.at); const f = s.filter((x) => x.k === 'Feed').pop();
  $('last').textContent = f ? ago(f.at) : '–'; $('side').textContent = f ? hm(f.at) + ' · ' + f.d + (f.d === 'Left' ? '. Right side next.' : f.d === 'Right' ? '. Left side next.' : '') : 'No feeds yet';
  $('btns').innerHTML = B.map(([k, d], i) => '<button data-i="' + i + '"' + (k === 'Feed' ? ' class="primary"' : '') + '>' + (k === 'Nap' ? 'Nap' : k === 'Feed' ? d : d + ' diaper') + '</button>').join('');
  const t = s.filter((x) => Date.now() - x.at < 864e5), c = (k) => t.filter((x) => x.k === k).length;
  $('cnt').innerHTML = '<span>' + c('Feed') + ' feeds</span><span>' + c('Diaper') + ' diapers</span><span>' + c('Nap') + ' naps</span><span>last 24h</span>';
  $('list').innerHTML = s.slice().reverse().slice(0, 15).map((x) => '<div class="card item"><div class="t"><b>' + x.k + (x.d ? ' · ' + x.d : '') + '</b><small>' + hm(x.at) + ', ' + short(x.at) + '</small></div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('');
}
$('btns').onclick = (e) => { const i = e.target.dataset.i; if (i == null) return; const [k, d] = B[i]; s.push({ k, d, at: Date.now() }); s = s.filter((x) => Date.now() - x.at < 30 * 864e5); keep('babylog', s); render(); };
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s = s.filter((x) => x.at !== +at); keep('babylog', s); render(); } };
render(); setInterval(render, 60000);`);

  A('cardlist', 'people', 'Card List', 'mail', '#d93f4c',
    'Holiday cards: 18 sent, 6 to go.',
    'Your holiday card list. Tick off each card as you send it, and note who sent you one, so next year’s list writes itself.',
    'holiday cards christmas card list send sent mail addresses greeting season',
    `.r{display:flex;align-items:center;gap:8px;padding:12px 12px 12px 16px}.r .t{flex:1}.r button{min-height:40px;padding:6px 10px;font-size:14px}.r button.on{background:var(--accent);color:#fff}.n{font:600 28px var(--serif)}`,
    `<h1>Card List</h1><div class="mute"><span class="n" id="n"></span> <span id="nl"></span></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="w" placeholder="Name or family"><button class="primary">Add</button></form>`,
    `let s = load('cardlist', [['The Parks', true, true], ['Aunt June', true, false], ['Grandma', false, true], ['Maya and Theo', false, false], ['The Garcias', true, true], ['Coach Dan', false, false]].map(([w, sent, got]) => ({ w, sent, got })));
function render() {
  const left = s.filter((x) => !x.sent).length; $('n').textContent = left; $('nl').textContent = left === 1 ? 'card left to send' : 'cards left to send';
  $('list').innerHTML = s.map((x, i) => '<div class="card r"><div class="t"><b>' + esc(x.w) + '</b></div><button data-s="' + i + '" class="' + (x.sent ? 'on' : '') + '">' + (x.sent ? 'Sent ✓' : 'Sent?') + '</button><button data-g="' + i + '" class="' + (x.got ? 'on' : '') + '">' + (x.got ? 'Got one ✓' : 'Got one?') + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add someone to send a card to.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.s && s[d.s]) s[d.s].sent = !s[d.s].sent; if (d.g && s[d.g]) s[d.g].got = !s[d.g].got; if (d.x) s.splice(d.x, 1); keep('cardlist', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(); if (!w) return; s.push({ w, sent: false, got: false }); $('w').value = ''; keep('cardlist', s); render(); };
render();`);

  return list;
});

/* ---------- More everyday apps ---------- */

add(42, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Family and friends ---------------- */

  A('brush', 'people', 'Tooth Brushing Timer', 'timer', '#0e7490', 'Two minutes, all four corners.',
    'A two-minute toothbrushing timer for kids. It tells them which part of the mouth to brush every 30 seconds and celebrates at the end.',
    'toothbrush brushing teeth timer kids children two minutes dentist bedtime',
    {
      css: `${big}.big b{font-size:72px;font-variant-numeric:tabular-nums}.q{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.q div{padding:14px;text-align:center;border-radius:6px;background:rgba(35,32,27,.06);font-weight:600}.q div.on{background:var(--accent);color:#fff}.q div.done{opacity:.45}.yay{font:600 26px var(--serif);color:var(--accent)}`,
      body: `<h1>Tooth Brushing Timer</h1><div class="card big"><span class="mute" id="ph">Ready?</span><b id="t">2:00</b><div class="q" id="q"></div></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start brushing</button>`,
      js: timing + `const Q = ['Top left', 'Top right', 'Bottom left', 'Bottom right'];
let left = 120, timer = null;
function show() { const part = Math.min(3, Math.floor((120 - left) / 30));
  $('t').textContent = mmss(left); $('ph').innerHTML = !timer ? (left === 0 ? '<span class="yay">Sparkly clean!</span>' : 'Ready?') : 'Brush the ' + Q[part].toLowerCase();
  $('q').innerHTML = Q.map((x, i) => '<div class="' + (timer && i === part ? 'on' : (120 - left) / 30 > i + 1 || left === 0 ? 'done' : '') + '">' + x + '</div>').join(''); }
function tick() { left--; if (left % 30 === 0) beep(); if (left <= 0) { clearInterval(timer); timer = null; $('go').textContent = 'Again'; } show(); }
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; left = 120; $('go').textContent = 'Start brushing'; return show(); } left = 120; timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; show(); };
show();`,
    });

  A('vet', 'people', 'Pet Health', 'paw-print', '#7c5a3a', 'Rabies shot due in March.',
    'Your pet’s vaccines, flea and worm treatments and checkups, with when each is next due. Overdue ones go to the top.',
    'pet dog cat vet vaccines vaccinations shots flea worming checkup health records due',
    records({ key: 'vet', title: 'Pet Health', fields: [['n', 'What, e.g. Rabies shot'], ['pet', 'Pet'], ['d', 'Next due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# things to keep up with', empty: 'Add a vaccine or treatment.',
      seed: [{ n: 'Flea and tick treatment', pet: 'Biscuit', d: D(3), done: 0 }, { n: 'Heartworm pill', pet: 'Biscuit', d: D(-1), done: 0 }, { n: 'Rabies booster', pet: 'Biscuit', d: D(88), done: 0 }, { n: 'Annual checkup', pet: 'Pepper', d: D(40), done: 0 }] }));

  A('milestones', 'people', 'Baby Milestones', 'medal', '#c2417a', 'First steps: 11 months, 2 days.',
    'Write down the firsts as they happen: first smile, first word, first steps. Add the birthday and it shows how old they were for each one.',
    'baby milestones firsts first steps words smile toddler development memories age',
    {
      css: `.m{padding:14px 16px}.m b{display:block}.m small{color:var(--mute)}.age{color:var(--accent);font-weight:600;font-size:14px}.bd{display:flex;align-items:center;gap:10px;margin-top:12px}.bd input{flex:1}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Baby Milestones</h1><div class="bd"><span class="mute">Born</span><input id="born" type="date"></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Milestone, e.g. First word"><input id="d" type="date" aria-label="Date"><input id="note" placeholder="Note" style="flex:1 1 100%"><button class="primary">Add</button></form>`,
      js: `let s = load('milestones', { born: '${D(-420)}', m: [{ n: 'First smile', d: '${D(-375)}', note: '' }, { n: 'Rolled over', d: '${D(-300)}', note: 'In the middle of the rug' }, { n: 'First word', d: '${D(-110)}', note: '"Dog!"' }, { n: 'First steps', d: '${D(-80)}', note: 'Three steps to Grandma' }] });
function age(d) { const b = toDate(s.born), x = toDate(d); let m = (x.getFullYear() - b.getFullYear()) * 12 + x.getMonth() - b.getMonth(); if (x.getDate() < b.getDate()) m--; if (m < 0) return ''; const days = daysBetween(new Date(b.getFullYear(), b.getMonth() + m, b.getDate()), x); return m ? m + ' month' + (m > 1 ? 's' : '') + (days ? ', ' + dd(days) : '') : dd(days); }
function render() {
  $('born').value = s.born; s.m.sort((a, b) => (b.d > a.d ? 1 : -1));
  $('list').innerHTML = s.m.map((x, i) => '<div class="card item m"><div class="t"><b>' + esc(x.n) + '</b>' + (s.born ? '<span class="age">' + age(x.d) + '</span> ' : '') + '<small>' + toDate(x.d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + (x.note ? ' · ' + esc(x.note) : '') + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add the first milestone.</p>';
}
$('born').onchange = () => { s.born = $('born').value; keep('milestones', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x && confirm('Remove ' + s.m[x].n + '?')) { s.m.splice(x, 1); keep('milestones', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.m.push({ n, d: $('d').value || dayKey(), note: $('note').value.trim() }); $('n').value = $('d').value = $('note').value = ''; keep('milestones', s); render(); };
render();`,
    });

  A('screentime', 'people', 'Screen Time', 'gamepad-2', '#6550e8', 'Leo has 25 minutes left today.',
    'Give each kid a daily screen-time allowance. Start their timer when the tablet comes out and stop it when it goes away. It shows what’s left and resets each morning.',
    'screen time kids children tablet tv games limit timer daily allowance parents',
    {
      css: `.k{padding:16px}.k .h{display:flex;justify-content:space-between;align-items:baseline}.k h2{font:600 22px var(--serif);margin:0}.k .left{font:600 30px var(--serif);font-variant-numeric:tabular-nums}.k.run{box-shadow:inset 3px 0 0 var(--accent),0 0 0 .5px rgba(35,32,27,.16)}.out{color:#b8441f}
.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);margin:10px 0;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.k .r{display:flex;gap:8px}.k .r button{flex:1}${'.add input{min-width:0}'}`,
      body: `<h1>Screen Time</h1><div class="mute">Resets every morning.</div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Kid’s name"><input id="m" type="number" min="1" placeholder="Min a day" style="flex:0 0 110px"><button class="primary">Add</button></form>`,
      js: timing + `let s = load('screentime', { day: dayKey(), kids: [{ n: 'Ava', mins: 60, used: 35 * 60, run: null }, { n: 'Leo', mins: 45, used: 20 * 60, run: null }] });
if (s.day !== dayKey()) { s.day = dayKey(); s.kids.forEach((k) => { k.used = 0; k.run = null; }); keep('screentime', s); }
const used = (k) => k.used + (k.run ? (Date.now() - k.run) / 1000 : 0);
function render() {
  $('list').innerHTML = s.kids.map((k, i) => { const l = k.mins * 60 - used(k);
    if (k.run && l <= 0 && !k.rang) { k.rang = 1; beep(); }
    return '<div class="card k' + (k.run ? ' run' : '') + '"><div class="h"><h2>' + esc(k.n) + '</h2><span class="left ' + (l <= 0 ? 'out' : '') + '">' + (l > 0 ? mmss(l) : 'Time’s up') + '</span></div><div class="bar"><i style="width:' + Math.min(1, used(k) / (k.mins * 60)) * 100 + '%"></i></div><div class="r"><button class="' + (k.run ? '' : 'primary') + '" data-g="' + i + '">' + (k.run ? 'Stop' : 'Start') + '</button><button data-a="' + i + '">+15 min today</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add a kid.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.g && s.kids[d.g]) { const k = s.kids[d.g]; if (k.run) { k.used += (Date.now() - k.run) / 1000; k.run = null; } else { k.run = Date.now(); k.rang = 0; } } if (d.a && s.kids[d.a]) s.kids[d.a].used -= 15 * 60; if (d.x && confirm('Remove ' + s.kids[d.x].n + '?')) s.kids.splice(d.x, 1); keep('screentime', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.kids.push({ n, mins: +$('m').value || 60, used: 0, run: null }); $('n').value = $('m').value = ''; keep('screentime', s); render(); };
render(); setInterval(render, 1000);`,
    });

  A('rewards', 'people', 'Reward Chart', 'star', '#ca8a04', '7 of 10 stars to the zoo trip.',
    'A sticker chart for kids. Give a star for good behaviour or a job done, and they can watch it fill up toward the reward you chose together.',
    'reward chart sticker chart stars kids children behaviour behavior incentive goal prize parents',
    {
      css: `.k{padding:16px;margin-top:14px}.k .h{display:flex;justify-content:space-between;align-items:baseline}.k h2{font:600 22px var(--serif);margin:0}.k .goal{color:var(--mute);font-size:15px;margin-top:2px}
.stars{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.stars span{font-size:28px;line-height:1;color:rgba(35,32,27,.18)}.stars span.on{color:#eab308}.yay{color:var(--accent);font:600 20px var(--serif);margin-bottom:8px}.k .r{display:flex;gap:8px}.k .r button{flex:1}.add{flex-wrap:wrap}.add input{flex:1 1 30%;min-width:0}`,
      body: `<h1>Reward Chart</h1><div class="mute">Tap “+ Star” when they earn one.</div><div id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Name"><input id="g" placeholder="Reward, e.g. Zoo trip"><input id="c" type="number" min="1" placeholder="Stars"><button class="primary">Add</button></form>`,
      js: `let s = load('rewards', [{ n: 'Ava', g: 'Trip to the zoo', c: 10, have: 7 }, { n: 'Leo', g: 'New Lego set', c: 15, have: 4 }]);
function render() {
  $('list').innerHTML = s.map((k, i) => '<div class="card k"><div class="h"><h2>' + esc(k.n) + '</h2><b>' + k.have + ' / ' + k.c + '</b></div><div class="goal">For: ' + esc(k.g) + '</div><div class="stars">' + Array.from({ length: k.c }, (_, j) => '<span class="' + (j < k.have ? 'on' : '') + '">★</span>').join('') + '</div>' + (k.have >= k.c ? '<div class="yay">Reward earned!</div>' : '') + '<div class="r"><button class="primary" data-s="' + i + '">+ Star</button><button data-u="' + i + '">Undo</button>' + (k.have >= k.c ? '<button data-r="' + i + '">Start over</button>' : '') + '<button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">Add a chart for someone.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.s && s[d.s]) s[d.s].have = Math.min(s[d.s].c, s[d.s].have + 1); if (d.u && s[d.u]) s[d.u].have = Math.max(0, s[d.u].have - 1); if (d.r && s[d.r]) s[d.r].have = 0; if (d.x && confirm('Remove ' + s[d.x].n + '’s chart?')) s.splice(d.x, 1); keep('rewards', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, g: $('g').value.trim() || 'A treat', c: Math.min(30, +$('c').value || 10), have: 0 }); $('n').value = $('g').value = $('c').value = ''; keep('rewards', s); render(); };
render();`,
    });

  A('carpool', 'people', 'Carpool', 'bus', '#2f6fe4', 'Tomorrow: the Parks drive.',
    'Whose turn is it to drive? List the families or friends in the carpool, tap when someone drives, and it shows who’s next and how many times each has driven.',
    'carpool car pool school run driving rides turns kids parents rota whose turn',
    {
      css: `${big}.p{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px}.p .t{flex:1}.p small{color:var(--mute)}.add input{min-width:0}`,
      body: `<h1>Carpool</h1><div class="card big"><span class="mute">Next to drive</span><b id="next"></b><button class="primary" id="drove">They drove today</button></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Add a driver or family"><button class="primary">Add</button></form>`,
      js: `let s = load('carpool', [{ n: 'The Parks', c: 6, last: +daysAgo(3) }, { n: 'Us', c: 6, last: +daysAgo(2) }, { n: 'The Garcias', c: 5, last: +daysAgo(1) }]);
const next = () => s.slice().sort((a, b) => a.c - b.c || a.last - b.last)[0];
function render() {
  const n = next(); $('next').textContent = n ? n.n : '–'; $('drove').style.display = n ? '' : 'none';
  $('list').innerHTML = s.map((x, i) => '<div class="card p"><div class="t"><b>' + esc(x.n) + '</b><br><small>Drove ' + x.c + ' time' + (x.c === 1 ? '' : 's') + (x.last ? ' · last ' + short(x.last) : '') + '</small></div><button data-d="' + i + '">Drove</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
}
const drove = (x) => { x.c++; x.last = Date.now(); keep('carpool', s); render(); };
$('drove').onclick = () => { const n = next(); if (n) drove(n); };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.d && s[d.d]) drove(s[d.d]); if (d.x && confirm('Remove ' + s[d.x].n + '?')) { s.splice(d.x, 1); keep('carpool', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; const min = s.length ? Math.min(...s.map((x) => x.c)) : 0; s.push({ n, c: min, last: 0 }); $('n').value = ''; keep('carpool', s); render(); };
render();`,
    });

  A('contacts', 'people', 'Emergency Contacts', 'phone', '#d93f4c', 'Who to call, one tap away.',
    'The numbers that matter in a hurry: family, neighbours, the doctor, the school, poison control. Tap a number to call it.',
    'emergency contacts phone numbers call family doctor school neighbor poison control ice',
    records({ key: 'contacts', title: 'Emergency Contacts', fields: [['n', 'Who, e.g. Grandma'], ['p', 'Phone', 'tel'], ['note', 'Note']], count: 'Tap a number to call.', empty: 'Add the first number.',
      seed: [{ n: 'Sam (mobile)', p: '555-0142', note: '' }, { n: 'Rosa next door', p: '555-0199', note: 'Has a spare key' }, { n: 'Dr. Patel', p: '555-0110', note: 'Pediatrician' }, { n: 'Poison Control', p: '1-800-222-1222', note: 'US, 24 hours' }, { n: 'School office', p: '555-0175', note: '' }] }));

  A('secretsanta', 'people', 'Secret Santa', 'gift', '#178a4e', 'Draw names, and nobody gets themselves.',
    'Add everyone in the gift exchange and draw names. Nobody gets themselves, and each person taps their own name to see who they’re buying for, one at a time.',
    'secret santa gift exchange draw names christmas holiday office party white elephant',
    {
      css: `${big}.big b{font-size:34px}.p{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px}.p .t{flex:1}.p small{color:var(--mute)}.seen{opacity:.55}.add input{min-width:0}.r{display:flex;gap:10px;margin-top:12px}.r button{flex:1}`,
      body: `<h1>Secret Santa</h1><div class="mute" id="sub"></div><div class="card big" id="reveal" style="display:none"><span class="mute" id="who"></span><b id="got"></b><button id="hide">Hide it and pass the phone</button></div>
<div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Add a person"><button class="primary">Add</button></form><div class="r"><button class="primary" id="draw">Draw names</button><button id="clear">Clear the draw</button></div>`,
      js: `let s = load('secretsanta', { p: ['Maya', 'Theo', 'Priya', 'Jon', 'Rosa', 'Dev'], to: null, seen: [] });
function render() {
  $('sub').textContent = s.to ? 'Names are drawn. Each person taps their own name.' : s.p.length + ' people. Add everyone, then draw.';
  $('list').innerHTML = s.p.map((n, i) => '<div class="card p' + (s.seen.includes(i) ? ' seen' : '') + '"><div class="t"><b>' + esc(n) + '</b>' + (s.to ? '<br><small>' + (s.seen.includes(i) ? 'Has looked' : 'Hasn’t looked yet') + '</small>' : '') + '</div>' + (s.to ? '<button data-v="' + i + '">See mine</button>' : '<button class="x" data-x="' + i + '" aria-label="Remove">✕</button>') + '</div>').join('');
  $('draw').style.display = s.to ? 'none' : ''; $('clear').style.display = s.to ? '' : 'none';
}
function draw() { const n = s.p.length; let o; do { o = [...Array(n).keys()].sort(() => Math.random() - 0.5); } while (o.some((x, i) => x === i)); return o; }
$('draw').onclick = () => { if (s.p.length < 3) return alert('Add at least three people.'); s.to = draw(); s.seen = []; keep('secretsanta', s); render(); };
$('clear').onclick = () => { if (confirm('Clear the draw and start again?')) { s.to = null; s.seen = []; keep('secretsanta', s); render(); } };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.v) { const i = +d.v; if (s.seen.includes(i) && !confirm(s.p[i] + ' has already looked. Show it again?')) return; $('who').textContent = s.p[i] + ', you’re buying for'; $('got').textContent = s.p[s.to[i]]; $('reveal').style.display = ''; $('list').style.display = 'none'; if (!s.seen.includes(i)) s.seen.push(i); keep('secretsanta', s); } if (d.x) { s.p.splice(d.x, 1); keep('secretsanta', s); render(); } };
$('hide').onclick = () => { $('reveal').style.display = 'none'; $('list').style.display = ''; render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n || s.to) return; s.p.push(n); $('n').value = ''; keep('secretsanta', s); render(); };
render();`,
    });

  A('homework', 'people', 'Homework', 'graduation-cap', '#4338ca', 'Math worksheet due tomorrow.',
    'Assignments and tests with their due dates, soonest first. Tick them off when they’re handed in. Works for kids, or for your own classes.',
    'homework assignments school class due dates tests exams study students kids planner',
    records({ key: 'homework', title: 'Homework', fields: [['n', 'Assignment'], ['c', 'Class'], ['d', 'Due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Handed in' }, count: '# assignments', empty: 'No homework. Nice.',
      seed: [{ n: 'Fractions worksheet', c: 'Math', d: D(1), done: 0 }, { n: 'Book report', c: 'English', d: D(6), done: 0 }, { n: 'Volcano project', c: 'Science', d: D(12), done: 0 }, { n: 'Spelling test', c: 'English', d: D(-2), done: 1 }] }));

  A('partyplan', 'people', 'Party Planner', 'party-popper', '#e4532c', 'Two weeks out, one week out, the day.',
    'A checklist for hosting a party, from sending invites to cleaning up. Tick it off as you go and add anything specific to yours.',
    'party planner planning host hosting birthday checklist invites food decorations event',
    checklist({ key: 'partyplan', title: 'Party Planner', sub: 'From invites to clean-up.', sections: [
      ['Two weeks before', ['Pick the date and time', 'Send the invites', 'Plan the food and drinks']],
      ['A few days before', ['Shop for food and drinks', 'Get decorations', 'Make a playlist', 'Clean the house']],
      ['On the day', ['Set up decorations', 'Prep the food', 'Ice the drinks', 'Put out a spot for coats']],
      ['After', ['Clean up', 'Send thank-yous']]] }));

  return list;
});

/* ---------- More everyday apps ---------- */

add(43, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Family and friends ---------------- */

  A('babyproof', 'people', 'Babyproofing Checklist', 'baby', '#c2417a', 'Outlet covers, gates, cabinet locks.',
    'Room-by-room babyproofing jobs for when your little one starts rolling, crawling and pulling up.',
    'babyproofing baby proof childproof safety gates outlets cabinets crawling toddler home',
    checklist({ key: 'babyproof', title: 'Babyproofing Checklist', sub: 'Get down at crawling height and look around.', sections: [
      ['Everywhere', ['Outlet covers', 'Anchor dressers and bookcases to the wall', 'Cord shorteners for blinds', 'Smoke and CO alarms tested']],
      ['Kitchen', ['Cabinet locks under the sink', 'Stove knob covers', 'Knives and cleaners up high']],
      ['Stairs and doors', ['Gate at the top of the stairs', 'Gate at the bottom', 'Door pinch guards']],
      ['Bathroom', ['Toilet lock', 'Water heater at 120°F / 49°C or below', 'Medicines locked away']]] }));

  A('hospitalbag', 'people', 'Hospital Bag', 'briefcase', '#6550e8', 'Ready to go when the baby is.',
    'What to pack for the hospital when the baby’s coming: for you, for the baby and for your partner.',
    'hospital bag packing labor birth baby pregnancy delivery checklist go bag',
    checklist({ key: 'hospitalbag', title: 'Hospital Bag', sub: 'Pack it by week 36.', sections: [
      ['For you', ['ID and insurance card', 'Birth plan', 'Phone charger, long cable', 'Comfy robe and slippers', 'Nursing bra', 'Toiletries and lip balm', 'Going-home outfit']],
      ['For the baby', ['Car seat, installed', 'Two going-home outfits', 'Swaddle blanket', 'Hat and socks']],
      ['For your partner', ['Snacks', 'Change of clothes', 'Pillow']]] }));

  A('babynames', 'people', 'Baby Names', 'heart', '#d93f4c', 'The shortlist, with stars.',
    'Keep the names you both like, with a star rating each, so the favourites rise to the top.',
    'baby names name ideas shortlist pregnancy boy girl favourites rating',
    records({ key: 'babynames', title: 'Baby Names', sub: 'Best rated first.', fields: [['n', 'Name'], ['r', 'Stars 1-5', 'stars'], ['m', 'Middle name idea']], sort: { k: 'r', desc: true }, count: '# names on the list', empty: 'Add a name you like.',
      seed: [{ n: 'Olivia', r: 5, m: 'Rose' }, { n: 'Theo', r: 4, m: 'James' }, { n: 'Maya', r: 3, m: '' }] }));

  A('datenight', 'people', 'Date Night Ideas', 'sparkles', '#c2417a', 'Can’t decide? Let it pick.',
    'A list of date night ideas, at home and out. Tap the button for one you haven’t done lately, and add your own.',
    'date night ideas couple partner romance random picker evening out at home',
    picker({ key: 'datenight', title: 'Date Night Ideas', sub: 'Tap for an idea.', button: 'Pick tonight’s date', items: ['Cook a new recipe together', 'Picnic in the park', 'Movie night with homemade popcorn', 'Try a new restaurant', 'Board games and takeout', 'Walk somewhere new at sunset', 'Live music', 'Bowling or mini golf', 'Stargazing', 'Breakfast for dinner'] }));

  A('activities', 'people', 'Kids’ Activities', 'calendar', '#2f6fe4', 'Soccer Tuesday, piano Thursday.',
    'Each child’s weekly activities, with the day, time and place, grouped by day of the week.',
    'kids activities schedule sports lessons soccer piano swimming week calendar after school',
    records({ key: 'activities', title: 'Kids’ Activities', fields: [['n', 'Activity, e.g. Soccer (Leo)'], ['d', 'Day, e.g. Tuesday'], ['t', 'Time', 'time'], ['w', 'Where']], group: 'd', sort: { k: 't' }, count: '# activities a week', empty: 'Add the first activity.',
      seed: [{ n: 'Soccer (Leo)', d: 'Tuesday', t: '16:30', w: 'Riverside field' }, { n: 'Piano (Ava)', d: 'Thursday', t: '17:00', w: 'Ms. Kim’s' }, { n: 'Swimming (both)', d: 'Saturday', t: '09:00', w: 'Community pool' }] }));

  A('wedding', 'people', 'Wedding Checklist', 'party-popper', '#ca8a04', 'From the venue to thank-you cards.',
    'The big wedding planning jobs, in rough order, from a year out to after the day.',
    'wedding planning checklist venue caterer dress invitations bride groom engagement marriage',
    checklist({ key: 'wedding', title: 'Wedding Checklist', sub: 'Work through it in order.', sections: [
      ['12 months out', ['Set a budget', 'Draft the guest list', 'Book the venue', 'Pick a date']],
      ['6 to 9 months', ['Book photographer', 'Book caterer', 'Book music', 'Send save-the-dates', 'Find the outfit']],
      ['2 to 4 months', ['Send invitations', 'Order the cake', 'Plan the ceremony', 'Book hair and makeup']],
      ['Last month', ['Final headcount', 'Seating chart', 'Confirm vendors', 'Get the marriage license']],
      ['After', ['Send thank-you cards', 'Change your name, if you want to']]] }));

  A('schoolsupplies', 'people', 'School Supplies', 'pencil', '#ea7a24', 'Back-to-school shopping list.',
    'The usual back-to-school supplies, ready to check off as you shop. Add anything from the teacher’s list.',
    'school supplies back to school shopping list pencils notebooks backpack kids',
    checklist({ key: 'schoolsupplies', title: 'School Supplies', sub: 'Check the teacher’s list too.', sections: [
      ['Writing', ['Pencils', 'Erasers', 'Pens', 'Highlighters', 'Crayons or markers']],
      ['Paper', ['Notebooks', 'Folders', 'Binder', 'Loose-leaf paper']],
      ['Other', ['Backpack', 'Lunch box', 'Water bottle', 'Scissors', 'Glue sticks', 'Tissues']]] }));

  A('firstfoods', 'people', 'Baby’s First Foods', 'carrot', '#3f7d3a', 'Tried avocado, loved it.',
    'Log each new food your baby tries, the date, and how it went, so you can spot reactions and favourites.',
    'baby first foods solids weaning allergies introduce new food reaction log infant',
    records({ key: 'firstfoods', title: 'Baby’s First Foods', fields: [['n', 'Food'], ['d', 'First tried', 'date'], ['r', 'How it went, e.g. Loved it']], sort: { k: 'd', desc: true }, count: '# foods tried', empty: 'Add the first food.',
      seed: [{ n: 'Avocado', d: D(-10), r: 'Loved it' }, { n: 'Sweet potato', d: D(-7), r: 'Spat it out, try again' }, { n: 'Peanut (thinned butter)', d: D(-3), r: 'No reaction' }] }));

  A('readingmins', 'people', 'Reading Minutes', 'book-open', '#4338ca', '20 minutes a night.',
    'Log how many minutes your child read each day, for school reading logs. Shows the weekly average against a 20-minute goal.',
    'reading minutes log kids school reading log homework books daily goal',
    numlog({ key: 'readingmins', title: 'Reading Minutes', placeholder: 'Minutes', unit: 'min', goal: 20, latest: 'Last time', note: 'Book', seed: [[4, 15, 'Dog Man'], [3, 25, 'Dog Man'], [2, 20, 'Magic Tree House'], [1, 30, 'Magic Tree House']] }));

  A('spelling', 'people', 'Spelling Practice', 'languages', '#0e7490', 'It says the word, you spell it.',
    'Type in this week’s spelling words. The app reads each one out loud and your child types it. It shows which ones need more practice.',
    'spelling practice words test kids school weekly list say aloud speech',
    {
      css: `${big}.big b{font-size:34px}.words{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.words span{padding:5px 10px;border-radius:6px;background:var(--card);box-shadow:inset 0 0 0 1px var(--rule);font-size:15px}.words span.ok{color:#3f7d3a}.words span.bad{color:#b8441f}`,
      body: `<h1>Spelling Practice</h1><div class="mute">Tap Say it, then type the word.</div><div class="card big"><span class="mute" id="k">Word 1</span><b id="out">Ready?</b><button id="say">Say it</button></div>
<form class="add" id="ans"><input id="a" autocomplete="off" autocapitalize="none" placeholder="Type the word"><button class="primary">Check</button></form>
<div class="words" id="list"></div><form class="add" id="f"><input id="n" placeholder="Add a spelling word"><button>Add</button></form>`,
      js: `let s = load('spelling', { words: ['because', 'friend', 'school', 'people', 'answer'], score: {} });
let i = 0;
const say = (w) => { try { const u = new SpeechSynthesisUtterance(w); u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch {} };
function render() { $('k').textContent = s.words.length ? 'Word ' + (i + 1) + ' of ' + s.words.length : 'Add some words';
  $('list').innerHTML = s.words.map((w, j) => '<span class="' + (s.score[w] === 1 ? 'ok' : s.score[w] === 0 ? 'bad' : '') + '">' + esc(w) + ' <button class="x" data-x="' + j + '" aria-label="Remove">✕</button></span>').join(''); }
$('say').onclick = () => { if (s.words[i]) say(s.words[i]); };
$('ans').onsubmit = (e) => { e.preventDefault(); const w = s.words[i]; if (!w) return; const ok = $('a').value.trim().toLowerCase() === w.toLowerCase();
  s.score[w] = ok ? 1 : 0; $('out').textContent = ok ? 'Right!' : 'It’s ' + w; $('a').value = ''; i = (i + 1) % s.words.length; keep('spelling', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { delete s.score[s.words[x]]; s.words.splice(x, 1); i = 0; keep('spelling', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.words.push(n); $('n').value = ''; keep('spelling', s); render(); };
render();`,
    });

  A('timestables', 'people', 'Times Tables', 'calculator', '#ea7a24', '7 × 8? Quick!',
    'Times tables practice. Pick which tables to practise, answer as many as you can, and see your best score.',
    'times tables multiplication practice kids math quiz school arithmetic',
    {
      css: `${big}.big b{font-size:56px}.pick{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}.pick button{min-width:44px;min-height:40px}.pick button.on{background:var(--accent);color:#fff}`,
      body: `<h1>Times Tables</h1><div class="mute">Pick tables, then answer.</div><div class="pick" id="pick"></div><div class="card big"><span class="mute" id="k">Score 0</span><b id="q"></b><span class="mute" id="msg"></span></div>
<form class="add" id="f"><input id="a" type="number" inputmode="numeric" placeholder="Answer"><button class="primary">Go</button></form>`,
      js: `let s = load('timestables', { on: [2, 5, 10], best: 0 });
let a = 0, b = 0, score = 0;
function next() { const t = s.on.length ? s.on : [2]; a = t[Math.floor(Math.random() * t.length)]; b = 1 + Math.floor(Math.random() * 12); $('q').textContent = a + ' × ' + b; }
function render() { $('pick').innerHTML = Array.from({ length: 11 }, (_, i) => i + 2).map((n) => '<button data-n="' + n + '" class="' + (s.on.includes(n) ? 'on' : '') + '">' + n + '</button>').join(''); $('k').textContent = 'Score ' + score + ' · best ' + s.best; }
$('pick').onclick = (e) => { const n = +e.target.dataset.n; if (!n) return; s.on = s.on.includes(n) ? s.on.filter((x) => x !== n) : s.on.concat(n); keep('timestables', s); render(); next(); };
$('f').onsubmit = (e) => { e.preventDefault(); const v = parseInt($('a').value, 10); if (isNaN(v)) return;
  if (v === a * b) { score++; if (score > s.best) s.best = score; $('msg').textContent = 'Yes!'; } else { $('msg').textContent = a + ' × ' + b + ' = ' + a * b; score = 0; }
  $('a').value = ''; keep('timestables', s); render(); next(); };
render(); next();`,
    });

  A('flashcards', 'people', 'Flashcards', 'notebook', '#6550e8', 'Question on the front, answer on the back.',
    'Make your own flashcards for any subject. Tap a card to flip it, then say whether you knew it. Cards you miss come back sooner.',
    'flashcards flash cards study revise quiz memorize vocabulary school test learn',
    {
      css: `.fc{min-height:180px;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;margin-top:16px;font:600 26px/1.3 var(--serif);cursor:pointer}.fc.back{color:var(--accent)}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}`,
      body: `<h1>Flashcards</h1><div class="mute" id="k"></div><div class="card fc" id="card"></div><div class="two"><button id="no">Didn’t know</button><button class="primary" id="yes">Knew it</button></div>
<form class="add" id="f"><input id="q" placeholder="Front"><input id="b" placeholder="Back"><button>Add</button></form><div class="list" id="list"></div>`,
      js: `let s = load('flashcards', [{ q: 'Capital of Australia', a: 'Canberra', w: 1 }, { q: 'H2O is…', a: 'Water', w: 1 }, { q: 'Largest planet', a: 'Jupiter', w: 1 }, { q: '¿Cómo estás?', a: 'How are you?', w: 1 }]);
let cur = -1, flipped = false;
function pick() { if (!s.length) { cur = -1; return; } const tot = s.reduce((t, c) => t + c.w, 0); let r = Math.random() * tot; for (let i = 0; i < s.length; i++) { r -= s[i].w; if (r <= 0) { cur = i; return; } } cur = s.length - 1; }
function render() { const c = s[cur]; $('card').textContent = c ? (flipped ? c.a : c.q) : 'Add a card below'; $('card').className = 'card fc' + (flipped ? ' back' : ''); $('k').textContent = s.length + ' cards · tap to flip';
  $('list').innerHTML = s.map((c, i) => '<div class="card item"><div class="t"><b>' + esc(c.q) + '</b><small>' + esc(c.a) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join(''); }
$('card').onclick = () => { flipped = !flipped; render(); };
const mark = (k) => { if (s[cur]) s[cur].w = k ? Math.max(1, s[cur].w - 1) : Math.min(6, s[cur].w + 2); keep('flashcards', s); flipped = false; pick(); render(); };
$('yes').onclick = () => mark(1); $('no').onclick = () => mark(0);
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('flashcards', s); pick(); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const q = $('q').value.trim(), a = $('b').value.trim(); if (!q || !a) return; s.push({ q, a, w: 2 }); $('q').value = $('b').value = ''; keep('flashcards', s); if (cur < 0) pick(); render(); };
pick(); render();`,
    });

  A('potluck', 'people', 'Potluck Signup', 'utensils', '#7c5a3a', 'Who’s bringing what.',
    'Keep track of who’s bringing which dish to the potluck, so you don’t end up with five pasta salads.',
    'potluck signup dishes party bring food who is bringing what dinner gathering',
    records({ key: 'potluck', title: 'Potluck Signup', fields: [['n', 'Dish'], ['w', 'Who’s bringing it'], ['k', 'Type, e.g. Main, Side, Dessert']], group: 'k', toggle: { k: 'ok', on: 'Confirmed', note: 'Confirmed' }, count: '# dishes, % confirmed', empty: 'Add the first dish.',
      seed: [{ n: 'Lasagne', w: 'Sam', k: 'Main' }, { n: 'Green salad', w: 'Priya', k: 'Side' }, { n: 'Brownies', w: 'Jo', k: 'Dessert' }] }));

  A('boredom', 'people', 'I’m Bored', 'lightbulb', '#ca8a04', 'Something to do, right now.',
    'For when the kids (or you) say there’s nothing to do. Tap for an idea that doesn’t need a screen, and add your own.',
    'bored boredom kids activities ideas things to do rainy day no screens random',
    picker({ key: 'boredom', title: 'I’m Bored', sub: 'Tap for something to do.', button: 'Give me an idea', items: ['Build a blanket fort', 'Draw a comic', 'Have a dance party', 'Bake cookies', 'Do a puzzle', 'Write a letter to someone', 'Make a paper airplane contest', 'Go on a backyard bug hunt', 'Play cards', 'Read in a new spot', 'Make an obstacle course'] }));

  A('familyplan', 'people', 'Family Info', 'users', '#0e7490', 'Shoe sizes, allergies, school numbers.',
    'The family details you always have to look up: clothing and shoe sizes, allergies, teachers, the school’s number.',
    'family info sizes shoe size clothing allergies school teacher details kids reference',
    records({ key: 'familyplan', title: 'Family Info', sub: 'Grouped by person.', fields: [['n', 'What, e.g. Shoe size'], ['w', 'Who'], ['v', 'Detail']], group: 'w', right: 'v', count: '# details', empty: 'Add a detail.',
      seed: [{ n: 'Shoe size', w: 'Leo', v: 'Kids 13' }, { n: 'Shirt size', w: 'Leo', v: '6-7' }, { n: 'Allergy', w: 'Ava', v: 'Peanuts' }, { n: 'Teacher', w: 'Ava', v: 'Mr. Patel' }] }));

  return list;
});

/* ---------- Everyday apps, more of them ---------- */

add(44, (doc) => {
  const { list, A } = shelfOf(doc);

  A('babysitter', 'people', 'Babysitter Notes', 'baby', '#c2417a', 'Bedtime 7:30, no screens after 7.',
    'Everything the sitter needs to know: bedtimes, food, rules, where things are and who to call.',
    'babysitter notes sitter info bedtime rules emergency numbers kids instructions',
    records({ key: 'babysitter', title: 'Babysitter Notes', sub: 'Show this to the sitter.', fields: [['n', 'Topic, e.g. Bedtime'], ['v', 'Details']], count: '# notes', empty: 'Add a note for the sitter.',
      seed: [{ n: 'Bedtime', v: 'Ava 7:30, Leo 8:00. One book each.' }, { n: 'Food', v: 'No peanuts (Ava). Mac and cheese in the fridge.' }, { n: 'Screens', v: 'One show after dinner, then off.' }, { n: 'If anything happens', v: 'Call us first: 555-0142. Then Grandma: 555-0177.' }] }));

  A('playdates', 'people', 'Playdates', 'users', '#ea7a24', 'Mia’s mum, and their address.',
    'Your kids’ friends, their parents’ names and numbers, and notes like allergies, so playdates are easy to set up.',
    'playdates kids friends parents phone numbers contacts allergies school friends',
    records({ key: 'playdates', title: 'Playdates', fields: [['n', 'Friend'], ['pa', 'Parent'], ['p', 'Phone', 'tel'], ['note', 'Note']], sort: { k: 'n' }, count: '# friends', empty: 'Add a friend.',
      seed: [{ n: 'Mia', pa: 'Sarah', p: '555-0119', note: 'Dairy allergy' }, { n: 'Jayden', pa: 'Marcus', p: '555-0164', note: 'Lives on Elm St' }] }));

  A('kidquotes', 'people', 'Funny Things Kids Say', 'message-circle', '#ca8a04', '“Is the moon on?”',
    'Write down the funny and sweet things your kids say, with the date and their age, before you forget.',
    'funny things kids say quotes memories journal children sayings',
    records({ key: 'kidquotes', title: 'Funny Things Kids Say', fields: [['n', 'What they said'], ['w', 'Who, and age'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, count: '# sayings saved', empty: 'Write down something they said.',
      seed: [{ n: '“Is the moon on yet?”', w: 'Leo, 3', d: D(-14) }, { n: '“I’m not crying, my eyes are just leaking.”', w: 'Ava, 6', d: D(-40) }] }));

  A('toothfairy', 'people', 'Tooth Fairy Log', 'sparkles', '#6550e8', 'Tooth number 6, $2.',
    'Each lost tooth, when it came out and what the tooth fairy left, so the rate stays consistent.',
    'tooth fairy lost teeth baby teeth log kids money record',
    records({ key: 'toothfairy', title: 'Tooth Fairy Log', fields: [['n', 'Which tooth'], ['w', 'Who'], ['d', 'Date', 'date'], ['a', 'Left', 'money']], sort: { k: 'd', desc: true }, right: 'a', count: '# teeth', empty: 'Log a lost tooth.',
      seed: [{ n: 'Bottom front', w: 'Ava', d: D(-60), a: 2 }, { n: 'Bottom front, other', w: 'Ava', d: D(-20), a: 2 }] }));

  A('heightchart', 'people', 'Height Chart', 'ruler', '#3f7d3a', 'Up 2 inches since summer.',
    'Log your kids’ heights over time, like marks on the door frame, but they move house with you.',
    'height chart kids growth measure tall door frame children log',
    records({ key: 'heightchart', title: 'Height Chart', fields: [['h', 'Height, e.g. 3 ft 10 in'], ['w', 'Who'], ['d', 'Date', 'date']], group: 'w', sort: { k: 'd', desc: true }, count: '# measurements', empty: 'Add a measurement.',
      seed: [{ h: '3 ft 10 in', w: 'Ava', d: D(-5) }, { h: '3 ft 8 in', w: 'Ava', d: D(-180) }, { h: '3 ft 2 in', w: 'Leo', d: D(-5) }] }));

  A('sleepover', 'people', 'Sleepover Bag', 'moon', '#4338ca', 'Toothbrush, PJs, teddy.',
    'What to pack for a sleepover at a friend’s or grandparents’.',
    'sleepover packing list kids overnight pajamas toothbrush bag',
    checklist({ key: 'sleepover', title: 'Sleepover Bag', sub: 'Kids can check it themselves.', sections: [
      ['Night', ['Pajamas', 'Toothbrush and toothpaste', 'Pillow or teddy', 'Sleeping bag']],
      ['Morning', ['Clothes for tomorrow', 'Underwear and socks', 'Hairbrush']],
      ['Extras', ['Medicines, with a note', 'A game or book', 'Phone number for home']]] }));

  A('newborn', 'people', 'Newborn Essentials', 'baby', '#0e7490', 'What you need before baby comes.',
    'The essentials to have ready before a new baby arrives, without the extras you won’t use.',
    'newborn essentials baby registry checklist nursery diapers onesies crib car seat',
    checklist({ key: 'newborn', title: 'Newborn Essentials', sub: 'The basics. Everything else can wait.', sections: [
      ['Sleep', ['Crib or bassinet', 'Firm mattress and fitted sheets', 'Sleep sacks or swaddles']],
      ['Feeding', ['Bottles, if using', 'Burp cloths', 'Nursing pillow']],
      ['Diapering', ['Diapers, newborn and size 1', 'Wipes', 'Diaper cream', 'Changing pad']],
      ['Clothes and out', ['6–8 onesies', 'Sleepers', 'Hats and socks', 'Car seat', 'Stroller or carrier']]] }));

  A('diaperbag', 'people', 'Diaper Bag', 'briefcase', '#ea7a24', 'Wipes, spare outfit, snacks.',
    'What to keep in the diaper bag so you’re never caught short. Check it before you head out.',
    'diaper bag checklist baby toddler going out pack wipes change outfit',
    checklist({ key: 'diaperbag', title: 'Diaper Bag', sub: 'Restock when you get home.', sections: [
      ['Changing', ['Diapers (one per 2 hours out)', 'Wipes', 'Changing mat', 'Cream', 'Bags for dirty diapers']],
      ['Feeding', ['Bottle or formula', 'Snacks', 'Water', 'Bib']],
      ['Just in case', ['Spare outfit', 'Spare shirt for you', 'Hand sanitizer', 'Small toy', 'Pacifier']]] }));

  A('pumping', 'people', 'Pumping Log', 'droplet', '#c2417a', '4 oz at 6 am.',
    'Log pumping sessions: time, amount and side, with your daily average.',
    'pumping log breast milk ounces breastfeeding sessions amount tracker',
    numlog({ key: 'pumping', title: 'Pumping Log', placeholder: 'Ounces', unit: 'oz', days: 1, latest: 'Last session', note: 'Side or note', seed: [[0.4, 4, 'Both'], [0.25, 3.5, 'Both'], [0.1, 3, 'Left']] }));

  A('napschedule', 'people', 'Baby Sleep Guide', 'bed', '#4338ca', 'How long can a 6-month-old stay awake?',
    'Typical awake times and total sleep by age, as a starting point. Every child is different.',
    'baby sleep guide wake windows nap schedule toddler how much sleep by age',
    ref({ title: 'Baby Sleep Guide', sub: 'Typical ranges. Every child is different.', note: 'Total sleep figures follow American Academy of Sleep Medicine guidance. Ask your pediatrician if you’re worried.', sections: [
      ['Awake time between naps', [['0–3 months', '45–90 minutes'], ['4–6 months', '1½–2½ hours, about 3 naps'], ['7–9 months', '2–3 hours, 2 naps'], ['10–14 months', '3–4 hours, 1–2 naps'], ['15 months–3 years', '5–6 hours, 1 nap']]],
      ['Total sleep in 24 hours', [['4–12 months', '12–16 hours'], ['1–2 years', '11–14 hours'], ['3–5 years', '10–13 hours'], ['6–12 years', '9–12 hours'], ['13–18 years', '8–10 hours']]]] }));

  A('choresbyage', 'people', 'Chores by Age', 'list-checks', '#3f7d3a', 'What a 7-year-old can do.',
    'Ideas for age-appropriate chores, from toddlers to teens.',
    'chores by age kids age appropriate jobs responsibilities toddlers teens',
    ref({ title: 'Chores by Age', sub: 'Ideas, not rules.', sections: [
      ['Ages 2–4', [['Tidy up', 'Toys into a basket'], ['Help', 'Put clothes in the hamper, feed the pet with help']]],
      ['Ages 5–7', [['Room', 'Make the bed, tidy the room'], ['Kitchen', 'Set the table, clear their plate'], ['Laundry', 'Match socks, put clothes away']]],
      ['Ages 8–11', [['Kitchen', 'Load the dishwasher, simple snacks'], ['House', 'Vacuum, take out the trash'], ['Outside', 'Water plants, rake leaves']]],
      ['Ages 12+', [['Laundry', 'Do their own'], ['Kitchen', 'Cook a simple meal'], ['House', 'Clean the bathroom, mow the lawn']]]] }));

  A('kidsparty', 'people', 'Kids’ Birthday Party', 'cake', '#d93f4c', 'Cake, games, party bags.',
    'Everything for a child’s birthday party, from invitations to party bags.',
    'kids birthday party checklist planning cake games invitations party bags',
    checklist({ key: 'kidsparty', title: 'Kids’ Birthday Party', sub: 'Start three weeks out.', sections: [
      ['Weeks before', ['Pick a date and place', 'Guest list', 'Send invitations', 'Ask about allergies']],
      ['Week before', ['Order or bake the cake', 'Plan 2–3 games', 'Buy party bag fillers', 'Plates, cups, napkins']],
      ['On the day', ['Candles and lighter', 'Decorations up', 'Camera charged', 'Snacks and drinks', 'Party bags by the door']]] }));

  A('thankyous', 'people', 'Thank-You Notes', 'mail', '#7c5a3a', 'Three still to write.',
    'Who gave you what, and whether you’ve sent a thank-you yet.',
    'thank you notes cards gifts list sent birthday wedding baby shower',
    records({ key: 'thankyous', title: 'Thank-You Notes', fields: [['n', 'Who'], ['g', 'For what']], toggle: { k: 'sent', on: 'Sent', note: 'Sent' }, count: '# notes, % sent', empty: 'Add someone to thank.',
      seed: [{ n: 'Aunt Jo', g: 'Sweater' }, { n: 'The Parks', g: 'Dinner' }, { n: 'Grandpa', g: 'Birthday check', sent: 1 }] }));

  A('familytree', 'people', 'Family Tree', 'sprout', '#3f7d3a', 'Great-grandma Rose, born 1921.',
    'Note down family members, how they’re related, and dates and places, so the stories don’t get lost.',
    'family tree genealogy relatives ancestors history grandparents born',
    records({ key: 'familytree', title: 'Family Tree', fields: [['n', 'Name'], ['r', 'Relation, e.g. Great-grandmother'], ['b', 'Born, e.g. 1921, Ohio'], ['note', 'Story or note']], group: 'r', count: '# people', empty: 'Add a family member.',
      seed: [{ n: 'Rose Miller', r: 'Great-grandmother', b: '1921, Dayton, Ohio', note: 'Ran the bakery' }, { n: 'Frank Miller', r: 'Great-grandfather', b: '1918', note: 'Navy in WWII' }] }));

  A('anniversaries', 'people', 'Anniversaries', 'heart', '#c2417a', 'Mum and Dad: 40 years in June.',
    'Wedding and other anniversaries, with how many years each one will be.',
    'anniversaries wedding anniversary dates years reminder family friends',
    {
      css: `.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Anniversaries</h1><div class="mute">Soonest first.</div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Who, e.g. Mum and Dad"><input id="d" type="date" aria-label="Date"><button class="primary">Add</button></form>`,
      js: `let s = load('anniversaries', [{ n: 'Mum and Dad', d: '1986-06-14' }, { n: 'Us', d: '2015-09-05' }, { n: 'Sam and Priya', d: '2021-03-20' }]);
const next = (d) => { const t = toDate(dayKey()), x = toDate(d); let n = new Date(t.getFullYear(), x.getMonth(), x.getDate()); if (n < t) n = new Date(t.getFullYear() + 1, x.getMonth(), x.getDate()); return n; };
function render() { s.sort((a, b) => next(a.d) - next(b.d));
  $('list').innerHTML = s.map((x, i) => { const nx = next(x.d), y = nx.getFullYear() - toDate(x.d).getFullYear(), dn = daysBetween(new Date(), nx);
    return '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + y + (y === 1 ? ' year' : ' years') + ' on ' + short(nx) + ' · ' + (dn === 0 ? 'today!' : 'in ' + dd(dn)) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add an anniversary.</p>'; }
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('anniversaries', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), d = $('d').value; if (!n || !d) return; s.push({ n, d }); $('n').value = $('d').value = ''; keep('anniversaries', s); render(); };
render();`,
    });

  A('giftsgiven', 'people', 'Gifts Given', 'gift', '#ea7a24', 'So you don’t give the same scarf twice.',
    'What you gave each person and when, so gifts don’t repeat and you remember what landed well.',
    'gifts given history log presents birthday christmas repeat record',
    records({ key: 'giftsgiven', title: 'Gifts Given', fields: [['n', 'Gift'], ['w', 'Who'], ['o', 'Occasion, e.g. Birthday 2026'], ['r', 'How it went', 'stars']], group: 'w', count: '# gifts', empty: 'Add a gift you gave.',
      seed: [{ n: 'Cookbook', w: 'Mum', o: 'Christmas', r: 5 }, { n: 'Scarf', w: 'Mum', o: 'Birthday', r: 3 }, { n: 'Board game', w: 'Sam', o: 'Birthday', r: 4 }] }));

  A('keepintouch', 'people', 'Keep in Touch', 'phone', '#0f8a7e', 'Time to call Grandma.',
    'The people you want to stay close to and when you’re due to call or catch up. Overdue ones show in red.',
    'keep in touch friends family call reach out catch up relationships reminder',
    records({ key: 'keepintouch', title: 'Keep in Touch', sub: 'Soonest first.', fields: [['n', 'Who'], ['d', 'Catch up by', 'date'], ['note', 'Note, e.g. Ask about the new job']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Talked', note: 'Caught up' }, count: '# people', empty: 'Add someone to stay in touch with.',
      seed: [{ n: 'Grandma', d: D(-2), note: 'Sunday call' }, { n: 'Jess from college', d: D(10), note: 'Ask about the new job' }, { n: 'Uncle Mike', d: D(25), note: '' }] }));

  A('coupleqs', 'people', 'Questions for Two', 'message-circle', '#c2417a', 'Get to know each other better.',
    'Thoughtful questions for couples, for date night or a long drive. Tap for one.',
    'couple questions relationship conversation date night deep questions partner',
    picker({ key: 'coupleqs', title: 'Questions for Two', sub: 'Take turns answering.', button: 'Ask us something', kicker: 'Tap for a question', result: 'Both answer', items: ['What’s a small thing I do that you love?', 'Where would you most like to travel together?', 'What was your first impression of me?', 'What’s something you want to learn this year?', 'What does a perfect weekend look like to you?', 'What’s a favourite memory of us?', 'What’s something you’re proud of lately?', 'What would you like us to do more of?'] }));

  A('familymeeting', 'people', 'Family Meeting', 'users', '#2f6fe4', 'Things to talk about on Sunday.',
    'Add topics during the week, then go through them at the family meeting. Tick each as it’s settled.',
    'family meeting agenda topics weekly discuss kids plans house',
    records({ key: 'familymeeting', title: 'Family Meeting', sub: 'Add topics during the week.', fields: [['n', 'Topic'], ['w', 'Raised by']], toggle: { k: 'done', on: 'Talked about', note: 'Done' }, count: '# topics, % done', empty: 'Add a topic.',
      seed: [{ n: 'Summer holiday plans', w: 'Mum' }, { n: 'Who feeds the cat', w: 'Ava' }, { n: 'Screen time on weekends', w: 'Dad' }] }));

  A('houserules', 'people', 'House Rules', 'house', '#7c5a3a', 'Shoes off at the door.',
    'The family’s house rules in one place, agreed together, for kids, guests and sitters.',
    'house rules family rules kids agreement screens bedtime chores manners',
    records({ key: 'houserules', title: 'House Rules', fields: [['n', 'Rule'], ['k', 'About, e.g. Screens']], group: 'k', count: '# rules', empty: 'Add a rule.',
      seed: [{ n: 'Shoes off at the door', k: 'Home' }, { n: 'Homework before screens', k: 'Screens' }, { n: 'Phones in the kitchen at bedtime', k: 'Screens' }, { n: 'Clear your own plate', k: 'Meals' }] }));

  A('summerbucket', 'people', 'Summer Bucket List', 'sun', '#ca8a04', 'Ice cream, beach, fireflies.',
    'Things to do with the family this summer. Check them off as you go.',
    'summer bucket list family kids activities things to do holidays fun',
    checklist({ key: 'summerbucket', title: 'Summer Bucket List', sub: 'Make it a summer to remember.', sections: [
      ['Outside', ['Catch fireflies', 'Picnic in the park', 'Go to the beach or lake', 'Camp in the backyard', 'Pick berries']],
      ['Treats', ['Make ice pops', 'Visit an ice cream shop', 'Have a lemonade stand']],
      ['Days out', ['Visit a museum', 'Outdoor movie night', 'Go to a fair', 'Library summer reading']]] }));

  A('summercamp', 'people', 'Summer Camp Packing', 'tent', '#3f7d3a', 'Label everything.',
    'What to pack for sleepaway camp. Label every item with your child’s name.',
    'summer camp packing list sleepaway kids checklist label clothes',
    checklist({ key: 'summercamp', title: 'Summer Camp Packing', sub: 'Label every item.', sections: [
      ['Clothes', ['T-shirts, one a day', 'Shorts', 'Warm sweatshirt', 'Rain jacket', 'Swimsuits (2)', 'Pajamas', 'Underwear and socks']],
      ['Bedding', ['Sleeping bag or sheets', 'Pillow', 'Towels']],
      ['Other', ['Sunscreen', 'Bug spray', 'Flashlight', 'Water bottle', 'Toiletries', 'Stamped envelopes for letters home']]] }));

  A('schooldates', 'people', 'School Dates', 'graduation-cap', '#4338ca', 'No school next Friday.',
    'The school calendar dates that matter: days off, early pickups, concerts and conferences.',
    'school dates calendar days off holidays early release conferences events term',
    records({ key: 'schooldates', title: 'School Dates', fields: [['n', 'What'], ['d', 'Date', 'date'], ['note', 'Note']], sort: { k: 'd' }, pastFade: 'd', count: '# dates', empty: 'Add a school date.',
      seed: [{ n: 'No school, teacher training', d: D(7), note: '' }, { n: 'Winter concert', d: D(3), note: '6 pm, gym' }, { n: 'Parent-teacher conferences', d: D(30), note: 'Book a slot' }] }));

  A('petsitter', 'people', 'Pet Sitter Notes', 'paw-print', '#7c5a3a', 'Half a cup, twice a day.',
    'Everything the pet sitter needs: feeding, walks, quirks, the vet’s number.',
    'pet sitter notes dog cat feeding walks vet instructions care while away',
    records({ key: 'petsitter', title: 'Pet Sitter Notes', sub: 'Show this to the sitter.', fields: [['n', 'Topic'], ['v', 'Details']], count: '# notes', empty: 'Add a note.',
      seed: [{ n: 'Food', v: '½ cup dry food at 7 am and 6 pm' }, { n: 'Walks', v: 'Three a day. Pulls toward squirrels.' }, { n: 'Vet', v: 'Main St Vets, 555-0190' }, { n: 'Quirks', v: 'Hides under the bed during storms' }] }));

  A('petweight', 'people', 'Pet Weight', 'scale', '#0e7490', 'Biscuit: 24.6 lb.',
    'Log your pet’s weight over time to keep an eye on their health between vet visits.',
    'pet weight dog cat log vet health diet track',
    numlog({ key: 'petweight', title: 'Pet Weight', placeholder: 'Weight', unit: 'lb', latest: 'Latest', days: 90, note: 'Which pet', seed: [[90, 25.4, 'Biscuit'], [60, 25.1, 'Biscuit'], [30, 24.8, 'Biscuit'], [1, 24.6, 'Biscuit']] }));

  A('dogwalks', 'people', 'Dog Walks', 'dog', '#ea7a24', 'Walked at 7 and 12. Next one due.',
    'Log dog walks so everyone in the house knows when the dog last went out.',
    'dog walks log walked last time who walked the dog family pet',
    records({ key: 'dogwalks', title: 'Dog Walks', fields: [['t', 'Time', 'time'], ['d', 'Date', 'date'], ['w', 'Who walked'], ['m', 'Minutes', 'number', ' min']], sort: { k: 'd', desc: true }, count: '# walks logged', empty: 'Log a walk.',
      seed: [{ t: '12:15', d: D(0), w: 'Sam', m: 20 }, { t: '07:00', d: D(0), w: 'Jo', m: 30 }] }));

  A('puppytraining', 'people', 'Puppy Training', 'paw-print', '#ca8a04', 'Sit: done. Stay: working on it.',
    'The basic skills to teach a new puppy, step by step.',
    'puppy training dog commands sit stay come leash house training basics',
    checklist({ key: 'puppytraining', title: 'Puppy Training', sub: 'Short sessions, lots of treats.', sections: [
      ['House', ['Toilet outside after meals and naps', 'Crate as a calm place', 'Chew toys, not shoes']],
      ['Commands', ['Name', 'Sit', 'Down', 'Stay', 'Come', 'Leave it', 'Drop it']],
      ['Out and about', ['Walk on a loose leash', 'Meet calm dogs', 'Meet new people', 'Car rides']]] }));

  A('newpet', 'people', 'New Pet Checklist', 'cat', '#c2417a', 'Before you bring them home.',
    'What to get and do before and after bringing a new cat or dog home.',
    'new pet checklist adopt puppy kitten supplies vet before bringing home',
    checklist({ key: 'newpet', title: 'New Pet Checklist', sub: 'For a cat or dog.', sections: [
      ['Before', ['Food and bowls', 'Bed or crate', 'Collar and ID tag', 'Leash or litter box', 'Toys', 'Pet-proof the house']],
      ['First week', ['Book a vet visit', 'Microchip registered', 'Vaccines up to date', 'Pick one food and stick to it']],
      ['Admin', ['Pet license, if needed', 'Consider pet insurance', 'Find a sitter for trips']]] }));

  A('caregiver', 'people', 'Caregiver Log', 'heart-pulse', '#4338ca', 'Dad had a good day.',
    'Notes when caring for a parent or relative: how they were, meals, meds and anything to tell the family or doctor.',
    'caregiver log elderly parent care notes family updates health aging',
    records({ key: 'caregiver', title: 'Caregiver Log', fields: [['d', 'Date', 'date'], ['n', 'How they were'], ['w', 'Who visited'], ['note', 'To tell the family or doctor']], sort: { k: 'd', desc: true }, count: '# visits logged', empty: 'Log a visit.',
      seed: [{ d: D(-1), n: 'Good day, ate well', w: 'Sam', note: '' }, { d: D(-3), n: 'Tired, knee sore', w: 'Jo', note: 'Mention knee at next appointment' }] }));

  A('kidspacking', 'people', 'Kids’ Packing List', 'package', '#2f6fe4', 'Their own list, their own bag.',
    'A packing list for kids to do themselves before a trip.',
    'kids packing list travel trip children checklist suitcase',
    checklist({ key: 'kidspacking', title: 'Kids’ Packing List', sub: 'Pack it yourself, then show a grown-up.', sections: [
      ['Clothes', ['T-shirts', 'Trousers or shorts', 'Pajamas', 'Underwear', 'Socks', 'Jumper', 'Swimsuit']],
      ['Wash bag', ['Toothbrush', 'Hairbrush']],
      ['Fun', ['Favourite toy', 'Books', 'Headphones', 'Something to draw with']]] }));

  A('whoseturn', 'people', 'Whose Turn?', 'repeat', '#ea7a24', 'It’s Leo’s turn to pick the movie.',
    'Settle arguments: keeps track of whose turn it is for the front seat, the movie or the dishes.',
    'whose turn kids fair taking turns front seat pick movie dishes rotation',
    {
      css: `.tn{display:flex;align-items:center;gap:12px;padding:14px 16px;margin-top:10px}.tn .t{flex:1}.tn b{display:block;font:600 22px var(--serif)}.tn small{color:var(--mute)}`,
      body: `<h1>Whose Turn?</h1><div class="mute" id="k"></div><div id="list"></div><form class="add" id="f"><input id="n" placeholder="Add a turn, e.g. Front seat"><button class="primary">Add</button></form><form class="add" id="p"><input id="pp" placeholder="Names, comma separated"><button>Save</button></form>`,
      js: `let s = load('whoseturn', { people: ['Ava', 'Leo'], turns: [{ n: 'Front seat', i: 0 }, { n: 'Pick the movie', i: 1 }, { n: 'Feed the cat', i: 0 }] });
function render() { const P = s.people; $('k').textContent = 'Taking turns: ' + P.join(', '); $('pp').value = P.join(', ');
  $('list').innerHTML = s.turns.map((t, j) => '<div class="card tn"><div class="t"><small>' + esc(t.n) + '</small><b>' + esc(P[t.i % P.length] || '–') + '</b></div><button class="primary" data-d="' + j + '">Done, next</button><button class="x" data-x="' + j + '" aria-label="Remove">✕</button></div>').join(''); }
$('list').onclick = (e) => { const d = e.target.dataset; if (d.d) s.turns[d.d].i = (s.turns[d.d].i + 1) % Math.max(1, s.people.length); if (d.x) s.turns.splice(d.x, 1); keep('whoseturn', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.turns.push({ n, i: 0 }); $('n').value = ''; keep('whoseturn', s); render(); };
$('p').onsubmit = (e) => { e.preventDefault(); const p = $('pp').value.split(',').map((x) => x.trim()).filter(Boolean); if (!p.length) return; s.people = p; keep('whoseturn', s); render(); };
render();`,
    });

  A('handmedowns', 'people', 'Hand-Me-Downs', 'shirt', '#0f8a7e', 'Size 6 boxes in the attic.',
    'Outgrown clothes you’re saving for a younger child or to pass on: what size, where it’s stored, who it’s for.',
    'hand me downs outgrown kids clothes sizes storage boxes siblings pass on',
    records({ key: 'handmedowns', title: 'Hand-Me-Downs', fields: [['n', 'What, e.g. Winter coats'], ['s', 'Size'], ['w', 'Where it’s stored'], ['f', 'For']], group: 's', count: '# boxes and bags', empty: 'Add some clothes.',
      seed: [{ n: 'Winter coats and boots', s: '5-6', w: 'Attic, blue bin', f: 'Leo' }, { n: 'Summer clothes', s: '5-6', w: 'Attic, blue bin', f: 'Leo' }, { n: 'Baby clothes', s: '0-12 months', w: 'Garage', f: 'Cousin Maya' }] }));

  A('babyshower', 'people', 'Baby Shower Gifts', 'gift', '#c2417a', 'Who gave the stroller.',
    'Keep track of baby shower or wedding gifts as they’re opened, and tick off thank-you cards.',
    'baby shower gifts list who gave what thank you cards wedding presents opened',
    records({ key: 'babyshower', title: 'Baby Shower Gifts', fields: [['n', 'Gift'], ['w', 'From']], toggle: { k: 'ty', on: 'Thanked', note: 'Thank-you sent' }, count: '# gifts, % thanked', empty: 'Add a gift as it’s opened.',
      seed: [{ n: 'Stroller', w: 'Grandma and Grandpa' }, { n: 'Onesies', w: 'Aunt Jo' }, { n: 'Books', w: 'Priya', ty: 1 }] }));

  A('carseat', 'people', 'Car Seat Guide', 'car', '#d93f4c', 'Rear-facing as long as you can.',
    'The usual stages for child car seats, following American Academy of Pediatrics guidance. Always go by your seat’s limits.',
    'car seat guide stages rear facing forward booster seat belt kids safety age',
    ref({ title: 'Car Seat Guide', sub: 'Move up only when they outgrow the seat’s limits.', note: 'Based on AAP guidance. Check your seat’s manual and your state’s law.', sections: [
      ['Stages', [['Rear-facing seat', 'From birth, as long as possible, until they reach the seat’s height or weight limit'], ['Forward-facing with harness', 'After outgrowing rear-facing, until the harness limits'], ['Booster seat', 'Until the seat belt fits, usually at about 4 ft 9 in, ages 8–12'], ['Seat belt', 'Lap belt on the thighs, shoulder belt across the chest']]],
      ['Always', [['Back seat', 'Under 13 rides in the back'], ['Fit', 'Harness snug: you can’t pinch extra strap'], ['Chest clip', 'At armpit level'], ['Check', 'Many fire stations offer free seat checks']]]] }));

  A('pottytraining', 'people', 'Potty Training', 'star', '#ca8a04', '5 dry tries today!',
    'Log potty tries and successes through the day, with a star for each one that works.',
    'potty training toddler toilet chart stars log accidents success',
    records({ key: 'pottytraining', title: 'Potty Training', fields: [['t', 'Time', 'time'], ['d', 'Date', 'date'], ['note', 'Note']], sort: { k: 'd', desc: true }, toggle: { k: 'yes', on: 'Success', note: 'Success!' }, count: '# tries, % successes', empty: 'Log a try.',
      seed: [{ t: '07:30', d: D(0), note: 'After waking', yes: 1 }, { t: '10:00', d: D(0), note: '', yes: 1 }, { t: '13:15', d: D(0), note: 'Accident before', yes: 0 }] }));

  A('movienight', 'people', 'Family Movie Night', 'film', '#4338ca', 'Something everyone will watch.',
    'Your family’s list of movies to watch together. Tap for tonight’s pick.',
    'family movie night picker kids films watch together random pick',
    picker({ key: 'movienight', title: 'Family Movie Night', sub: 'Your list of family movies.', button: 'Pick tonight’s movie', placeholder: 'Add a movie', items: ['Paddington 2', 'The Incredibles', 'Toy Story', 'My Neighbour Totoro', 'Finding Nemo', 'Coco', 'The Princess Bride', 'Moana'] }));

  return list;
});

/* ---------- Kids and school ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);

  A('babyteeth', 'people', 'Baby Teeth', 'smile', '#c2417a', 'Bottom front teeth first, around 6 months.',
    'When baby teeth usually come in, and when they fall out.',
    'baby teeth chart teething when come in fall out age order',
    ref({ title: 'Baby Teeth', sub: 'Comes in · falls out. Every child is different.', sections: [
      ['Teeth', [['Bottom front', '6–10 months · 6–7 years'], ['Top front', '8–12 months · 6–7 years'], ['Side front', '9–16 months · 7–8 years'], ['First molars', '13–19 months · 9–11 years'], ['Canines', '16–23 months · 9–12 years'], ['Second molars', '23–33 months · 10–12 years']]]] }));

  A('kidsizes', 'people', 'Kids’ Sizes', 'shirt', '#6550e8', 'Maya: shoe 13, shirt 6.',
    'Each child’s current clothes and shoe sizes, for shopping and for grandparents.',
    'kids sizes clothes shoe size children shopping current grandparents',
    records({ key: 'kidsizes', title: 'Kids’ Sizes', fields: [['n', 'What, e.g. Shoes'], ['k', 'Child'], ['s', 'Size']], group: 'k', count: '# sizes', empty: 'Add a size.',
      seed: [{ n: 'Shoes', k: 'Maya', s: '13' }, { n: 'Tops', k: 'Maya', s: '6' }, { n: 'Shoes', k: 'Leo', s: '9 toddler' }, { n: 'Tops', k: 'Leo', s: '3T' }] }));

  A('classparents', 'people', 'Class Parents', 'users', '#0e7490', 'Ava’s mum: Jen, 555-0181.',
    'Names and numbers of your kids’ friends’ parents, for playdates and pickups.',
    'class parents contacts kids friends phone numbers school playdates',
    records({ key: 'classparents', title: 'Class Parents', fields: [['n', 'Parent'], ['k', 'Child’s friend'], ['p', 'Phone', 'tel']], sort: { k: 'k' }, count: '# parents', empty: 'Add a parent.',
      seed: [{ n: 'Jen', k: 'Ava', p: '555-0181' }, { n: 'Marcus', k: 'Eli', p: '555-0127' }] }));

  A('pickup', 'people', 'Pickup Schedule', 'car', '#ea7a24', 'Tuesday: Grandma gets them.',
    'Who picks up and drops off on each day of the week.',
    'school pickup drop off schedule who days week carpool grandma',
    records({ key: 'pickup', title: 'Pickup Schedule', fields: [['d', 'Day'], ['dr', 'Drop-off'], ['pu', 'Pickup']], count: '# days', empty: 'Add a day.',
      seed: [{ d: 'Monday', dr: 'Mum', pu: 'Dad' }, { d: 'Tuesday', dr: 'Mum', pu: 'Grandma' }, { d: 'Wednesday', dr: 'Dad', pu: 'Carpool' }, { d: 'Thursday', dr: 'Dad', pu: 'Dad' }, { d: 'Friday', dr: 'Mum', pu: 'After-school club' }] }));

  A('afterschoolsnacks', 'people', 'After-School Snacks', 'apple', '#3f7d3a', 'Apple slices and peanut butter.',
    'Snack ideas for hungry kids after school. Tap for one.',
    'after school snacks kids ideas healthy quick random',
    picker({ key: 'afterschoolsnacks', title: 'After-School Snacks', sub: 'Tap for one.', button: 'Pick a snack', placeholder: 'Add a snack', items: ['Apple and peanut butter', 'Cheese and crackers', 'Yogurt', 'Popcorn', 'Hummus and carrots', 'Banana', 'Toast with honey', 'Trail mix', 'Smoothie', 'Hard-boiled egg'] }));

  A('kidsreading', 'people', 'Kids’ Reading List', 'book-open', '#2f6fe4', '7 of 12 read this summer.',
    'Books for the kids to read, ticked off as they finish.',
    'kids reading list books children summer reading checklist',
    records({ key: 'kidsreading', title: 'Kids’ Reading List', fields: [['n', 'Book'], ['k', 'Who']], group: 'k', toggle: { k: 'done', on: 'Read', note: 'Read' }, count: '# books, % read', empty: 'Add a book.',
      seed: [{ n: 'Charlotte’s Web', k: 'Maya' }, { n: 'The Wild Robot', k: 'Maya' }, { n: 'Frog and Toad', k: 'Leo' }] }));

  A('practice', 'people', 'Practice Schedule', 'trophy', '#d93f4c', 'Soccer, Thursday 5:30.',
    'Practices, lessons and games for each child, with times and places.',
    'kids practice schedule sports lessons times soccer swim dance',
    records({ key: 'practice', title: 'Practice Schedule', fields: [['n', 'Activity'], ['k', 'Who'], ['d', 'Day and time'], ['w', 'Where']], group: 'k', count: '# activities', empty: 'Add an activity.',
      seed: [{ n: 'Soccer', k: 'Maya', d: 'Thu 5:30', w: 'Park field 2' }, { n: 'Piano', k: 'Maya', d: 'Mon 4:00', w: 'Mrs Lee’s' }, { n: 'Swim', k: 'Leo', d: 'Sat 9:00', w: 'Y pool' }] }));

  A('teamsnacks', 'people', 'Team Snack Schedule', 'calendar', '#ca8a04', 'Our turn: Saturday the 14th.',
    'Which family brings snacks to each game, so nobody forgets.',
    'team snack schedule sports parents rota game day treats',
    records({ key: 'teamsnacks', title: 'Team Snack Schedule', fields: [['n', 'Family'], ['d', 'Game date', 'date']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# games', empty: 'Add a game.',
      seed: [{ n: 'Garcias', d: D(2) }, { n: 'Us', d: D(9) }, { n: 'Smiths', d: D(16) }] }));

  A('sportsbag', 'people', 'Sports Bag', 'shopping-bag', '#0f8a7e', 'Shin guards: check.',
    'What goes in the sports bag before practice or a game.',
    'sports bag checklist kids practice game gear water uniform',
    checklist({ key: 'sportsbag', title: 'Sports Bag', sub: 'Before you leave.', sections: [
      ['Gear', ['Uniform', 'Cleats or shoes', 'Shin guards', 'Ball', 'Mouth guard']],
      ['Also', ['Water bottle', 'Snack', 'Sunscreen', 'Hair tie', 'Jacket']]] }));

  A('reportcards', 'people', 'Report Cards', 'graduation-cap', '#4338ca', 'Maths up from B to A−.',
    'Grades each term, so you can see how each subject is going over the year.',
    'report cards grades school terms subjects kids progress',
    records({ key: 'reportcards', title: 'Report Cards', fields: [['n', 'Subject'], ['t', 'Term'], ['g', 'Grade']], group: 't', count: '# grades', empty: 'Add a grade.',
      seed: [{ n: 'Maths', t: 'Fall', g: 'B' }, { n: 'Reading', t: 'Fall', g: 'A' }, { n: 'Maths', t: 'Winter', g: 'A−' }] }));

  A('teachergifts', 'people', 'Teacher Gifts', 'gift', '#c2417a', 'Gift card for Ms Patel.',
    'Gifts for teachers, coaches and bus drivers at the holidays and end of year.',
    'teacher gifts end of year holiday coach bus driver thank you',
    records({ key: 'teachergifts', title: 'Teacher Gifts', fields: [['n', 'Who'], ['g', 'Gift'], ['a', 'Cost', 'money']], right: 'a', toggle: { k: 'done', on: 'Given', note: 'Given' }, total: { k: 'a', label: '# gifts, $ in all' }, empty: 'Add a gift.',
      seed: [{ n: 'Ms Patel', g: 'Coffee gift card', a: 25 }, { n: 'Coach Dan', g: 'Card from the team', a: 10 }] }));

  A('permissionslips', 'people', 'Forms and Slips', 'file-text', '#d93f4c', 'Field trip form due Friday.',
    'Permission slips, forms and money to send to school, with due dates.',
    'permission slips school forms due field trip sign return',
    records({ key: 'permissionslips', title: 'Forms and Slips', fields: [['n', 'Form'], ['d', 'Due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Sent', note: 'Sent' }, count: '# forms', empty: 'Add a form.',
      seed: [{ n: 'Zoo field trip + $12', d: D(3) }, { n: 'Picture day order', d: D(8) }] }));

  A('firstwords', 'people', 'First Words', 'message-circle', '#ea7a24', '“Dog” at 11 months.',
    'Your baby’s first words, and when they said them.',
    'first words baby talking vocabulary new words log toddler',
    records({ key: 'firstwords', title: 'First Words', fields: [['n', 'Word'], ['d', 'Date', 'date'], ['note', 'How they said it']], sort: { k: 'd' }, count: '# words', empty: 'Add a word.',
      seed: [{ n: 'Dog', d: D(-60), note: '“Gog”' }, { n: 'More', d: D(-40), note: '' }, { n: 'Uh-oh', d: D(-12), note: '' }] }));

  A('bottleamounts', 'people', 'Bottle Amounts', 'baby', '#0e7490', '2 months: about 4 oz a feed.',
    'Rough formula or breast milk amounts by age. Follow your baby’s cues and your doctor.',
    'bottle amounts formula ounces by age feeding baby how much milk',
    ref({ title: 'Bottle Amounts', sub: 'Typical per feed. Babies vary.', note: 'Ask your paediatrician about your baby.', sections: [
      ['Age', [['First week', '1–2 oz · every 2–3 hours'], ['2 weeks–1 month', '2–4 oz'], ['2 months', '4–5 oz · every 3–4 hours'], ['4 months', '4–6 oz'], ['6 months', '6–8 oz · plus solids']]]] }));

  A('diapersizes', 'people', 'Diaper Sizes', 'baby', '#c2417a', 'Size 3: 16 to 28 lb.',
    'Diaper sizes by baby weight. Size up when they leak or leave marks.',
    'diaper sizes weight chart newborn size 1 2 3 4 5 6 when to size up',
    ref({ title: 'Diaper Sizes', sub: 'By weight. Brands differ a little.', sections: [
      ['Sizes', [['Newborn', 'Up to 10 lb'], ['Size 1', '8–14 lb'], ['Size 2', '12–18 lb'], ['Size 3', '16–28 lb'], ['Size 4', '22–37 lb'], ['Size 5', '27+ lb'], ['Size 6', '35+ lb']]]] }));

  A('teendriving', 'people', 'Teen Driving Rules', 'car', '#23201b', 'No phone, no friends for 6 months.',
    'House rules for a new teen driver, to agree on together.',
    'teen driving rules agreement contract new driver phone passengers curfew',
    checklist({ key: 'teendriving', title: 'Teen Driving Rules', sub: 'Agree on them together.', sections: [
      ['Rules', ['Phone away while driving', 'Seat belts for everyone', 'No passengers for the first months', 'Home by curfew', 'Text when you arrive', 'Never ride with an impaired driver', 'Call for a ride, no questions asked']]] }));

  A('collegeapps', 'people', 'College Applications', 'graduation-cap', '#6550e8', '3 of 8 sent.',
    'Each college application, its deadline and whether it’s in.',
    'college applications deadlines tracker early decision sent essays',
    records({ key: 'collegeapps', title: 'College Applications', fields: [['n', 'College'], ['d', 'Deadline', 'date'], ['t', 'Type, e.g. Early action']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Sent', note: 'Sent' }, count: '# colleges, % sent', empty: 'Add a college.',
      seed: [{ n: 'State University', d: D(10), t: 'Early action' }, { n: 'City College', d: D(40), t: 'Regular' }] }));

  A('collegevisits', 'people', 'College Visits', 'map-pin', '#2f6fe4', 'Loved the campus, dorms so-so.',
    'Colleges you visited, with ratings and what stood out.',
    'college visits campus tours rating notes compare',
    records({ key: 'collegevisits', title: 'College Visits', fields: [['n', 'College'], ['r', 'Stars (1-5)', 'stars'], ['note', 'What stood out']], sort: { k: 'r', desc: true }, right: 'r', count: '# visits', empty: 'Add a visit.',
      seed: [{ n: 'State University', r: 4, note: 'Great campus, big classes' }, { n: 'Hill College', r: 5, note: 'Small, friendly' }] }));

  A('scholarships', 'people', 'Scholarships', 'medal', '#ca8a04', '$2,500 essay due Mar 1.',
    'Scholarships to apply for, the amount and the deadline.',
    'scholarships apply deadlines amounts college money essays',
    records({ key: 'scholarships', title: 'Scholarships', fields: [['n', 'Scholarship'], ['d', 'Deadline', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd' }, dueIn: 'd', right: 'a', toggle: { k: 'done', on: 'Applied', note: 'Applied' }, count: '# scholarships, % applied', empty: 'Add a scholarship.',
      seed: [{ n: 'Community essay award', d: D(70), a: 2500 }, { n: 'Rotary scholarship', d: D(95), a: 1000 }] }));

  A('gradparty', 'people', 'Graduation Party', 'party-popper', '#d93f4c', 'Photo board done.',
    'A checklist for throwing a graduation party.',
    'graduation party checklist plan open house food photos invitations',
    checklist({ key: 'gradparty', title: 'Graduation Party', sub: 'Start 6 weeks out.', sections: [
      ['Plan', ['Pick a date', 'Send invitations', 'Order cake', 'Plan food']],
      ['Make', ['Photo board', 'Decorations in school colours', 'Card box']],
      ['Day of', ['Set up tables and chairs', 'Ice and drinks', 'Trash bags']]] }));

  A('summerschedule', 'people', 'Summer Schedule', 'sun', '#ea7a24', 'Week 3: swim camp.',
    'Camps, trips and childcare for each week of the summer, so there are no gaps.',
    'summer schedule kids camps weeks childcare plan holidays',
    records({ key: 'summerschedule', title: 'Summer Schedule', fields: [['n', 'Plan'], ['d', 'Week of', 'date'], ['a', 'Cost', 'money']], sort: { k: 'd' }, right: 'a', total: { k: 'a', label: '# weeks planned, $ in all' }, empty: 'Add a week.',
      seed: [{ n: 'Swim camp', d: D(180), a: 250 }, { n: 'Grandparents', d: D(187), a: 0 }, { n: 'Art camp', d: D(194), a: 300 }] }));

  A('parentingschedule', 'people', 'Parenting Schedule', 'calendar', '#4338ca', 'With Dad from Friday.',
    'Which parent the kids are with, and handover days, for shared custody.',
    'parenting schedule custody co-parenting handover days kids weeks',
    records({ key: 'parentingschedule', title: 'Parenting Schedule', fields: [['n', 'With'], ['d', 'From', 'date'], ['note', 'Handover notes']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# handovers', empty: 'Add a handover.',
      seed: [{ n: 'Dad', d: D(2), note: 'Pick up from school' }, { n: 'Mum', d: D(9), note: 'Sunday 5 pm' }] }));

  A('afterschoolqs', 'people', 'After-School Questions', 'message-circle', '#0f8a7e', 'Better than “How was school?”',
    'Questions that get kids talking about their day.',
    'after school questions kids talk about day conversation how was school',
    ref({ title: 'After-School Questions', sub: 'Ask one or two.', sections: [
      ['Questions', [['Best', 'What was the best part of today?'], ['Laugh', 'What made you laugh?'], ['Help', 'Who did you help today?'], ['Hard', 'What was hard?'], ['Lunch', 'Who did you sit with at lunch?'], ['Learn', 'Tell me one thing you learned.'], ['Change', 'If you were the teacher, what would you change?']]]] }));

  A('newfoods', 'people', 'New Foods Tried', 'utensils', '#3f7d3a', 'Tried broccoli. Verdict: maybe.',
    'For picky eaters: new foods they’ve tried and what they thought.',
    'new foods tried picky eater kids tasting liked disliked',
    records({ key: 'newfoods', title: 'New Foods Tried', fields: [['n', 'Food'], ['r', 'Liked it? (1-5)', 'stars'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, right: 'r', count: '# foods tried', empty: 'Add a food.',
      seed: [{ n: 'Broccoli', r: 3, d: D(-2) }, { n: 'Mango', r: 5, d: D(-9) }, { n: 'Salmon', r: 2, d: D(-16) }] }));

  A('daycarebag', 'people', 'Daycare Bag', 'shopping-bag', '#c2417a', 'Spare clothes: check.',
    'What goes in the daycare bag each day.',
    'daycare bag checklist nursery preschool spare clothes diapers bottles',
    checklist({ key: 'daycarebag', title: 'Daycare Bag', sub: 'Pack the night before.', sections: [
      ['Every day', ['Bottles or lunch', 'Water cup', 'Diapers and wipes', 'Spare clothes', 'Comfort toy']],
      ['Check', ['Sun hat or warm hat', 'Labelled everything', 'Notes for the teacher']]] }));

  A('nannyhours', 'people', 'Nanny Hours', 'clock', '#7c5a3a', '38 hours this week.',
    'Hours worked by the nanny or sitter, with the total for payday.',
    'nanny hours log sitter timesheet weekly pay childcare',
    records({ key: 'nannyhours', title: 'Nanny Hours', fields: [['d', 'Date', 'date'], ['h', 'Hours', 'number', ' h'], ['note', 'Notes']], sort: { k: 'd', desc: true }, right: 'h', total: { k: 'h', label: '# days, $ hours' }, empty: 'Log a day.',
      seed: [{ d: D(-1), h: 8, note: '' }, { d: D(-2), h: 7.5, note: 'Left early' }] }));

  A('birthplan', 'people', 'Birth Plan', 'heart', '#c2417a', 'Dim lights, music, skin-to-skin.',
    'Your wishes for labour and birth, to talk over with your care team.',
    'birth plan labour delivery wishes pain relief hospital preferences pregnancy',
    checklist({ key: 'birthplan', title: 'Birth Plan', sub: 'Tick your wishes. Plans can change, and that’s OK.', sections: [
      ['Labour', ['Dim lights', 'My own music', 'Free to move around', 'Talk about pain relief options first']],
      ['After birth', ['Skin-to-skin right away', 'Delayed cord clamping', 'Partner cuts the cord', 'Breastfeeding help']],
      ['People', ['Partner present', 'Photos allowed']]] }));

  A('whototell', 'people', 'Who to Tell', 'phone', '#2f6fe4', 'Grandparents called, 6 to go.',
    'People to tell big news to, in order, ticked off as you go.',
    'who to tell big news announcement baby engagement call list',
    records({ key: 'whototell', title: 'Who to Tell', fields: [['n', 'Who'], ['h', 'How, e.g. Call']], toggle: { k: 'done', on: 'Told', note: 'Told' }, count: '# people, % told', empty: 'Add a person.',
      seed: [{ n: 'Parents', h: 'Visit' }, { n: 'Siblings', h: 'Call' }, { n: 'Best friends', h: 'Call' }, { n: 'Work', h: 'Email' }] }));

  A('leaveplan', 'people', 'Parental Leave Plan', 'briefcase', '#0e7490', 'Handover notes done.',
    'What to sort out before and during parental leave.',
    'parental leave maternity paternity plan work handover pay checklist',
    checklist({ key: 'leaveplan', title: 'Parental Leave Plan', sub: 'Start a few months before.', sections: [
      ['Work', ['Tell your manager', 'Leave dates agreed', 'Handover notes', 'Out-of-office set']],
      ['Money', ['Leave pay understood', 'Insurance: add the baby within 30 days', 'Budget for lower pay']],
      ['Back to work', ['Childcare booked', 'Return date confirmed']]] }));

  A('giftsbyage', 'people', 'Gift Ideas by Age', 'gift', '#d93f4c', 'Age 7: a LEGO set or art kit.',
    'Gift ideas for kids at each age, for birthdays and holidays.',
    'gift ideas by age kids children birthday toys present what to buy',
    ref({ title: 'Gift Ideas by Age', sub: 'Safe bets.', sections: [
      ['Little ones', [['1 year', 'Stacking cups, board books, push toy'], ['2–3', 'Blocks, play kitchen, ride-on'], ['4–5', 'Craft kit, puzzles, dress-up']]],
      ['School age', [['6–8', 'Building sets, art supplies, scooter'], ['9–11', 'Science kit, books, board game'], ['12–14', 'Headphones, gift card, sports gear'], ['15+', 'Experiences, gift card, something for their hobby']]]] }));

  A('toyrotation', 'people', 'Toy Rotation', 'package', '#ca8a04', 'Swap in bin 2 on Sunday.',
    'Which toys are in which bin, so you can rotate them and old toys feel new.',
    'toy rotation bins storage kids toys swap weekly declutter',
    records({ key: 'toyrotation', title: 'Toy Rotation', fields: [['n', 'Toy'], ['b', 'Bin']], group: 'b', sort: { k: 'b' }, count: '# toys', empty: 'Add a toy.',
      seed: [{ n: 'Train set', b: 'Bin 1' }, { n: 'Play dough', b: 'Bin 1' }, { n: 'Dinosaurs', b: 'Bin 2' }, { n: 'Puzzles', b: 'Bin 2' }] }));

  A('sleepneeds', 'people', 'Sleep Needs by Age', 'moon', '#4338ca', 'Age 8: 9 to 12 hours.',
    'How much sleep children and adults need at each age.',
    'sleep needs by age hours kids children teens adults bedtime how much',
    ref({ title: 'Sleep Needs by Age', sub: 'Hours in 24, including naps.', sections: [
      ['Ages', [['Babies 4–12 months', '12–16 hours'], ['1–2 years', '11–14 hours'], ['3–5 years', '10–13 hours'], ['6–12 years', '9–12 hours'], ['13–18 years', '8–10 hours'], ['Adults', '7–9 hours']]]] }));

  A('kidbikesizes', 'people', 'Kids’ Bike Sizes', 'bike', '#0f8a7e', '20-inch wheels for ages 6 to 9.',
    'Which bike wheel size fits a child, by age and height.',
    'kids bike sizes wheel size age height children bicycle 16 20 24 inch',
    ref({ title: 'Kids’ Bike Sizes', sub: 'Wheel size · age · height.', note: 'They should touch the ground with their toes.', sections: [
      ['Sizes', [['12 in', '2–4 yrs · 33–39 in'], ['16 in', '4–6 yrs · 39–47 in'], ['20 in', '6–9 yrs · 45–53 in'], ['24 in', '9–12 yrs · 51–59 in'], ['26 in', '12+ yrs · 57 in and up']]]] }));

  A('lunchnotes', 'people', 'Lunchbox Notes', 'heart', '#c2417a', '“You’ve got this!”',
    'Short notes to tuck into a lunchbox. Tap for one.',
    'lunchbox notes kids school love notes encouraging messages',
    picker({ key: 'lunchnotes', title: 'Lunchbox Notes', sub: 'Tap for a note to write.', button: 'Give me a note', placeholder: 'Add a note', items: ['You’ve got this!', 'Proud of you', 'Have the best day', 'Can’t wait to hear about your day', 'You are kind and brave', 'Try something new today', 'Love you to the moon', 'Smile, someone loves you', 'You make me laugh', 'High five!'] }));

  A('babycare', 'people', 'Baby Care Basics', 'baby', '#2f6fe4', 'Bath water: warm, not hot.',
    'Handy numbers for new parents: bath water, room temperature and safe sleep.',
    'baby care basics bath temperature room temperature safe sleep newborn tips',
    ref({ title: 'Baby Care Basics', sub: 'Ask your doctor about your baby.', sections: [
      ['Numbers', [['Bath water', 'About 100°F / 38°C'], ['Room', '68–72°F / 20–22°C'], ['Fever (under 3 months)', '100.4°F / 38°C or more: call the doctor']]],
      ['Safe sleep', [['On their back', 'Every sleep'], ['Bare crib', 'No pillows, bumpers or blankets'], ['Own space', 'Same room is good, not the same bed']]]] }));

  return list;
});

/* ---------- Gatherings, family, pets ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);

  A('reunion', 'people', 'Family Reunion', 'users', '#3f7d3a', 'Venue booked, 42 coming.',
    'A checklist for planning a family reunion.',
    'family reunion planning checklist venue invitations food activities',
    checklist({ key: 'reunion', title: 'Family Reunion', sub: 'Start 6 months out.', sections: [
      ['Early', ['Pick a date', 'Book a place', 'Make a contact list', 'Send save-the-dates']],
      ['Closer', ['Plan meals or potluck', 'Games for kids', 'Name tags', 'Family photo time']],
      ['Keepsakes', ['Shared photo album', 'Family tree to fill in', 'Group photo']]] }));

  A('mealtrain', 'people', 'Meal Train', 'utensils', '#ea7a24', 'Lasagna on Tuesday from the Lees.',
    'Organise meals for a friend with a new baby, an illness or a loss: who brings what, on which day.',
    'meal train schedule new baby sick friend bring dinner sign up',
    records({ key: 'mealtrain', title: 'Meal Train', fields: [['n', 'Who'], ['d', 'Date', 'date'], ['m', 'Meal']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# meals', empty: 'Add a meal.',
      seed: [{ n: 'The Lees', d: D(1), m: 'Lasagna' }, { n: 'Priya', d: D(3), m: 'Soup and bread' }, { n: 'Us', d: D(5), m: 'Tacos' }] }));

  A('afterdeath', 'people', 'When Someone Dies', 'heart', '#23201b', 'One step at a time.',
    'The practical steps after a loved one dies, in rough order. Take your time, and ask for help.',
    'when someone dies checklist death funeral steps estate notify practical',
    checklist({ key: 'afterdeath', title: 'When Someone Dies', sub: 'Go gently. Others can help with much of this.', sections: [
      ['First days', ['Tell close family and friends', 'Contact a funeral home', 'Find the will', 'Order death certificates (several copies)']],
      ['First weeks', ['Plan the service', 'Write an obituary', 'Tell their employer', 'Tell Social Security', 'Secure the home and car']],
      ['Later', ['Contact banks and insurers', 'Cancel subscriptions and phone', 'Close social media', 'Executor handles the estate']]] }));

  A('visitschedule', 'people', 'Visit Schedule', 'calendar', '#c2417a', 'Grandma: Tue, Thu and Sun.',
    'Who is visiting a relative in care or hospital, and when, so they always have company.',
    'visit schedule relative care home hospital family rota visiting',
    records({ key: 'visitschedule', title: 'Visit Schedule', fields: [['n', 'Who'], ['d', 'Date', 'date'], ['note', 'Bring or ask about']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# visits', empty: 'Add a visit.',
      seed: [{ n: 'Me', d: D(1), note: 'Bring photos' }, { n: 'Aunt Rose', d: D(3), note: '' }, { n: 'Sam', d: D(6), note: 'Ask about meds' }] }));

  A('agingparent', 'people', 'Aging Parent Checklist', 'heart-pulse', '#0e7490', 'Grab bars in the bathroom.',
    'Things to sort out as parents get older: safety at home, papers and support.',
    'aging parent checklist elderly safety home care papers support',
    checklist({ key: 'agingparent', title: 'Aging Parent Checklist', sub: 'Talk it over with them.', sections: [
      ['Home safety', ['Grab bars in the bathroom', 'Night lights', 'No loose rugs', 'Medical alert button']],
      ['Papers', ['Power of attorney', 'Healthcare proxy', 'List of doctors and medicines', 'Where the will is']],
      ['Support', ['Who checks in, and how often', 'Help with driving', 'Meal help']]] }));

  A('anniversarygifts', 'people', 'Anniversary Gifts by Year', 'gift', '#d93f4c', '10th: tin.',
    'The traditional anniversary gift for each year.',
    'anniversary gifts by year traditional paper cotton leather tin silver gold',
    ref({ title: 'Anniversary Gifts by Year', sub: 'Traditional.', sections: [
      ['Years', [['1st', 'Paper'], ['2nd', 'Cotton'], ['3rd', 'Leather'], ['4th', 'Fruit or flowers'], ['5th', 'Wood'], ['6th', 'Iron'], ['7th', 'Wool or copper'], ['8th', 'Bronze'], ['9th', 'Pottery'], ['10th', 'Tin'], ['15th', 'Crystal'], ['20th', 'China'], ['25th', 'Silver'], ['30th', 'Pearl'], ['40th', 'Ruby'], ['50th', 'Gold'], ['60th', 'Diamond']]]] }));

  A('weddingvendors', 'people', 'Wedding Vendors', 'phone', '#c2417a', 'Florist deposit paid.',
    'Every wedding vendor with their contact, price and deposit status.',
    'wedding vendors contacts florist photographer caterer dj deposit',
    records({ key: 'weddingvendors', title: 'Wedding Vendors', fields: [['n', 'Vendor'], ['p', 'Phone', 'tel'], ['a', 'Price', 'money']], right: 'a', toggle: { k: 'paid', on: 'Deposit paid', note: 'Deposit paid' }, count: '# vendors', empty: 'Add a vendor.',
      seed: [{ n: 'Photographer', p: '555-0110', a: 2800 }, { n: 'Florist', p: '555-0134', a: 1200 }, { n: 'DJ', p: '555-0177', a: 900 }] }));

  A('weddingtimeline', 'people', 'Wedding Day Timeline', 'clock', '#6550e8', 'Ceremony at 4, first dance 6:30.',
    'The wedding day hour by hour, to share with the wedding party.',
    'wedding day timeline schedule ceremony reception order of events',
    records({ key: 'weddingtimeline', title: 'Wedding Day Timeline', fields: [['t', 'Time', 'time'], ['n', 'What']], sort: { k: 't' }, count: '# moments', empty: 'Add a moment.',
      seed: [{ t: '13:00', n: 'Hair and makeup done' }, { t: '15:00', n: 'Photos' }, { t: '16:00', n: 'Ceremony' }, { t: '17:00', n: 'Cocktail hour' }, { t: '18:30', n: 'First dance' }] }));

  A('showergames', 'people', 'Shower Games', 'party-popper', '#ea7a24', 'Guess the bump size.',
    'Easy games for baby and wedding showers.',
    'shower games baby shower bridal shower party games ideas',
    ref({ title: 'Shower Games', sub: 'Pick two or three.', sections: [
      ['Baby shower', [['Guess the bump', 'Cut string to guess around the belly'], ['Baby photos', 'Match guests to baby pictures'], ['Advice cards', 'Tips for the new parents'], ['Name that tune', 'Lullabies, hummed']]],
      ['Bridal shower', [['How well do you know the bride?', 'Quiz'], ['Toilet paper dress', 'Teams make a dress'], ['Date night jar', 'Each guest writes an idea']]]] }));

  A('kidspartygames', 'people', 'Kids’ Party Games', 'party-popper', '#c2417a', 'Musical statues, then the piñata.',
    'Classic party games for kids, with what you need.',
    'kids party games birthday musical chairs pass the parcel ideas',
    ref({ title: 'Kids’ Party Games', sub: 'Game · what you need.', sections: [
      ['Games', [['Musical statues', 'Music'], ['Pass the parcel', 'Prize wrapped in many layers'], ['Treasure hunt', 'Clues and a prize'], ['Freeze tag', 'Space to run'], ['Egg and spoon race', 'Spoons, eggs or potatoes'], ['Pin the tail', 'Poster and blindfold'], ['Limbo', 'A broom and music']]]] }));

  A('bookclub', 'people', 'Book Club', 'book-open', '#7c5a3a', 'Next: at Ana’s, on the 14th.',
    'Your book club’s books, dates and hosts.',
    'book club books schedule host meeting dates reading group',
    records({ key: 'bookclub', title: 'Book Club', fields: [['n', 'Book'], ['d', 'Meeting', 'date'], ['h', 'Host']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# books', empty: 'Add a book.',
      seed: [{ n: 'Lessons in Chemistry', d: D(14), h: 'Ana' }, { n: 'The Midnight Library', d: D(-16), h: 'Kim' }] }));

  A('bookclubqs', 'people', 'Book Club Questions', 'message-circle', '#4338ca', 'Who changed the most?',
    'Questions that work for almost any book.',
    'book club questions discussion any book reading group talk',
    ref({ title: 'Book Club Questions', sub: 'Work for most books.', sections: [
      ['Questions', [['First', 'Did you like it? Why or why not?'], ['Character', 'Who would you want to meet?'], ['Change', 'Who changed the most?'], ['Moment', 'Which scene stuck with you?'], ['Title', 'Why this title?'], ['Ending', 'How would you change the ending?'], ['Film', 'Who would you cast?']]]] }));

  A('supperclub', 'people', 'Supper Club', 'utensils', '#b45309', 'Our turn in March.',
    'A rotating dinner with friends: whose turn to host, and the theme.',
    'supper club dinner club rotating host friends theme schedule',
    records({ key: 'supperclub', title: 'Supper Club', fields: [['n', 'Host'], ['d', 'Date', 'date'], ['t', 'Theme']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# dinners', empty: 'Add a dinner.',
      seed: [{ n: 'The Parks', d: D(20), t: 'Korean BBQ' }, { n: 'Us', d: D(80), t: 'Italian' }] }));

  A('peoplenotes', 'people', 'People Notes', 'notebook', '#0f8a7e', 'Dan’s wife is Mia, kids Jo and Ben.',
    'Little things to remember about people: partners’ and kids’ names, pets, what they’re up to.',
    'people notes remember names partners kids pets coworkers friends details',
    records({ key: 'peoplenotes', title: 'People Notes', fields: [['n', 'Person'], ['note', 'Remember']], sort: { k: 'n' }, count: '# people', empty: 'Add a person.',
      seed: [{ n: 'Dan (work)', note: 'Wife Mia, kids Jo and Ben, runs marathons' }, { n: 'Mrs Ortiz (next door)', note: 'Dog called Biscuit' }] }));

  A('kindness', 'people', 'Kindness Ideas', 'heart', '#d93f4c', 'Text someone a memory.',
    'Small kind things to do for others. Tap for one.',
    'kindness ideas random acts of kindness good deeds small kind things',
    picker({ key: 'kindness', title: 'Kindness Ideas', sub: 'Tap for one.', button: 'Give me an idea', placeholder: 'Add an idea', items: ['Text someone a happy memory', 'Leave a nice review', 'Bake for a neighbour', 'Write a thank-you note', 'Pay for the coffee behind you', 'Call a grandparent', 'Donate old coats', 'Compliment a stranger', 'Help someone carry groceries', 'Bring in a neighbour’s bins'] }));

  A('dogfoods', 'people', 'Foods Dogs Can’t Eat', 'dog', '#d93f4c', 'Grapes are toxic to dogs.',
    'Common foods that are dangerous for dogs, and ones that are fine.',
    'foods dogs cant eat toxic grapes chocolate xylitol onions safe dog food',
    ref({ title: 'Foods Dogs Can’t Eat', sub: 'If your dog eats one, call your vet.', note: 'ASPCA Poison Control (US): 888-426-4435.', sections: [
      ['Dangerous', [['Chocolate', 'Especially dark'], ['Grapes and raisins', 'Kidney damage'], ['Xylitol', 'In sugar-free gum, some peanut butter'], ['Onions and garlic', 'Any form'], ['Macadamia nuts', ''], ['Alcohol and caffeine', ''], ['Cooked bones', 'Splinter']]],
      ['Usually fine', [['Carrots', ''], ['Plain cooked chicken', ''], ['Apples (no seeds)', ''], ['Plain peanut butter', 'Check it has no xylitol'], ['Pumpkin', 'Plain']]]] }));

  A('catplants', 'people', 'Plants and Cats', 'cat', '#3f7d3a', 'Lilies are deadly to cats.',
    'Houseplants and flowers that are toxic to cats, and safe ones.',
    'toxic plants cats lilies safe houseplants pet friendly poisonous',
    ref({ title: 'Plants and Cats', sub: 'If your cat chews one, call your vet.', sections: [
      ['Toxic', [['Lilies', 'Very dangerous, even the pollen'], ['Pothos', ''], ['Peace lily', ''], ['Aloe', ''], ['Sago palm', 'Very dangerous'], ['Tulips and daffodils', '']]],
      ['Safe', [['Spider plant', ''], ['Boston fern', ''], ['Calathea', ''], ['Cat grass', ''], ['Orchids', ''], ['Parlor palm', '']]]] }));

  A('fleaheartworm', 'people', 'Flea and Heartworm', 'paw-print', '#ea7a24', 'Heartworm pill due in 4 days.',
    'Monthly flea, tick and heartworm doses for each pet, with the next due date.',
    'flea tick heartworm monthly dose pet medicine reminder dog cat',
    records({ key: 'fleaheartworm', title: 'Flea and Heartworm', fields: [['n', 'Medicine'], ['p', 'Pet'], ['d', 'Next dose', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Given', note: 'Given' }, count: '# doses', empty: 'Add a medicine.',
      seed: [{ n: 'Heartworm chew', p: 'Biscuit', d: D(4) }, { n: 'Flea drops', p: 'Biscuit', d: D(11) }, { n: 'Flea drops', p: 'Luna', d: D(11) }] }));

  A('catage', 'people', 'Cat Age', 'cat', '#6550e8', 'A 10-year-old cat is about 56.',
    'Your cat’s age in human years.',
    'cat age human years calculator how old is my cat',
    calc('catage', 'Cat Age', 'A common vet chart.',
      f('y', 'Cat’s age (years)', 10, undefined, true),
      M('h', 'In human years'),
      `function go() { const y = v('y'); const h = y <= 1 ? y * 15 : y <= 2 ? 15 + (y - 1) * 9 : 24 + (y - 2) * 4; put('h', num(h, 0)); }`));

  A('petnames', 'people', 'Pet Name Ideas', 'paw-print', '#c2417a', 'How about “Waffles”?',
    'Name ideas for a new pet. Tap for one, and add your own favourites.',
    'pet name ideas dog cat puppy kitten names random',
    picker({ key: 'petnames', title: 'Pet Name Ideas', sub: 'Tap for a name.', button: 'Suggest a name', placeholder: 'Add a name', items: ['Waffles', 'Luna', 'Biscuit', 'Milo', 'Pepper', 'Juniper', 'Bear', 'Olive', 'Teddy', 'Maple', 'Ziggy', 'Pickles', 'Rosie', 'Scout'] }));

  A('lostpet', 'people', 'Lost Pet Steps', 'map-pin', '#d93f4c', 'Call the shelters first.',
    'What to do right away if your pet goes missing.',
    'lost pet steps missing dog cat what to do shelters flyers microchip',
    checklist({ key: 'lostpet', title: 'Lost Pet Steps', sub: 'Most pets are found close to home.', sections: [
      ['Right away', ['Search nearby, calling their name', 'Leave their bed and food outside', 'Call the microchip company', 'Call local shelters and vets']],
      ['Spread the word', ['Post on neighbourhood apps', 'Print flyers with a clear photo', 'Ask neighbours to check sheds']],
      ['Keep going', ['Visit shelters in person', 'Check found-pet posts daily']]] }));

  A('petgrooming', 'people', 'Pet Grooming', 'scissors', '#0f8a7e', 'Nails due Saturday.',
    'Baths, nail trims and grooming appointments for each pet.',
    'pet grooming nails bath haircut schedule dog cat appointments',
    records({ key: 'petgrooming', title: 'Pet Grooming', fields: [['n', 'What'], ['p', 'Pet'], ['d', 'Next', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# jobs', empty: 'Add a job.',
      seed: [{ n: 'Nail trim', p: 'Biscuit', d: D(3) }, { n: 'Groomer', p: 'Biscuit', d: D(25) }, { n: 'Brush teeth', p: 'Luna', d: D(1) }] }));

  A('eggcount', 'people', 'Egg Count', 'sun', '#ca8a04', '5 eggs today, 31 this week.',
    'How many eggs your backyard hens laid each day.',
    'egg count chickens hens backyard laying log daily',
    records({ key: 'eggcount', title: 'Egg Count', fields: [['d', 'Date', 'date'], ['e', 'Eggs', 'number', ' eggs']], sort: { k: 'd', desc: true }, total: { k: 'e', label: '# days, $ eggs' }, empty: 'Log today’s eggs.',
      seed: [{ d: D(0), e: 5 }, { d: D(-1), e: 4 }, { d: D(-2), e: 5 }] }));

  A('traditions', 'people', 'Family Traditions', 'star', '#d93f4c', 'Pancakes on birthday mornings.',
    'Your family’s traditions, so they get passed on.',
    'family traditions holidays birthdays rituals keep pass on',
    records({ key: 'traditions', title: 'Family Traditions', fields: [['n', 'Tradition'], ['w', 'When']], group: 'w', count: '# traditions', empty: 'Add a tradition.',
      seed: [{ n: 'Pancakes for breakfast', w: 'Birthdays' }, { n: 'New pyjamas', w: 'Christmas Eve' }, { n: 'First-day-of-school photo', w: 'September' }] }));

  A('grandparentqs', 'people', 'Questions for Grandparents', 'message-circle', '#7c5a3a', 'How did you two meet?',
    'Questions to ask grandparents and older relatives about their lives, before the stories are lost.',
    'questions for grandparents family history stories interview elders',
    ref({ title: 'Questions for Grandparents', sub: 'Record the answers if they’re happy to.', sections: [
      ['Growing up', [['Home', 'What was your house like?'], ['School', 'What was school like?'], ['Fun', 'What did you do for fun?']]],
      ['Life', [['Love', 'How did you meet?'], ['Work', 'What was your first job?'], ['Proud', 'What are you most proud of?'], ['Advice', 'What advice would you give me?']]]] }));

  A('medhistory', 'people', 'Family Health History', 'heart-pulse', '#0e7490', 'Grandad: heart disease at 60.',
    'Health conditions in your family, which doctors often ask about.',
    'family medical history health conditions relatives doctor genetic',
    records({ key: 'medhistory', title: 'Family Health History', fields: [['n', 'Condition'], ['w', 'Who'], ['a', 'Age it started']], group: 'w', count: '# conditions', empty: 'Add a condition.',
      seed: [{ n: 'Heart disease', w: 'Grandad (Dad’s side)', a: '60' }, { n: 'Type 2 diabetes', w: 'Mum', a: '55' }] }));

  A('familyvolunteer', 'people', 'Family Volunteering', 'heart', '#3f7d3a', 'Pack food at the food bank.',
    'Ways to volunteer together as a family. Tap for one.',
    'family volunteering ideas kids community service help together',
    picker({ key: 'familyvolunteer', title: 'Family Volunteering', sub: 'Tap for an idea.', button: 'Pick one', placeholder: 'Add an idea', items: ['Pack boxes at the food bank', 'Park or beach clean-up', 'Walk dogs at the shelter', 'Make cards for a care home', 'Collect coats', 'Bake for a fundraiser', 'Plant trees', 'Help an elderly neighbour'] }));

  A('thankyougifts', 'people', 'Small Thank-You Gifts', 'gift', '#ca8a04', 'A nice candle and a card.',
    'Small gift ideas for a host, a helper or a neighbour. Tap for one.',
    'thank you gifts small hostess gift ideas neighbour helper',
    picker({ key: 'thankyougifts', title: 'Small Thank-You Gifts', sub: 'Tap for one.', button: 'Pick a gift', placeholder: 'Add an idea', items: ['Flowers', 'Homemade cookies', 'A nice candle', 'Coffee gift card', 'A plant', 'Good chocolate', 'Fancy jam', 'A handwritten card', 'Bottle of olive oil'] }));

  A('giftamounts', 'people', 'Gift Amounts', 'wallet', '#2f6fe4', 'Coworker’s wedding: about $100.',
    'Typical amounts people give for weddings, graduations, babies and more. Give what you can.',
    'gift amounts how much to give wedding graduation baby shower cash etiquette',
    ref({ title: 'Gift Amounts', sub: 'Rough US guide. Give what you can.', sections: [
      ['Weddings', [['Coworker or acquaintance', '$50–100'], ['Friend', '$100–150'], ['Close family', '$150+']]],
      ['Other', [['Graduation', '$25–100'], ['Baby shower', '$30–75'], ['Kid’s birthday party', '$20–30'], ['Retirement', '$25–50']]]] }));

  A('invitations', 'people', 'Invitations', 'mail', '#c2417a', 'RSVP to the Lees by Friday.',
    'Events you’re invited to, the RSVP date and whether you’ve answered.',
    'invitations rsvp events invited reply weddings parties due',
    records({ key: 'invitations', title: 'Invitations', fields: [['n', 'Event'], ['d', 'RSVP by', 'date'], ['e', 'Event date', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Replied', note: 'Replied' }, count: '# invitations', empty: 'Add an invitation.',
      seed: [{ n: 'Lees’ 40th', d: D(3), e: D(20) }, { n: 'Cousin’s wedding', d: D(30), e: D(90) }] }));

  A('costumes', 'people', 'Halloween Costumes', 'sparkles', '#ea7a24', 'Maya: astronaut. Leo: dinosaur.',
    'Costume plans for each person, and what’s still needed.',
    'halloween costumes plan kids family what to buy make',
    records({ key: 'costumes', title: 'Halloween Costumes', fields: [['n', 'Who'], ['c', 'Costume'], ['need', 'Still need']], toggle: { k: 'done', on: 'Ready', note: 'Ready' }, count: '# costumes, % ready', empty: 'Add a costume.',
      seed: [{ n: 'Maya', c: 'Astronaut', need: 'Helmet' }, { n: 'Leo', c: 'Dinosaur', need: '' }] }));

  A('trickortreat', 'people', 'Trick-or-Treat', 'moon', '#23201b', 'Reflective tape: check.',
    'A safety checklist for trick-or-treating.',
    'trick or treat halloween safety checklist kids night',
    checklist({ key: 'trickortreat', title: 'Trick-or-Treat', sub: 'Before you head out.', sections: [
      ['Safety', ['Flashlight or glow sticks', 'Reflective tape on costumes', 'Masks they can see through', 'Phone charged', 'Agree on a route and time']],
      ['After', ['Check the candy', 'Watch for allergies', 'Bowl out for others']]] }));

  A('kidwishlists', 'people', 'Kids’ Wish Lists', 'gift', '#d93f4c', 'Maya wants a scooter.',
    'What each child is wishing for, for birthdays and holidays, ticked off when bought.',
    'kids wish lists christmas birthday presents want list children',
    records({ key: 'kidwishlists', title: 'Kids’ Wish Lists', fields: [['n', 'Wish'], ['k', 'Child'], ['a', 'Price', 'money']], group: 'k', right: 'a', toggle: { k: 'got', on: 'Bought', note: 'Bought' }, count: '# wishes', empty: 'Add a wish.',
      seed: [{ n: 'Scooter', k: 'Maya', a: 60 }, { n: 'Art set', k: 'Maya', a: 25 }, { n: 'Dinosaur book', k: 'Leo', a: 15 }] }));

  A('stockingstuffers', 'people', 'Stocking Stuffers', 'gift', '#3f7d3a', '4 for each stocking.',
    'Small things for each person’s stocking, so they come out even.',
    'stocking stuffers christmas small gifts each person even list',
    records({ key: 'stockingstuffers', title: 'Stocking Stuffers', fields: [['n', 'Item'], ['k', 'For']], group: 'k', count: '# stuffers', empty: 'Add a stuffer.',
      seed: [{ n: 'Lip balm', k: 'Maya' }, { n: 'Socks', k: 'Maya' }, { n: 'Mini puzzle', k: 'Leo' }, { n: 'Socks', k: 'Leo' }] }));

  A('holidayplans', 'people', 'Holiday Plans', 'calendar', '#6550e8', 'Christmas Eve at Mum’s.',
    'Where everyone is for each holiday, and who’s hosting.',
    'holiday plans where who hosting christmas thanksgiving family schedule',
    records({ key: 'holidayplans', title: 'Holiday Plans', fields: [['n', 'Holiday'], ['d', 'Date', 'date'], ['w', 'Where, who hosts']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# plans', empty: 'Add a plan.',
      seed: [{ n: 'Christmas Eve', d: D(5), w: 'Mum’s' }, { n: 'Christmas Day', d: D(6), w: 'Ours' }, { n: 'New Year’s Eve', d: D(12), w: 'The Parks' }] }));

  return list;
});

/* ---------- Kids and parenting ---------- */

add(46, (doc) => {
  const { list, G, C, P } = kit(doc, 'people');

  C('firstdayschool', 'First Day of School', 'graduation-cap', Z.y, 'Label everything. Photo by the door.', 'Getting ready for the first day of a new school year.',
    'Do the big stuff the week before.', [['Week before', ['Supplies bought and labelled', 'Try on uniform or clothes', 'Practise the route', 'Shift bedtime earlier', 'Forms and medical info sent']], ['Night before', ['Bag packed', 'Lunch planned', 'Clothes laid out', 'Alarm set']], ['Morning', ['Good breakfast', 'First-day photo', 'Leave early']]]);
  C('kindergartenready', 'Kindergarten Ready', 'baby', Z.p, 'Can open a lunchbox alone.', 'Skills that help a child start kindergarten. Every child is different.',
    'Practice, not a test.', [['Self-care', ['Uses the toilet alone', 'Washes hands', 'Puts on coat and shoes', 'Opens lunchbox and containers']], ['Learning', ['Knows own full name', 'Holds a pencil', 'Recognises some letters', 'Counts to 10']], ['Social', ['Takes turns', 'Follows 2-step directions', 'Says goodbye without too many tears']]]);
  C('teenjob', 'Teen’s First Job', 'briefcase', Z.b, 'Work permit, bank account, ID.', 'Helping a teenager get their first job.',
    'Check work rules for their age in your state.', [['Before', ['Write a simple CV', 'Practise interview answers', 'Get a work permit if needed', 'Social Security card ready']], ['Once hired', ['Open a bank account for direct deposit', 'Fill in the W-4', 'Plan transport', 'Talk about saving part of each paycheck']]]);
  C('sickkid', 'Sick Kid Day', 'thermometer', Z.r, 'Call school, check temperature.', 'What to do when a child stays home sick.',
    'Call the doctor if you’re worried.', [['Morning', ['Take temperature', 'Call or message the school', 'Tell work', 'Set up a cosy spot']], ['During the day', ['Fluids often', 'Note temperatures and medicine times', 'Rest and quiet activities', 'Light foods']], ['Back to school', ['Fever-free 24 hours without medicine', 'Ask for missed work']]]);
  C('movingkids', 'Moving with Kids', 'package', Z.o, 'Pack their room last.', 'Making a move easier on children.',
    'Keep routines as normal as you can.', [['Before', ['Tell them early and honestly', 'Visit the new place or look at photos', 'Let them pack a special box', 'Plan goodbyes with friends', 'Transfer school records']], ['Moving day', ['Pack their room last', 'Bag with favourite toys and pyjamas', 'Set up their room first']], ['After', ['Explore the new area together', 'Find a club or team', 'Keep in touch with old friends']]]);
  C('newsibling', 'Getting Ready for a New Sibling', 'baby', Z.p, 'A gift “from the baby”.', 'Helping an older child get ready for a new baby.',
    'Make them feel important too.', [['Before', ['Tell them with time to get used to it', 'Read books about new babies', 'Let them help pick baby things', 'Make big changes (new bed, potty) early']], ['Meeting the baby', ['A small gift “from the baby”', 'Let them hold the baby (with help)', 'Give them a job']], ['After', ['One-to-one time every day', 'Praise gentle touches', 'Expect some regression; be patient']]]);
  C('bedtimeroutine', 'Bedtime Routine', 'moon', Z.v, 'Bath, PJs, teeth, two books.', 'A calm bedtime routine to tick off with kids.',
    'Same order every night.', [['Routine', ['Screens off an hour before', 'Bath', 'Pyjamas', 'Teeth', 'Toilet', 'Pick tomorrow’s clothes', 'Two books', 'Cuddle and lights out']]]);
  C('beforesitter', 'Before the Babysitter Arrives', 'users', Z.te, 'Leave the address and Wi-Fi.', 'Things to set up for a babysitter.',
    'Walk them through the house.', [['Write down', ['Your phone numbers', 'Home address', 'Allergies and medicines', 'Bedtimes and routines', 'Wi-Fi password', 'Neighbour to call']], ['Show them', ['First aid kit', 'Fire exits', 'Where snacks are', 'How the TV works']], ['Before you go', ['Kids fed or food ready', 'Payment ready']]]);
  C('daycaretour', 'Daycare Tour Questions', 'baby', Z.g, 'What’s the staff ratio?', 'Questions to ask when visiting a daycare.',
    'Trust how it feels too.', [['Ask', ['Staff-to-child ratio', 'Staff training and turnover', 'Licensing and inspections', 'Daily schedule', 'Food and allergies', 'Sick policy', 'Discipline approach', 'How they share updates', 'Cost, fees and holidays', 'Waitlist']], ['Look for', ['Clean and safe', 'Happy, engaged kids', 'Staff on the floor with kids']]]);
  C('schooltour', 'School Tour Questions', 'graduation-cap', Z.i, 'How big are the classes?', 'Questions to ask when visiting a school.',
    'Visit during a normal school day if you can.', [['Ask', ['Class sizes', 'Homework load', 'Support for kids who need extra help', 'Support for advanced kids', 'Arts, music and sport', 'How bullying is handled', 'How teachers communicate', 'Before and after care', 'Lunch and recess']]]);
  C('ptconference', 'Parent-Teacher Conference', 'message-circle', Z.b, 'Ask what you can do at home.', 'Getting the most from a parent-teacher meeting.',
    'Ten minutes goes fast. Bring a list.', [['Before', ['Ask your child how school is going', 'Look at recent work', 'Write your questions']], ['Ask', ['How are they doing socially?', 'Strengths and struggles?', 'Are they working at grade level?', 'What can we do at home?', 'Best way to reach you?']], ['After', ['Share the good bits with your child', 'Follow up on next steps']]]);
  C('iepmeeting', 'IEP Meeting', 'file-text', Z.k, 'Bring your own notes and samples.', 'Getting ready for a special education (IEP or 504) meeting.',
    'You’re an equal member of the team.', [['Before', ['Ask for the draft and reports ahead', 'Write your concerns and goals', 'Gather work samples and doctor notes', 'Bring someone for support']], ['In the meeting', ['Ask how progress is measured', 'Ask about services and minutes', 'Ask what happens if goals aren’t met', 'Take notes']], ['After', ['You can take it home before signing', 'Get a copy', 'Check in after a few weeks']]]);

  G('screentimeguide', 'Screen Time Guidelines', 'tv', Z.b, 'Under 18 months: video calls only.', 'Common screen time guidance by age, from paediatric groups.',
    'Quality matters as much as minutes.', [['By age', [['Under 18 months', 'Video calls only'], ['18 to 24 months', 'A little high-quality content, with you'], ['2 to 5 years', 'About 1 hour a day of quality shows'], ['6 and up', 'Consistent limits; protect sleep and activity']]],
      ['Tips', [['No screens', 'At meals and the hour before bed'], ['Co-view', 'Watch and talk together'], ['Devices', 'Charge outside bedrooms']]]]);
  G('hardtalks', 'Hard Conversations with Kids', 'message-circle', Z.v, 'Keep it simple and honest.', 'Tips for talking with kids about difficult things.',
    'Short, honest, and come back to it later.', [['How', [['Ask first', '“What have you heard about it?”'], ['Keep it simple', 'Match their age'], ['Be honest', 'It’s OK to say “I don’t know”'], ['Name feelings', '“It’s OK to feel sad”'], ['Keep the door open', '“You can ask me anything, any time”']]],
      ['Topics', [['Death', 'Use clear words like “died”'], ['Divorce', 'It’s not their fault; what stays the same'], ['Scary news', 'Focus on helpers and safety'], ['Bodies', 'Use correct names']]]]);
  G('tantrums', 'Calming a Tantrum', 'smile', Z.o, 'Stay calm. Name the feeling.', 'What helps during and after a toddler or young child’s meltdown.',
    'Your calm is contagious.', [['During', [['Stay calm', 'Lower your voice'], ['Keep safe', 'Move them or things away'], ['Name it', '“You’re really angry the tower fell”'], ['Don’t reason', 'Wait for calm first'], ['Stay close', 'Or nearby if they want space']]],
      ['Prevent', [['Hungry, tired', 'Snacks and naps matter'], ['Warnings', '“Five more minutes, then we leave”'], ['Choices', '“Red cup or blue cup?”']]], ['After', [['Reconnect', 'Hug, talk briefly about what happened']]]]);
  G('siblings', 'Sibling Squabbles', 'users', Z.p, 'Don’t referee; coach.', 'Ways to handle fighting between siblings.',
    'Teach them to solve it themselves.', [['Tips', [['Stay out of small stuff', 'Let them try to work it out'], ['Step in for hitting', 'Separate, then talk'], ['Don’t pick a side', 'Hear both stories'], ['Coach', '“What could you do instead?”'], ['One-to-one time', 'Each child, regularly'], ['Praise teamwork', 'Notice when they get along']]]]);
  G('kidsphones', 'Kids and Phones', 'phone', Z.k, 'Start with a basic phone.', 'Things to think about before giving a child a phone.',
    'There’s no perfect age; readiness matters.', [['Before', [['Ready?', 'Responsible with belongings, follows rules'], ['Start basic', 'Calls and texts first'], ['Family agreement', 'Write rules together']]],
      ['Settings', [['Parental controls', 'App store, content, screen time'], ['Location sharing', ''], ['Charging', 'Outside the bedroom at night']]], ['Social media', [['Most apps', 'Require age 13'], ['Talk about', 'Privacy, kindness, strangers, screenshots last forever']]]]);
  G('babysigns', 'Baby Sign Language', 'baby', Z.te, '“More”: fingertips tap together.', 'Simple signs babies can learn before they talk.',
    'Start around 6 months. Say the word as you sign.', [['Signs', [['More', 'Tap fingertips of both hands together'], ['Milk', 'Open and close a fist, like milking'], ['Eat', 'Fingertips to mouth'], ['All done', 'Hands up, twist side to side'], ['Please', 'Flat hand circles on chest'], ['Thank you', 'Fingertips from chin forward'], ['Help', 'Fist on flat palm, lift up'], ['Sleep', 'Hand down over face, eyes close']]]]);
  G('chokinghazards', 'Choking Hazards for Little Kids', 'bell', Z.r, 'Cut grapes into quarters.', 'Foods and objects that are choking risks for children under 4.',
    'Learn infant and child CPR.', [['Foods', [['Grapes', 'Quarter lengthways'], ['Hot dogs', 'Cut lengthways, then small pieces'], ['Nuts', 'Not whole under 4'], ['Popcorn', 'Not under 4'], ['Hard sweets', 'Avoid'], ['Raw carrot', 'Grate or cook soft'], ['Peanut butter', 'Thin layer only']]],
      ['Objects', [['Button batteries', 'Very dangerous if swallowed: get help now'], ['Coins', ''], ['Balloons', 'Popped pieces especially'], ['Small toy parts', 'If it fits through a toilet roll tube, it’s a risk']]]]);
  G('puppyshots', 'Puppy Shots Schedule', 'dog', Z.am, '6 to 8 weeks: first DHPP.', 'Typical vaccine timeline for puppies. Your vet will tailor it.',
    'Ask your vet for your area’s schedule.', [['Puppies', [['6 to 8 weeks', 'DHPP (distemper, parvo and more)'], ['10 to 12 weeks', 'DHPP, plus optional Lyme or leptospirosis'], ['14 to 16 weeks', 'DHPP, rabies'], ['1 year', 'Boosters, rabies'], ['Then', 'Every 1 to 3 years']]], ['Before parks', [['Wait', 'Until 2 weeks after the last puppy shot']]]]);
  G('kittenshots', 'Kitten Shots Schedule', 'cat', Z.p, '8 weeks: first FVRCP.', 'Typical vaccine timeline for kittens. Your vet will tailor it.',
    'Ask your vet.', [['Kittens', [['6 to 8 weeks', 'FVRCP'], ['10 to 12 weeks', 'FVRCP, FeLV (feline leukaemia)'], ['14 to 16 weeks', 'FVRCP, FeLV, rabies'], ['1 year', 'Boosters'], ['Then', 'Every 1 to 3 years']]]]);
  G('petfirstaid', 'Pet First Aid', 'heart-pulse', Z.r, 'Ate chocolate? Call the vet now.', 'What to do in common pet emergencies until you reach a vet.',
    'Call your vet or an emergency animal hospital.', [['Emergencies', [['Ate something toxic', 'Call vet or animal poison line; don’t make them vomit unless told'], ['Bleeding', 'Press a clean cloth on it'], ['Heatstroke', 'Cool (not ice cold) water, fan, vet'], ['Choking', 'Look in mouth, remove if easy; vet'], ['Bloated belly (dogs)', 'Emergency: go now'], ['Hit by car', 'Muzzle carefully, move on a board, vet']]],
      ['Kit', [['Have', 'Gauze, tape, saline, tweezers, vet’s number']]]]);
  G('catfoods', 'Foods Cats Can’t Eat', 'cat', Z.v, 'Onions and garlic: toxic.', 'Human foods that are dangerous for cats.',
    'If they eat something on this list, call your vet.', [['Dangerous', [['Onions and garlic', 'Damage red blood cells'], ['Chocolate', 'Toxic'], ['Grapes and raisins', 'Kidney damage'], ['Alcohol', 'Very toxic'], ['Caffeine', 'Toxic'], ['Xylitol', 'Sweetener in gum'], ['Raw dough', 'Expands, alcohol'], ['Lilies (plant)', 'Deadly to cats']]],
      ['Myths', [['Milk', 'Most adult cats are lactose intolerant'], ['Tuna', 'OK as a treat, not a diet']]]]);
  G('rabbitcare', 'Rabbit Care', 'paw-print', Z.br, 'Mostly hay, every day.', 'The basics of looking after a pet rabbit.',
    'Rabbits are social; they’re happier in pairs.', [['Food', [['Hay', 'Unlimited, about 80% of diet'], ['Greens', 'A cup per 2 lb a day'], ['Pellets', 'A small amount'], ['Treats', 'Fruit, tiny bits']]], ['Home', [['Space', 'Room to hop, run and stand up'], ['Litter', 'Can be litter trained'], ['Chew-proof', 'Cover cables']]], ['Health', [['Vet', 'Spay or neuter, yearly check'], ['Teeth', 'Keep growing; hay wears them down']]]]);
  G('guineapigs', 'Guinea Pig Care', 'paw-print', Z.o, 'Need vitamin C daily.', 'The basics of guinea pig care.',
    'Keep at least two.', [['Food', [['Hay', 'Unlimited'], ['Vitamin C', 'Fresh peppers or greens daily'], ['Pellets', 'Small amount, guinea pig ones'], ['Water', 'Fresh daily']]], ['Home', [['Cage', 'At least 7.5 sq ft for two'], ['Bedding', 'Paper or fleece, cleaned often'], ['Hideys', 'One per pig']]]]);
  G('hamstercare', 'Hamster Care', 'paw-print', Z.y, 'Awake at night. Big wheel.', 'The basics of hamster care.',
    'Syrian hamsters live alone.', [['Home', [['Cage', 'Bigger is better; deep bedding to burrow'], ['Wheel', 'Solid, big enough that the back stays straight'], ['Chews', 'Wooden toys for teeth']]], ['Food', [['Mix', 'Hamster food daily'], ['Fresh', 'Small bits of veg'], ['Avoid', 'Citrus, onion, sweets']]], ['Handling', [['Evening', 'Handle when awake, gently, low down']]]]);
  G('petbirds', 'Pet Bird Care', 'sun', Z.g, 'Out of the cage every day.', 'The basics of caring for budgies, cockatiels and other pet birds.',
    'Birds need company and things to do.', [['Daily', [['Food', 'Pellets plus fresh veg; seeds as treats'], ['Water', 'Fresh daily'], ['Out time', 'Supervised time out of the cage'], ['Talk', 'They’re social']]], ['Avoid', [['Non-stick pans', 'Fumes when overheated can kill birds'], ['Avocado and chocolate', 'Toxic'], ['Drafts', 'Keep the cage away from windows and kitchens']]]]);
  G('chickens', 'Backyard Chickens', 'sun', Z.am, '4 sq ft each in the coop.', 'The basics of keeping a few hens.',
    'Check local rules first.', [['Space', [['Coop', '4 sq ft per bird'], ['Run', '10 sq ft per bird'], ['Roosts', '8 to 10 in per bird'], ['Nest boxes', '1 per 3 or 4 hens']]], ['Care', [['Food', 'Layer feed, grit and oyster shell'], ['Water', 'Fresh, unfrozen'], ['Eggs', 'Collect daily'], ['Predators', 'Lock up at dusk']]]]);

  P('toddlermeals', 'Toddler Meals', 'utensils', Z.y, 'Mini muffins and fruit.', 'Easy meal ideas toddlers tend to eat.',
    'Small portions, lots of variety.', 'Pick a meal', ['Mini pancakes and berries', 'Pasta with peas and cheese', 'Scrambled eggs and toast fingers', 'Bean and cheese quesadilla', 'Yogurt with soft fruit', 'Fish fingers and sweet potato', 'Chicken and veg rice', 'Mini meatballs', 'Hummus, pitta and cucumber', 'Banana oat muffins'], 'Add a meal');
  P('familynight', 'Family Night Ideas', 'users', Z.p, 'Build a blanket fort.', 'Ideas for a fun night in with the family.',
    'Phones away, fun on.', 'Pick one', ['Build a blanket fort', 'Make-your-own pizza', 'Board game tournament', 'Indoor camping', 'Talent show', 'Baking contest', 'Movie night with popcorn', 'Dance party', 'Puzzle night', 'Look at old family photos'], 'Add an idea');
  P('snowday', 'Snow Day Activities', 'thermometer', Z.t, 'Snow ice cream!', 'Things to do with kids when school’s cancelled.',
    'Inside and out.', 'Pick one', ['Build a snowman', 'Snow ice cream', 'Sledding', 'Paint the snow with coloured water', 'Hot cocoa bar', 'Snow fort', 'Bake cookies', 'Indoor obstacle course', 'Bird feeder from pine cones', 'Board games marathon'], 'Add an idea');

  return list;
});

/* ---------- Occasions, pets, friendships and lists ---------- */

add(46, (doc) => {
  const { list, L, G, C, P } = kit(doc, 'people');

  C('proposal', 'Planning a Proposal', 'heart', Z.p, 'Ring size, place, photographer.', 'Steps to plan a marriage proposal.',
    'Make it about them.', [['Plan', ['Find out ring size quietly', 'Choose the ring', 'Pick the place and time', 'Plan what you’ll say', 'Backup plan for weather']], ['Extras', ['Photographer or friend hiding', 'Tell family (or not)', 'Plan a celebration after', 'Insure the ring']]]);
  C('bachelorparty', 'Bachelor or Bachelorette Party', 'party-popper', Z.v, 'Date set, budget agreed.', 'Planning a bachelor or bachelorette party.',
    'Plan around what the guest of honour wants.', [['Plan', ['Ask what they’d like (and don’t want)', 'Pick a date with the wedding party', 'Agree a budget everyone can afford', 'Guest list', 'Book places to stay', 'Plan activities']], ['Before', ['Share costs and collect money', 'Group chat with details', 'Transport sorted']]]);
  C('weddingkit', 'Wedding Day Emergency Kit', 'sparkles', Z.p, 'Safety pins, stain pen, painkillers.', 'Small things that save the day at a wedding.',
    'Give it to someone calm.', [['Fixes', ['Safety pins', 'Sewing kit', 'Stain pen', 'Double-sided tape', 'Clear nail polish', 'Scissors']], ['Comfort', ['Painkillers', 'Plasters for blisters', 'Tissues', 'Snacks and water', 'Flat shoes', 'Deodorant', 'Mints', 'Phone charger']]]);
  C('retirementparty', 'Retirement Party', 'party-popper', Z.o, 'Slideshow and a card everyone signs.', 'Planning a retirement party for a colleague or family member.',
    'Celebrate their career and what’s next.', [['Plan', ['Pick a date and place', 'Guest list (work and family)', 'Invites', 'Food and drinks', 'Gift collection']], ['Touches', ['Photo slideshow', 'Card for everyone to sign', 'A few short speeches', 'Memory book', 'Something for their next adventure']]]);
  C('memorial', 'Planning a Memorial', 'heart', Z.k, 'Choose readings and music.', 'Steps to plan a funeral or memorial service.',
    'Ask for help. You don’t have to do it alone.', [['First', ['Decide burial, cremation or other wishes', 'Choose a funeral home or venue', 'Set a date', 'Tell family and friends']], ['Service', ['Who will speak', 'Readings and music', 'Photos and display', 'Printed programme', 'Flowers or a charity for donations']], ['After', ['Gathering with food', 'Thank-you notes', 'Death certificates (several copies)']]]);
  C('housewarming', 'Housewarming Party', 'house', Z.g, 'Invite the neighbours too.', 'Planning a housewarming.',
    'Keep it simple; the house is the star.', [['Plan', ['Pick a date once boxes are gone', 'Invite friends and neighbours', 'Easy food and drinks', 'Enough chairs or standing room']], ['House', ['Clean the main rooms', 'Clear a spot for coats', 'Toilet paper and hand towels out', 'Close off messy rooms', 'Music']]]);
  C('newkitten', 'Bringing Home a Kitten', 'cat', Z.p, 'Litter box, scratching post, vet.', 'What to get and do before a kitten comes home.',
    'Start in one quiet room.', [['Supplies', ['Litter box and litter', 'Kitten food', 'Food and water bowls', 'Scratching post', 'Carrier', 'Bed', 'Toys', 'Brush']], ['First weeks', ['Vet visit', 'Vaccines', 'Microchip', 'Kitten-proof cords and plants', 'Spay or neuter plan']]]);
  C('rescuedog', 'Bringing Home a Rescue Dog', 'dog', Z.am, 'Give them a quiet space.', 'Helping a rescue dog settle in.',
    'The 3-3-3 rule: 3 days, 3 weeks, 3 months to settle.', [['Before', ['Crate or bed in a quiet spot', 'Food (same as the shelter at first)', 'Lead, collar and ID tag', 'Bowls, toys, poo bags', 'Baby gates']], ['First weeks', ['Keep things calm and routine', 'Short walks', 'Vet visit', 'Update the microchip', 'Don’t rush meeting people and dogs', 'Find a positive trainer']]]);
  C('dogwalkbag', 'Dog Walk Bag', 'dog', Z.br, 'Poo bags, treats, water.', 'What to bring on a dog walk.',
    'Hang it by the door.', [['Always', ['Poo bags', 'Lead and collar with tag', 'Treats', 'Phone']], ['Longer walks', ['Water and bowl', 'Towel', 'Light for dark evenings', 'Tick remover']]]);
  C('petemergencykit', 'Pet Emergency Kit', 'paw-print', Z.r, '3 days of food and meds.', 'An emergency kit for pets, for storms or evacuations.',
    'Keep it with your own emergency kit.', [['Kit', ['3 days of food and water', 'Medicines', 'Copies of vet records', 'Recent photo of your pet', 'Lead and carrier', 'Litter and tray (cats)', 'Blanket', 'Vet and microchip numbers']]]);

  G('sympathycard', 'What to Write in a Sympathy Card', 'mail', Z.k, '“I’m so sorry. I’m thinking of you.”', 'Kind words for a sympathy card, and what to avoid.',
    'Short and sincere is enough.', [['Say', [['Simple', 'I’m so sorry for your loss.'], ['Thinking of you', 'Thinking of you and your family.'], ['A memory', 'I’ll always remember how she…'], ['Offer help', 'I’ll drop off dinner on Tuesday.']]],
      ['Avoid', [['“Everything happens for a reason”', ''], ['“I know how you feel”', ''], ['“At least…”', ''], ['“Let me know if you need anything”', 'Offer something specific instead']]]]);
  G('cardmessages', 'What to Write in a Card', 'mail', Z.p, 'Wedding: “Wishing you a lifetime of love.”', 'Card message ideas for birthdays, weddings, babies and more.',
    'A short personal line beats a long generic one.', [['Messages', [['Birthday', 'Hope your year is as great as you are.'], ['Wedding', 'Wishing you a lifetime of love and laughter.'], ['New baby', 'Welcome to the world, little one!'], ['Graduation', 'So proud of you. The world is lucky to have you.'], ['Get well', 'Sending you healing thoughts.'], ['Thank you', 'Thank you so much; it meant a lot.'], ['Retirement', 'Enjoy every minute of what’s next.'], ['Moving away', 'We’ll miss you. Visit soon!']]]]);
  G('toast', 'Giving a Toast', 'mic', Z.y, 'Two minutes. One story. Raise a glass.', 'How to give a short, good toast at a wedding or party.',
    'Keep it under 3 minutes.', [['Shape', [['Start', 'Who you are and how you know them'], ['Story', 'One short, kind story'], ['Turn', 'What makes them special'], ['End', '“Please raise your glasses to…”']]],
      ['Tips', [['Practise', 'Out loud, a few times'], ['Notes', 'A card is fine'], ['Avoid', 'Exes, in-jokes, too many drinks first']]]]);
  G('apologise', 'How to Apologise', 'heart', Z.r, 'Say sorry, own it, fix it.', 'The parts of a real apology.',
    'No “but”.', [['Parts', [['Say it', '“I’m sorry.”'], ['Name it', '“…that I snapped at you.”'], ['Own it', 'No excuses or “if you were upset”'], ['Understand', '“That must have hurt.”'], ['Fix it', '“Next time I’ll…” and do it'], ['Give time', 'They don’t have to forgive straight away']]]]);
  G('listening', 'Being a Good Listener', 'message-circle', Z.te, 'Ask, then really listen.', 'Simple habits that make people feel heard.',
    'Listen to understand, not to reply.', [['Habits', [['Put the phone away', ''], ['Ask open questions', '“How did that feel?”'], ['Don’t jump in', 'Let them finish'], ['Reflect back', '“It sounds like you felt…”'], ['Ask what they need', '“Do you want advice or just to vent?”'], ['Don’t top it', 'Skip “that happened to me too, but worse”']]]]);
  G('lovelanguages', 'Love Languages', 'heart', Z.p, 'Acts of service: doing the dishes.', 'Five ways people tend to feel loved, from the popular book.',
    'Ask your people which ones matter most to them.', [['Languages', [['Words of affirmation', 'Compliments, notes, saying it out loud'], ['Quality time', 'Full attention, no phones'], ['Acts of service', 'Doing things to help'], ['Gifts', 'Thoughtful tokens'], ['Physical touch', 'Hugs, hand holding']]]]);
  G('arguefair', 'Arguing Fairly', 'users', Z.v, 'One topic at a time.', 'Ground rules for disagreements with a partner or family.',
    'You’re on the same team.', [['Rules', [['One issue at a time', 'No bringing up the past'], ['“I” statements', '“I feel…” not “You always…”'], ['No name-calling', ''], ['Take a break', 'If it heats up, pause 20 minutes'], ['Listen', 'Repeat back what you heard'], ['Find a fix', 'What can each of us do?']]]]);

  P('giftshim', 'Gifts for Him', 'gift', Z.b, 'A nice multitool.', 'Gift ideas for dads, partners, brothers and friends.',
    'Something he’d use.', 'Pick a gift', ['Multitool', 'Good socks', 'Coffee or tea gift set', 'A book in his favourite genre', 'Tickets to a game', 'Wireless earbuds', 'Grilling tools', 'A nice wallet', 'Experience day', 'Framed photo'], 'Add an idea');
  P('giftsher', 'Gifts for Her', 'gift', Z.p, 'A cosy blanket.', 'Gift ideas for mums, partners, sisters and friends.',
    'Something she’d love.', 'Pick a gift', ['Cosy blanket', 'Spa day or massage', 'Jewellery', 'Cookbook', 'Plant and pretty pot', 'Concert tickets', 'Nice candle set', 'Photo book', 'Silk pillowcase', 'Class she’d enjoy'], 'Add an idea');
  P('giftsteens', 'Gifts for Teens', 'gift', Z.v, 'Gift card plus their favourite snack.', 'Gift ideas teenagers actually like.',
    'When in doubt: experiences or gift cards.', 'Pick a gift', ['Gift card and snacks', 'Portable speaker', 'Hoodie', 'Concert tickets', 'Polaroid camera', 'LED lights', 'Water bottle they’ll show off', 'Book series', 'Escape room trip', 'Phone accessories'], 'Add an idea');
  P('giftsgrandparents', 'Gifts for Grandparents', 'gift', Z.br, 'Photo calendar of the grandkids.', 'Gift ideas grandparents treasure.',
    'Time with family is the best gift.', 'Pick a gift', ['Photo calendar', 'Digital photo frame', 'Kids’ handprint art', 'Recorded video message', 'A day out together', 'Cosy slippers', 'Favourite treats basket', 'Family recipe book', 'Garden gift', 'Letter from each grandchild'], 'Add an idea');
  P('hostgifts', 'Host Gifts', 'gift', Z.g, 'Fancy olive oil.', 'Small gifts to bring when visiting someone’s home.',
    'Something they don’t have to deal with right away.', 'Pick a gift', ['Good olive oil', 'Bottle of wine', 'Flowers already in a vase', 'Local honey', 'Fancy chocolates', 'Candle', 'Tea towels', 'Coffee beans', 'Small plant', 'Breakfast treats for tomorrow'], 'Add an idea');
  P('hangouts', 'Friend Hangout Ideas', 'users', Z.te, 'Trivia night at a pub.', 'Things to do with friends besides dinner.',
    'Something new together.', 'Pick one', ['Pub trivia', 'Cook-off', 'Hike and brunch', 'Board game night', 'Pottery class', 'Bowling', 'Karaoke', 'Picnic in the park', 'Go-karts', 'Volunteer together'], 'Add an idea');
  P('birthdayideas', 'Birthday Celebration Ideas', 'cake', Z.r, 'Breakfast in bed and a surprise.', 'Ways to make someone’s birthday special.',
    'Make them feel celebrated.', 'Pick one', ['Breakfast in bed', 'Surprise dinner with friends', 'A day of their favourite things', 'Video messages from friends', 'Decorate their desk or door', 'Experience gift', 'Scavenger hunt to the gift', 'Their favourite cake, homemade', 'A letter of reasons you love them', 'Day trip somewhere new'], 'Add an idea');

  L('partyinvites', 'Party Invites', 'party-popper', Z.p, 'Sam’s party Saturday, gift bought.', 'Kids’ birthday parties they’re invited to, RSVPs and gifts.',
    [['n', 'Whose party'], ['d', 'Date', 'date'], ['w', 'Where'], ['g', 'Gift']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'rsvp', on: 'RSVP’d', note: 'RSVP’d' }, seed: [{ n: 'Sam (Leo’s class)', d: D(6), w: 'Trampoline park', g: 'Lego' }] });
  L('bedtimebooks', 'Bedtime Books', 'book-open', Z.v, '84 books read together.', 'Books you’ve read together at bedtime, and favourites.',
    [['n', 'Book'], ['r', 'How they liked it', 'stars']], { right: 'r', count: '# books read', seed: [{ n: 'The Gruffalo', r: 5 }] });
  L('signups', 'Sign-Up Deadlines', 'calendar', Z.o, 'Soccer registration closes Friday.', 'Registration deadlines for sports, camps, classes and school things.',
    [['n', 'What'], ['d', 'Deadline', 'date'], ['a', 'Cost', 'money']], { sort: { k: 'd' }, dueIn: 'd', right: 'a', toggle: { k: 'done', on: 'Signed up', note: 'Signed up' }, seed: [{ n: 'Spring soccer', d: D(4), a: 120 }] });
  L('kidsgoals', 'Kids’ Goals', 'target', Z.g, 'Leo: ride without training wheels.', 'Goals each child is working towards, big or small.',
    [['n', 'Goal'], ['w', 'Who']], { group: 'w', toggle: { k: 'done', on: 'Done!', note: 'Done' }, seed: [{ n: 'Ride without training wheels', w: 'Leo' }, { n: 'Read a chapter book', w: 'Maya' }] });
  L('familystories', 'Family Stories', 'book-open', Z.br, 'How Grandpa met Grandma.', 'Stories from older relatives, written down so they’re never lost.',
    [['n', 'Story'], ['w', 'Told by'], ['t', 'The story', 'text']], { count: '# stories saved', seed: [{ n: 'How they met', w: 'Grandma', t: 'At a dance in 1962…' }] });
  L('groupgifts', 'Group Gifts', 'gift', Z.y, '$160 collected for the teacher.', 'Who has chipped in for a group gift.',
    [['n', 'Person'], ['a', 'Amount', 'money']], { right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# people, $ pledged' }, seed: [{ n: 'Jess', a: 20 }, { n: 'Omar', a: 20 }] });
  L('petmeds', 'Pet Medications', 'pill', Z.r, 'Thyroid pill twice daily.', 'Medicines your pets take, the dose and when to refill.',
    [['n', 'Medicine'], ['p', 'Pet'], ['dose', 'Dose and timing'], ['d', 'Refill by', 'date']], { sort: { k: 'd' }, dueIn: 'd', seed: [{ n: 'Thyroid tablet', p: 'Milo', dose: '1 twice daily', d: D(12) }] });
  L('promises', 'Things I Promised', 'heart', Z.p, 'Take Maya to the zoo.', 'Things you promised to people, so you keep your word.',
    [['n', 'Promise'], ['w', 'To'], ['d', 'By', 'date']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Kept', note: 'Kept' }, seed: [{ n: 'Zoo trip', w: 'Maya', d: D(20) }] });
  L('favours', 'Favours', 'repeat', Z.te, 'Owe Jen for the airport run.', 'Favours people did for you, and ones you owe back.',
    [['n', 'Favour'], ['w', 'Who'], ['d', 'Date', 'date']], { sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Returned', note: 'Returned' }, seed: [{ n: 'Airport run', w: 'Jen', d: D(-10) }] });
  L('friendrecs', 'Friends’ Recommendations', 'star', Z.y, 'Mo says watch “Severance”.', 'Books, shows, places and products friends tell you to try.',
    [['n', 'What'], ['w', 'From'], ['t', 'Type']], { group: 't', toggle: { k: 'done', on: 'Tried', note: 'Tried' }, seed: [{ n: 'Severance', w: 'Mo', t: 'Shows' }, { n: 'Project Hail Mary', w: 'Dana', t: 'Books' }] });
  L('fundraiser', 'Fundraiser Orders', 'receipt', Z.g, '14 orders, $280 raised.', 'Who ordered what from a school or team fundraiser, and who’s paid.',
    [['n', 'Who'], ['o', 'Order'], ['a', 'Amount', 'money']], { right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# orders, $ in all' }, seed: [{ n: 'Aunt Sue', o: '2 cookie dough', a: 36 }] });
  L('teamroster', 'Team Roster', 'users', Z.b, '14 players, 2 goalies.', 'For coaches and team parents: players, numbers and a parent’s phone.',
    [['n', 'Player'], ['no', 'Number', 'number'], ['p', 'Parent phone', 'tel']], { sort: { k: 'no' }, count: '# players', seed: [{ n: 'Ava', no: 4, p: '' }] });
  L('badges', 'Badges Earned', 'trophy', Z.am, '9 badges this year.', 'Scout badges, swim levels and other awards kids earn.',
    [['n', 'Badge or award'], ['w', 'Who'], ['d', 'Earned', 'date']], { sort: { k: 'd', desc: true }, count: '# badges', seed: [{ n: 'First aid badge', w: 'Leo', d: D(-30) }] });

  return list;
});

/* ---------- Babies, growing up, older parents, pets, friendship ---------- */

add(46, (doc) => {
  const { list, L, N, G, C, P } = kit(doc, 'people');

  L('babygifts', 'Baby Gifts', 'gift', Z.p, '22 gifts, 15 thank-yous sent.', 'Gifts for a new baby: who sent what, and thank-you notes.',
    [['n', 'From'], ['g', 'Gift']], { toggle: { k: 'thanked', on: 'Thanked', note: 'Thank-you sent' }, count: '# gifts, % thanked', seed: [{ n: 'Aunt Rosa', g: 'Knitted blanket' }] });
  L('milkstash', 'Milk Stash', 'droplet', Z.b, '42 oz in the freezer.', 'Frozen breast milk bags, oldest first, so nothing goes to waste.',
    [['d', 'Pumped', 'date'], ['oz', 'Ounces', 'number', ' oz']], { sort: { k: 'd' }, right: 'oz', toggle: { k: 'used', on: 'Used', note: 'Used' }, count: '# bags', seed: [{ d: D(-20), oz: 4 }, { d: D(-12), oz: 5 }] });
  L('whoswhere', 'Who’s Where This Week', 'calendar', Z.o, 'Tue: Leo swim 5 pm, Dad picks up.', 'Everyone’s activities this week and who’s driving.',
    [['w', 'What'], ['d', 'Day', 'date'], ['t', 'Time', 'time'], ['p', 'Who takes them']], { group: 'd', sort: { k: 't' }, pastFade: 'd', seed: [{ w: 'Leo swim', d: D(1), t: '17:00', p: 'Dad' }, { w: 'Maya piano', d: D(2), t: '16:30', p: 'Mum' }] });
  L('weddinggifts', 'Wedding Gifts', 'gift', Z.y, '64 gifts, 40 notes written.', 'Wedding gifts received and thank-you notes sent.',
    [['n', 'From'], ['g', 'Gift']], { toggle: { k: 'thanked', on: 'Thanked', note: 'Thank-you sent' }, count: '# gifts, % thanked', seed: [] });
  L('condolences', 'Condolences Received', 'heart', Z.k, 'Flowers from the Parks.', 'Cards, flowers and meals people sent, so you can thank them when you’re ready.',
    [['n', 'From'], ['w', 'What they sent']], { toggle: { k: 'thanked', on: 'Thanked', note: 'Thanked' }, count: '# kindnesses', seed: [] });
  L('teachers', 'Teachers and Coaches', 'graduation-cap', Z.i, 'Ms Patel, Year 3.', 'Your kids’ teachers, coaches and tutors, with how to reach them.',
    [['n', 'Name'], ['r', 'Role, e.g. Maya’s teacher'], ['c', 'Phone or email']], { sort: { k: 'n' }, count: '# people', seed: [{ n: 'Ms Patel', r: 'Maya’s teacher', c: '' }, { n: 'Coach Dan', r: 'Leo’s soccer', c: '' }] });
  L('kidsfriends', 'Kids’ Friends', 'users', Z.g, 'Ava’s mum: Jen, 555-0102.', 'Your kids’ friends and their parents’ details, for playdates and pick-ups.',
    [['n', 'Friend'], ['p', 'Parent'], ['c', 'Phone', 'tel'], ['note', 'Allergies, address']], { sort: { k: 'n' }, count: '# friends', seed: [{ n: 'Ava', p: 'Jen', c: '', note: '' }] });
  L('familyallergies', 'Family Allergies', 'heart-pulse', Z.r, 'Leo: peanuts (EpiPen).', 'Everyone’s allergies and reactions, to share with sitters, schools and hosts.',
    [['n', 'Who'], ['a', 'Allergy'], ['r', 'Reaction and what to do']], { group: 'n', count: '# allergies', seed: [{ n: 'Leo', a: 'Peanuts', r: 'EpiPen in bag, call 911' }] });
  L('thingstotell', 'Things to Tell', 'message-circle', Z.te, 'Tell Mum about the new job.', 'News and stories you want to remember to share with someone next time you talk.',
    [['n', 'What'], ['w', 'Tell who']], { group: 'w', toggle: { k: 'done', on: 'Told', note: 'Told' }, seed: [{ n: 'The new job', w: 'Mum' }, { n: 'That podcast', w: 'Sam' }] });
  L('familygoals', 'Family Goals', 'target', Z.v, 'Camp in 3 national parks.', 'Goals you’re working on together as a family this year.',
    [['n', 'Goal'], ['w', 'By when']], { toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# goals, % done', seed: [{ n: 'Camp in 3 national parks', w: 'August' }, { n: 'Dinner together 5 nights a week', w: 'Ongoing' }] });

  N('babyweight', 'Baby Weight', 'baby', Z.p, '14 lb 2 oz at 3 months.', 'Log your baby’s weight at home or at check-ups.',
    { placeholder: 'Pounds, e.g. 14.1', unit: 'lb', latest: 'Latest weight', note: 'Where weighed', days: 30 });

  G('bathnewborn', 'Bathing a Newborn', 'droplets', Z.b, 'Sponge baths until the cord falls off.', 'How to bath a newborn safely.',
    '2 or 3 baths a week is plenty.', [['Before', [['Room', 'Warm, no drafts'], ['Water', 'About 100°F (38°C); test with your elbow'], ['Ready', 'Towel, clean nappy and clothes within reach']]],
      ['Bath', [['Sponge baths', 'Until the cord stump falls off'], ['Hold', 'Support head and neck the whole time'], ['Wash', 'Face first with plain water, then body'], ['Never', 'Leave baby alone, even for a second']]]]);
  G('swaddle', 'How to Swaddle', 'baby', Z.te, 'Snug at the chest, loose at the hips.', 'Steps to swaddle a newborn, and when to stop.',
    'Stop once baby starts trying to roll.', [['Steps', [['1', 'Blanket in a diamond, fold top corner down'], ['2', 'Baby on back, shoulders at the fold'], ['3', 'Right arm down, wrap left side across, tuck'], ['4', 'Bring bottom up loosely over feet'], ['5', 'Left arm down, wrap right side across, tuck']]],
      ['Safety', [['Hips', 'Room for legs to bend'], ['Chest', 'Two fingers fit between blanket and chest'], ['Sleep', 'Always on their back']]]]);
  G('safesleep', 'Safe Sleep for Babies', 'moon', Z.v, 'Back to sleep, bare crib.', 'Safe sleep guidance to lower the risk of SIDS.',
    'ABC: Alone, on their Back, in a Crib.', [['Do', [['Back', 'Every sleep, naps too'], ['Firm, flat mattress', 'Fitted sheet only'], ['Room-share', 'Same room, own bed, first 6 months'], ['Sleep sack', 'Instead of loose blankets'], ['Smoke-free', 'Home and car']]],
      ['Don’t', [['Pillows, bumpers, toys', 'Nothing in the crib'], ['Sofa or armchair sleep', 'Very dangerous'], ['Overheating', 'Dress in one more layer than you'], ['Inclined sleepers', 'Not safe for sleep']]]]);
  G('teething', 'Teething Relief', 'smile', Z.y, 'Cold teething ring.', 'Ways to soothe a teething baby.',
    'Teeth often start around 6 months.', [['Try', [['Cold teething ring', 'From the fridge, not the freezer'], ['Clean finger', 'Rub the gums'], ['Cold washcloth', 'To chew on'], ['Cuddles', 'Extra comfort']]],
      ['Avoid', [['Teething gels with benzocaine', 'Not for babies'], ['Amber necklaces', 'Choking risk'], ['Frozen hard things', 'Can hurt gums']]], ['Call the doctor', [['High fever', 'Teething doesn’t cause high fevers']]]]);
  G('kitchenjobs', 'Kitchen Jobs by Age', 'utensils', Z.o, 'Age 5: crack eggs.', 'What kids can help with in the kitchen at each age.',
    'Always with a grown-up nearby.', [['By age', [['2 to 3', 'Wash veg, tear lettuce, stir cold things'], ['4 to 5', 'Crack eggs, measure, spread butter, cut soft food with a butter knife'], ['6 to 7', 'Peel, grate cheese, simple recipes'], ['8 to 9', 'Use a small knife with care, open cans, oven with help'], ['10 to 12', 'Follow recipes, use the stove with supervision'], ['13+', 'Cook simple meals alone']]]]);
  G('lifeskills', 'Life Skills by Age', 'list-checks', Z.g, 'Age 8: make their own lunch.', 'Everyday skills kids can learn as they grow.',
    'A rough guide; kids differ.', [['By age', [['3 to 5', 'Dress themselves, tidy toys, set the table'], ['6 to 8', 'Make bed, pack school bag, simple snacks'], ['9 to 11', 'Make lunch, do laundry with help, manage pocket money'], ['12 to 14', 'Cook a simple meal, use public transport, babysit siblings'], ['15 to 18', 'Budget, job, book appointments, fix small things, drive']]]]);
  G('parentneedshelp', 'Signs a Parent Needs Help', 'heart', Z.k, 'Unopened mail piling up.', 'Signs an older parent may need more support at home.',
    'Talk gently, and involve them in decisions.', [['Signs', [['House', 'Clutter, spoiled food, unpaid bills'], ['Body', 'Weight loss, bruises, trouble walking'], ['Memory', 'Missed appointments, repeating questions'], ['Medicines', 'Missed or doubled doses'], ['Driving', 'New dents, getting lost'], ['Mood', 'Withdrawn, stopped hobbies']]],
      ['Next steps', [['Talk', 'With them, then with siblings'], ['Doctor', 'Go to a visit together'], ['Help', 'Meals, cleaning, medical alert device']]]]);
  G('endoflife', 'Talking About End-of-Life Wishes', 'message-circle', Z.k, 'Start with “Have you thought about…?”', 'How to start a conversation about end-of-life wishes with someone you love.',
    'It’s a gift to the people you love.', [['Start', [['Pick a calm time', 'Not during a crisis'], ['Open gently', '“I’ve been thinking about the future…”'], ['Share your own', 'It makes it easier for them']]],
      ['Cover', [['Medical care', 'What matters most to them'], ['Who decides', 'Healthcare proxy'], ['Where', 'Home, hospital, hospice'], ['After', 'Funeral wishes, documents']]]]);
  G('makingfriends', 'Making Friends as an Adult', 'users', Z.te, 'Join something that meets weekly.', 'Ideas for making new friends after school and university.',
    'Friendship takes time; keep showing up.', [['Where', [['Weekly groups', 'Clubs, classes, teams, choirs'], ['Volunteering', 'Same people, shared purpose'], ['Work', 'Lunch with a colleague'], ['Neighbours', 'Say yes to block parties'], ['Apps', 'Friend-finding apps exist too']]],
      ['How', [['Repeat contact', 'Seeing people often matters most'], ['Make the invite', 'Coffee, a walk, a game night'], ['Follow up', 'Text after you meet']]]]);
  G('goodguest', 'Being a Good Guest', 'house', Z.p, 'Bring something. Offer to help.', 'Manners for dinners, parties and staying over.',
    'Leave them glad you came.', [['Tips', [['RSVP', 'And stick to it'], ['Arrive', 'On time, not early'], ['Bring', 'A small gift'], ['Diets', 'Tell them ahead, don’t surprise them'], ['Help', 'Offer to clear plates'], ['Leave', 'Read the room; don’t overstay'], ['Overnight', 'Strip the bed, tidy up'], ['After', 'Thank-you message the next day']]]]);
  G('goodhost', 'Being a Good Host', 'utensils', Z.g, 'Ask about allergies first.', 'Tips for hosting so everyone has a good time, including you.',
    'Guests remember how you made them feel.', [['Tips', [['Ask', 'About allergies and diets'], ['Prep', 'Make-ahead food so you’re not stuck in the kitchen'], ['Welcome', 'Drink in hand within minutes'], ['Introduce', 'Connect guests with something in common'], ['Comfort', 'Show coats, toilets and Wi-Fi'], ['Relax', 'Things will go wrong; laugh it off']]]]);
  G('thankyounote', 'Writing a Thank-You Note', 'mail', Z.y, 'Thank, mention the gift, say how you’ll use it.', 'A simple shape for a thank-you note.',
    'Send within two weeks.', [['Shape', [['Greeting', 'Dear Aunt Rosa,'], ['Thank', 'Thank you so much for the lovely blanket.'], ['Detail', 'It’s already on the sofa, and the cat approves.'], ['Connection', 'It was so good to see you at the party.'], ['Close', 'Love, Sam']]],
      ['Money gifts', [['Say', 'How you’ll use it, not the amount']]]]);
  G('dogbody', 'Dog Body Language', 'dog', Z.am, 'Yawning can mean stress.', 'What a dog’s body is telling you.',
    'Look at the whole dog, not just the tail.', [['Happy', [['Loose, wiggly body', 'Relaxed'], ['Play bow', 'Wants to play'], ['Soft eyes', 'Calm']]], ['Stressed', [['Yawning, lip licking', 'Uneasy'], ['Whale eye', 'Whites of the eyes showing'], ['Tail tucked', 'Scared'], ['Turning away', 'Wants space']]], ['Warning', [['Stiff body, still', 'Back off'], ['Growling', 'Never punish it; it’s a warning'], ['Raised hackles', 'Aroused, not always aggressive']]]]);
  G('catbody', 'Cat Body Language', 'cat', Z.v, 'Slow blink: “I trust you.”', 'What your cat is trying to tell you.',
    'Cats talk with their tail and eyes.', [['Happy', [['Tail up', 'Friendly greeting'], ['Slow blink', 'Trust; blink back'], ['Kneading', 'Content'], ['Belly up', 'Trust, but not always a rub invitation']]], ['Unhappy', [['Tail flicking', 'Annoyed'], ['Ears flat', 'Scared or angry'], ['Puffed tail', 'Frightened'], ['Hiding', 'Stressed or unwell']]]]);
  G('petholidays', 'Pet-Safe Holidays', 'gift', Z.r, 'Tinsel and chocolate: keep away.', 'Holiday hazards for pets, all year.',
    'Most vet emergencies peak around holidays.', [['Holidays', [['Christmas', 'Tinsel, ornaments, chocolate, lilies, tree water'], ['Halloween', 'Sweets, xylitol, costumes, door opening'], ['Fourth of July', 'Fireworks: keep pets in, ID tags on'], ['Thanksgiving', 'Bones, onions, fatty scraps'], ['Easter', 'Lilies (deadly to cats), chocolate, plastic grass']]]]);
  G('seniorpet', 'Senior Pet Care', 'paw-print', Z.br, 'Vet visits twice a year.', 'Looking after an older dog or cat.',
    'Dogs and cats are seniors from about 7 to 10.', [['Care', [['Vet', 'Twice a year, with blood tests'], ['Food', 'Senior diet, watch weight'], ['Joints', 'Ramps, rugs on slippery floors, soft beds'], ['Teeth', 'Dental care matters'], ['Exercise', 'Shorter, gentler, more often']]],
      ['Watch for', [['Drinking more', 'Kidneys or diabetes'], ['Lumps', 'Get them checked'], ['Confusion', 'Can be like dementia']]]]);

  C('postpartum', 'Postpartum Recovery Kit', 'heart', Z.p, 'Pads, peri bottle, snacks.', 'Things to have ready for recovery after giving birth.',
    'Set up a station in the bathroom and by your bed.', [['Recovery', ['Maternity pads', 'Peri bottle', 'Cooling pads', 'Stool softener', 'Comfortable high-waist underwear', 'Pain reliever (ask your doctor)']], ['Feeding', ['Nursing bras', 'Nipple cream', 'Water bottle', 'Snacks within reach']], ['Support', ['Meals in the freezer', 'Someone to call', 'Know signs of postpartum depression']]]);
  C('registry', 'Baby Registry Basics', 'baby', Z.y, 'Car seat, crib, monitor.', 'The basics to put on a baby registry.',
    'Skip gadgets until you know you need them.', [['Must-haves', ['Car seat', 'Crib or bassinet', 'Fitted crib sheets', 'Stroller', 'Diapers and wipes', 'Sleep sacks', 'Baby bath', 'Bottles']], ['Nice to have', ['Baby carrier', 'Monitor', 'Bouncer', 'Play mat', 'White noise machine', 'Breast pump']]]);
  C('movingoutskills', 'Life Skills Before Moving Out', 'key', Z.b, 'Can they do laundry and a budget?', 'Skills to check a young adult has before living on their own.',
    'Practise at home first.', [['Money', ['Make a budget', 'Pay bills on time', 'Use a bank account and card safely', 'Understand credit']], ['Home', ['Cook 5 simple meals', 'Do laundry', 'Clean a bathroom', 'Unclog a toilet', 'Basic toolkit use']], ['Life', ['Book a doctor’s appointment', 'Refill a prescription', 'Read a lease', 'What to do in an emergency']]]);
  C('fallproof', 'Fall-Proofing a Home', 'house', Z.r, 'Grab bars and night lights.', 'Make a home safer for older adults.',
    'Most falls happen at home.', [['Floors', ['Remove loose rugs', 'Clear cords and clutter', 'Non-slip mats in the bath']], ['Light', ['Night lights to the bathroom', 'Switches at both ends of stairs', 'Brighter bulbs']], ['Support', ['Grab bars by toilet and shower', 'Handrails on both sides of stairs', 'Shower chair', 'Raise often-used things to waist height']]]);
  C('assistedliving', 'Moving a Parent to Assisted Living', 'house', Z.k, 'Tour three places.', 'Steps when a parent moves into assisted living.',
    'Include them in every decision you can.', [['Choose', ['Tour at least three places', 'Ask about staff ratios and care levels', 'Read the contract and fees', 'Check inspection reports', 'Eat a meal there']], ['Move', ['Measure the new room', 'Bring familiar things and photos', 'Label clothes', 'Set up medicines with staff']], ['After', ['Visit often at first', 'Meet the staff', 'Check in on how they feel']]]);
  C('caregiverselfcare', 'Caregiver Self-Care', 'heart', Z.te, 'Ask for one hour of help this week.', 'Small ways for caregivers to look after themselves too.',
    'You can’t pour from an empty cup.', [['This week', ['Ask someone for an hour of help', 'Get outside for 15 minutes', 'Eat one proper meal sitting down', 'Call a friend', 'Go to bed on time']], ['Longer term', ['Look into respite care', 'Join a caregiver support group', 'Keep your own doctor appointments', 'Know your limits']]]);
  C('petdies', 'When a Pet Dies', 'paw-print', Z.k, 'Be gentle with yourself.', 'Practical steps and comfort when a pet dies.',
    'Grief for a pet is real grief.', [['Practical', ['Decide burial or cremation', 'Tell the vet and microchip company', 'Cancel pet insurance and deliveries', 'Tell family, especially kids, simply and honestly']], ['Remember', ['Keep their collar or a paw print', 'Make a photo book', 'Plant something', 'Donate food and toys to a shelter']]]);

  P('dogactivities', 'Things to Do with Your Dog', 'dog', Z.am, 'Sniff walk somewhere new.', 'Ideas to keep a dog happy and busy.',
    'A tired dog is a happy dog.', 'Pick one', ['Sniff walk somewhere new', 'Hide treats around the house', 'Teach a new trick', 'Puzzle feeder', 'Dog-friendly café', 'Fetch at the park', 'Hike a dog-friendly trail', 'Swim at a dog beach', 'Playdate with a dog friend', 'Frozen treat in a toy'], 'Add an idea');

  return list;
});

/* ---------- Holidays, school, growing up and family numbers ---------- */

add(46, (doc) => {
  const { list, L, G, C, P, K } = kit(doc, 'people');
  const dd = `const day = (id) => { const x = $(id).value; return x ? new Date(x + 'T00:00') : null; };`;

  K('agediff', 'Age Difference', 'users', Z.b, '3 years, 4 months apart.', 'The exact age gap between two people.',
    '', f('a', 'First birthday', '1990-04-12', DATE) + f('b', 'Second birthday', '1993-08-20', DATE),
    M('d', 'Age gap'), dd + `
function go() { let a = day('a'), b = day('b'); if (!a || !b) return put('d', '–'); if (a > b) [a, b] = [b, a]; let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(); if (b.getDate() < a.getDate()) m--; put('d', Math.floor(m / 12) + ' years, ' + (m % 12) + ' months'); }`);
  K('babyage', 'Baby Age', 'baby', Z.p, '14 weeks, or 3 months.', 'Your baby’s age in days, weeks and months.',
    '', f('b', 'Birthday', D(-98), DATE, true),
    R('dy', 'Days') + R('wk', 'Weeks') + M('mo', 'Months'), dd + `
function go() { const b = day('b'); if (!b) return; const ds = Math.floor((new Date() - b) / 864e5), n = new Date(); let m = (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth(); if (n.getDate() < b.getDate()) m--; put('dy', ds); put('wk', Math.floor(ds / 7) + ' weeks, ' + (ds % 7) + ' days'); put('mo', Math.max(0, m) + ' months'); }`);
  K('halfbirthday', 'Half Birthday', 'cake', Z.y, 'Half birthday: October 12.', 'When someone’s half birthday falls, for summer and holiday babies.',
    '', f('b', 'Birthday', '2018-04-12', DATE, true),
    M('h', 'Half birthday'), dd + `
function go() { const b = day('b'); if (!b) return; const h = new Date(2000, b.getMonth() + 6, b.getDate()); put('h', h.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })); }`);
  K('schoolgrade', 'School Grade by Birthday', 'graduation-cap', Z.i, 'Born March 2019: kindergarten in fall 2024.', 'Which US school grade a child is in, by birthday and cut-off.',
    'Cut-off dates vary by state; September 1 is common.', f('b', 'Birthday', '2019-03-14', DATE) + f('c', 'Cut-off', '9', o([['9', 'September 1'], ['10', 'October 1'], ['12', 'December 1'], ['8', 'August 1']])),
    R('k', 'Starts kindergarten') + M('g', 'Grade this school year'), dd + `
function go() { const b = day('b'); if (!b) return; const c = +$('c').value - 1; const ky = b.getFullYear() + 5 + (b.getMonth() >= c ? 1 : 0); const n = new Date(), sy = n.getMonth() >= 7 ? n.getFullYear() : n.getFullYear() - 1; const g = sy - ky; put('k', 'Fall ' + ky); put('g', g < 0 ? 'Not in school yet (' + -g + (g === -1 ? ' year' : ' years') + ' to go)' : g === 0 ? 'Kindergarten' : g > 12 ? 'Finished high school' : 'Grade ' + g); }`);
  K('yearstogether', 'Years Together', 'heart', Z.p, '7 years, 3 months, 12 days.', 'How long you’ve been together or married, and the next anniversary.',
    '', f('d', 'The date', '2018-06-16', DATE, true),
    R('days', 'Days') + R('next', 'Next anniversary') + M('t', 'Together'), dd + `
function go() { const d = day('d'); if (!d) return; const n = new Date(); let m = (n.getFullYear() - d.getFullYear()) * 12 + n.getMonth() - d.getMonth(); if (n.getDate() < d.getDate()) m--; const last = new Date(d); last.setMonth(d.getMonth() + m); const ex = Math.floor((n - last) / 864e5); put('t', Math.floor(m / 12) + ' years, ' + (m % 12) + ' months, ' + ex + ' days'); put('days', Math.floor((n - d) / 864e5).toLocaleString()); let nx = new Date(n.getFullYear(), d.getMonth(), d.getDate()); if (nx < n) nx.setFullYear(nx.getFullYear() + 1); put('next', nx.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + ' (' + (nx.getFullYear() - d.getFullYear()) + ')'); }`);
  K('adultheight', 'Adult Height Guess', 'ruler', Z.g, 'About 5′10″, give or take 3 inches.', 'A rough guess of a child’s adult height from the parents’ heights (mid-parental method).',
    'Just for fun; plus or minus about 4 inches.', f('m', 'Mother’s height (in)', 65) + f('fa', 'Father’s height (in)', 70) + f('s', 'Child', 'b', o([['b', 'Boy'], ['g', 'Girl']])),
    M('h', 'Adult height, roughly'), `function go() { const h = (v('m') + v('fa') + ($('s').value === 'b' ? 5 : -5)) / 2; put('h', Math.floor(h / 12) + '′' + Math.round(h % 12) + '″ (' + num(h * 2.54, 0) + ' cm)'); }`);
  K('partysize', 'Kids’ Party Size', 'party-popper', Z.o, 'Turning 6: about 7 guests.', 'How many friends to invite, using the age-plus-one rule, plus food amounts.',
    'A rule of thumb for calmer parties.', f('a', 'Age they’re turning', 6) + f('x', 'Siblings or extras', 2),
    R('pz', 'Pizza (slices 2 a kid)') + R('cu', 'Cupcakes') + M('g', 'Guests to invite'), `function go() { const g = v('a') + 1, t = g + v('x') + 1; put('g', g); put('pz', Math.ceil(t * 2 / 8) + ' pizzas'); put('cu', t + 2); }`);

  G('generations', 'Which Generation?', 'users', Z.br, 'Born 1990: Millennial.', 'The usual birth years for each generation (they vary by source).',
    'Approximate ranges.', [['Generations', [['Silent Generation', '1928 to 1945'], ['Baby Boomers', '1946 to 1964'], ['Generation X', '1965 to 1980'], ['Millennials', '1981 to 1996'], ['Generation Z', '1997 to 2012'], ['Generation Alpha', '2013 to 2024'], ['Generation Beta', '2025 onwards']]]]);
  G('studytips', 'Study Tips for Kids', 'book-open', Z.i, 'Short sessions beat cramming.', 'Study habits that actually help children and teens learn.',
    'Little and often.', [['Tips', [['Same place, same time', 'A study routine'], ['Short bursts', '25 minutes, then 5 off'], ['Test yourself', 'Flashcards beat re-reading'], ['Spread it out', 'A little each day before a test'], ['Teach it', 'Explain it to someone'], ['Phone away', 'In another room'], ['Sleep', 'Memory sets in overnight']]]]);
  G('financialaid', 'Financial Aid Basics', 'graduation-cap', Z.g, 'Fill in the FAFSA every year.', 'How US college financial aid works.',
    'Apply even if you think you won’t qualify.', [['Kinds', [['Grants', 'Free money based on need'], ['Scholarships', 'Free money for merit, talent or background'], ['Work-study', 'Part-time campus jobs'], ['Federal loans', 'Lower rates, repayment options'], ['Private loans', 'Last resort']]],
      ['Steps', [['1', 'FAFSA opens each fall; file early'], ['2', 'Some schools also need the CSS Profile'], ['3', 'Compare award letters'], ['4', 'Appeal if circumstances changed']]]]);
  G('positivediscipline', 'Positive Discipline', 'smile', Z.te, 'Connect before you correct.', 'Calm, firm ways to guide children’s behaviour.',
    'Kind and firm at the same time.', [['Ideas', [['Connect first', 'Get down to their level'], ['Clear limits', 'Few rules, kept consistently'], ['Natural consequences', 'Forgot coat, feels cold'], ['Logical consequences', 'Related, respectful, reasonable'], ['Choices', 'Two options you’re fine with'], ['Catch them being good', 'Notice what you want more of'], ['Repair', 'Say sorry when you lose your cool too']]]]);
  G('praisekids', 'Praising Kids Well', 'star', Z.y, '“You worked so hard on that.”', 'Praise that builds effort and confidence.',
    'Praise the effort, not just the result.', [['Try', [['Effort', '“You kept trying even when it was hard.”'], ['Specific', '“I love the colours you picked for the sky.”'], ['Strategy', '“Breaking it into steps really worked.”'], ['Kindness', '“That was kind, sharing with your brother.”']]], ['Use less', [['“You’re so smart”', 'Can make kids avoid challenges'], ['“Good job” on everything', 'Loses meaning']]]]);
  G('bullied', 'If Your Child Is Bullied', 'heart', Z.r, 'Listen, write it down, talk to school.', 'Steps to take if your child is being bullied.',
    'Tell them it’s not their fault.', [['At home', [['Listen', 'Stay calm, thank them for telling you'], ['Write it down', 'Dates, what happened, who'], ['Don’t', 'Tell them to fight back or ignore it'], ['Practise', 'Simple responses and walking away']]],
      ['With school', [['Contact', 'Teacher first, then the head'], ['Ask', 'What’s the plan and how will you check in?'], ['Online bullying', 'Screenshots, block, report']]]]);
  G('pubertytalk', 'Talking About Puberty', 'message-circle', Z.v, 'Start before it starts, around 8.', 'Tips for talking with kids about puberty.',
    'Lots of small talks beat one big one.', [['Tips', [['Start early', 'Around 8 to 9'], ['Use real words', 'For body parts'], ['Books help', 'Read one together or leave it out'], ['Car talks', 'Side by side feels less awkward'], ['Cover', 'Body changes, hygiene, feelings, periods, consent'], ['Normalise', 'Everyone’s timing differs'], ['Keep the door open', '“No question is weird”']]]]);

  C('hanukkah', 'Hanukkah Prep', 'sparkles', Z.b, 'Candles: 44 for 8 nights.', 'Getting ready for the eight nights of Hanukkah.',
    'You need 44 candles for all eight nights.', [['Before', ['Menorah polished', 'Candles (44)', 'Gifts for each night', 'Dreidels and gelt']], ['Food', ['Potatoes for latkes', 'Oil', 'Applesauce and sour cream', 'Sufganiyot (doughnuts)']], ['Nights', ['Invite family for a night', 'Practise the blessings']]]);
  C('passover', 'Passover Seder', 'utensils', Z.y, 'Seder plate, matzah, Haggadahs.', 'Getting ready to host a Passover seder.',
    'Clean out chametz before it starts.', [['Before', ['Remove chametz', 'Haggadahs for everyone', 'Matzah', 'Wine and grape juice', 'Guest list']], ['Seder plate', ['Shank bone', 'Egg', 'Bitter herbs', 'Charoset', 'Karpas (parsley)', 'Salt water']], ['Extras', ['Elijah’s cup', 'Hide the afikoman', 'Prize for finding it']]]);
  C('diwali', 'Diwali Prep', 'sparkles', Z.o, 'Diyas, rangoli, sweets.', 'Getting ready for Diwali.',
    'Clean and decorate before the day.', [['Home', ['Deep clean', 'Rangoli at the door', 'Diyas and lights', 'Flowers']], ['Celebrate', ['New clothes', 'Sweets to share', 'Puja items', 'Gifts for family', 'Call relatives far away']]]);
  C('lunarnewyear', 'Lunar New Year Prep', 'gift', Z.r, 'Red envelopes, clean before, not on the day.', 'Getting ready for Lunar New Year.',
    'Clean before New Year’s Day to sweep away bad luck.', [['Before', ['Clean the house', 'Haircuts done', 'Red decorations', 'Red envelopes with new notes', 'Oranges and sweets']], ['Food', ['Dumplings', 'Fish (for abundance)', 'Noodles (long life)', 'Rice cakes']], ['Day', ['Visit family', 'New clothes', 'Don’t sweep or wash hair']]]);
  C('eid', 'Eid Preparations', 'moon', Z.g, 'Zakat al-Fitr paid before prayer.', 'Getting ready for Eid al-Fitr or Eid al-Adha.',
    'Plan the day around Eid prayer.', [['Before', ['Pay zakat al-Fitr (Eid al-Fitr)', 'New or best clothes', 'Gifts and money for children', 'Plan visits']], ['Day', ['Eid prayer', 'Sweet breakfast', 'Visit family and friends', 'Special meal', 'Call those far away']]]);
  C('easterprep', 'Easter Prep', 'sun', Z.p, 'Eggs dyed, baskets ready.', 'Getting ready for Easter with the family.',
    'Hide eggs the night before.', [['Before', ['Dye eggs', 'Baskets', 'Plastic eggs and fillers', 'Outfits', 'Plan the meal']], ['Day', ['Egg hunt', 'Church service if you go', 'Easter lunch or brunch', 'Count the eggs found!']]]);
  C('newyearseve', 'New Year’s Eve Party', 'party-popper', Z.i, 'Midnight countdown on the TV.', 'Planning a New Year’s Eve party at home.',
    'Plan transport home for guests.', [['Plan', ['Invite guests', 'Snacks that can sit out', 'Drinks and alcohol-free options', 'Midnight toast drinks']], ['Fun', ['Countdown on TV or online', 'Noisemakers and hats', 'Resolution cards', 'Games for before midnight']], ['Safety', ['Rides home arranged', 'Water and food out late']]]);
  C('julyfourth', 'Fourth of July BBQ', 'flag', Z.r, 'Burgers, flags, sparklers.', 'Planning a Fourth of July cookout.',
    'Check local fireworks rules.', [['Food', ['Burgers and hot dogs', 'Buns and toppings', 'Corn', 'Watermelon', 'Potato salad', 'Ice and drinks']], ['Fun', ['Lawn games', 'Flags and decorations', 'Sparklers (bucket of water)', 'Spot for watching fireworks']], ['Pets', ['Keep them inside during fireworks']]]);
  C('biggame', 'Big Game Party', 'trophy', Z.g, 'Wings, dips, squares board.', 'Hosting a party for the big football game.',
    'Kick-off snacks out before the game starts.', [['Food', ['Wings', 'Dips and chips', 'Sliders', 'Veggie tray', 'Desserts', 'Drinks']], ['Setup', ['Seats facing the TV', 'Check the stream works', 'Napkins and plates', 'Bin bags']], ['Fun', ['Squares board', 'Commercial bingo', 'Halftime snacks refill']]]);
  C('kwanzaa', 'Kwanzaa Prep', 'sparkles', Z.g, 'Kinara with 7 candles.', 'Getting ready for the seven days of Kwanzaa.',
    'A principle for each day.', [['Table', ['Mkeka (mat)', 'Kinara', '7 candles: 3 red, 1 black, 3 green', 'Unity cup', 'Fruit and corn']], ['Celebrate', ['Learn the seven principles', 'Handmade gifts', 'Karamu feast on Dec 31', 'Invite family']]]);
  C('senioryear', 'Senior Year Checklist', 'graduation-cap', Z.b, 'Applications, FAFSA, prom, cap and gown.', 'The big things to do in the last year of high school.',
    'Keep a calendar of deadlines.', [['Fall', ['Finish college list', 'Ask for recommendation letters', 'Write essays', 'Submit early applications', 'File the FAFSA']], ['Winter', ['Regular applications', 'Scholarship applications', 'Keep grades up']], ['Spring', ['Compare offers', 'Decide by May 1', 'Order cap and gown', 'Graduation photos', 'Thank teachers']]]);
  C('familyemergency', 'Family Emergency Plan', 'bell', Z.r, 'Meeting spot and out-of-town contact.', 'Make a plan so everyone knows what to do in an emergency.',
    'Practise it twice a year.', [['Plan', ['Meeting place near home', 'Meeting place outside the neighbourhood', 'Out-of-town contact everyone knows', 'Who picks up the kids from school', 'Plan for pets']], ['Share', ['Phone numbers on paper for each child', 'Teach kids to call 911', 'Copies of documents in a safe place', 'Sign up for local alerts']]]);
  C('homealone', 'Home Alone Ready?', 'house', Z.te, 'Knows your number by heart.', 'Is your child ready to stay home alone? Skills to check first.',
    'Start with short times. Check your state’s guidance.', [['Knows', ['Your phone number by heart', 'Address', 'How to call 911 and when', 'Not to open the door', 'What to say on the phone']], ['Can', ['Lock and unlock doors', 'Make a snack without the stove', 'Follow house rules without reminders', 'Handle a small problem calmly']], ['Set up', ['List of numbers by the door', 'Trusted neighbour', 'Check-in call time']]]);

  P('valentines', 'Valentine’s Ideas', 'heart', Z.r, 'Cook their favourite meal.', 'Ideas for Valentine’s Day, big or small.',
    'Thoughtful beats expensive.', 'Pick one', ['Cook their favourite meal', 'Write a love letter', 'Recreate your first date', 'Breakfast in bed', 'Stargazing picnic', 'Book a class together', 'A playlist of “your” songs', 'Jar of reasons you love them', 'Movie night with their pick', 'Weekend away'], 'Add an idea');
  P('mothersday', 'Mother’s Day Ideas', 'heart', Z.p, 'Brunch and a handmade card.', 'Ways to celebrate Mum on Mother’s Day.',
    'Give her a break and some love.', 'Pick one', ['Brunch she doesn’t cook', 'Handmade card from the kids', 'A day off from chores', 'Garden centre trip', 'Photo book', 'Spa treatment', 'Family walk', 'Letter from each kid', 'Her favourite flowers', 'Plan a whole day around her'], 'Add an idea');
  P('fathersday', 'Father’s Day Ideas', 'heart', Z.b, 'Breakfast and a round of mini golf.', 'Ways to celebrate Dad on Father’s Day.',
    'Time together is the gift.', 'Pick one', ['Big breakfast', 'Mini golf or bowling', 'Barbecue', 'Handmade card', 'Fishing trip', 'His favourite film', 'Car wash done by the kids', 'Hike', 'Game day together', 'Letter from each kid'], 'Add an idea');
  P('partythemes', 'Kids’ Party Themes', 'party-popper', Z.o, 'Dinosaur dig party.', 'Birthday party theme ideas for kids.',
    'Let the birthday kid choose.', 'Pick a theme', ['Dinosaur dig', 'Space', 'Under the sea', 'Superheroes', 'Art party', 'Pirates', 'Camping', 'Science lab', 'Pyjama party', 'Sports day'], 'Add a theme');
  P('dayout', 'Family Day Out Ideas', 'map', Z.te, 'Pick-your-own farm.', 'Ideas for a family day out.',
    'Something everyone will enjoy.', 'Pick one', ['Pick-your-own farm', 'Zoo or aquarium', 'Beach or lake', 'Science museum', 'Hike to a waterfall', 'Bike trail', 'Train ride', 'Children’s museum', 'Picnic and playground', 'Mini golf'], 'Add an idea');

  L('schoolprojects', 'School Projects', 'pencil', Z.y, 'Volcano due Thursday.', 'School projects, what’s needed and when they’re due.',
    [['n', 'Project'], ['w', 'Who'], ['d', 'Due', 'date'], ['s', 'Supplies needed']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Handed in', note: 'Handed in' }, seed: [{ n: 'Volcano model', w: 'Leo', d: D(5), s: 'Baking soda, clay' }] });
  L('tests', 'Tests and Quizzes', 'file-text', Z.i, 'Maths test Friday.', 'Upcoming tests, and the scores when they come back.',
    [['n', 'Test'], ['w', 'Who'], ['d', 'Date', 'date'], ['s', 'Score']], { sort: { k: 'd' }, dueIn: 'd', seed: [{ n: 'Maths, fractions', w: 'Maya', d: D(3), s: '' }] });
  L('recipestolearn', 'Recipes to Learn', 'utensils', Z.br, 'Grandma’s pierogi.', 'Family recipes to learn from relatives before they’re lost.',
    [['n', 'Recipe'], ['w', 'From']], { toggle: { k: 'done', on: 'Learned', note: 'Learned' }, count: '# recipes', seed: [{ n: 'Pierogi', w: 'Grandma' }, { n: 'Sunday gravy', w: 'Uncle Tony' }] });
  L('familytrips', 'Family Trips', 'map', Z.b, '12 trips, favourite: Maine 2024.', 'Trips you’ve taken as a family, with the best memory from each.',
    [['n', 'Where'], ['d', 'When', 'date'], ['m', 'Best memory'], ['r', 'Rating', 'stars']], { sort: { k: 'd', desc: true }, right: 'r', count: '# trips', seed: [{ n: 'Maine coast', d: D(-500), m: 'Lobster rolls on the dock', r: 5 }] });

  return list;
});
