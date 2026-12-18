// Shelf, part six: everyday apps for family and friends, and for out and about.
// Copy inside app code uses ’ so the template strings stay simple.
import { H } from './more-apps.js';

export function shelf6(doc) {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input,.row2 select{min-width:0}';
  const sel = 'select{font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule)}';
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
}
