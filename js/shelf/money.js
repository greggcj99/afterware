// The shelf: money. Each section returns its apps, as { key, cat, name, …, code }.
// Copy inside app code uses ’ so the template strings stay simple.
import { big, checklist, fieldCss, money, numlog, records, ref, result, seg, sel } from '../engines.js';
import { D, M, R, calc, f, o, shelfOf, H } from '../kit.js';
import { Z, kit } from '../kit2.js';

export const sections = [];
// Adds a section, with the Afterware version it arrived in.
const add = (since, apps) => sections.push({ since, apps });

/* ---------- More oddly specific tools ---------- */

add(39, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, css, body, js) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, css, body, H + js) });
  const two = '.row2{display:flex;gap:8px;flex:1;min-width:0}.row2 input{min-width:0}';

  /* ---------------- Out and about ---------------- */

  A('workmiles', 'money', 'Mileage', 'map', '#2f6fe4',
    '142 miles this month, $99.40 to claim.',
    'Log the miles you drive for work as you go. It adds up the month and works out what to claim at your rate, so the expense form takes a minute.',
    'mileage miles expenses expense work business drive driving claim reimburse rate tax',
    `.tot{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.tot div{padding:14px}.tot b{display:block;font:600 26px var(--serif)}.tot small{color:var(--mute);font-size:13px}
.rate{margin-top:10px;font-size:14px}.rate button{min-height:32px;padding:4px 10px;font-size:14px;margin-left:6px}${two}.row2 input:last-child{width:90px;flex:none}`,
    `<h1>Mileage</h1><div class="tot" id="tot"></div><div class="rate mute" id="rate"></div><div class="list" id="list"></div>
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

  return list;
});

/* ---------- Oddly specific tools for people and for yourself ---------- */

add(39, (doc) => {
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
  const money = `const $$ = (n) => { n = Math.round(n * 100) / 100; return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
`;
  const hm = `const hm = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
`;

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
});

/* ---------- More everyday apps ---------- */

add(42, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Money ---------------- */

  A('debtpayoff', 'money', 'Debt Payoff', 'chart-line', '#d93f4c', '$8,240 to go. Card first, then the car.',
    'List what you owe with each balance and interest rate. It orders them to pay off the highest interest first (or smallest balance first), and tracks your total as you pay.',
    'debt payoff pay off loans credit card snowball avalanche balance interest money',
    {
      css: `${big}${seg}.d{padding:14px 16px}.d .h{display:flex;justify-content:space-between;align-items:baseline}.d small{color:var(--mute)}.d .r{display:flex;gap:8px;margin-top:10px}.d .r button{flex:1;min-height:40px;padding:6px}.first{box-shadow:inset 3px 0 0 var(--accent),0 0 0 .5px rgba(35,32,27,.16)}
.add{flex-wrap:wrap}.add input{flex:1 1 28%;min-width:0}`,
      body: `<h1>Debt Payoff</h1><div class="card big"><span class="mute">Left to pay</span><b id="tot"></b><span class="mute" id="sub"></span></div><div class="seg" id="m"></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Debt"><input id="b" type="number" step="0.01" min="0" placeholder="Balance $"><input id="r" type="number" step="0.01" min="0" placeholder="Rate %"><button class="primary">Add</button></form>`,
      js: money + `let s = load('debtpayoff', { mode: 'rate', paid: 1860, d: [{ n: 'Credit card', b: 3120, r: 24.9 }, { n: 'Car loan', b: 4400, r: 6.4 }, { n: 'Store card', b: 720, r: 29.9 }] });
function render() {
  const live = s.d.filter((x) => x.b > 0);
  s.d.sort((a, b) => (b.b > 0) - (a.b > 0) || (s.mode === 'rate' ? b.r - a.r : a.b - b.b));
  $('tot').textContent = $$(live.reduce((a, x) => a + x.b, 0)); $('sub').textContent = $$(s.paid) + ' paid off so far';
  $('m').innerHTML = [['rate', 'Highest interest first'], ['small', 'Smallest first']].map(([k, n]) => '<button data-m="' + k + '" class="' + (k === s.mode ? 'on' : '') + '">' + n + '</button>').join('');
  $('list').innerHTML = s.d.map((x, i) => '<div class="card d' + (i === 0 && x.b > 0 ? ' first' : '') + '"><div class="h"><b>' + esc(x.n) + '</b><b>' + (x.b > 0 ? $$(x.b) : 'Paid off') + '</b></div><small>' + x.r + '% interest' + (i === 0 && x.b > 0 ? ' · pay this one first' : '') + '</small>' + (x.b > 0 ? '<div class="r"><button data-p="' + i + '">Made a payment</button><button class="x" data-x="' + i + '">✕</button></div>' : '') + '</div>').join('') || '<p class="empty">Add what you owe.</p>';
}
$('m').onclick = (e) => { const m = e.target.dataset.m; if (m) { s.mode = m; keep('debtpayoff', s); render(); } };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.p && s.d[d.p]) { const v = parseFloat(prompt('Payment amount, $')); if (v > 0) { const p = Math.min(v, s.d[d.p].b); s.d[d.p].b = Math.round((s.d[d.p].b - p) * 100) / 100; s.paid += p; } } if (d.x && confirm('Remove ' + s.d[d.x].n + '?')) s.d.splice(d.x, 1); keep('debtpayoff', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), b = +$('b').value; if (!n || !b) return; s.d.push({ n, b, r: +$('r').value || 0 }); $('n').value = $('b').value = $('r').value = ''; keep('debtpayoff', s); render(); };
render();`,
    });

  A('networth', 'money', 'Net Worth', 'chart-bar', '#178a4e', 'What you own minus what you owe.',
    'List your accounts and what you own, and what you owe. It shows your net worth, and each time you save a snapshot it adds a point to your progress over time.',
    'net worth assets liabilities savings accounts debt money wealth finances progress',
    {
      css: `${big}${seg}.amt{font-weight:600;white-space:nowrap}.neg{color:#b8441f}h2{font:600 18px var(--serif);margin:20px 0 0}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}${sel}`,
      body: `<h1>Net Worth</h1><div class="card big"><span class="mute">Net worth</span><b id="nw"></b><span class="mute" id="sub"></span></div><button id="snap" style="width:100%;margin-top:12px">Save a snapshot</button>
<h2>You own</h2><div class="list" id="own"></div><h2>You owe</h2><div class="list" id="owe"></div>
<form class="add" id="f"><input id="n" placeholder="Account or thing"><input id="v" type="number" step="0.01" min="0" placeholder="$"><select id="k"><option value="a">I own it</option><option value="l">I owe it</option></select><button class="primary">Add</button></form>`,
      js: money + `let s = load('networth', { items: [{ n: 'Checking', v: 3400, k: 'a' }, { n: 'Savings', v: 12500, k: 'a' }, { n: '401(k)', v: 28700, k: 'a' }, { n: 'Car', v: 9000, k: 'a' }, { n: 'Student loan', v: 14200, k: 'l' }, { n: 'Credit card', v: 1150, k: 'l' }], snaps: [{ at: +daysAgo(90), v: 33100 }, { at: +daysAgo(30), v: 36200 }] });
const sum = (k) => s.items.filter((x) => x.k === k).reduce((a, x) => a + x.v, 0);
function render() {
  const nw = sum('a') - sum('l'), last = s.snaps[s.snaps.length - 1];
  $('nw').textContent = $$(nw); $('nw').className = nw < 0 ? 'neg' : '';
  $('sub').textContent = last ? (nw >= last.v ? 'Up ' : 'Down ') + $$(Math.abs(nw - last.v)) + ' since ' + short(last.at) : 'Save a snapshot to track progress';
  const row = (x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b></div><button class="amt" data-e="' + i + '">' + $$(x.v) + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>';
  $('own').innerHTML = s.items.map((x, i) => [x, i]).filter(([x]) => x.k === 'a').map(([x, i]) => row(x, i)).join('');
  $('owe').innerHTML = s.items.map((x, i) => [x, i]).filter(([x]) => x.k === 'l').map(([x, i]) => row(x, i)).join('');
}
const click = (e) => { const d = e.target.dataset; if (d.e && s.items[d.e]) { const v = parseFloat(prompt('New amount for ' + s.items[d.e].n, s.items[d.e].v)); if (v >= 0) s.items[d.e].v = v; } if (d.x && confirm('Remove ' + s.items[d.x].n + '?')) s.items.splice(d.x, 1); keep('networth', s); render(); };
$('own').onclick = click; $('owe').onclick = click;
$('snap').onclick = () => { s.snaps.push({ at: Date.now(), v: sum('a') - sum('l') }); keep('networth', s); render(); $('snap').textContent = 'Saved'; setTimeout(() => ($('snap').textContent = 'Save a snapshot'), 1200); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), v = +$('v').value; if (!n) return; s.items.push({ n, v, k: $('k').value }); $('n').value = $('v').value = ''; keep('networth', s); render(); };
render();`,
    });

  A('garagesale', 'money', 'Yard Sale', 'tag', '#ca8a04', 'What’s for sale, what sold, and the total.',
    'Price everything before the yard sale or before listing online, then tap Sold as things go. It keeps a running total of what you’ve made.',
    'yard sale garage sale selling sell sold marketplace declutter prices money',
    records({ key: 'garagesale', title: 'Yard Sale', fields: [['n', 'Item'], ['p', 'Price $', 'money']], right: 'p', toggle: { k: 'sold', on: 'Sold', note: 'Sold' }, total: { k: 'p', open: true, label: '# still for sale, worth $' }, empty: 'Add what you’re selling.',
      seed: [{ n: 'Kids’ bike', p: 40, sold: 1 }, { n: 'Bookshelf', p: 25, sold: 0 }, { n: 'Box of DVDs', p: 10, sold: 0 }, { n: 'Coffee table', p: 35, sold: 1 }, { n: 'Lamp', p: 8, sold: 0 }] }));

  A('invoices', 'money', 'Invoices', 'file-text', '#4338ca', '$2,400 still owed to you.',
    'For freelancers and side jobs: log each invoice with the client, amount and due date. It shows what’s overdue and what you’re still waiting on.',
    'invoices invoice freelance clients billing paid unpaid overdue side hustle self employed',
    records({ key: 'invoices', title: 'Invoices', fields: [['n', 'Client or job'], ['a', 'Amount $', 'money'], ['d', 'Due', 'date']], right: 'a', dueIn: 'd', sort: { k: 'd' }, toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', open: true, label: '$ still owed to you' }, empty: 'Add your first invoice.',
      seed: [{ n: 'Logo for Bloom Bakery', a: 800, d: D(-5), paid: 0 }, { n: 'Website updates, Hale & Co', a: 1600, d: D(12), paid: 0 }, { n: 'Photos, Park wedding', a: 1200, d: D(-20), paid: 1 }] }));

  A('expenses', 'money', 'Expense Report', 'receipt', '#0f8a7e', 'Work expenses to claim back.',
    'Log work expenses as you go: taxi, lunch with a client, hotel. Mark them claimed once you’ve submitted them, and see what’s still to claim.',
    'expenses expense report work business reimbursement claim receipts travel company',
    records({ key: 'expenses', title: 'Expense Report', fields: [['n', 'What'], ['a', 'Amount $', 'money'], ['d', 'Date', 'date']], right: 'a', sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Claimed', note: 'Claimed' }, total: { k: 'a', open: true, label: '$ to claim, # receipts' }, empty: 'Add a work expense.',
      seed: [{ n: 'Taxi to the airport', a: 46.5, d: D(-3), done: 0 }, { n: 'Client lunch', a: 82.1, d: D(-2), done: 0 }, { n: 'Hotel, 1 night', a: 189, d: D(-3), done: 0 }, { n: 'Train ticket', a: 34, d: D(-15), done: 1 }] }));

  A('giftcards', 'money', 'Gift Cards', 'gift', '#c2417a', '$85 left across 4 cards.',
    'Keep track of gift cards and store credit, with what’s left on each. Tap a balance to update it after you spend some.',
    'gift cards gift card balance store credit vouchers money spend remaining',
    {
      css: `${big}.amt{font-weight:600}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Gift Cards</h1><div class="card big"><span class="mute">Left to spend</span><b id="tot"></b><span class="mute" id="n"></span></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="w" placeholder="Store"><input id="b" type="number" step="0.01" min="0" placeholder="Balance $"><button class="primary">Add</button></form>`,
      js: money + `let s = load('giftcards', [{ w: 'Target', b: 25 }, { w: 'Coffee shop', b: 12.5 }, { w: 'Amazon', b: 40 }, { w: 'Bookstore', b: 7.5 }]);
function render() {
  s.sort((a, b) => b.b - a.b); const live = s.filter((x) => x.b > 0);
  $('tot').textContent = $$(live.reduce((a, x) => a + x.b, 0)); $('n').textContent = 'across ' + live.length + ' card' + (live.length === 1 ? '' : 's');
  $('list').innerHTML = s.map((x, i) => '<div class="card item' + (x.b > 0 ? '' : ' done') + '"><div class="t"><b>' + esc(x.w) + '</b><small>Tap the balance after you spend</small></div><button class="amt" data-e="' + i + '">' + $$(x.b) + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add a gift card.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.e && s[d.e]) { const v = parseFloat(prompt('Balance left on ' + s[d.e].w, s[d.e].b)); if (v >= 0) s[d.e].b = v; } if (d.x && confirm('Remove ' + s[d.x].w + '?')) s.splice(d.x, 1); keep('giftcards', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(), b = +$('b').value; if (!w) return; s.push({ w, b }); $('w').value = $('b').value = ''; keep('giftcards', s); render(); };
render();`,
    });

  A('giftbudget', 'money', 'Holiday Budget', 'piggy-bank', '#d93f4c', '$420 of $600 spent on gifts.',
    'Set a gift budget for each person, then log what you spend on them. It shows who’s done, who’s over and how much of the total budget is left.',
    'holiday christmas gift budget presents spending per person family money plan',
    {
      css: `${big}.p{padding:14px 16px}.p .h{display:flex;justify-content:space-between}.p small{color:var(--mute)}.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);margin:8px 0 4px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.over{color:#b8441f}.p .r{display:flex;gap:8px;margin-top:8px}.p .r button{min-height:38px;padding:6px 12px}
.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Holiday Budget</h1><div class="card big"><span class="mute">Spent so far</span><b id="sp"></b><span class="mute" id="sub"></span></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Person"><input id="b" type="number" step="1" min="0" placeholder="Budget $"><button class="primary">Add</button></form>`,
      js: money + `let s = load('giftbudget', [{ n: 'Mom', b: 120, sp: 95 }, { n: 'Dad', b: 100, sp: 110 }, { n: 'Ava', b: 150, sp: 140 }, { n: 'Leo', b: 150, sp: 75 }, { n: 'Teacher gifts', b: 80, sp: 0 }]);
function render() {
  const b = s.reduce((a, x) => a + x.b, 0), sp = s.reduce((a, x) => a + x.sp, 0);
  $('sp').textContent = $$(sp); $('sp').className = sp > b ? 'over' : ''; $('sub').textContent = 'of ' + $$(b) + ' · ' + (sp > b ? $$(sp - b) + ' over' : $$(b - sp) + ' left');
  $('list').innerHTML = s.map((x, i) => '<div class="card p"><div class="h"><b>' + esc(x.n) + '</b><span class="' + (x.sp > x.b ? 'over' : '') + '">' + $$(x.sp) + ' / ' + $$(x.b) + '</span></div><div class="bar"><i style="width:' + Math.min(1, x.b ? x.sp / x.b : 0) * 100 + '%"></i></div><div class="r"><button data-s="' + i + '">+ Spent</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">Add someone to buy for.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.s && s[d.s]) { const v = parseFloat(prompt('Spent on ' + s[d.s].n + ', $')); if (v) s[d.s].sp = Math.max(0, s[d.s].sp + v); } if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('giftbudget', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, b: +$('b').value || 0, sp: 0 }); $('n').value = $('b').value = ''; keep('giftbudget', s); render(); };
render();`,
    });

  A('envelopes', 'money', 'Envelope Budget', 'mail', '#3f7d3a', 'Groceries $142 left, fun money $30.',
    'Split your monthly money into envelopes: groceries, gas, eating out. Spend from each one and see what’s left in it. Refill them all at the start of the month.',
    'envelope budget budgeting cash categories monthly groceries spending plan money',
    {
      css: `.e{padding:14px 16px}.e .h{display:flex;justify-content:space-between;align-items:baseline}.e .h b:last-child{font:600 22px var(--serif)}.e small{color:var(--mute)}.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);margin:8px 0 4px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.low{color:#b8441f}
.e .r{display:flex;gap:8px;margin-top:8px}.e .r button{min-height:38px;padding:6px 12px}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Envelope Budget</h1><div class="mute" id="sub"></div><div class="list" id="list"></div><button id="refill" style="width:100%;margin-top:12px">Refill all for a new month</button>
<form class="add" id="f"><input id="n" placeholder="Envelope"><input id="b" type="number" step="1" min="0" placeholder="Monthly $"><button class="primary">Add</button></form>`,
      js: money + `let s = load('envelopes', [{ n: 'Groceries', b: 500, left: 142 }, { n: 'Gas', b: 160, left: 75 }, { n: 'Eating out', b: 150, left: 60 }, { n: 'Fun money', b: 100, left: 30 }]);
function render() {
  $('sub').textContent = $$(s.reduce((a, x) => a + x.left, 0)) + ' left of ' + $$(s.reduce((a, x) => a + x.b, 0)) + ' this month';
  $('list').innerHTML = s.map((x, i) => '<div class="card e"><div class="h"><b>' + esc(x.n) + '</b><b class="' + (x.left < x.b * 0.15 ? 'low' : '') + '">' + $$(x.left) + '</b></div><div class="bar"><i style="width:' + Math.max(0, Math.min(1, x.b ? x.left / x.b : 0)) * 100 + '%"></i></div><small>left of ' + $$(x.b) + '</small><div class="r"><button class="primary" data-s="' + i + '">Spend</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">Add your first envelope.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.s && s[d.s]) { const v = parseFloat(prompt('Spent from ' + s[d.s].n + ', $')); if (v) s[d.s].left = Math.round((s[d.s].left - v) * 100) / 100; } if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('envelopes', s); render(); };
$('refill').onclick = () => { if (confirm('Refill every envelope to its monthly amount?')) { s.forEach((x) => (x.left = x.b)); keep('envelopes', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), b = +$('b').value; if (!n) return; s.push({ n, b, left: b }); $('n').value = $('b').value = ''; keep('envelopes', s); render(); };
render();`,
    });

  A('rentsplit', 'money', 'Rent Split', 'house', '#2f6fe4', 'Split rent fairly by room size.',
    'Housemates with different-sized rooms? Type the rent and each room’s size, and it splits the rent by size, with shared space split evenly.',
    'rent split roommates housemates rooms fair share room size bills apartment money',
    {
      css: `${result}.r{display:flex;gap:8px;align-items:center;margin-top:8px}.r input{min-width:0}.r .sz{width:110px;flex:none}.lbl{font-size:13px;color:var(--mute);margin-top:16px}`,
      body: `<h1>Rent Split</h1><div class="lbl">Total rent, $</div><input id="rent" type="number" step="1" min="0"><div class="lbl">Share of rent for shared space (kitchen, living room), %</div><input id="sh" type="number" min="0" max="100">
<div class="lbl">Each person and their room size (sq ft)</div><div id="ppl"></div><button id="add" style="width:100%;margin-top:10px">Add a person</button><div class="card res" id="res"></div>`,
      js: money + `let s = load('rentsplit', { rent: 2400, sh: 40, p: [{ n: 'Sam', z: 150 }, { n: 'Alex', z: 110 }, { n: 'Jo', z: 120 }] });
function calc() { const tz = s.p.reduce((a, x) => a + (+x.z || 0), 0), shared = (s.rent * s.sh) / 100;
  $('res').innerHTML = s.p.map((x) => '<div><span>' + esc(x.n || 'Someone') + '</span><b>' + $$(shared / s.p.length + (tz ? ((s.rent - shared) * (+x.z || 0)) / tz : 0)) + '</b></div>').join('') + '<div class="main"><span>Total</span><span>' + $$(s.rent) + '</span></div>'; }
function render() {
  $('rent').value = s.rent; $('sh').value = s.sh;
  $('ppl').innerHTML = s.p.map((x, i) => '<div class="r"><input data-i="' + i + '" data-k="n" value="' + esc(x.n) + '" placeholder="Name"><input class="sz" data-i="' + i + '" data-k="z" type="number" min="0" value="' + x.z + '"><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
  calc();
}
$('rent').oninput = () => { s.rent = +$('rent').value || 0; keep('rentsplit', s); calc(); };
$('sh').oninput = () => { s.sh = Math.min(100, +$('sh').value || 0); keep('rentsplit', s); calc(); };
$('ppl').oninput = (e) => { const d = e.target.dataset; if (d.i) { s.p[d.i][d.k] = d.k === 'z' ? +e.target.value || 0 : e.target.value; keep('rentsplit', s); calc(); } };
$('ppl').onclick = (e) => { const x = e.target.dataset.x; if (x && s.p.length > 1) { s.p.splice(x, 1); keep('rentsplit', s); render(); } };
$('add').onclick = () => { s.p.push({ n: '', z: 100 }); keep('rentsplit', s); render(); };
render();`,
    });

  A('savings52', 'money', '52-Week Savings', 'calendar-check', '#178a4e', 'Save $1 week one, $52 week 52.',
    'The 52-week savings challenge: put away $1 the first week, $2 the second, and so on. Tick off each week as you save it. By the end of the year you’ll have $1,378.',
    'savings challenge 52 week save money weekly goal year piggy bank',
    {
      css: `${big}.g{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:16px}.g button{min-height:44px;padding:4px 0;font-size:14px}.g button.on{background:var(--accent);color:#fff}.g button.now{box-shadow:inset 0 0 0 2px var(--accent)}`,
      body: `<h1>52-Week Savings</h1><div class="card big"><span class="mute">Saved so far</span><b id="tot"></b><span class="mute" id="sub"></span></div><div class="mute" style="margin-top:14px;font-size:14px">Tap a week when you’ve put that amount away.</div><div class="g" id="g"></div>`,
      js: money + `let s = load('savings52', { start: '${D(-60)}', done: [1, 2, 3, 4, 5, 6, 7, 8] });
function render() {
  const now = Math.min(52, Math.floor(daysBetween(s.start, new Date()) / 7) + 1), tot = s.done.reduce((a, x) => a + x, 0);
  $('tot').textContent = $$(tot); $('sub').textContent = s.done.length + ' of 52 weeks · this is week ' + now + ' · ' + $$(1378 - tot) + ' to go';
  $('g').innerHTML = Array.from({ length: 52 }, (_, i) => i + 1).map((w) => '<button data-w="' + w + '" class="' + (s.done.includes(w) ? 'on' : '') + (w === now ? ' now' : '') + '">$' + w + '</button>').join('');
}
$('g').onclick = (e) => { const w = +e.target.dataset.w; if (!w) return; s.done = s.done.includes(w) ? s.done.filter((x) => x !== w) : [...s.done, w]; keep('savings52', s); render(); };
render();`,
    });

  A('pricebook', 'money', 'Price Book', 'scan-barcode', '#a16207', 'Eggs are cheapest at Aldi.',
    'Note the price of things you buy often at each store. Grouped by item, so you can see where it’s cheapest before you shop.',
    'price book prices compare stores grocery cheapest shopping list deals save money',
    records({ key: 'pricebook', title: 'Price Book', fields: [['st', 'Store'], ['it', 'Item, e.g. Eggs (dozen)'], ['p', 'Price $', 'money']], group: 'it', right: 'p', sort: { k: 'p' }, count: '# prices noted', empty: 'Add a price you’ve seen.',
      seed: [{ st: 'Aldi', it: 'Eggs (dozen)', p: 2.89 }, { st: 'Kroger', it: 'Eggs (dozen)', p: 3.49 }, { st: 'Target', it: 'Eggs (dozen)', p: 3.29 }, { st: 'Costco', it: 'Coffee beans (2 lb)', p: 14.99 }, { st: 'Kroger', it: 'Coffee beans (2 lb)', p: 18.49 }] }));

  return list;
});

/* ---------- Everyday apps, mostly built on the engines ---------- */

add(43, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Money ---------------- */

  A('taxdocs', 'money', 'Tax Documents', 'file-text', '#4338ca', 'W-2 in. Still waiting on the 1099.',
    'A checklist of the forms and receipts to gather before you do your taxes. Tick each one off as it arrives, and add your own.',
    'tax taxes documents checklist w2 1099 forms receipts deductions filing irs return',
    checklist({ key: 'taxdocs', title: 'Tax Documents', sub: 'Gather these before you file.', sections: [
      ['Income', ['W-2 from each job', '1099s for freelance work', '1099-INT and 1099-DIV from banks', 'Records of other income']],
      ['Deductions', ['Mortgage interest (1098)', 'Property tax bills', 'Charity donation receipts', 'Student loan interest (1098-E)', 'Childcare costs']],
      ['Other', ['Last year’s return', 'Health insurance forms (1095)', 'Bank details for the refund']]] }));

  A('tripsplit', 'money', 'Group Trip Costs', 'users', '#178a4e', 'Who paid what, and who owes whom.',
    'On a group trip, log each shared cost and who paid it. It works out the fewest payments to settle up, so nobody has to do the maths.',
    'group trip costs split expenses friends travel who owes settle up shared vacation holiday',
    {
      css: `${seg}${sel}.st{padding:14px 16px;margin-top:16px}.st h2{font:600 19px var(--serif);margin:0 0 6px}.st div{display:flex;justify-content:space-between;padding:5px 0;border-top:1px solid var(--rule)}.amt{font-weight:600;white-space:nowrap}.add{flex-wrap:wrap}.add input,.add select{flex:1 1 40%;min-width:0}h3{font:600 18px var(--serif);margin:20px 0 0}`,
      body: `<h1>Group Trip Costs</h1><div class="mute" id="sub"></div><div class="card st" id="settle"></div><h3>Costs</h3><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="What, e.g. Cabin"><input id="a" type="number" step="0.01" min="0" placeholder="$"><select id="who" aria-label="Paid by"></select><button class="primary">Add</button></form><form class="add" id="fp"><input id="p" placeholder="Add a person"><button>Add</button></form>`,
      js: money + `let s = load('tripsplit', { ppl: ['Sam', 'Alex', 'Jo', 'Priya'], items: [{ n: 'Cabin', a: 840, who: 'Sam' }, { n: 'Groceries', a: 186.4, who: 'Jo' }, { n: 'Gas', a: 92, who: 'Alex' }, { n: 'Dinner out', a: 214, who: 'Sam' }] });
function settle() { const tot = s.items.reduce((a, x) => a + x.a, 0), each = tot / (s.ppl.length || 1), bal = s.ppl.map((p) => [p, s.items.filter((x) => x.who === p).reduce((a, x) => a + x.a, 0) - each]);
  const cr = bal.filter((b) => b[1] > 0.005).sort((a, b) => b[1] - a[1]), db = bal.filter((b) => b[1] < -0.005).sort((a, b) => a[1] - b[1]), out = [];
  while (cr.length && db.length) { const m = Math.min(cr[0][1], -db[0][1]); out.push([db[0][0], cr[0][0], m]); cr[0][1] -= m; db[0][1] += m; if (cr[0][1] < 0.005) cr.shift(); if (db[0][1] > -0.005) db.shift(); }
  return [tot, each, out]; }
function render() {
  const [tot, each, out] = settle(); $('sub').textContent = $$(tot) + ' in all, ' + $$(each) + ' each';
  $('settle').innerHTML = '<h2>To settle up</h2>' + (out.map(([a, b, m]) => '<div><span>' + esc(a) + ' pays ' + esc(b) + '</span><span class="amt">' + $$(m) + '</span></div>').join('') || '<div><span class="mute">All square.</span></div>');
  $('list').innerHTML = s.items.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>Paid by ' + esc(x.who) + '</small></div><span class="amt">' + $$(x.a) + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
  $('who').innerHTML = s.ppl.map((p) => '<option>' + esc(p) + '</option>').join('');
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.items.splice(x, 1); keep('tripsplit', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim() || 'Cost', a = +$('a').value; if (!a || !$('who').value) return; s.items.push({ n, a, who: $('who').value }); $('n').value = $('a').value = ''; keep('tripsplit', s); render(); };
$('fp').onsubmit = (e) => { e.preventDefault(); const p = $('p').value.trim(); if (!p || s.ppl.includes(p)) return; s.ppl.push(p); $('p').value = ''; keep('tripsplit', s); render(); };
render();`,
    });

  A('nospend', 'money', 'No-Spend Days', 'calendar-check', '#3f7d3a', '12 no-spend days this month.',
    'Tap each day you don’t spend anything beyond the essentials. The month fills in as a calendar, and it counts your streak.',
    'no spend challenge days saving money frugal budget calendar streak month',
    {
      css: `${big}.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:16px;text-align:center}.cal small{color:var(--mute);font-size:12px}.cal button{min-height:42px;padding:0;font-size:15px}.cal button.on{background:var(--accent);color:#fff}.cal button.today{box-shadow:inset 0 0 0 2px var(--accent)}.cal button:disabled{opacity:.35}`,
      body: `<h1>No-Spend Days</h1><div class="card big"><span class="mute" id="mo"></span><b id="n"></b><span class="mute" id="st"></span></div><div class="mute" style="margin-top:14px;font-size:14px">Tap a day you didn’t spend.</div><div class="cal" id="cal"></div>`,
      js: `let s = load('nospend', (() => { const o = {}; [1, 2, 4, 5, 6, 9, 10, 12].forEach((n) => { if (n <= 20) o[dayKey(daysAgo(n))] = 1; }); return o; })());
function render() {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
  let n = 0, h = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => '<small>' + d + '</small>').join('') + '<span></span>'.repeat(lead);
  for (let d = 1; d <= days; d++) { const k = dayKey(new Date(y, m, d)), on = s[k]; if (on) n++; h += '<button data-k="' + k + '" class="' + (on ? 'on' : '') + (d === now.getDate() ? ' today' : '') + '"' + (d > now.getDate() ? ' disabled' : '') + '>' + d + '</button>'; }
  let streak = 0; const d = new Date(); if (!s[dayKey(d)]) d.setDate(d.getDate() - 1); while (s[dayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }
  $('cal').innerHTML = h; $('n').textContent = n; $('mo').textContent = 'No-spend days in ' + now.toLocaleDateString(undefined, { month: 'long' }); $('st').textContent = streak ? 'Current streak: ' + dd(streak) : 'Start a streak today';
}
$('cal').onclick = (e) => { const k = e.target.dataset.k; if (k) { if (s[k]) delete s[k]; else s[k] = 1; keep('nospend', s); render(); } };
render();`,
    });

  A('coupons', 'money', 'Coupons', 'tag', '#e4532c', '20% off at the hardware store, ends Friday.',
    'Coupons, promo codes and vouchers with their expiry dates. Soonest to expire first, so you use them before they’re gone.',
    'coupons promo codes vouchers discount deals expiry expire save money shopping',
    records({ key: 'coupons', title: 'Coupons', fields: [['n', 'Deal, e.g. 20% off'], ['st', 'Store'], ['code', 'Code'], ['d', 'Expires', 'date']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', toggle: { k: 'used', on: 'Used', note: 'Used' }, count: '# coupons', empty: 'Add a coupon.',
      seed: [{ n: '20% off one item', st: 'Hardware store', code: 'SAVE20', d: D(2), used: 0 }, { n: '$10 off $50', st: 'Grocery store', code: '', d: D(9), used: 0 }, { n: 'Free coffee', st: 'Café app', code: 'Birthday reward', d: D(20), used: 0 }] }));

  A('loyalty', 'money', 'Loyalty Cards', 'credit-card', '#a63fc9', 'Your rewards numbers, without the plastic.',
    'Membership and rewards numbers for the shops, airlines and hotels you use, so you can give the number at the till without carrying every card.',
    'loyalty cards rewards membership numbers points frequent flyer hotel store club card wallet',
    records({ key: 'loyalty', title: 'Loyalty Cards', fields: [['n', 'Store or program'], ['num', 'Number'], ['note', 'Note']], count: '# cards', empty: 'Add a rewards number.',
      seed: [{ n: 'Grocery rewards', num: '4402 1188 9921', note: 'Phone number also works' }, { n: 'Airline miles', num: 'MX 220 991 044', note: '' }, { n: 'Pharmacy', num: '88013372', note: '' }] }));

  A('donations', 'money', 'Donations', 'heart', '#d93f4c', '$640 given this year.',
    'Log what you give to charity, with the date and organisation. It adds up the year for your tax return, and reminds you to keep the receipt.',
    'donations charity giving charitable tax deduction receipts nonprofit church tithe year total',
    records({ key: 'donations', title: 'Donations', fields: [['n', 'Organisation'], ['a', 'Amount $', 'money'], ['d', 'Date', 'date']], right: 'a', sort: { k: 'd', desc: true }, total: { k: 'a', label: '$ given in # donations' }, empty: 'Add a donation.',
      seed: [{ n: 'Food bank', a: 200, d: D(-15) }, { n: 'Animal shelter', a: 100, d: D(-60) }, { n: 'School fundraiser', a: 40, d: D(-90) }, { n: 'Red Cross', a: 300, d: D(-200) }] }));

  A('carexpenses', 'money', 'Car Costs', 'car', '#2f6fe4', 'The car cost $2,840 this year.',
    'Every cost of running your car in one place: repairs, insurance, registration, tires, parking. See what it really costs you.',
    'car costs expenses running cost repairs insurance registration tires parking vehicle total',
    records({ key: 'carexpenses', title: 'Car Costs', fields: [['n', 'What'], ['a', 'Cost $', 'money'], ['d', 'Date', 'date']], right: 'a', sort: { k: 'd', desc: true }, total: { k: 'a', label: '$ across # costs' }, empty: 'Add a car cost.',
      seed: [{ n: 'Insurance, 6 months', a: 690, d: D(-30) }, { n: 'New tires', a: 620, d: D(-80) }, { n: 'Oil change', a: 75, d: D(-40) }, { n: 'Registration', a: 145, d: D(-150) }, { n: 'Brake pads', a: 310, d: D(-200) }] }));

  A('utilitybills', 'money', 'Utility Bills', 'zap', '#ea580c', 'Electric bill $118, up from $94.',
    'Log your electric, gas or water bill each month. The trend line shows the seasons and the spikes, and the average helps you budget.',
    'utility bills electric gas water monthly cost trend energy budget',
    numlog({ key: 'utilitybills', title: 'Utility Bills', placeholder: '$', unit: '', days: 365, latest: 'Latest bill, $', note: 'Which bill, e.g. Electric', seed: [[150, 82, 'Electric'], [120, 88, 'Electric'], [90, 104, 'Electric'], [60, 112, 'Electric'], [30, 94, 'Electric'], [1, 118, 'Electric']] }));

  A('insurancecards', 'money', 'Insurance Policies', 'briefcase', '#0f8a7e', 'Policy numbers and who to call.',
    'Your health, car, home and life insurance policies with the policy number, renewal date and claims phone number.',
    'insurance policies policy numbers health car auto home renters life claims phone renewal',
    records({ key: 'insurancecards', title: 'Insurance Policies', fields: [['n', 'Type, e.g. Car'], ['co', 'Insurer'], ['num', 'Policy #'], ['p', 'Claims phone', 'tel'], ['d', 'Renews', 'date']], sort: { k: 'd' }, count: '# policies', empty: 'Add a policy.',
      seed: [{ n: 'Car', co: 'Safe Auto Co', num: 'CA-55102-88', p: '555-0150', d: D(64) }, { n: 'Home', co: 'Hearth Mutual', num: 'HM 9921 40', p: '555-0151', d: D(200) }, { n: 'Health', co: 'Blue Plan', num: 'XJP 88120 01', p: '555-0152', d: D(14) }] }));

  A('creditscore', 'money', 'Credit Score', 'chart-line', '#178a4e', '742, up 18 points.',
    'Note your credit score each month from your bank or card app. The trend shows whether paying down cards and paying on time is moving the number.',
    'credit score fico rating monthly trend loans mortgage improve',
    numlog({ key: 'creditscore', title: 'Credit Score', placeholder: 'Score', unit: '', days: 365, latest: 'Latest score', seed: [[150, 708], [120, 715], [90, 724], [60, 724], [30, 731], [1, 742]] }));

  A('monthlybudget', 'money', 'Monthly Budget', 'wallet', '#4338ca', '$4,200 in, $3,650 planned, $550 spare.',
    'Plan the month: list your income, then your bills and spending categories. It shows what’s left over to save, before the month even starts.',
    'monthly budget plan income expenses bills categories leftover save planner money',
    {
      css: `${big}${sel}h2{font:600 18px var(--serif);margin:20px 0 0}.amt{font-weight:600}.neg{color:#b8441f}.add{flex-wrap:wrap}.add input,.add select{flex:1 1 30%;min-width:0}`,
      body: `<h1>Monthly Budget</h1><div class="card big"><span class="mute">Left over</span><b id="left"></b><span class="mute" id="sub"></span></div><h2>Income</h2><div class="list" id="in"></div><h2>Planned spending</h2><div class="list" id="out"></div>
<form class="add" id="f"><input id="n" placeholder="Name"><input id="a" type="number" step="1" min="0" placeholder="$ a month"><select id="k"><option value="out">Spending</option><option value="in">Income</option></select><button class="primary">Add</button></form>`,
      js: money + `let s = load('monthlybudget', [['Paycheck', 3800, 'in'], ['Side job', 400, 'in'], ['Rent', 1650, 'out'], ['Groceries', 600, 'out'], ['Car and gas', 420, 'out'], ['Utilities', 220, 'out'], ['Phone and internet', 130, 'out'], ['Eating out', 250, 'out'], ['Subscriptions', 80, 'out'], ['Fun money', 300, 'out']].map(([n, a, k]) => ({ n, a, k })));
const sum = (k) => s.filter((x) => x.k === k).reduce((a, x) => a + x.a, 0);
function render() { const l = sum('in') - sum('out'); $('left').textContent = $$(l); $('left').className = l < 0 ? 'neg' : ''; $('sub').textContent = $$(sum('in')) + ' in · ' + $$(sum('out')) + ' planned';
  const row = ([x, i]) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b></div><button class="amt" data-e="' + i + '">' + $$(x.a) + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>';
  const all = s.map((x, i) => [x, i]); $('in').innerHTML = all.filter(([x]) => x.k === 'in').map(row).join(''); $('out').innerHTML = all.filter(([x]) => x.k === 'out').sort((a, b) => b[0].a - a[0].a).map(row).join(''); }
const click = (e) => { const d = e.target.dataset; if (d.e && s[d.e]) { const v = parseFloat(prompt(s[d.e].n + ', $ a month', s[d.e].a)); if (v >= 0) s[d.e].a = v; } if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('monthlybudget', s); render(); };
$('in').onclick = click; $('out').onclick = click;
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), a = +$('a').value; if (!n) return; s.push({ n, a, k: $('k').value }); $('n').value = $('a').value = ''; keep('monthlybudget', s); render(); };
render();`,
    });

  return list;
});

/* ---------- Everyday apps, more of them ---------- */

add(44, (doc) => {
  const { list, A } = shelfOf(doc);

  A('paylog', 'money', 'Paycheck Log', 'wallet', '#3f7d3a', 'Every paycheck, and the year so far.',
    'Log each paycheck, gross and take-home, and see your total for the year. Handy for checking pay stubs.',
    'paycheck log pay stubs income salary take home net gross year to date',
    records({ key: 'paylog', title: 'Paycheck Log', fields: [['d', 'Payday', 'date'], ['g', 'Gross', 'money'], ['n', 'Take-home', 'money']], sort: { k: 'd', desc: true }, right: 'n', total: { k: 'n', label: '# paychecks, $ take-home' }, empty: 'Log a paycheck.',
      seed: [{ d: D(-2), g: 2400, n: 1785 }, { d: D(-16), g: 2400, n: 1785 }, { d: D(-30), g: 2400, n: 1790 }] }));

  A('sidehustle', 'money', 'Side Income', 'briefcase', '#ea7a24', 'Extra money from the side gig.',
    'Log money from side work, freelancing or selling things, so you know the total at tax time.',
    'side income hustle gig freelance extra money earnings 1099 tax log',
    records({ key: 'sidehustle', title: 'Side Income', fields: [['n', 'What for'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# payments, $ in all' }, empty: 'Log some income.',
      seed: [{ n: 'Logo design', d: D(-4), a: 350 }, { n: 'Dog sitting', d: D(-12), a: 120 }, { n: 'Sold old bike', d: D(-25), a: 180 }] }));

  A('salestax', 'money', 'Sales Tax', 'receipt', '#2f6fe4', '$49.99 plus 8.25% tax.',
    'Add sales tax to a price, or take it off a total to see the price before tax.',
    'sales tax calculator add remove tax price total before after rate',
    calc('salestax', 'Sales Tax', '',
      f('mode', 'I have the', '', o([['add', 'Price before tax'], ['rem', 'Total with tax']])) + f('p', 'Amount ($)', 49.99) + f('r', 'Tax rate (%)', 8.25, undefined, true),
      R('b', 'Before tax') + R('t', 'Tax') + M('a', 'With tax'),
      `function go() { const r = v('r') / 100, b = $('mode').value === 'add' ? v('p') : v('p') / (1 + r); put('b', $$(b)); put('t', $$(b * r)); put('a', $$(b * (1 + r))); }`));

  A('tipcalc', 'money', 'Tip Calculator', 'coins', '#ca8a04', '20% on $64 is $12.80.',
    'Work out the tip and total, with quick percentages and rounding up to the nearest dollar.',
    'tip calculator gratuity restaurant percent 15 18 20 bill total round up',
    calc('tipcalc', 'Tip Calculator', '',
      f('b', 'Bill ($)', 64) + f('p', 'Tip', '', o([['20', '20%'], ['15', '15%'], ['18', '18%'], ['22', '22%'], ['25', '25%']])) + f('n', 'People', 1) + f('rd', 'Round up', '', o([['0', 'No'], ['1', 'To the dollar']])),
      R('t', 'Tip') + R('each', 'Each person') + M('tot', 'Total'),
      `function go() { let t = (v('b') * +$('p').value) / 100, tot = v('b') + t; if ($('rd').value === '1') { tot = Math.ceil(tot); t = tot - v('b'); } put('t', $$(t)); put('tot', $$(tot)); put('each', $$(tot / Math.max(1, v('n')))); }`));

  A('mortgage', 'money', 'Mortgage Calculator', 'house', '#0e7490', 'The real monthly payment.',
    'Monthly mortgage payment from the price, down payment, rate and term, with property tax and insurance added.',
    'mortgage calculator monthly payment home loan interest rate down payment property tax insurance',
    calc('mortgage', 'Mortgage Calculator', '',
      f('p', 'Home price ($)', 400000) + f('dp', 'Down payment (%)', 20) + f('r', 'Interest rate (%)', 6.5) + f('y', 'Term', '', o([['30', '30 years'], ['15', '15 years'], ['20', '20 years']])) + f('tx', 'Property tax ($/yr)', 4800) + f('ins', 'Insurance ($/yr)', 1500),
      R('loan', 'Loan') + R('pi', 'Principal and interest') + R('ti', 'Tax and insurance') + M('m', 'Monthly payment'),
      `function go() { const loan = v('p') * (1 - v('dp') / 100), r = v('r') / 100 / 12, n = +$('y').value * 12, pi = r ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n, ti = (v('tx') + v('ins')) / 12;
  put('loan', $$(loan)); put('pi', $$(pi)); put('ti', $$(ti)); put('m', $$(pi + ti)); }`));

  A('rentafford', 'money', 'Rent Budget', 'key', '#7c5a3a', 'How much rent can I afford?',
    'How much rent fits your income using the common 30% rule, and the income landlords often want (3× rent).',
    'rent affordability how much rent can i afford 30 percent rule income apartment',
    calc('rentafford', 'Rent Budget', '',
      f('i', 'Yearly income before tax ($)', 60000, undefined, true),
      R('ll', 'Income landlords want for that') + M('r', 'Rent up to (30%)'),
      `function go() { const r = (v('i') / 12) * 0.3; put('r', $$(r) + ' a month'); put('ll', $$(r * 3 * 12) + ' a year'); }`));

  A('ccpayoff', 'money', 'Credit Card Payoff', 'credit-card', '#d93f4c', 'Paid off in 14 months.',
    'How long it takes to pay off a credit card balance at a monthly payment, and how much interest it costs.',
    'credit card payoff calculator balance interest apr months debt payment',
    calc('ccpayoff', 'Credit Card Payoff', '',
      f('b', 'Balance ($)', 3000) + f('r', 'APR (%)', 22) + f('p', 'Monthly payment ($)', 250, undefined, true),
      R('i', 'Interest paid') + M('m', 'Paid off in'),
      `function go() { let b = v('b'), n = 0, int = 0; const r = v('r') / 100 / 12, p = v('p');
  if (p <= b * r) { put('m', 'Never at this payment'); put('i', 'Pay at least ' + $$(b * r + 1)); return; }
  while (b > 0.005 && n < 1200) { const i = b * r; int += i; b = b + i - p; n++; }
  put('m', n + (n === 1 ? ' month' : ' months') + (n >= 12 ? ' (' + num(n / 12) + ' years)' : '')); put('i', $$(int)); }`));

  A('inflation', 'money', 'Inflation Calculator', 'chart-line', '#4338ca', 'What $100 will cost in 10 years.',
    'See what something will cost in the future at a steady inflation rate, or what today’s money will be worth.',
    'inflation calculator future value prices purchasing power cost of living',
    calc('inflation', 'Inflation Calculator', '',
      f('a', 'Amount today ($)', 100) + f('r', 'Inflation a year (%)', 3) + f('y', 'Years', 10, undefined, true),
      R('w', 'What today’s amount will buy then') + M('c', 'Will cost'),
      `function go() { const k = Math.pow(1 + v('r') / 100, v('y')); put('c', $$(v('a') * k)); put('w', $$(v('a') / k) + ' of today’s money'); }`));

  A('retirement', 'money', 'Retirement Number', 'piggy-bank', '#3f7d3a', 'How much to retire on $50k a year.',
    'A rough savings target for retirement using the 4% rule: about 25 times the yearly spending your savings need to cover.',
    'retirement number savings target 4 percent rule fire nest egg how much',
    calc('retirement', 'Retirement Number', 'A rule of thumb, not advice.',
      f('s', 'Yearly spending in retirement ($)', 50000) + f('o', 'Other income, e.g. pension ($/yr)', 20000),
      R('gap', 'Savings must cover') + M('t', 'Savings target'),
      `function go() { const gap = Math.max(0, v('s') - v('o')); put('gap', $$(gap) + ' a year'); put('t', $$(gap * 25)); }`));

  A('emergencyfund', 'money', 'Emergency Fund', 'umbrella', '#0e7490', '3 to 6 months of costs.',
    'Work out an emergency fund target from your monthly essentials, and how far along you are.',
    'emergency fund savings target months expenses rainy day fund calculator',
    calc('emergencyfund', 'Emergency Fund', 'Aim for 3 to 6 months of essentials.',
      f('e', 'Monthly essentials ($)', 3000) + f('m', 'Months', '', o([['6', '6 months'], ['3', '3 months'], ['9', '9 months'], ['12', '12 months']])) + f('h', 'Saved so far ($)', 5000, undefined, true),
      R('pc', 'Progress') + R('l', 'Still to save') + M('t', 'Target'),
      `function go() { const t = v('e') * +$('m').value; put('t', $$(t)); put('l', $$(Math.max(0, t - v('h')))); put('pc', (t ? Math.min(100, Math.round((v('h') / t) * 100)) : 0) + '%'); }`));

  A('investments', 'money', 'Investments', 'chart-bar', '#6550e8', 'What your holdings are worth.',
    'List what you hold, the number of shares and the latest price you looked up, for a quick total. Prices are typed in, not live.',
    'investments portfolio stocks funds shares holdings value total tracker',
    records({ key: 'investments', title: 'Investments', sub: 'Type in prices yourself.', fields: [['n', 'Holding, e.g. Index fund'], ['sh', 'Shares', 'number'], ['v', 'Value now', 'money']], right: 'v', total: { k: 'v', label: '# holdings, $ in all' }, empty: 'Add a holding.',
      seed: [{ n: 'Total market index fund', sh: 120, v: 31200 }, { n: 'Bond fund', sh: 300, v: 6150 }, { n: 'Cash', sh: '', v: 2000 }] }));

  A('bigpurchases', 'money', 'Big Purchases', 'shopping-bag', '#b45309', 'When you bought the TV, and for how much.',
    'A record of big purchases: what, when, where and how much, for warranties, insurance and resale.',
    'big purchases record receipts what i bought price date store insurance',
    records({ key: 'bigpurchases', title: 'Big Purchases', fields: [['n', 'What'], ['d', 'Bought', 'date'], ['w', 'Where'], ['p', 'Price', 'money']], sort: { k: 'd', desc: true }, right: 'p', total: { k: 'p', label: '# purchases, $ in all' }, empty: 'Add a purchase.',
      seed: [{ n: 'TV, 65 inch', d: D(-300), w: 'Best Buy', p: 799 }, { n: 'Sofa', d: D(-500), w: 'IKEA', p: 1100 }, { n: 'Laptop', d: D(-120), w: 'Apple', p: 1299 }] }));

  A('tosell', 'money', 'Things to Sell', 'tag', '#c2417a', 'Listed: $340. Sold: $120.',
    'What you’re selling online or locally, the asking price, and what’s sold.',
    'things to sell selling online marketplace ebay listing declutter sold price',
    records({ key: 'tosell', title: 'Things to Sell', fields: [['n', 'Item'], ['w', 'Where listed'], ['p', 'Price', 'money']], toggle: { k: 'sold', on: 'Sold', note: 'Sold' }, right: 'p', total: { k: 'p', label: '# items, $ still listed', open: true }, empty: 'Add something to sell.',
      seed: [{ n: 'Old bike', w: 'Marketplace', p: 120, sold: 1 }, { n: 'Stroller', w: 'Marketplace', p: 90 }, { n: 'Desk chair', w: 'Craigslist', p: 60 }] }));

  A('annualcosts', 'money', 'Yearly Costs', 'calendar', '#4338ca', 'The bills that come once a year.',
    'The costs that come once a year, like car registration and memberships, and what to set aside each month for them.',
    'yearly costs annual expenses once a year sinking fund registration memberships insurance',
    records({ key: 'annualcosts', title: 'Yearly Costs', fields: [['n', 'What'], ['m', 'Month due'], ['a', 'Cost', 'money']], right: 'a', total: { k: 'a', label: '$ a year. Set aside a twelfth each month.' }, empty: 'Add a yearly cost.',
      seed: [{ n: 'Car registration', m: 'March', a: 180 }, { n: 'Amazon Prime', m: 'June', a: 139 }, { n: 'Car insurance', m: 'October', a: 1200 }, { n: 'Property tax', m: 'December', a: 4800 }] }));

  A('hourlyrate', 'money', 'Freelance Rate', 'clock', '#0f8a7e', 'What to charge per hour.',
    'Work out an hourly rate for freelance work from the income you want, time off and billable hours, plus self-employment costs.',
    'freelance rate hourly rate calculator what to charge contractor self employed consulting',
    calc('hourlyrate', 'Freelance Rate', '',
      f('i', 'Income you want ($/yr)', 80000) + f('c', 'Business costs ($/yr)', 6000) + f('h', 'Billable hours a week', 25) + f('w', 'Weeks off a year', 6) + f('tx', 'Set aside for tax (%)', 25, undefined, true),
      R('hrs', 'Billable hours a year') + R('day', 'Day rate (7 hours)') + M('r', 'Hourly rate'),
      `function go() { const hrs = v('h') * (52 - v('w')), need = (v('i') + v('c')) / (1 - Math.min(90, v('tx')) / 100), r = hrs ? need / hrs : 0; put('hrs', Math.round(hrs).toLocaleString()); put('r', $$(r)); put('day', $$(r * 7)); }`));

  A('margin', 'money', 'Profit Margin', 'chart-line', '#3f7d3a', 'Cost $12, price $20: 40% margin.',
    'Margin and markup from cost and price, or the price you need for a target margin.',
    'profit margin markup calculator cost price small business selling pricing',
    calc('margin', 'Profit Margin', '',
      f('c', 'Cost ($)', 12) + f('p', 'Price ($)', 20) + f('t', 'Target margin (%)', 50, undefined, true),
      R('pr', 'Profit') + R('mu', 'Markup') + R('need', 'Price for target margin') + M('m', 'Margin'),
      `function go() { const c = v('c'), p = v('p'); put('pr', $$(p - c)); put('m', p ? num(((p - c) / p) * 100) + '%' : '–'); put('mu', c ? num(((p - c) / c) * 100) + '%' : '–'); put('need', v('t') < 100 ? $$(c / (1 - v('t') / 100)) : '–'); }`));

  A('breakeven', 'money', 'Break-Even', 'scale', '#ea7a24', 'Sell 84 to cover your costs.',
    'How many you need to sell to cover your fixed costs, from the price and the cost of each one.',
    'break even calculator units sell fixed costs small business craft fair pricing',
    calc('breakeven', 'Break-Even', '',
      f('fx', 'Fixed costs ($)', 500) + f('p', 'Price each ($)', 15) + f('c', 'Cost each ($)', 9),
      R('per', 'Profit on each') + M('n', 'Sales to break even'),
      `function go() { const per = v('p') - v('c'); put('per', $$(per)); put('n', per > 0 ? Math.ceil(v('fx') / per).toLocaleString() : 'Price must be above cost'); }`));

  A('envelopes100', 'money', '100 Envelope Challenge', 'layout-grid', '#c2417a', 'Pick an envelope, save that much.',
    'The 100 envelope challenge: tap a number from 1 to 100 and save that many dollars. Fill them all to save $5,050.',
    'envelope challenge 100 envelopes savings game save money 5050',
    {
      css: `${big}.big b{font-size:44px}.gr{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-top:14px}.gr button{min-height:34px;padding:0;font-size:13px}.gr button.on{background:var(--accent);color:#fff}`,
      body: `<h1>100 Envelope Challenge</h1><div class="card big"><span class="mute" id="k"></span><b id="t"></b><span class="mute" id="l"></span></div><button class="primary" id="pick" style="width:100%;margin-top:12px">Pick a random envelope</button><div class="gr" id="gr"></div>`,
      js: money + `let s = load('envelopes100', [3, 17, 42, 8, 25]);
function render() { const t = s.reduce((a, x) => a + x, 0); $('t').textContent = $$(t); $('k').textContent = s.length + ' of 100 envelopes'; $('l').textContent = $$(5050 - t) + ' to go';
  $('gr').innerHTML = Array.from({ length: 100 }, (_, i) => i + 1).map((n) => '<button data-n="' + n + '" class="' + (s.includes(n) ? 'on' : '') + '">' + n + '</button>').join(''); }
$('gr').onclick = (e) => { const n = +e.target.dataset.n; if (!n) return; s = s.includes(n) ? s.filter((x) => x !== n) : s.concat(n); keep('envelopes100', s); render(); };
$('pick').onclick = () => { const left = Array.from({ length: 100 }, (_, i) => i + 1).filter((n) => !s.includes(n)); if (!left.length) return; const n = left[Math.floor(Math.random() * left.length)]; if (confirm('Envelope ' + n + ': put ' + $$(n) + ' aside?')) { s.push(n); keep('envelopes100', s); render(); } };
render();`,
    });

  A('bankaccounts', 'money', 'Bank Accounts', 'wallet', '#23201b', 'Which account is for what.',
    'Your accounts and what each is for, with the last four digits only. Never store full numbers or passwords here.',
    'bank accounts list checking savings credit cards last four digits purpose',
    records({ key: 'bankaccounts', title: 'Bank Accounts', sub: 'Last four digits only.', fields: [['n', 'Account'], ['b', 'Bank'], ['l4', 'Last 4'], ['u', 'Used for']], group: 'b', count: '# accounts', empty: 'Add an account.',
      seed: [{ n: 'Checking', b: 'Chase', l4: '4821', u: 'Bills and paycheck' }, { n: 'High-yield savings', b: 'Ally', l4: '0093', u: 'Emergency fund' }, { n: 'Visa card', b: 'Chase', l4: '7710', u: 'Groceries and gas' }] }));

  A('payday', 'money', 'Payday Countdown', 'calendar-check', '#3f7d3a', 'Payday in 4 days.',
    'How many days until your next payday, for weekly, every-two-weeks, twice-a-month or monthly pay.',
    'payday countdown next payday days until paycheck biweekly weekly monthly',
    {
      css: `${big}${fieldCss}.big b{font-size:72px}`,
      body: `<h1>Payday Countdown</h1><div class="card big"><span class="mute" id="k"></span><b id="n"></b><span class="mute" id="d"></span></div><div class="fl"><label>A recent payday<input id="last" type="date"></label><label>Paid<select id="fr"><option value="14">Every 2 weeks</option><option value="7">Weekly</option><option value="sm">1st and 15th</option><option value="m">Monthly</option></select></label></div>`,
      js: `let s = load('payday', { last: dayKey(daysAgo(10)), fr: '14' });
function next() { const t = toDate(dayKey());
  if (s.fr === 'sm') { const d = new Date(t); if (d.getDate() <= 1) return new Date(d.getFullYear(), d.getMonth(), 1); if (d.getDate() <= 15) return new Date(d.getFullYear(), d.getMonth(), 15); return new Date(d.getFullYear(), d.getMonth() + 1, 1); }
  const d = toDate(s.last);
  if (s.fr === 'm') { const day = d.getDate(); let x = new Date(t.getFullYear(), t.getMonth(), day); if (x < t) x = new Date(t.getFullYear(), t.getMonth() + 1, day); return x; }
  const st = +s.fr; while (d < t) d.setDate(d.getDate() + st); while (d - t >= st * 864e5) d.setDate(d.getDate() - st); return d; }
function render() { const nx = next(), n = daysBetween(new Date(), nx); $('n').textContent = n === 0 ? 'Today!' : n; $('k').textContent = n === 0 ? 'It’s payday' : n === 1 ? 'day until payday' : 'days until payday';
  $('d').textContent = nx.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }); $('last').value = s.last; $('fr').value = s.fr; $('last').disabled = s.fr === 'sm'; }
$('last').onchange = () => { if ($('last').value) { s.last = $('last').value; keep('payday', s); render(); } };
$('fr').onchange = () => { s.fr = $('fr').value; keep('payday', s); render(); };
render();`,
    });

  A('medicalbills', 'money', 'Medical Bills', 'stethoscope', '#d93f4c', 'What you owe the clinic.',
    'Track medical bills: who sent it, what insurance covered and what you owe. Tick them off as you pay.',
    'medical bills hospital doctor insurance owe pay eob healthcare costs',
    records({ key: 'medicalbills', title: 'Medical Bills', fields: [['n', 'From, e.g. City Clinic'], ['d', 'Due', 'date'], ['note', 'What for'], ['a', 'You owe', 'money']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, right: 'a', total: { k: 'a', label: '# bills, $ still owed', open: true }, empty: 'Add a bill.',
      seed: [{ n: 'City Clinic', d: D(12), note: 'Checkup, after insurance', a: 45 }, { n: 'Lab Corp', d: D(20), note: 'Blood work', a: 120 }] }));

  A('claims', 'money', 'Insurance Claims', 'file-text', '#2f6fe4', 'Claim #4471, waiting to hear.',
    'Keep track of insurance claims: claim number, who you spoke to, and where it stands.',
    'insurance claims claim number status car home health adjuster follow up',
    records({ key: 'claims', title: 'Insurance Claims', fields: [['n', 'What happened'], ['c', 'Claim number'], ['d', 'Filed', 'date'], ['st', 'Status or contact']], sort: { k: 'd', desc: true }, toggle: { k: 'closed', on: 'Closed', note: 'Closed' }, count: '# claims', empty: 'Add a claim.',
      seed: [{ n: 'Hail damage to roof', c: '4471-22', d: D(-30), st: 'Adjuster visit booked' }, { n: 'Cracked windshield', c: 'AU-9902', d: D(-90), st: 'Paid', closed: 1 }] }));

  A('reimburse', 'money', 'Reimbursements', 'receipt', '#ca8a04', 'Work owes you $86.',
    'Money you’re owed back from work, an FSA or a friend. Tick it when it lands.',
    'reimbursements owed back work expenses fsa hsa claim refund pay back',
    records({ key: 'reimburse', title: 'Reimbursements', fields: [['n', 'What for'], ['w', 'Who pays you back'], ['a', 'Amount', 'money']], toggle: { k: 'got', on: 'Paid back', note: 'Paid back' }, right: 'a', total: { k: 'a', label: '# items, $ still owed to you', open: true }, empty: 'Add something you’re owed.',
      seed: [{ n: 'Client lunch', w: 'Work', a: 64 }, { n: 'Parking at conference', w: 'Work', a: 22 }, { n: 'Glasses', w: 'FSA', a: 180 }] }));

  A('taxdates', 'money', 'Tax Deadlines', 'calendar', '#4338ca', 'Estimated tax due September 15.',
    'The usual US federal tax deadlines for individuals. When a date falls on a weekend or holiday, it moves to the next business day.',
    'tax deadlines dates irs april 15 estimated quarterly taxes extension calendar',
    ref({ title: 'Tax Deadlines', sub: 'US federal, for individuals.', note: 'Dates shift to the next business day when they land on a weekend or holiday. States differ.', sections: [
      ['Every year', [['January 15', 'Q4 estimated tax payment'], ['January 31', 'Employers send W-2s and most 1099s'], ['April 15', 'Tax return due, and Q1 estimated payment'], ['June 15', 'Q2 estimated payment'], ['September 15', 'Q3 estimated payment'], ['October 15', 'Deadline if you filed an extension']]]] }));

  A('holidaytips', 'money', 'Holiday Tips', 'gift', '#3f7d3a', 'The mail carrier, the sitter, the teacher.',
    'Who you thank with a tip or gift at the holidays, how much, and whether it’s done.',
    'holiday tips gifts thank you mail carrier teacher babysitter cleaner year end',
    records({ key: 'holidaytips', title: 'Holiday Tips', fields: [['n', 'Who'], ['g', 'Gift or cash'], ['a', 'Amount', 'money']], toggle: { k: 'done', on: 'Given', note: 'Given' }, right: 'a', total: { k: 'a', label: '# people, $ in all' }, empty: 'Add someone to thank.',
      seed: [{ n: 'Babysitter', g: 'Cash', a: 60 }, { n: 'Mail carrier', g: 'Gift card', a: 20 }, { n: 'Teacher', g: 'Gift card', a: 25 }, { n: 'House cleaner', g: 'Cash', a: 100 }] }));

  A('grocerybudget', 'money', 'Grocery Budget', 'shopping-cart', '#0f8a7e', '$142 of $200 this week.',
    'Set a weekly grocery budget and log each shop. It shows what’s left for the week, starting fresh each Monday.',
    'grocery budget weekly food spending shopping trips limit left this week',
    {
      css: `${big}.big b{font-size:52px}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);overflow:hidden;margin-top:12px}.bar i{display:block;height:100%;background:var(--accent)}.bar i.over{background:#b8441f}`,
      body: `<h1>Grocery Budget</h1><div class="card big"><span class="mute" id="k"></span><b id="left"></b><div class="bar"><i id="bar"></i></div></div>
<form class="add" id="f"><input id="w" placeholder="Store"><input id="a" type="number" step="any" min="0" placeholder="$" style="flex:0 0 90px"><button class="primary">Add</button></form>
<label class="mute" style="display:flex;gap:10px;align-items:center;margin-top:10px">Weekly budget $<input id="b" type="number" min="0" step="any" style="flex:1"></label><div class="list" id="list"></div>`,
      js: money + `let s = load('grocerybudget', { b: 200, trips: [{ at: Date.now() - 864e5, w: 'Costco', a: 96 }, { at: Date.now() - 3600e3, w: 'Corner shop', a: 18.5 }] });
const monday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return +d; };
function render() { const wk = s.trips.filter((x) => x.at >= monday()), sp = wk.reduce((t, x) => t + x.a, 0), l = s.b - sp;
  $('left').textContent = l >= 0 ? $$(l) + ' left' : $$(-l) + ' over'; $('k').textContent = $$(sp) + ' of ' + $$(s.b) + ' this week';
  $('bar').style.width = Math.min(100, s.b ? (sp / s.b) * 100 : 0) + '%'; $('bar').className = l < 0 ? 'over' : ''; $('b').value = s.b;
  $('list').innerHTML = s.trips.slice().reverse().slice(0, 30).map((x) => '<div class="card item' + (x.at < monday() ? ' past' : '') + '"><div class="t"><b>' + esc(x.w || 'Groceries') + '</b><small>' + short(x.at) + '</small></div><span style="font-weight:600">' + $$(x.a) + '</span><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join(''); }
$('f').onsubmit = (e) => { e.preventDefault(); const a = parseFloat($('a').value); if (isNaN(a)) return; s.trips.push({ at: Date.now(), w: $('w').value.trim(), a }); $('w').value = $('a').value = ''; keep('grocerybudget', s); render(); };
$('list').onclick = (e) => { const at = +e.target.dataset.at; if (at) { s.trips = s.trips.filter((x) => x.at !== at); keep('grocerybudget', s); render(); } };
$('b').oninput = () => { s.b = +$('b').value || 0; keep('grocerybudget', s); render(); };
render();`,
    });

  A('rule72', 'money', 'Doubling Time', 'hourglass', '#ea7a24', 'At 7%, money doubles in about 10 years.',
    'How long it takes money to double at a yearly return, by the rule of 72 and the exact maths.',
    'rule of 72 doubling time investment return interest double money years',
    calc('rule72', 'Doubling Time', '',
      f('r', 'Yearly return (%)', 7, undefined, true),
      R('e', 'Exact') + M('q', 'Rule of 72'),
      `function go() { const r = v('r'); put('q', r ? num(72 / r) + ' years' : '–'); put('e', r ? num(Math.log(2) / Math.log(1 + r / 100)) + ' years' : '–'); }`));

  A('raise', 'money', 'Raise Calculator', 'trophy', '#c2417a', 'A 4% raise is $2,400 more a year.',
    'See your new pay after a raise, by percent or by dollar amount, yearly and per paycheck.',
    'raise calculator salary increase percent new pay promotion paycheck',
    calc('raise', 'Raise Calculator', '',
      f('s', 'Current yearly pay ($)', 60000) + f('mode', 'Raise as', '', o([['p', 'Percent'], ['d', 'Dollars a year']])) + f('r', 'Raise', 4) + f('pp', 'Paychecks a year', '', o([['26', '26 (every 2 weeks)'], ['24', '24 (twice a month)'], ['12', '12 (monthly)'], ['52', '52 (weekly)']])),
      R('more', 'More a year') + R('pc', 'More per paycheck (before tax)') + M('n', 'New yearly pay'),
      `function go() { const more = $('mode').value === 'p' ? (v('s') * v('r')) / 100 : v('r'); put('more', $$(more)); put('n', $$(v('s') + more)); put('pc', $$(more / +$('pp').value)); }`));

  A('billnegotiate', 'money', 'Lower Your Bills', 'phone', '#2f6fe4', 'Call and ask for the new-customer price.',
    'A checklist for cutting regular bills: what to call about, and what to say.',
    'lower bills negotiate save money cable internet phone insurance call retention',
    checklist({ key: 'billnegotiate', title: 'Lower Your Bills', sub: 'One call a week.', sections: [
      ['Call about', ['Internet', 'Phone plan', 'Car insurance quote', 'Home or renters insurance quote', 'Streaming and subscriptions', 'Gym membership']],
      ['What to say', ['Ask for the current promotion', 'Mention a competitor’s price', 'Ask for the retention department', 'Ask what’s the lowest plan that fits', 'Write down the new price and end date']]] }));

  A('moneyreview', 'money', 'Monthly Money Check-In', 'notebook-pen', '#7c5a3a', 'Fifteen minutes on the first of the month.',
    'A short monthly money routine. Uncheck it all at the start of each month.',
    'monthly money review check in budget routine finances first of month',
    checklist({ key: 'moneyreview', title: 'Monthly Money Check-In', sub: 'About 15 minutes.', sections: [
      ['Look back', ['Check account balances', 'Read last month’s card statement', 'Spot any charges you don’t recognise', 'Compare spending to the budget']],
      ['Look ahead', ['Bills due this month', 'Yearly costs coming up', 'Move money to savings', 'Pay extra on a debt if you can']]] }));

  A('costperuse', 'money', 'Cost per Use', 'scale', '#0e7490', 'The $200 boots, worn 300 times.',
    'Is it worth it? Divide the price by how often you’ll use it, to compare a cheap thing with a good one.',
    'cost per use calculator worth it value compare buy quality price wear',
    calc('costperuse', 'Cost per Use', 'Compare two options.',
      f('a', 'Option A price ($)', 60) + f('au', 'Times you’ll use it', 40) + f('b', 'Option B price ($)', 200) + f('bu', 'Times you’ll use it', 300),
      R('ca', 'Option A, each use') + R('cb', 'Option B, each use') + M('w', 'Better value'),
      `function go() { const ca = v('au') ? v('a') / v('au') : 0, cb = v('bu') ? v('b') / v('bu') : 0; put('ca', $$(ca)); put('cb', $$(cb)); put('w', !ca || !cb ? '–' : ca === cb ? 'The same' : ca < cb ? 'Option A' : 'Option B'); }`));

  A('carafford', 'money', 'Car Budget', 'car', '#d93f4c', 'How much car fits your pay?',
    'A car price that fits your budget, using the common 20/4/10 rule: 20% down, a 4-year loan, and car costs under 10% of income.',
    'car affordability how much car can i afford 20 4 10 rule budget loan',
    calc('carafford', 'Car Budget', '20% down, 4-year loan, under 10% of income.',
      f('i', 'Yearly income ($)', 60000) + f('r', 'Loan rate (%)', 7) + f('ins', 'Insurance and gas ($/mo)', 250, undefined, true),
      R('pay', 'Car payment up to') + M('p', 'Car price up to'),
      `function go() { const pay = Math.max(0, (v('i') / 12) * 0.1 - v('ins')), r = v('r') / 100 / 12, n = 48, loan = r ? (pay * (1 - Math.pow(1 + r, -n))) / r : pay * n;
  put('pay', $$(pay) + ' a month'); put('p', $$(loan / 0.8)); }`));

  A('waitlist', 'money', '30-Day Wait List', 'hourglass', '#6550e8', 'Still want it in a month?',
    'Put things you want to buy on a list and wait 30 days. If you still want it, buy it; if not, you’ve saved the money.',
    'impulse buying 30 day rule wait list want to buy save money spending',
    records({ key: 'waitlist', title: '30-Day Wait List', sub: 'Ready when the date comes.', fields: [['n', 'What you want'], ['p', 'Price', 'money'], ['d', 'Decide on', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'skip', on: 'Didn’t need it', note: 'Skipped, money saved' }, right: 'p', empty: 'Add something you want.',
      seed: [{ n: 'Espresso machine', p: 399, d: D(18) }, { n: 'New headphones', p: 249, d: D(4) }] }));

  A('weddingbudget', 'money', 'Wedding Budget', 'party-popper', '#ca8a04', '$18,400 of $25,000 planned.',
    'Each part of the wedding, the planned cost and what’s paid, with a running total.',
    'wedding budget planner costs venue catering photographer dress spending',
    records({ key: 'weddingbudget', title: 'Wedding Budget', fields: [['n', 'What'], ['a', 'Cost', 'money'], ['note', 'Vendor or note']], toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, right: 'a', total: { k: 'a', label: '# items, $ planned' }, empty: 'Add a wedding cost.',
      seed: [{ n: 'Venue', a: 8000, note: 'Deposit paid', paid: 1 }, { n: 'Catering', a: 6500 }, { n: 'Photographer', a: 2800 }, { n: 'Dress', a: 1100, paid: 1 }] }));

  return list;
});

/* ---------- Calculators ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);
  const pmt = `const pmt = (p, apr, n) => { const r = apr / 100 / 12; return r ? (p * r) / (1 - Math.pow(1 + r, -n)) : p / n; };`;

  A('leasevsbuy', 'money', 'Lease or Buy a Car', 'car', '#2f6fe4', 'Buying costs $3,100 less over 3 years.',
    'Compare the cost of leasing a car with buying it on a loan, over the lease term, counting what the car is worth at the end.',
    'lease vs buy car compare lease payment loan resale value cost',
    calc('leasevsbuy', 'Lease or Buy a Car', 'Over the lease term.',
      f('lp', 'Lease payment ($/mo)', 399) + f('ld', 'Lease down ($)', 2000) + f('lm', 'Lease months', 36) + f('pr', 'Car price ($)', 35000) + f('dn', 'Loan down ($)', 5000) + f('r', 'Loan rate (%)', 6.5) + f('n', 'Loan months', 60) + f('rv', 'Worth after lease term (%)', 60),
      R('lc', 'Lease costs you') + R('bc', 'Buying costs you, minus the car’s value') + M('w', 'Cheaper'),
      pmt + `function go() { const lc = v('lp') * v('lm') + v('ld'); const loan = v('pr') - v('dn'), p = pmt(loan, v('r'), v('n')), m = v('lm'), r = v('r') / 100 / 12;
  let bal = loan; for (let i = 0; i < m && i < v('n'); i++) bal = bal * (1 + r) - p; bal = Math.max(0, bal);
  const bc = v('dn') + p * Math.min(m, v('n')) + bal - v('pr') * v('rv') / 100;
  put('lc', $$(lc)); put('bc', $$(bc)); put('w', (bc < lc ? 'Buying, by ' : 'Leasing, by ') + $$(Math.abs(lc - bc))); }`));

  A('rentvsbuy', 'money', 'Rent or Buy a Home', 'house', '#0e7490', 'Buying wins after about 6 years.',
    'A rough comparison of renting and buying a home: the monthly costs, and what you’d have after some years. A guide, not advice.',
    'rent vs buy home calculator compare mortgage renting equity years',
    calc('rentvsbuy', 'Rent or Buy a Home', 'A rough guide.',
      f('rent', 'Rent ($/mo)', 2000) + f('pr', 'Home price ($)', 400000) + f('dp', 'Down payment (%)', 20) + f('r', 'Mortgage rate (%)', 6.5) + f('own', 'Tax, insurance, upkeep (%/yr)', 2.5) + f('g', 'Home value growth (%/yr)', 3) + f('y', 'Years you’d stay', 7, undefined, true),
      R('m', 'Owning, first month') + R('rc', 'Renting, all years') + R('oc', 'Owning, all years, minus equity') + M('w', 'Cheaper'),
      pmt + `function go() { const loan = v('pr') * (1 - v('dp') / 100), p = pmt(loan, v('r'), 360), n = v('y') * 12, r = v('r') / 100 / 12;
  let bal = loan; for (let i = 0; i < n; i++) bal = bal * (1 + r) - p; const val = v('pr') * Math.pow(1 + v('g') / 100, v('y'));
  const own = p * n + (v('pr') * v('own') / 100) * v('y') + v('pr') * 0.06 - (val - Math.max(0, bal)) + v('pr') * v('dp') / 100;
  let rc = 0; for (let i = 0; i < v('y'); i++) rc += v('rent') * 12 * Math.pow(1.03, i);
  put('m', $$(p + v('pr') * v('own') / 100 / 12)); put('rc', $$(rc)); put('oc', $$(own)); put('w', (own < rc ? 'Buying, by ' : 'Renting, by ') + $$(Math.abs(rc - own))); }`));

  A('extramortgage', 'money', 'Extra Mortgage Payments', 'house', '#3f7d3a', '$200 extra: done 6 years sooner.',
    'See how much sooner you pay off a mortgage, and how much interest you save, by paying a little extra each month.',
    'extra mortgage payment payoff early interest saved principal prepay',
    calc('extramortgage', 'Extra Mortgage Payments', '',
      f('b', 'Loan balance ($)', 300000) + f('r', 'Rate (%)', 6.5) + f('y', 'Years left', 30) + f('x', 'Extra a month ($)', 200),
      R('n0', 'Paid off without extra') + R('n1', 'Paid off with extra') + M('s', 'Interest saved'),
      pmt + `function go() { const r = v('r') / 100 / 12, p = pmt(v('b'), v('r'), v('y') * 12);
  const run = (x) => { let b = v('b'), n = 0, i = 0; while (b > 0.01 && n < 1200) { const t = b * r; i += t; b = b + t - p - x; n++; } return [n, i]; };
  const [a, ia] = run(0), [c, ic] = run(v('x')); const yrs = (n) => Math.floor(n / 12) + ' yrs ' + (n % 12) + ' mo';
  put('n0', yrs(a)); put('n1', yrs(c)); put('s', $$(ia - ic)); }`));

  A('refinance', 'money', 'Refinance Break-Even', 'repeat', '#4338ca', 'Pays for itself in 31 months.',
    'How many months until a refinance’s closing costs are paid back by the lower payment.',
    'refinance break even mortgage closing costs lower rate months savings',
    calc('refinance', 'Refinance Break-Even', '',
      f('b', 'Loan balance ($)', 300000) + f('r0', 'Current rate (%)', 7.25) + f('r1', 'New rate (%)', 6.25) + f('y', 'New term (years)', 30) + f('y0', 'Years left now', 28) + f('c', 'Closing costs ($)', 6000),
      R('p0', 'Payment now') + R('p1', 'New payment') + R('sv', 'Saved a month') + M('be', 'Break-even'),
      pmt + `function go() { const p0 = pmt(v('b'), v('r0'), v('y0') * 12), p1 = pmt(v('b'), v('r1'), v('y') * 12), sv = p0 - p1;
  put('p0', $$(p0)); put('p1', $$(p1)); put('sv', $$(sv)); put('be', sv > 0 ? Math.ceil(v('c') / sv) + ' months' : 'Never'); }`));

  A('homeequity', 'money', 'Home Equity', 'key', '#7c5a3a', '$180,000 is yours.',
    'How much of your home you own: its value minus what you still owe, and how much you might borrow against it.',
    'home equity value owed mortgage balance heloc borrow ltv',
    calc('homeequity', 'Home Equity', '',
      f('v', 'Home value ($)', 450000) + f('b', 'Mortgage owed ($)', 270000),
      R('pc', 'You own') + R('heloc', 'Could borrow (to 80%)') + M('e', 'Equity'),
      `function go() { const e = v('v') - v('b'); put('e', $$(e)); put('pc', v('v') ? num(e / v('v') * 100, 0) + '%' : '–'); put('heloc', $$(Math.max(0, v('v') * 0.8 - v('b')))); }`));

  A('closingcosts', 'money', 'Closing Costs', 'file-text', '#b45309', 'Bring about $92,000 to closing.',
    'A rough estimate of the cash you need to buy a home: down payment plus closing costs (usually 2 to 5% of the price).',
    'closing costs home buying cash to close down payment estimate fees',
    calc('closingcosts', 'Closing Costs', 'Ask your lender for the real figure.',
      f('p', 'Home price ($)', 400000) + f('dp', 'Down payment (%)', 20) + f('c', 'Closing costs (%)', 3),
      R('d', 'Down payment') + R('cc', 'Closing costs') + M('t', 'Cash to close'),
      `function go() { const d = v('p') * v('dp') / 100, cc = v('p') * v('c') / 100; put('d', $$(d)); put('cc', $$(cc)); put('t', $$(d + cc)); }`));

  A('propertytax', 'money', 'Property Tax', 'house', '#23201b', '$5,600 a year, $467 a month.',
    'Yearly and monthly property tax from the assessed value and your local rate.',
    'property tax calculator assessed value rate mill monthly yearly',
    calc('propertytax', 'Property Tax', '',
      f('v', 'Assessed value ($)', 350000) + f('r', 'Tax rate (%)', 1.6),
      R('m', 'A month') + M('y', 'A year'),
      `function go() { const y = v('v') * v('r') / 100; put('y', $$(y)); put('m', $$(y / 12)); }`));

  A('commission', 'money', 'Commission', 'coins', '#ca8a04', '5% of $12,000 is $600.',
    'Commission on a sale, with an optional base pay added.',
    'commission calculator sales percent earnings base pay',
    calc('commission', 'Commission', '',
      f('s', 'Sales ($)', 12000) + f('r', 'Commission (%)', 5) + f('b', 'Base pay ($)', 0, undefined, true),
      R('c', 'Commission') + M('t', 'Total pay'),
      `function go() { const c = v('s') * v('r') / 100; put('c', $$(c)); put('t', $$(c + v('b'))); }`));

  A('doublediscount', 'money', 'Double Discount', 'tag', '#d93f4c', '30% then 20% off is 44% off.',
    'What you pay when one discount stacks on another, like 30% off plus an extra 20% at the till.',
    'double discount stacked coupon extra percent off sale price calculator',
    calc('doublediscount', 'Double Discount', 'The second discount comes off the already-reduced price.',
      f('p', 'Price ($)', 80) + f('a', 'First discount (%)', 30) + f('b', 'Extra discount (%)', 20),
      R('t', 'Total discount') + R('sv', 'You save') + M('pay', 'You pay'),
      `function go() { const pay = v('p') * (1 - v('a') / 100) * (1 - v('b') / 100); put('pay', $$(pay)); put('sv', $$(v('p') - pay)); put('t', v('p') ? num((1 - pay / v('p')) * 100) + '% off' : '–'); }`));

  A('habitcost', 'money', 'Cost of a Habit', 'coffee', '#7c5a3a', '$5 a day is $1,825 a year.',
    'What a small daily or weekly spend adds up to over a year, and over ten.',
    'cost of a habit daily coffee latte factor yearly add up spending',
    calc('habitcost', 'Cost of a Habit', '',
      f('a', 'Each time ($)', 5) + f('n', 'Times a week', 5),
      R('m', 'A month') + R('ten', 'In 10 years') + M('y', 'A year'),
      `function go() { const y = v('a') * v('n') * 52; put('y', $$(y)); put('m', $$(y / 12)); put('ten', $$(y * 10)); }`));

  A('carcost', 'money', 'True Cost of a Car', 'car', '#d93f4c', '$742 a month, all in.',
    'The full monthly cost of owning a car: payment, insurance, gas, upkeep and parking.',
    'true cost of car ownership monthly payment insurance gas maintenance parking',
    calc('carcost', 'True Cost of a Car', '',
      f('p', 'Car payment ($/mo)', 450) + f('i', 'Insurance ($/mo)', 140) + f('mi', 'Miles a month', 1000) + f('mpg', 'MPG', 28) + f('g', 'Gas ($/gal)', 3.4) + f('m', 'Upkeep ($/yr)', 900) + f('pk', 'Parking and tolls ($/mo)', 0, undefined, true),
      R('gas', 'Gas a month') + R('yr', 'A year') + M('t', 'A month, all in'),
      `function go() { const gas = v('mi') / Math.max(1, v('mpg')) * v('g'), t = v('p') + v('i') + gas + v('m') / 12 + v('pk'); put('gas', $$(gas)); put('t', $$(t)); put('yr', $$(t * 12)); }`));

  A('selfemploytax', 'money', 'Tax Set-Aside', 'piggy-bank', '#3f7d3a', 'Put $1,050 aside for tax.',
    'How much of each freelance payment to set aside for taxes. Many people save 25 to 30%.',
    'self employed tax set aside freelance 1099 save for taxes percent quarterly',
    calc('selfemploytax', 'Tax Set-Aside', 'Ask a tax pro for your real rate.',
      f('a', 'Payment ($)', 3500) + f('r', 'Set aside (%)', 30),
      R('k', 'Yours to spend') + M('t', 'Set aside for tax'),
      `function go() { const t = v('a') * v('r') / 100; put('t', $$(t)); put('k', $$(v('a') - t)); }`));

  A('paysplit', 'money', 'Paycheck Split', 'wallet', '#0f8a7e', '$300 to savings, $150 to fun.',
    'Split each paycheck into bills, savings and spending by percentages you choose.',
    'paycheck split percentages savings bills spending allocate direct deposit',
    calc('paysplit', 'Paycheck Split', '',
      f('p', 'Paycheck ($)', 2000) + f('b', 'Bills (%)', 55) + f('s', 'Savings (%)', 15) + f('g', 'Giving (%)', 5),
      R('bb', 'Bills') + R('ss', 'Savings') + R('gg', 'Giving') + M('f', 'Left to spend'),
      `function go() { const p = v('p'); put('bb', $$(p * v('b') / 100)); put('ss', $$(p * v('s') / 100)); put('gg', $$(p * v('g') / 100)); put('f', $$(p * (1 - (v('b') + v('s') + v('g')) / 100))); }`));

  A('savespendgive', 'money', 'Save, Spend, Give', 'piggy-bank', '#c2417a', '$10: $5 spend, $4 save, $1 give.',
    'Help kids split money they get into spend, save and give jars.',
    'save spend give kids money jars allowance split teach',
    calc('savespendgive', 'Save, Spend, Give', 'A good habit to start young.',
      f('a', 'Money in ($)', 10) + f('s', 'Save (%)', 40) + f('g', 'Give (%)', 10),
      R('sv', 'Save jar') + R('gv', 'Give jar') + M('sp', 'Spend jar'),
      `function go() { const a = v('a'); put('sv', $$(a * v('s') / 100)); put('gv', $$(a * v('g') / 100)); put('sp', $$(a * (1 - (v('s') + v('g')) / 100))); }`));

  A('collegesavings', 'money', 'College Savings', 'graduation-cap', '#4338ca', '$200 a month grows to $77,000.',
    'What saving a monthly amount for college could grow to by the time a child turns 18.',
    'college savings 529 education fund monthly growth kids tuition',
    calc('collegesavings', 'College Savings', 'Growth is a guess, not a promise.',
      f('m', 'Monthly saving ($)', 200) + f('y', 'Years until college', 18) + f('r', 'Yearly growth (%)', 6) + f('s', 'Saved already ($)', 0),
      R('in', 'You put in') + M('t', 'Could grow to'),
      `function go() { const r = v('r') / 100 / 12, n = v('y') * 12; const t = v('s') * Math.pow(1 + r, n) + (r ? v('m') * (Math.pow(1 + r, n) - 1) / r : v('m') * n); put('t', $$(t)); put('in', $$(v('s') + v('m') * n)); }`));

  A('cardfee', 'money', 'Card Fee Worth It?', 'credit-card', '#6550e8', 'You’d earn $140 more than the fee.',
    'Is a credit card’s annual fee worth it? Compare the rewards you’d earn with the fee.',
    'credit card annual fee worth it rewards cashback points compare',
    calc('cardfee', 'Card Fee Worth It?', '',
      f('s', 'Spend a year on it ($)', 20000) + f('r', 'Reward rate (%)', 2) + f('c', 'Credits and perks you’d use ($)', 100) + f('f', 'Annual fee ($)', 95) + f('alt', 'No-fee card rate (%)', 1.5, undefined, true),
      R('e', 'You’d earn') + R('nf', 'No-fee card would earn') + M('d', 'Verdict'),
      `function go() { const e = v('s') * v('r') / 100 + v('c') - v('f'), nf = v('s') * v('alt') / 100; put('e', $$(e) + ' after fee'); put('nf', $$(nf)); put('d', e > nf ? 'Worth it, +' + $$(e - nf) : 'Not worth it, −' + $$(nf - e)); }`));

  A('dailylimit', 'money', 'Daily Spending Limit', 'wallet', '#ea7a24', '$23 a day until payday.',
    'How much you can spend each day until payday with the money left.',
    'daily spending limit money left until payday per day budget',
    calc('dailylimit', 'Daily Spending Limit', '',
      f('m', 'Money left ($)', 320) + f('b', 'Bills still to pay ($)', 0) + f('d', 'Days until payday', 14),
      R('w', 'A week') + M('a', 'A day'),
      `function go() { const a = (v('m') - v('b')) / Math.max(1, v('d')); put('a', $$(a)); put('w', $$(a * 7)); }`));

  A('mealcost', 'money', 'Meal Cost', 'utensils', '#3f7d3a', '$2.40 a serving.',
    'What a home-cooked meal costs per serving, from the cost of the ingredients.',
    'meal cost per serving recipe ingredients price home cooked',
    calc('mealcost', 'Meal Cost', 'Add up what you used, not what you bought.',
      f('c', 'Ingredients used ($)', 14.4) + f('s', 'Servings', 6),
      R('t', 'Takeout for the same') + M('p', 'Per serving'),
      `function go() { const p = v('c') / Math.max(1, v('s')); put('p', $$(p)); put('t', 'about ' + $$(v('s') * 15)); }`));

  A('sitterpay', 'money', 'Babysitter Pay', 'baby', '#c2417a', '4½ hours, 2 kids: $99.',
    'What to pay the babysitter for the hours and number of kids, with the time worked out for you.',
    'babysitter pay calculator hours rate kids sitter how much',
    calc('sitterpay', 'Babysitter Pay', '',
      f('s', 'Start (hour, 24 h)', 18) + f('e', 'End (hour, 24 h)', 22.5) + f('r', 'Rate ($/hour)', 20) + f('k', 'Extra per extra kid ($/hour)', 2) + f('n', 'Kids', 2, undefined, true),
      R('h', 'Hours') + M('p', 'Pay'),
      `function go() { let h = v('e') - v('s'); if (h < 0) h += 24; put('h', num(h, 2)); put('p', $$(h * (v('r') + v('k') * Math.max(0, v('n') - 1)))); }`));

  A('mileagereimb', 'money', 'Mileage Claim', 'car', '#0e7490', '182 miles: $127.40.',
    'Work out a mileage claim from the miles you drove and the rate per mile. Check this year’s official rate.',
    'mileage reimbursement claim rate per mile work travel irs',
    calc('mileagereimb', 'Mileage Claim', 'Enter this year’s rate from your employer or the IRS.',
      f('mi', 'Miles', 182) + f('r', 'Rate ($ per mile)', 0.7),
      M('c', 'Claim'),
      `function go() { put('c', $$(v('mi') * v('r'))); }`));

  A('homeoffice', 'money', 'Home Office Deduction', 'briefcase', '#4338ca', '200 sq ft: $1,000.',
    'The US simplified home office deduction: $5 per square foot, up to 300 square feet. Ask a tax pro if it applies to you.',
    'home office deduction simplified method square feet tax self employed',
    calc('homeoffice', 'Home Office Deduction', 'US simplified method.',
      f('s', 'Office size (sq ft)', 200, undefined, true),
      M('d', 'Deduction'),
      `function go() { put('d', $$(Math.min(300, v('s')) * 5)); }`));

  A('lifeinsurance', 'money', 'Life Insurance Need', 'umbrella', '#0f8a7e', 'Roughly $850,000 of cover.',
    'A rough guide to how much life insurance a family needs: income for some years, plus debts and college, minus savings.',
    'life insurance how much coverage need calculator income debts family',
    calc('lifeinsurance', 'Life Insurance Need', 'A rule of thumb, not advice.',
      f('i', 'Yearly income ($)', 70000) + f('y', 'Years to replace', 10) + f('d', 'Debts incl. mortgage ($)', 250000) + f('c', 'College and other costs ($)', 100000) + f('s', 'Savings and existing cover ($)', 200000),
      M('n', 'Cover needed'),
      `function go() { put('n', $$(Math.max(0, v('i') * v('y') + v('d') + v('c') - v('s')))); }`));

  A('avgcost', 'money', 'Average Share Cost', 'chart-line', '#2f6fe4', 'Average cost: $41.20 a share.',
    'Your average cost per share after buying at different prices.',
    'average cost per share stock buys dollar cost averaging cost basis',
    calc('avgcost', 'Average Share Cost', '',
      f('a1', 'Shares, buy 1', 10) + f('p1', 'Price, buy 1 ($)', 45) + f('a2', 'Shares, buy 2', 10) + f('p2', 'Price, buy 2 ($)', 38) + f('a3', 'Shares, buy 3', 5) + f('p3', 'Price, buy 3 ($)', 40),
      R('sh', 'Shares') + R('tot', 'Total paid') + M('avg', 'Average cost'),
      `function go() { const sh = v('a1') + v('a2') + v('a3'), tot = v('a1') * v('p1') + v('a2') * v('p2') + v('a3') * v('p3'); put('sh', num(sh, 4)); put('tot', $$(tot)); put('avg', sh ? $$(tot / sh) : '–'); }`));

  A('dividend', 'money', 'Dividend Income', 'coins', '#3f7d3a', '$1,800 a year.',
    'Yearly and monthly income from dividends, from the amount invested and the yield.',
    'dividend income yield calculator yearly monthly stocks payout',
    calc('dividend', 'Dividend Income', '',
      f('a', 'Invested ($)', 50000) + f('y', 'Yield (%)', 3.6),
      R('m', 'A month') + M('yr', 'A year'),
      `function go() { const y = v('a') * v('y') / 100; put('yr', $$(y)); put('m', $$(y / 12)); }`));

  A('gainloss', 'money', 'Gain or Loss', 'chart-bar', '#d93f4c', 'Up 18%, $540.',
    'How much you made or lost on something you sold, in dollars and percent.',
    'gain loss percent profit investment return sold bought calculator',
    calc('gainloss', 'Gain or Loss', '',
      f('b', 'Paid ($)', 3000) + f('s', 'Worth now or sold for ($)', 3540),
      R('d', 'Dollars') + M('p', 'Percent'),
      `function go() { const d = v('s') - v('b'); put('d', (d >= 0 ? '+' : '') + $$(d)); put('p', v('b') ? (d >= 0 ? '+' : '') + num(d / v('b') * 100) + '%' : '–'); }`));

  A('utilization', 'money', 'Card Utilization', 'gauge', '#6550e8', '24% used. Under 30% is good.',
    'How much of your credit card limits you’re using. Keeping it under 30% helps your credit score.',
    'credit utilization ratio card balance limit percent score',
    calc('utilization', 'Card Utilization', 'Under 30% is good, under 10% is great.',
      f('b', 'Total balances ($)', 2400) + f('l', 'Total limits ($)', 10000),
      R('to30', 'Pay down to reach 30%') + M('u', 'Used'),
      `function go() { const u = v('l') ? v('b') / v('l') * 100 : 0; put('u', num(u, 0) + '%'); put('to30', $$(Math.max(0, v('b') - v('l') * 0.3))); }`));

  A('match401k', 'money', 'Employer Match', 'briefcase', '#0e7490', 'Put in 6% to get the full match.',
    'How much free money your employer’s retirement match adds, and what to contribute to get all of it.',
    '401k match employer contribution free money percent salary retirement',
    calc('match401k', 'Employer Match', '',
      f('s', 'Salary ($)', 60000) + f('c', 'You put in (%)', 4) + f('m', 'They match (%)', 50) + f('u', 'Up to (% of pay)', 6),
      R('y', 'You put in') + R('mx', 'Most you could get') + M('t', 'They add'),
      `function go() { const t = v('s') * Math.min(v('c'), v('u')) / 100 * v('m') / 100; put('y', $$(v('s') * v('c') / 100)); put('t', $$(t) + ' a year'); put('mx', $$(v('s') * v('u') / 100 * v('m') / 100) + ' (put in ' + v('u') + '%)'); }`));

  A('joboffer', 'money', 'Job Offer Compare', 'briefcase', '#ea7a24', 'Offer B is worth $6,200 more.',
    'Compare two job offers on salary, bonus, retirement match, insurance cost and commute.',
    'job offer compare salary bonus benefits commute total compensation',
    calc('joboffer', 'Job Offer Compare', 'Per year.',
      f('sa', 'A: salary ($)', 70000) + f('sb', 'B: salary ($)', 75000) + f('ba', 'A: bonus + match ($)', 5000) + f('bb', 'B: bonus + match ($)', 3000) + f('ia', 'A: your insurance cost ($)', 2400) + f('ib', 'B: your insurance cost ($)', 1200) + f('ca', 'A: commute cost ($)', 2000) + f('cb', 'B: commute cost ($)', 600),
      R('a', 'Offer A') + R('b', 'Offer B') + M('w', 'Better'),
      `function go() { const a = v('sa') + v('ba') - v('ia') - v('ca'), b = v('sb') + v('bb') - v('ib') - v('cb'); put('a', $$(a)); put('b', $$(b)); put('w', a === b ? 'Even' : (a > b ? 'A, by ' : 'B, by ') + $$(Math.abs(a - b))); }`));

  A('hoursofwork', 'money', 'Hours of Work', 'hourglass', '#b45309', 'Those shoes cost 6 hours of work.',
    'See what something costs in hours of your work, after tax. A good check before a big buy.',
    'hours of work cost worth it price wage after tax time value purchase',
    calc('hoursofwork', 'Hours of Work', '',
      f('p', 'Price ($)', 150) + f('w', 'Your pay ($/hour)', 30) + f('t', 'Tax (%)', 20),
      R('net', 'You keep an hour') + M('h', 'Hours of work'),
      `function go() { const net = v('w') * (1 - v('t') / 100); put('net', $$(net)); put('h', net ? num(v('p') / net) + ' hours' : '–'); }`));

  A('dti', 'money', 'Debt-to-Income', 'scale', '#4338ca', '28%: lenders like under 36%.',
    'Your debt-to-income ratio: monthly debt payments divided by monthly income before tax. Lenders use it for loans.',
    'debt to income ratio dti mortgage loan approval monthly payments',
    calc('dti', 'Debt-to-Income', 'Many lenders want 36% or less.',
      f('i', 'Monthly income before tax ($)', 6000) + f('d', 'Monthly debt payments ($)', 1680),
      M('r', 'Debt-to-income'),
      `function go() { const r = v('i') ? v('d') / v('i') * 100 : 0; put('r', num(r, 0) + '%' + (r <= 36 ? ' · good' : r <= 43 ? ' · borderline' : ' · high')); }`));

  A('savingsrate', 'money', 'Savings Rate', 'piggy-bank', '#3f7d3a', 'You save 14% of what you earn.',
    'What share of your take-home pay you save each month.',
    'savings rate percent income saved monthly how much save',
    calc('savingsrate', 'Savings Rate', '15% or more is a strong goal.',
      f('i', 'Take-home a month ($)', 4500) + f('s', 'Saved a month ($)', 630),
      R('y', 'Saved a year') + M('r', 'Savings rate'),
      `function go() { put('r', v('i') ? num(v('s') / v('i') * 100, 0) + '%' : '–'); put('y', $$(v('s') * 12)); }`));

  A('takehome', 'money', 'Take-Home Pay', 'wallet', '#0f8a7e', '$65,000 is about $4,100 a month.',
    'A rough take-home pay from a salary, using your own all-in tax rate. Check a pay stub for the real number.',
    'take home pay net salary after tax monthly paycheck estimate',
    calc('takehome', 'Take-Home Pay', 'Rough: use your own tax rate.',
      f('s', 'Salary ($/yr)', 65000) + f('t', 'All taxes (%)', 24) + f('d', 'Other deductions ($/mo)', 200) + f('p', 'Paid', '', o([['12', 'Monthly'], ['26', 'Every 2 weeks'], ['24', 'Twice a month'], ['52', 'Weekly']])),
      R('m', 'A month') + M('c', 'Each paycheck'),
      `function go() { const y = v('s') * (1 - v('t') / 100) - v('d') * 12; put('m', $$(y / 12)); put('c', $$(y / +$('p').value)); }`));

  return list;
});

/* ---------- Lists, logs and guides ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);
  const costs = (key, title, icon, color, blurb, about, tags, seed, what = 'Item') =>
    A(key, 'money', title, icon, color, blurb, about, tags,
      records({ key, title, fields: [['n', what], ['a', 'Cost', 'money'], ['note', 'Notes']], right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# items, $ in all' }, empty: 'Add a cost.', seed }));

  A('cashback', 'money', 'Cashback Earned', 'coins', '#3f7d3a', '$214 back this year.',
    'Cashback and rewards you’ve earned from cards and apps, with the year’s total.',
    'cashback earned rewards credit card points rebate total year',
    records({ key: 'cashback', title: 'Cashback Earned', fields: [['n', 'From'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# rewards, $ in all' }, empty: 'Add a reward.',
      seed: [{ n: 'Credit card', d: D(-5), a: 38.2 }, { n: 'Rebate app', d: D(-30), a: 12.5 }] }));

  A('pricewatch', 'money', 'Price Watch', 'tag', '#d93f4c', 'Buy the vacuum under $250.',
    'Things you want, the price now and the price you’d pay. Buy when it drops.',
    'price watch target price drop sale wait buy alert deal',
    records({ key: 'pricewatch', title: 'Price Watch', fields: [['n', 'Item'], ['p', 'Price now', 'money'], ['t', 'Buy at', 'money']], right: 't', toggle: { k: 'got', on: 'Bought', note: 'Bought' }, count: '# items watched', empty: 'Add an item.',
      seed: [{ n: 'Cordless vacuum', p: 299, t: 250 }, { n: 'Running shoes', p: 140, t: 100 }] }));

  A('autopay', 'money', 'Autopay List', 'repeat', '#2f6fe4', '9 bills pay themselves.',
    'Every bill set to autopay, the day it comes out and which account pays it.',
    'autopay automatic payments bills list account day debit',
    records({ key: 'autopay', title: 'Autopay List', fields: [['n', 'Bill'], ['d', 'Day of month', 'number'], ['a', 'Amount', 'money'], ['w', 'From account']], sort: { k: 'd' }, right: 'a', total: { k: 'a', label: '# autopays, $ a month' }, empty: 'Add an autopay.',
      seed: [{ n: 'Mortgage', d: 1, a: 1850, w: 'Checking' }, { n: 'Phone', d: 12, a: 85, w: 'Credit card' }, { n: 'Internet', d: 20, a: 70, w: 'Credit card' }] }));

  A('coupleexpenses', 'money', 'Shared Expenses', 'users', '#c2417a', 'Alex paid $412, Sam $380.',
    'Shared costs between two people, grouped by who paid, so you can even up.',
    'shared expenses couple roommates who paid even up split',
    records({ key: 'coupleexpenses', title: 'Shared Expenses', sub: 'Grouped by who paid.', fields: [['n', 'What'], ['w', 'Who paid'], ['a', 'Amount', 'money']], group: 'w', right: 'a', total: { k: 'a', label: '# costs, $ in all' }, empty: 'Add a cost.',
      seed: [{ n: 'Groceries', w: 'Alex', a: 142 }, { n: 'Electric bill', w: 'Sam', a: 96 }, { n: 'Dinner out', w: 'Alex', a: 70 }] }));

  A('garagesalepricing', 'money', 'Yard Sale Pricing', 'tag', '#ca8a04', 'Books $1, kids’ clothes 50¢.',
    'What things usually sell for at a yard sale, so pricing goes fast.',
    'yard sale garage sale pricing guide what to charge prices',
    ref({ title: 'Yard Sale Pricing', sub: 'About 10–30% of the new price.', note: 'Price to sell. Half price after noon.', sections: [
      ['Typical prices', [['Hardcover books', '$1–2'], ['Paperbacks', '50¢'], ['Kids’ clothes', '50¢–$2'], ['Adult clothes', '$2–5'], ['Toys', '$1–5'], ['Small appliances', '$5–15'], ['Furniture', '$15–75'], ['DVDs and games', '$1–3']]]] }));

  A('coinjar', 'money', 'Coin Jar', 'coins', '#b45309', '$63.40 in the jar.',
    'Log what goes into the coin jar or change jar, and the total when you cash it in.',
    'coin jar change jar savings loose change total piggy bank',
    records({ key: 'coinjar', title: 'Coin Jar', fields: [['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '$ in the jar' }, empty: 'Add some change.',
      seed: [{ d: D(-2), a: 3.4 }, { d: D(-14), a: 20 }, { d: D(-40), a: 40 }] }));

  A('willchecklist', 'money', 'Will and Estate', 'file-text', '#23201b', 'Will done, guardian named.',
    'The papers every adult should have in order: a will, guardians, power of attorney, beneficiaries.',
    'will estate planning checklist guardian power of attorney beneficiaries documents',
    checklist({ key: 'willchecklist', title: 'Will and Estate', sub: 'A lawyer can help with each.', sections: [
      ['Papers', ['Will', 'Guardian for children named', 'Financial power of attorney', 'Healthcare proxy', 'Living will']],
      ['Accounts', ['Beneficiaries on retirement accounts', 'Beneficiaries on life insurance', 'Payable-on-death on bank accounts']],
      ['Tell someone', ['Where the papers are', 'Who the executor is', 'Password manager emergency access']]] }));

  A('beneficiaries', 'money', 'Beneficiaries', 'users', '#6550e8', 'Updated after the baby.',
    'Who is named as beneficiary on each account and policy, and when you last checked.',
    'beneficiaries accounts life insurance retirement who named check update',
    records({ key: 'beneficiaries', title: 'Beneficiaries', fields: [['n', 'Account or policy'], ['w', 'Beneficiary'], ['d', 'Last checked', 'date']], count: '# accounts', empty: 'Add an account.',
      seed: [{ n: '401(k)', w: 'Spouse', d: D(-200) }, { n: 'Life insurance', w: 'Spouse, then kids', d: D(-200) }] }));

  A('creditfreeze', 'money', 'Credit Freeze', 'lock', '#0e7490', 'All three bureaus frozen.',
    'Freeze your credit at all three US bureaus so nobody can open accounts in your name. It’s free.',
    'credit freeze equifax experian transunion identity theft protection free',
    checklist({ key: 'creditfreeze', title: 'Credit Freeze', sub: 'Free. Unfreeze when you apply for credit.', sections: [
      ['Freeze at', ['Equifax', 'Experian', 'TransUnion']],
      ['Also', ['Save the PINs or logins somewhere safe', 'Freeze your kids’ credit too', 'Free credit reports: annualcreditreport.com']]] }));

  A('idtheft', 'money', 'Identity Theft Steps', 'lock', '#d93f4c', 'Report it at IdentityTheft.gov.',
    'What to do if someone steals your identity or card details.',
    'identity theft what to do steps stolen card fraud report ftc',
    ref({ title: 'Identity Theft Steps', sub: 'Act fast.', sections: [
      ['Right away', [['Call the bank or card', 'Freeze or cancel the card'], ['Change passwords', 'Email first, then banks'], ['Freeze credit', 'At all three bureaus']]],
      ['Report', [['US', 'IdentityTheft.gov (FTC)'], ['Police', 'If a report is needed'], ['Keep notes', 'Who you spoke to, when']]]] }));

  A('scams', 'money', 'Scam Warning Signs', 'bell', '#ea7a24', 'Gift cards? It’s a scam.',
    'The signs of common scams, so you can spot them and warn family.',
    'scam warning signs fraud phishing gift cards phone scams elderly protect',
    ref({ title: 'Scam Warning Signs', sub: 'When in doubt, hang up and call back.', sections: [
      ['Red flags', [['Pay with gift cards', 'Always a scam'], ['Act now or else', 'Pressure is a trick'], ['Keep it secret', 'Real companies don’t ask that'], ['Wire money or crypto', 'Hard to get back'], ['Too good to be true', 'Prizes you didn’t enter']]],
      ['Common ones', [['Fake bank call', 'Your bank won’t ask for your PIN'], ['Grandchild in trouble', 'Call them directly'], ['Package delivery text', 'Don’t tap the link'], ['Tech support pop-up', 'Close the browser']]]] }));

  A('moneylessons', 'money', 'Money Lessons by Age', 'graduation-cap', '#3f7d3a', 'Age 6: save for a toy.',
    'Money ideas to teach children at each age.',
    'money lessons kids age teach children financial literacy allowance saving',
    ref({ title: 'Money Lessons by Age', sub: 'One idea at a time.', sections: [
      ['Ages 3–5', [['Coins', 'Name them and count them'], ['Waiting', 'You may have to wait for things']]],
      ['Ages 6–10', [['Save for something', 'A toy they choose'], ['Compare prices', 'At the store'], ['Spend, save, give', 'Three jars']]],
      ['Ages 11–14', [['Budget', 'For a trip or event'], ['Bank account', 'Open one together'], ['Ads', 'What they want you to do']]],
      ['Ages 15–18', [['Paycheck', 'Taxes and take-home'], ['Credit', 'How interest works'], ['Investing', 'Starting early grows more']]]] }));

  A('rentalincome', 'money', 'Rental Income', 'house', '#0f8a7e', '$1,450 in, $320 out.',
    'Rent received and costs for a rental property or room, for the year and for taxes.',
    'rental income property landlord rent received expenses log tax',
    records({ key: 'rentalincome', title: 'Rental Income', sub: 'Costs as negative amounts.', fields: [['n', 'What'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# entries, $ net' }, empty: 'Add rent or a cost.',
      seed: [{ n: 'Rent', d: D(-3), a: 1450 }, { n: 'Plumber', d: D(-12), a: -320 }, { n: 'Rent', d: D(-33), a: 1450 }] }));

  A('saleshopping', 'money', 'Sale Shopping List', 'shopping-bag', '#d93f4c', 'TV at $399, Saturday only.',
    'Your list for big sale days: what, where and the sale price, with a running total.',
    'sale shopping list black friday deals price store total budget',
    records({ key: 'saleshopping', title: 'Sale Shopping List', fields: [['n', 'Item'], ['w', 'Store'], ['p', 'Sale price', 'money']], right: 'p', toggle: { k: 'got', on: 'Got it', note: 'Got it' }, total: { k: 'p', label: '# items, $ in all' }, empty: 'Add a deal.',
      seed: [{ n: '55 in TV', w: 'Best Buy', p: 399 }, { n: 'Air fryer', w: 'Target', p: 59 }] }));

  costs('schoolbudget', 'Back-to-School Budget', 'graduation-cap', '#4338ca', '$286 so far for two kids.',
    'What back-to-school costs: clothes, shoes, supplies and fees, with a total.',
    'back to school budget costs clothes shoes supplies fees total kids',
    [{ n: 'Shoes', a: 70, note: 'Both kids' }, { n: 'Supplies', a: 56, note: '' }, { n: 'Backpacks', a: 60, note: '' }, { n: 'Clothes', a: 100, note: '' }]);

  costs('partybudget', 'Party Budget', 'party-popper', '#c2417a', '$240 for the birthday party.',
    'Costs for a party: food, cake, decorations and favours, with a total.',
    'party budget costs birthday food cake decorations favours total',
    [{ n: 'Pizza', a: 80, note: '6 large' }, { n: 'Cake', a: 45, note: '' }, { n: 'Decorations', a: 30, note: '' }, { n: 'Party bags', a: 40, note: '12 kids' }]);

  costs('movingcosts', 'Moving Costs', 'package', '#7c5a3a', '$2,300 to move.',
    'Every cost of a move: truck, movers, boxes, deposits and cleaning.',
    'moving costs budget truck movers boxes deposit cleaning total',
    [{ n: 'Movers', a: 1400, note: '3 hours' }, { n: 'Boxes and tape', a: 120, note: '' }, { n: 'Cleaning', a: 250, note: '' }, { n: 'New deposit', a: 1650, note: '' }]);

  costs('petcosts', 'Pet Costs', 'paw-print', '#ea7a24', '$1,340 on the dog this year.',
    'What your pet costs: food, vet, grooming, boarding and toys.',
    'pet costs dog cat expenses vet food grooming boarding total',
    [{ n: 'Food', a: 55, note: 'Monthly bag' }, { n: 'Vet checkup', a: 180, note: '' }, { n: 'Grooming', a: 70, note: '' }]);

  costs('babycosts', 'Baby Costs', 'baby', '#c2417a', '$900 on gear so far.',
    'Costs of a new baby: gear, nursery, diapers and childcare.',
    'baby costs budget gear nursery diapers childcare expenses newborn',
    [{ n: 'Car seat', a: 220, note: '' }, { n: 'Crib', a: 300, note: '' }, { n: 'Stroller', a: 280, note: '' }, { n: 'Diapers (month)', a: 80, note: '' }]);

  A('contractorquotes', 'money', 'Contractor Quotes', 'hammer', '#b45309', 'Three quotes for the roof.',
    'Quotes from contractors for a job, side by side, with notes on each.',
    'contractor quotes compare estimates roofer plumber job bids home repair',
    records({ key: 'contractorquotes', title: 'Contractor Quotes', fields: [['n', 'Company'], ['j', 'Job'], ['a', 'Quote', 'money'], ['note', 'Notes']], group: 'j', sort: { k: 'a' }, right: 'a', count: '# quotes', empty: 'Add a quote.',
      seed: [{ n: 'Top Roofing', j: 'Roof', a: 11800, note: '20-yr warranty' }, { n: 'ABC Roofers', j: 'Roof', a: 10400, note: 'Can start May' }, { n: 'Joe’s', j: 'Roof', a: 13200, note: '' }] }));

  A('insurancequotes', 'money', 'Insurance Quotes', 'umbrella', '#0e7490', 'Save $310 switching car insurance.',
    'Insurance quotes to compare at renewal: company, yearly price and deductible.',
    'insurance quotes compare car home renters premium deductible renewal',
    records({ key: 'insurancequotes', title: 'Insurance Quotes', fields: [['n', 'Company'], ['t', 'Type, e.g. Car'], ['a', 'Per year', 'money'], ['dd', 'Deductible', 'money']], group: 't', sort: { k: 'a' }, right: 'a', count: '# quotes', empty: 'Add a quote.',
      seed: [{ n: 'Current insurer', t: 'Car', a: 1620, dd: 500 }, { n: 'Quote A', t: 'Car', a: 1310, dd: 500 }] }));

  A('tuition', 'money', 'Tuition Payments', 'graduation-cap', '#6550e8', 'Spring term due Jan 15.',
    'School, college or activity tuition payments, due dates and what’s paid.',
    'tuition payments due school college fees term semester paid',
    records({ key: 'tuition', title: 'Tuition Payments', fields: [['n', 'What'], ['d', 'Due', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd' }, dueIn: 'd', right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# payments, $ still to pay', open: 1 }, empty: 'Add a payment.',
      seed: [{ n: 'Spring term', d: D(27), a: 4800 }, { n: 'Dance classes', d: D(12), a: 240 }] }));

  A('studentloans', 'money', 'Student Loans', 'graduation-cap', '#d93f4c', '$28,400 across 4 loans.',
    'Each student loan with its balance, rate and servicer, and the total you owe.',
    'student loans balance interest rate servicer total owed list',
    records({ key: 'studentloans', title: 'Student Loans', fields: [['n', 'Loan'], ['r', 'Rate', 'number', '%'], ['s', 'Servicer'], ['b', 'Balance', 'money']], sort: { k: 'r', desc: true }, right: 'b', total: { k: 'b', label: '# loans, $ owed' }, empty: 'Add a loan.',
      seed: [{ n: 'Grad loan', r: 6.8, s: 'Servicer A', b: 12400 }, { n: 'Sub loan 2', r: 4.5, s: 'Servicer A', b: 9000 }, { n: 'Sub loan 1', r: 3.7, s: 'Servicer A', b: 7000 }] }));

  A('mycards', 'money', 'My Credit Cards', 'credit-card', '#4338ca', '3 cards, due on the 5th, 12th, 22nd.',
    'Your credit cards: due day, limit and rate. No card numbers.',
    'credit cards list due date limit apr rate my cards',
    records({ key: 'mycards', title: 'My Credit Cards', sub: 'Never store card numbers here.', fields: [['n', 'Card'], ['d', 'Due day', 'number'], ['r', 'APR', 'number', '%'], ['l', 'Limit', 'money']], sort: { k: 'd' }, right: 'l', count: '# cards', empty: 'Add a card.',
      seed: [{ n: 'Cashback card', d: 5, r: 24.9, l: 8000 }, { n: 'Travel card', d: 12, r: 22.4, l: 12000 }] }));

  A('payin4', 'money', 'Pay-Later Plans', 'calendar', '#ea7a24', '2 payments left on the couch.',
    'Buy-now-pay-later plans: what’s left to pay and when, so none sneak up on you.',
    'buy now pay later pay in 4 klarna afterpay installments due',
    records({ key: 'payin4', title: 'Pay-Later Plans', fields: [['n', 'What'], ['d', 'Next payment', 'date'], ['a', 'Payment', 'money'], ['l', 'Payments left', 'number', ' left']], sort: { k: 'd' }, dueIn: 'd', right: 'a', toggle: { k: 'done', on: 'Paid off', note: 'Paid off' }, count: '# plans', empty: 'Add a plan.',
      seed: [{ n: 'Couch', d: D(6), a: 112.5, l: 2 }, { n: 'Headphones', d: D(13), a: 37.5, l: 3 }] }));

  A('retireages', 'money', 'Retirement Ages', 'calendar-check', '#0f8a7e', 'Medicare at 65.',
    'The key ages for US retirement accounts and benefits.',
    'retirement ages 59 1/2 62 65 67 medicare social security rmd 73 penalty',
    ref({ title: 'Retirement Ages', sub: 'US rules, which can change.', note: 'Check current rules with SSA.gov and Medicare.gov.', sections: [
      ['Ages', [['50', 'Catch-up contributions allowed'], ['59½', 'Retirement account withdrawals without penalty'], ['62', 'Earliest Social Security, reduced'], ['65', 'Medicare'], ['67', 'Full Social Security (born 1960 or later)'], ['70', 'Social Security stops growing'], ['73', 'Required minimum distributions start']]]] }));

  A('yearendmoney', 'money', 'Year-End Money', 'calendar', '#3f7d3a', 'Use the FSA before Dec 31.',
    'Money jobs to do before the year ends.',
    'year end money checklist december fsa retirement contributions taxes donations',
    checklist({ key: 'yearendmoney', title: 'Year-End Money', sub: 'Before December 31.', sections: [
      ['Use it or lose it', ['Spend FSA money', 'Use insurance deductible if met', 'Use vacation days']],
      ['Taxes', ['Max retirement contributions', 'Charitable donations and receipts', 'Gather tax documents in January']],
      ['Plan', ['Review subscriptions', 'Set next year’s budget', 'Check credit reports']]] }));

  A('openenrollment', 'money', 'Open Enrollment', 'heart-pulse', '#c2417a', 'Compare plans before Nov 15.',
    'What to check when choosing work benefits at open enrollment.',
    'open enrollment benefits health insurance plan choose fsa hsa checklist',
    checklist({ key: 'openenrollment', title: 'Open Enrollment', sub: 'Once a year.', sections: [
      ['Health', ['Your doctors in network?', 'Compare deductibles and premiums', 'Prescription costs', 'HSA or FSA amount']],
      ['Other', ['Dental and vision', 'Life and disability cover', 'Retirement contribution %', 'Update dependents']]] }));

  A('cashtips', 'money', 'Tips Log', 'coins', '#ca8a04', '$184 in tips this week.',
    'Log tips from each shift, so you know your real hourly pay and have a record for taxes.',
    'tips log server bartender shifts cash tips income record tax',
    records({ key: 'cashtips', title: 'Tips Log', fields: [['d', 'Shift date', 'date'], ['h', 'Hours', 'number', ' h'], ['a', 'Tips', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# shifts, $ in tips' }, empty: 'Log a shift.',
      seed: [{ d: D(-1), h: 6, a: 96 }, { d: D(-2), h: 5, a: 88 }] }));

  A('rentpayments', 'money', 'Rent Payments', 'key', '#2f6fe4', 'Paid on time 11 months running.',
    'A record of each rent payment, in case you ever need proof.',
    'rent payments log record proof paid landlord monthly',
    records({ key: 'rentpayments', title: 'Rent Payments', fields: [['d', 'Paid on', 'date'], ['a', 'Amount', 'money'], ['m', 'How, e.g. Check 1042']], sort: { k: 'd', desc: true }, right: 'a', count: '# payments', empty: 'Log a payment.',
      seed: [{ d: D(-18), a: 1650, m: 'Bank transfer' }, { d: D(-49), a: 1650, m: 'Bank transfer' }] }));

  A('loanpayments', 'money', 'Loan Payments', 'receipt', '#7c5a3a', '$4,800 paid on the car.',
    'A log of payments on any loan, with the total paid so far.',
    'loan payments log car loan personal loan paid total record',
    records({ key: 'loanpayments', title: 'Loan Payments', fields: [['n', 'Loan'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# payments, $ paid' }, empty: 'Log a payment.',
      seed: [{ n: 'Car loan', d: D(-10), a: 400 }, { n: 'Car loan', d: D(-40), a: 400 }] }));

  A('paydeductions', 'money', 'Paycheck Deductions', 'file-text', '#23201b', 'Where $640 of each check goes.',
    'What comes out of each paycheck: taxes, insurance, retirement. Copy them from a pay stub.',
    'paycheck deductions pay stub taxes insurance 401k withheld',
    records({ key: 'paydeductions', title: 'Paycheck Deductions', fields: [['n', 'Deduction'], ['a', 'Per check', 'money']], sort: { k: 'a', desc: true }, right: 'a', total: { k: 'a', label: '# deductions, $ a check' }, empty: 'Add a deduction.',
      seed: [{ n: 'Federal tax', a: 240 }, { n: 'Social Security and Medicare', a: 153 }, { n: '401(k)', a: 120 }, { n: 'Health insurance', a: 95 }, { n: 'State tax', a: 32 }] }));

  A('budgetguide', 'money', 'Budget Guide', 'chart-bar', '#0e7490', 'Housing: about 30%.',
    'Rough shares of take-home pay for each part of a budget, as a starting point.',
    'budget guide percentages housing food transport savings categories how much',
    ref({ title: 'Budget Guide', sub: 'Share of take-home pay. Adjust to your life.', sections: [
      ['Needs', [['Housing', '25–35%'], ['Transport', '10–15%'], ['Food', '10–15%'], ['Utilities and phone', '5–10%'], ['Insurance and health', '5–10%']]],
      ['Goals and wants', [['Savings', '10–20%'], ['Debt payments', 'Up to 10%'], ['Fun and personal', '5–10%'], ['Giving', 'Your choice']]]] }));

  A('confirmations', 'money', 'Payment Confirmations', 'hash', '#4338ca', 'Water bill: #88213.',
    'Confirmation numbers for bills and payments, in case a payment goes missing.',
    'payment confirmation numbers bills record proof reference',
    records({ key: 'confirmations', title: 'Payment Confirmations', fields: [['n', 'Paid'], ['c', 'Confirmation #'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', count: '# payments', empty: 'Add a payment.',
      seed: [{ n: 'Water bill', c: '88213', d: D(-4), a: 62.1 }, { n: 'Property tax', c: 'PT-5512', d: D(-60), a: 2800 }] }));

  return list;
});

/* ---------- Calculators for saving, borrowing and investing ---------- */

add(46, (doc) => {
  const { list, K } = kit(doc, 'money');
  const pmt = `const pmt = (P, r, n) => (r ? P * r / (1 - Math.pow(1 + r, -n)) : n ? P / n : 0);`;

  K('simpleinterest', 'Simple Interest', 'calculator', Z.g, '$5,000 at 4% for 3 years: $600.', 'Interest on a sum without compounding, like many personal loans between friends.',
    'Interest = amount × rate × years.', f('p', 'Amount ($)', 5000) + f('r', 'Rate (% a year)', 4) + f('y', 'Years', 3),
    R('i', 'Interest') + M('t', 'Total'), `function go() { const i = v('p') * v('r') / 100 * v('y'); put('i', $$(i)); put('t', $$(v('p') + i)); }`);
  K('apy', 'APR to APY', 'calculator', Z.t, '5% APR monthly = 5.12% APY.', 'Turn a stated rate (APR) into what you really earn or pay in a year (APY).',
    '', f('r', 'APR (%)', 5) + f('n', 'Compounded', '12', o([['1', 'Yearly'], ['4', 'Quarterly'], ['12', 'Monthly'], ['365', 'Daily']])),
    M('a', 'APY'), `function go() { const n = +$('n').value; put('a', num((Math.pow(1 + v('r') / 100 / n, n) - 1) * 100, 3) + '%'); }`);
  K('cdinterest', 'CD Interest', 'piggy-bank', Z.b, '$10,000, 12 months at 4.5%: $459.', 'What a certificate of deposit earns by the time it matures.',
    'Compounded daily, the usual for CDs.', f('p', 'Deposit ($)', 10000) + f('r', 'APY (%)', 4.5) + f('m', 'Term (months)', 12),
    R('e', 'Interest earned') + M('t', 'At maturity'), `function go() { const t = v('p') * Math.pow(1 + v('r') / 100, v('m') / 12); put('e', $$(t - v('p'))); put('t', $$(t)); }`);
  K('balancetransfer', 'Balance Transfer', 'credit-card', Z.r, 'Saves $680 after the 3% fee.', 'Is moving a card balance to a 0% offer worth the fee?',
    'Assumes you pay the same each month.', f('b', 'Balance ($)', 6000) + f('r', 'Current APR (%)', 24) + f('fee', 'Transfer fee (%)', 3) + f('m', 'Months at 0%', 15) + f('p', 'Monthly payment ($)', 400, undefined, true),
    R('ci', 'Interest if you stay') + R('fc', 'Transfer fee') + M('s', 'You save'),
    `function go() { let b = v('b'), ci = 0; const r = v('r') / 1200; for (let i = 0; i < v('m') && b > 0; i++) { const it = b * r; ci += it; b = b + it - v('p'); } const fc = v('b') * v('fee') / 100; put('ci', $$(ci)); put('fc', $$(fc)); put('s', ci > fc ? $$(ci - fc) : 'Not worth it'); }`);
  K('bonustax', 'Bonus After Tax', 'gift', Z.y, '$5,000 bonus: about $3,400 home.', 'Roughly what a bonus leaves after US withholding (22% federal flat rate, plus FICA and state).',
    'An estimate; your refund may differ.', f('b', 'Bonus ($)', 5000) + f('s', 'State tax (%)', 5) + f('k', '401(k) from bonus (%)', 0),
    R('fed', 'Federal (22%)') + R('fica', 'Social Security and Medicare') + R('st', 'State') + M('n', 'Take home'),
    `function go() { const b = v('b'), k = b * v('k') / 100, t = b - k, fed = t * 0.22, fica = b * 0.0765, st = t * v('s') / 100; put('fed', $$(fed)); put('fica', $$(fica)); put('st', $$(st)); put('n', $$(b - k - fed - fica - st)); }`);
  K('rothvstrad', 'Roth or Traditional?', 'scale', Z.v, 'Tax now 22%, later 12%: traditional.', 'Compare Roth and traditional retirement savings by your tax rate now and in retirement.',
    'A simple comparison; growth is the same either way.', f('c', 'Yearly saving ($)', 6000) + f('y', 'Years', 30) + f('g', 'Growth (%)', 6) + f('n', 'Tax rate now (%)', 22) + f('l', 'Tax rate in retirement (%)', 15),
    R('r', 'Roth, after tax') + R('t', 'Traditional, after tax') + M('w', 'Better choice'),
    `function go() { const g = v('g') / 100, n = v('y'); const fv = (c) => (g ? c * ((Math.pow(1 + g, n) - 1) / g) : c * n); const roth = fv(v('c') * (1 - v('n') / 100)), trad = fv(v('c')) * (1 - v('l') / 100); put('r', $$(roth)); put('t', $$(trad)); put('w', Math.abs(roth - trad) < 1 ? 'About the same' : roth > trad ? 'Roth' : 'Traditional'); }`);
  K('fourpercent', 'The 4% Rule', 'chart-line', Z.g, '$40,000 a year needs $1 million.', 'How much you’d need saved to live on a yearly amount, using the 4% guideline.',
    'A rule of thumb, not a promise.', f('s', 'Yearly spending in retirement ($)', 40000) + f('o', 'Other income, e.g. pension ($/yr)', 0) + f('r', 'Withdrawal rate (%)', 4),
    R('n', 'Needed from savings each year') + M('t', 'Savings target'), `function go() { const n = Math.max(0, v('s') - v('o')); put('n', $$(n)); put('t', v('r') ? $$(n / (v('r') / 100)) : '–'); }`);
  K('coastfire', 'Coast to Retirement', 'sun', Z.o, 'You could stop saving at $180,000.', 'How much you need saved now so growth alone reaches your retirement goal.',
    '', f('g', 'Retirement goal ($)', 1000000) + f('y', 'Years until retirement', 30) + f('r', 'Growth after inflation (%)', 5) + f('h', 'Saved now ($)', 150000),
    R('n', 'Needed today') + M('a', 'Are you there?'), `function go() { const n = v('g') / Math.pow(1 + v('r') / 100, v('y')); put('n', $$(n)); put('a', v('h') >= n ? 'Yes, you can coast' : $$(n - v('h')) + ' to go'); }`);
  K('monthlyvsyearly', 'Monthly vs Yearly Plan', 'repeat', Z.b, 'Yearly saves $24 (17%).', 'Is paying yearly for a subscription cheaper than monthly?',
    '', f('m', 'Monthly price ($)', 11.99) + f('y', 'Yearly price ($)', 119.99),
    R('mm', 'Monthly × 12') + R('be', 'Break-even') + M('s', 'Yearly saves'), `function go() { const mm = v('m') * 12; put('mm', $$(mm)); put('s', $$(mm - v('y')) + (mm ? ' (' + num((mm - v('y')) / mm * 100, 0) + '%)' : '')); put('be', v('m') ? num(v('y') / v('m'), 1) + ' months' : '–'); }`);
  K('coffeevscafe', 'Coffee at Home vs Café', 'coffee', Z.br, 'Home brewing saves $1,300 a year.', 'What café coffee costs over a year compared with making it at home.',
    '', f('c', 'Café drink ($)', 5.5) + f('h', 'Home cup ($)', 0.6) + f('n', 'Cups a week', 5),
    R('cy', 'Café a year') + R('hy', 'Home a year') + M('s', 'Saved a year'), `function go() { const cy = v('c') * v('n') * 52, hy = v('h') * v('n') * 52; put('cy', $$(cy)); put('hy', $$(hy)); put('s', $$(cy - hy)); }`);
  K('packedlunch', 'Packed Lunch Savings', 'utensils', Z.g, '$2,100 saved a year.', 'Money saved by bringing lunch instead of buying it.',
    '', f('b', 'Bought lunch ($)', 13) + f('p', 'Packed lunch ($)', 4) + f('d', 'Days a week', 5),
    R('w', 'Saved a week') + M('y', 'Saved a year'), `function go() { const w = (v('b') - v('p')) * v('d'); put('w', $$(w)); put('y', $$(w * 48)); }`);
  K('childcareworth', 'Is Working Worth Childcare?', 'baby', Z.p, '$1,150 a month left after childcare.', 'What’s left of a paycheck after childcare and work costs.',
    'Money isn’t the only reason to work; this just shows the numbers.', f('p', 'Take-home pay ($/month)', 3200) + f('c', 'Childcare ($/month)', 1700) + f('w', 'Commute and work costs ($/month)', 350),
    R('h', 'Per hour (160 h a month)') + M('l', 'Left each month'), `function go() { const l = v('p') - v('c') - v('w'); put('l', $$(l)); put('h', $$(l / 160)); }`);
  K('downpayment', 'Down Payment Saving', 'house', Z.am, '20% of $350,000: 4 years at $1,500.', 'How long to save a down payment, and how much a month.',
    '', f('h', 'Home price ($)', 350000) + f('pc', 'Down payment (%)', 20) + f('s', 'Saved so far ($)', 10000) + f('m', 'Saving a month ($)', 1500),
    R('t', 'Down payment') + R('l', 'Still needed') + M('y', 'Time to go'), `function go() { const t = v('h') * v('pc') / 100, l = Math.max(0, t - v('s')), mo = v('m') ? Math.ceil(l / v('m')) : 0; put('t', $$(t)); put('l', $$(l)); put('y', v('m') ? Math.floor(mo / 12) + ' yr ' + (mo % 12) + ' mo' : '–'); }`);
  K('pmi', 'PMI Estimate', 'house', Z.k, 'About $150 a month until 20% equity.', 'Rough private mortgage insurance cost when you put down less than 20%.',
    'PMI is usually 0.3% to 1.5% of the loan a year.', f('h', 'Home price ($)', 350000) + f('d', 'Down payment ($)', 35000) + f('r', 'PMI rate (% a year)', 0.6),
    R('l', 'Loan') + R('ltv', 'Loan-to-value') + M('m', 'PMI a month'), `function go() { const l = v('h') - v('d'), ltv = v('h') ? l / v('h') * 100 : 0; put('l', $$(l)); put('ltv', num(ltv) + '%'); put('m', ltv > 80 ? $$(l * v('r') / 100 / 12) : 'None needed'); }`);
  K('howmuchhouse', 'How Much House?', 'house', Z.g, 'About $380,000 on $100k income.', 'A rough home price you can afford, using the 28% guideline.',
    'Housing costs at 28% of gross income. A guideline only.', f('i', 'Household income ($/yr)', 100000) + f('d', 'Down payment ($)', 50000) + f('r', 'Mortgage rate (%)', 6.5) + f('t', 'Tax and insurance ($/month)', 450) + f('debt', 'Other debt payments ($/month)', 300, undefined, true),
    R('m', 'Monthly housing budget') + M('h', 'Home price'), pmt + `
function go() { const m = Math.min(v('i') / 12 * 0.28, v('i') / 12 * 0.36 - v('debt')), p = Math.max(0, m - v('t')), r = v('r') / 1200, n = 360; const loan = r ? p * (1 - Math.pow(1 + r, -n)) / r : p * n; put('m', $$(m)); put('h', $$(Math.round((loan + v('d')) / 1000) * 1000)); }`);
  K('mortgagepoints', 'Mortgage Points', 'calculator', Z.i, 'Break even in 5 years.', 'Is buying points to lower your rate worth it?',
    'One point usually costs 1% of the loan.', f('l', 'Loan ($)', 300000) + f('r1', 'Rate without points (%)', 6.75) + f('r2', 'Rate with points (%)', 6.5) + f('p', 'Points', 1),
    R('c', 'Cost of points') + R('s', 'Monthly saving') + M('b', 'Break-even'), pmt + `
function go() { const c = v('l') * v('p') / 100, s = pmt(v('l'), v('r1') / 1200, 360) - pmt(v('l'), v('r2') / 1200, 360); put('c', $$(c)); put('s', $$(s)); put('b', s > 0 ? num(c / s / 12, 1) + ' years' : '–'); }`);
  K('compareloans', 'Compare Two Loans', 'scale', Z.b, 'Loan B costs $1,900 less.', 'Compare two loan offers by monthly payment and total cost.',
    '', f('a', 'Amount ($)', 25000) + f('fa', 'Loan A fees ($)', 0) + f('ra', 'Loan A rate (%)', 7.5) + f('na', 'Loan A months', 60) + f('rb', 'Loan B rate (%)', 6.9) + f('nb', 'Loan B months', 48) + f('fb', 'Loan B fees ($)', 250, undefined, true),
    R('pa', 'A monthly') + R('ta', 'A total cost') + R('pb', 'B monthly') + R('tb', 'B total cost') + M('w', 'Cheaper overall'), pmt + `
function go() { const pa = pmt(v('a'), v('ra') / 1200, v('na')), pb = pmt(v('a'), v('rb') / 1200, v('nb')), ta = pa * v('na') + v('fa'), tb = pb * v('nb') + v('fb'); put('pa', $$(pa)); put('pb', $$(pb)); put('ta', $$(ta)); put('tb', $$(tb)); put('w', (ta < tb ? 'Loan A by ' : 'Loan B by ') + $$(Math.abs(ta - tb))); }`);
  K('paydayloan', 'Payday Loan Cost', 'zap', Z.r, '$15 per $100 = 391% APR.', 'Shows the real yearly rate of a payday or short-term loan.',
    'These loans are very expensive. Look at alternatives first.', f('a', 'Borrowed ($)', 400) + f('fee', 'Fee ($)', 60) + f('d', 'Days', 14),
    R('per', 'Fee per $100') + M('apr', 'Yearly rate (APR)'), `function go() { put('per', $$(v('a') ? v('fee') / v('a') * 100 : 0)); put('apr', v('a') && v('d') ? num(v('fee') / v('a') * 365 / v('d') * 100, 0) + '%' : '–'); }`);
  K('cardinterest', 'Card Interest This Month', 'credit-card', Z.r, '$2,400 at 24%: $48 this month.', 'Roughly how much interest a credit card balance costs each month.',
    '', f('b', 'Balance ($)', 2400) + f('r', 'APR (%)', 24),
    R('d', 'Per day') + R('y', 'Per year if unpaid') + M('m', 'This month'), `function go() { const d = v('b') * v('r') / 100 / 365; put('d', $$(d)); put('m', $$(d * 30)); put('y', $$(v('b') * v('r') / 100)); }`);
  K('carpayment', 'Car Payment', 'car', Z.k, '$32,000 car: $590 a month.', 'Monthly payment for a car with trade-in, down payment and sales tax.',
    '', f('p', 'Car price ($)', 32000) + f('t', 'Trade-in ($)', 5000) + f('d', 'Down payment ($)', 3000) + f('tx', 'Sales tax (%)', 6) + f('r', 'Rate (%)', 6.9) + f('n', 'Months', 60),
    R('l', 'Amount financed') + R('i', 'Total interest') + M('m', 'Monthly payment'), pmt + `
function go() { const l = Math.max(0, (v('p') - v('t')) * (1 + v('tx') / 100) - v('d')), m = pmt(l, v('r') / 1200, v('n')); put('l', $$(l)); put('m', $$(m)); put('i', $$(m * v('n') - l)); }`);
  K('lumpsum', 'Lump Sum or Payments?', 'coins', Z.y, 'Payments worth $92,000 today.', 'Compare a lump sum now with a series of payments, at a chosen growth rate.',
    'Today’s value of the payments, if you could earn this rate instead.', f('l', 'Lump sum now ($)', 85000) + f('p', 'Payment each year ($)', 10000) + f('n', 'Years of payments', 12) + f('r', 'Rate you could earn (%)', 5),
    R('pv', 'Payments worth today') + M('b', 'Better deal'), `function go() { const r = v('r') / 100, pv = r ? v('p') * (1 - Math.pow(1 + r, -v('n'))) / r : v('p') * v('n'); put('pv', $$(pv)); put('b', pv > v('l') ? 'Payments' : 'Lump sum'); }`);

  return list;
});

/* ---------- More calculators, and balances over time ---------- */

add(46, (doc) => {
  const { list, N, K } = kit(doc, 'money');

  K('sellingfees', 'Selling Fees', 'tag', Z.o, 'Sold for $40, you keep $33.', 'What you keep after a marketplace takes its cut and shipping.',
    'Check your site’s current fees.', f('p', 'Sale price ($)', 40) + f('pc', 'Fee (%)', 13) + f('fx', 'Fixed fee ($)', 0.3) + f('s', 'Shipping you pay ($)', 0) + f('c', 'What it cost you ($)', 0),
    R('fees', 'Fees') + R('pr', 'Profit') + M('k', 'You keep'), `function go() { const fees = v('p') * v('pc') / 100 + v('fx'), k = v('p') - fees - v('s'); put('fees', $$(fees)); put('k', $$(k)); put('pr', $$(k - v('c'))); }`);
  K('pricetocharge', 'Price to Charge', 'tag', Z.g, 'To net $50, list at $58.', 'What to list something at so you take home the amount you want after fees.',
    '', f('n', 'Want to keep ($)', 50) + f('pc', 'Fee (%)', 13) + f('fx', 'Fixed fee ($)', 0.3),
    M('p', 'List at'), `function go() { const p = (v('n') + v('fx')) / (1 - v('pc') / 100); put('p', $$(Math.ceil(p * 100) / 100)); }`);
  K('latefee', 'Late Fee', 'clock', Z.r, '30 days late: $25 fee.', 'Work out a late fee on an unpaid invoice or rent.',
    '', f('a', 'Amount due ($)', 1250) + f('t', 'Fee type', 'p', o([['p', 'Percent a month'], ['f', 'Flat fee']])) + f('r', 'Rate (%) or flat fee ($)', 1.5) + f('d', 'Days late', 30),
    M('fee', 'Late fee'), `function go() { put('fee', $$($('t').value === 'f' ? v('r') : v('a') * v('r') / 100 * v('d') / 30)); }`);
  K('rentincrease', 'Rent Increase', 'house', Z.am, '$1,800 → $1,950: up 8.3%.', 'How big a rent increase is, in percent and per year.',
    '', f('o', 'Old rent ($)', 1800) + f('n', 'New rent ($)', 1950),
    R('m', 'More a month') + R('y', 'More a year') + M('pc', 'Increase'), `function go() { const d = v('n') - v('o'); put('m', $$(d)); put('y', $$(d * 12)); put('pc', v('o') ? num(d / v('o') * 100) + '%' : '–'); }`);
  K('allowanceage', 'Allowance by Age', 'piggy-bank', Z.p, 'Age 8: $8 a week.', 'A common rule: $1 a week per year of age. Adjust to suit your family.',
    '', f('a', 'Child’s age', 8) + f('r', 'Per year of age ($)', 1) + f('s', 'Saving share (%)', 20),
    R('sv', 'To save') + R('sp', 'To spend') + M('w', 'A week'), `function go() { const w = v('a') * v('r'); put('w', $$(w)); put('sv', $$(w * v('s') / 100)); put('sp', $$(w * (1 - v('s') / 100))); }`);
  K('costperguest', 'Cost per Guest', 'users', Z.p, '$22,000 for 100: $220 each.', 'What a wedding or party costs per person, and what cutting guests saves.',
    '', f('t', 'Total budget ($)', 22000) + f('g', 'Guests', 100) + f('c', 'Guests to cut', 10),
    R('fixed', 'Saving if you cut (about 60% is per head)') + M('pp', 'Per guest'), `function go() { const pp = v('g') ? v('t') / v('g') : 0; put('pp', $$(pp)); put('fixed', $$(pp * 0.6 * v('c'))); }`);
  K('payperiod', 'Pay Period Converter', 'calendar', Z.b, '$2,000 biweekly = $4,333 a month.', 'Convert pay between weekly, biweekly, twice monthly, monthly and yearly.',
    '', f('a', 'Amount ($)', 2000) + f('p', 'Paid', '26', o([['52', 'Weekly'], ['26', 'Every two weeks'], ['24', 'Twice a month'], ['12', 'Monthly'], ['1', 'Yearly']])),
    R('w', 'Weekly') + R('b', 'Every two weeks') + R('s', 'Twice a month') + R('m', 'Monthly') + M('y', 'Yearly'),
    `function go() { const y = v('a') * +$('p').value; put('y', $$(y)); put('m', $$(y / 12)); put('s', $$(y / 24)); put('b', $$(y / 26)); put('w', $$(y / 52)); }`);
  K('weeklymoney', 'Weekly Spending Money', 'wallet', Z.g, '$145 a week to spend.', 'What’s left each week after bills and saving.',
    '', f('i', 'Monthly take-home ($)', 4200) + f('b', 'Bills ($/month)', 2600) + f('s', 'Saving ($/month)', 400) + f('g', 'Groceries ($/month)', 600),
    R('m', 'Left a month') + M('w', 'A week'), `function go() { const m = v('i') - v('b') - v('s') - v('g'); put('m', $$(m)); put('w', $$(m * 12 / 52)); }`);
  K('splitincome', 'Split by Income', 'users', Z.v, 'You pay 60%, they pay 40%.', 'Split shared bills fairly in proportion to each person’s income.',
    '', f('a', 'Your income ($)', 60000) + f('b', 'Their income ($)', 40000) + f('c', 'Shared costs ($/month)', 3000, undefined, true),
    R('pa', 'You pay') + R('pb', 'They pay') + M('sh', 'Split'), `function go() { const t = v('a') + v('b'), sa = t ? v('a') / t : 0.5; put('sh', num(sa * 100, 0) + '% / ' + num((1 - sa) * 100, 0) + '%'); put('pa', $$(v('c') * sa)); put('pb', $$(v('c') * (1 - sa))); }`);
  K('tipsperhour', 'Tips per Hour', 'coins', Z.y, '$24 an hour with tips.', 'What you really earn per hour, wage plus tips.',
    '', f('w', 'Hourly wage ($)', 7.25) + f('t', 'Tips this shift ($)', 140) + f('h', 'Hours', 8),
    R('tp', 'Tips per hour') + M('e', 'Total per hour'), `function go() { const tp = v('h') ? v('t') / v('h') : 0; put('tp', $$(tp)); put('e', $$(tp + v('w'))); }`);
  K('leasemiles', 'Lease Mileage', 'car', Z.k, 'On pace for 1,800 miles over: $450.', 'Are you on track with lease miles, and what overage will cost.',
    '', f('a', 'Miles allowed a year', 12000) + f('y', 'Lease years', 3) + f('m', 'Months in', 14) + f('o', 'Odometer miles driven', 16000) + f('c', 'Overage cost ($/mile)', 0.25, undefined, true),
    R('p', 'Projected at lease end') + R('al', 'Allowed in all') + M('x', 'Overage cost'), `function go() { const al = v('a') * v('y'), p = v('m') ? v('o') / v('m') * v('y') * 12 : 0, over = Math.max(0, p - al); put('p', num(p, 0) + ' mi'); put('al', num(al, 0) + ' mi'); put('x', over ? num(over, 0) + ' mi over: ' + $$(over * v('c')) : 'On track'); }`);
  K('rentsqft', 'Rent per Square Foot', 'ruler', Z.br, '$2.25 per sq ft a month.', 'Compare apartments by rent per square foot.',
    '', f('a', 'Rent A ($)', 1800) + f('sa', 'Size A (sq ft)', 800) + f('b', 'Rent B ($)', 2100) + f('sb', 'Size B (sq ft)', 1000),
    R('pa', 'A per sq ft') + R('pb', 'B per sq ft') + M('w', 'Better value'), `function go() { const pa = v('sa') ? v('a') / v('sa') : 0, pb = v('sb') ? v('b') / v('sb') : 0; put('pa', $$(pa)); put('pb', $$(pb)); put('w', pa && pb ? (pa < pb ? 'A' : 'B') : '–'); }`);
  K('costofliving', 'Cost of Living Move', 'map', Z.t, '$80k in Austin ≈ $118k in Boston.', 'What salary you’d need somewhere else to live the same way, using cost-of-living index numbers.',
    'Look up index numbers for both places (100 = average).', f('s', 'Salary now ($)', 80000) + f('a', 'Index where you live', 100) + f('b', 'Index where you’re going', 148),
    M('n', 'Equivalent salary'), `function go() { put('n', v('a') ? $$(v('s') * v('b') / v('a')) : '–'); }`);
  K('whatrate', 'What Rate Am I Paying?', 'calculator', Z.r, '$450 a month on $20,000: 12.4%.', 'Find the interest rate from a loan amount, payment and term.',
    '', f('a', 'Loan amount ($)', 20000) + f('p', 'Monthly payment ($)', 450) + f('n', 'Months', 60),
    R('t', 'Total paid') + M('r', 'Interest rate (APR)'), `function go() { const A = v('a'), P = v('p'), n = v('n'); put('t', $$(P * n)); if (!A || !n || P * n <= A) { put('r', P * n === A ? '0%' : '–'); return; } let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const r = (lo + hi) / 2, p = A * r / (1 - Math.pow(1 + r, -n)); if (p > P) hi = r; else lo = r; } put('r', num(lo * 1200, 2) + '%'); }`);
  K('roi', 'Return on Investment', 'chart-line', Z.g, '$1,000 to $1,350: 35% return.', 'How much an investment gained or lost, in percent.',
    '', f('a', 'Put in ($)', 1000) + f('b', 'Worth now ($)', 1350),
    R('g', 'Gain or loss') + M('r', 'Return'), `function go() { put('g', $$(v('b') - v('a'))); put('r', v('a') ? num((v('b') - v('a')) / v('a') * 100) + '%' : '–'); }`);
  K('cagr', 'Yearly Return (CAGR)', 'chart-line', Z.b, 'Doubled in 8 years: 9.05% a year.', 'The average yearly growth rate between two values.',
    '', f('a', 'Start value ($)', 10000) + f('b', 'End value ($)', 20000) + f('y', 'Years', 8),
    M('r', 'Average yearly return'), `function go() { put('r', v('a') > 0 && v('y') > 0 ? num((Math.pow(v('b') / v('a'), 1 / v('y')) - 1) * 100, 2) + '%' : '–'); }`);
  K('fundfees', 'Fund Fee Cost', 'coins', Z.r, '1% fee costs $94,000 over 30 years.', 'How much a fund’s yearly fee (expense ratio) eats into your savings over time.',
    '', f('p', 'Invested ($)', 100000) + f('g', 'Growth (%)', 7) + f('y', 'Years', 30) + f('a', 'Fee A (%)', 1) + f('b', 'Fee B (%)', 0.05),
    R('va', 'With fee A') + R('vb', 'With fee B') + M('d', 'Fee A costs you'), `function go() { const fv = (fee) => v('p') * Math.pow(1 + (v('g') - fee) / 100, v('y')); const va = fv(v('a')), vb = fv(v('b')); put('va', $$(va)); put('vb', $$(vb)); put('d', $$(vb - va)); }`);
  K('k401paycheck', '401(k) Paycheck Impact', 'wallet', Z.i, 'Saving 6% only drops pay by $69.', 'How much a 401(k) contribution really lowers your take-home pay, since it comes out before tax.',
    'A rough estimate.', f('g', 'Gross pay per check ($)', 3000) + f('c', 'Contribution (%)', 6) + f('t', 'Tax rate on that money (%)', 22) + f('m', 'Employer match (%)', 3),
    R('in', 'Goes into your 401(k)') + R('em', 'Employer adds') + M('dr', 'Take-home drops by'), `function go() { const c = v('g') * v('c') / 100; put('in', $$(c)); put('em', $$(v('g') * Math.min(v('c'), v('m')) / 100)); put('dr', $$(c * (1 - v('t') / 100))); }`);
  K('pretax', 'Price Before Tax', 'tag', Z.y, '$54.00 with 8% tax: $50.00 before.', 'Work back from a total to the price before sales tax.',
    '', f('t', 'Total paid ($)', 54) + f('r', 'Tax rate (%)', 8),
    R('tx', 'Tax') + M('p', 'Before tax'), `function go() { const p = v('t') / (1 + v('r') / 100); put('p', $$(p)); put('tx', $$(v('t') - p)); }`);
  K('billspaycheck', 'Bills per Paycheck', 'receipt', Z.b, 'Set aside $1,240 each payday.', 'How much of each paycheck to set aside so monthly bills are always covered.',
    '', f('b', 'Monthly bills ($)', 2700) + f('p', 'Paid', '26', o([['52', 'Weekly'], ['26', 'Every two weeks'], ['24', 'Twice a month'], ['12', 'Monthly']])),
    M('s', 'Set aside each paycheck'), `function go() { put('s', $$(v('b') * 12 / +$('p').value)); }`);

  N('savingsbalance', 'Savings Balance', 'piggy-bank', Z.g, '$8,450 saved.', 'Log your savings balance now and then and watch it grow.',
    { placeholder: 'Balance ($)', unit: '', latest: 'Latest balance', note: 'Note', days: 90 });
  N('totaldebt', 'Total Debt', 'chart-line', Z.r, '$14,200 left, down $3,000.', 'Log what you owe in total each month and watch it shrink.',
    { placeholder: 'Total owed ($)', unit: '', latest: 'Latest total', note: 'Note', days: 90 });
  N('retirementbalance', 'Retirement Balance', 'sun', Z.o, '$62,300 in the 401(k).', 'Track your retirement accounts over time.',
    { placeholder: 'Balance ($)', unit: '', latest: 'Latest balance', note: 'Account', days: 365 });
  N('portfolio', 'Portfolio Value', 'chart-bar', Z.b, '$24,800, up 3% this month.', 'Log your investment account value and see the trend.',
    { placeholder: 'Value ($)', unit: '', latest: 'Latest value', note: 'Note', days: 90 });
  N('cardbalance', 'Card Balance', 'credit-card', Z.k, '$1,240 on the card.', 'Track a credit card balance as you pay it down.',
    { placeholder: 'Balance ($)', unit: '', latest: 'Latest balance', note: 'Card', days: 60 });

  return list;
});

/* ---------- Lists and logs ---------- */

add(46, (doc) => {
  const { list, L } = kit(doc, 'money');
  // A dated money log with a running total.
  const spend = (k, n, i, c, b, a, what, extra, seed) =>
    L(k, n, i, c, b, a, [['n', what], ['d', 'Date', 'date'], ['a', 'Amount', 'money'], ...(extra || [])], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# entries, $ in all' }, seed: seed || [] });

  spend('bankfees', 'Bank Fees', 'receipt', Z.r, '$47 in fees this year.', 'Every fee your bank charges, so you can ask for refunds or switch banks.', 'Fee', [['w', 'Account']], [{ n: 'Overdraft', d: D(-12), a: 35, w: 'Checking' }]);
  spend('hsareceipts', 'HSA Receipts', 'heart-pulse', Z.te, '$1,240 you can reimburse later.', 'Medical costs paid out of pocket that you can reimburse from your HSA any time. Keep the receipts.', 'What for', [['p', 'Paid with']], [{ n: 'Dentist', d: D(-30), a: 180, p: 'Debit card' }]);
  spend('fsaspending', 'FSA Spending', 'heart-pulse', Z.b, '$620 of $2,000 used.', 'What you’ve spent from a flexible spending account. Use it before the deadline.', 'What for', [], [{ n: 'Glasses', d: D(-40), a: 320 }]);
  spend('taxdeductible', 'Tax-Deductible Expenses', 'file-text', Z.i, '$3,100 to deduct.', 'Spending you might deduct at tax time: donations, education, home office and more.', 'Expense', [['w', 'Category']]);
  spend('childcarepay', 'Childcare Payments', 'baby', Z.p, '$8,400 this year.', 'Daycare, camp and sitter payments, with provider details for the tax credit.', 'Provider', [['t', 'Tax ID if known']], [{ n: 'Little Sprouts Daycare', d: D(-3), a: 700, t: '' }]);
  spend('contributions', 'Contributions Log', 'piggy-bank', Z.g, '$4,500 into the IRA this year.', 'Money you’ve put into IRAs, 529s and other accounts, to stay under the yearly limits.', 'Account', [], [{ n: 'Roth IRA', d: D(-15), a: 500 }]);
  spend('cashwithdrawals', 'Cash Withdrawals', 'wallet', Z.y, '$260 in cash this month.', 'Cash you take out, so it doesn’t disappear from your budget.', 'From', [['w', 'For']], [{ n: 'ATM', d: D(-2), a: 60, w: 'Farmers market' }]);
  spend('hobbyspending', 'Hobby Spending', 'palette', Z.v, '$310 on photography this year.', 'What your hobbies really cost.', 'Item', [['h', 'Hobby']], [{ n: 'Lens filter', d: D(-8), a: 45, h: 'Photography' }]);
  spend('eatingout', 'Eating Out', 'utensils', Z.o, '$286 eating out this month.', 'Restaurants, takeout and coffee, all in one total.', 'Where', [], [{ n: 'Taco place', d: D(-1), a: 32 }, { n: 'Coffee', d: D(-2), a: 6 }]);
  spend('interestearned', 'Interest Earned', 'coins', Z.g, '$412 interest this year.', 'Interest from savings and CDs, for tax time.', 'Account', []);
  spend('saleslog', 'Things I Sold', 'tag', Z.am, '$840 from selling stuff.', 'Things you’ve sold online or locally and what you got.', 'Item', [['w', 'Sold on']], [{ n: 'Old bike', d: D(-20), a: 120, w: 'Marketplace' }]);

  L('refundsdue', 'Refunds Due', 'repeat', Z.b, '$128 still owed to you.', 'Refunds, returns and price adjustments you’re waiting on.',
    [['n', 'From'], ['a', 'Amount', 'money'], ['d', 'Expected by', 'date']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', toggle: { k: 'got', on: 'Got it', note: 'Refunded' }, total: { k: 'a', label: '# refunds, $ still owed', open: true }, seed: [{ n: 'Shoe return', a: 89, d: D(5) }] });
  L('rebates', 'Rebates to Claim', 'receipt', Z.y, '$50 rebate due by the 30th.', 'Mail-in and online rebates, their deadlines and whether they’ve arrived.',
    [['n', 'Rebate'], ['a', 'Amount', 'money'], ['d', 'Claim by', 'date']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', toggle: { k: 'got', on: 'Paid', note: 'Paid out' }, total: { k: 'a', label: '# rebates, $ to come', open: true }, seed: [] });
  L('storecredit', 'Store Credit', 'shopping-bag', Z.p, '$35 at the bookshop.', 'Store credit and return slips, so you remember to use them.',
    [['n', 'Store'], ['a', 'Amount', 'money'], ['d', 'Expires', 'date']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', total: { k: 'a', label: '# credits, $ to spend' }, seed: [] });
  L('kidsjars', 'Kids’ Savings Jars', 'piggy-bank', Z.p, 'Maya: $46. Leo: $22.', 'How much each child has saved, and what they’re saving for.',
    [['n', 'Child'], ['a', 'Saved', 'money'], ['w', 'Saving for']], { right: 'a', total: { k: 'a', label: '# kids, $ saved' }, seed: [{ n: 'Maya', a: 46, w: 'Lego set' }, { n: 'Leo', a: 22, w: 'Scooter' }] });
  L('safedeposit', 'Safe Deposit Box', 'lock', Z.k, 'Deeds, passports, coins.', 'What’s in your safe deposit box or home safe, so family knows too.',
    [['n', 'Item'], ['w', 'Where']], { count: '# items', seed: [{ n: 'House deed', w: 'Bank box' }, { n: 'Passports', w: 'Home safe' }] });
  L('stockwatch', 'Stock Watchlist', 'chart-line', Z.b, 'Watching 6 stocks.', 'Stocks or funds you’re interested in, with the price you’d buy at.',
    [['n', 'Ticker'], ['p', 'Price now', 'money'], ['t', 'Would buy at', 'money'], ['w', 'Why']], { right: 't', count: '# on the list', seed: [{ n: 'VTI', p: 280, t: 260, w: 'Index fund' }] });
  L('dividends', 'Dividends Received', 'coins', Z.g, '$1,180 in dividends this year.', 'Dividends received, by holding.',
    [['n', 'Holding'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# payments, $ in all' }, seed: [] });
  L('clients', 'Clients', 'briefcase', Z.i, '5 clients, $85 an hour average.', 'Freelance or side-business clients: rate, contact and notes.',
    [['n', 'Client'], ['r', 'Rate', 'money'], ['c', 'Contact', 'tel'], ['note', 'Notes']], { sort: { k: 'n' }, right: 'r', count: '# clients', seed: [{ n: 'Bright Co', r: 85, c: '', note: 'Net 30' }] });
  L('estimatedtax', 'Estimated Tax Payments', 'calendar', Z.r, 'Q3 due September 15.', 'Quarterly estimated tax payments: due dates and what you paid.',
    [['n', 'Quarter'], ['d', 'Due', 'date'], ['a', 'Paid', 'money']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# payments, $ paid' }, seed: [] });
  L('moneywins', 'Money Wins', 'trophy', Z.y, 'Negotiated the phone bill down $20.', 'Every money win, big or small, to keep you going.',
    [['n', 'What I did'], ['d', 'Date', 'date'], ['a', 'Saved or earned', 'money']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# wins, $ in all' }, seed: [{ n: 'Cut the phone bill', d: D(-5), a: 240 }] });
  L('sinkingfunds', 'Sinking Funds', 'piggy-bank', Z.te, 'Car repairs: $600 of $1,000.', 'Money set aside for known costs: car repairs, holidays, insurance.',
    [['n', 'Fund'], ['s', 'Saved', 'money'], ['g', 'Goal', 'money']], { right: 's', total: { k: 's', label: '# funds, $ set aside' }, seed: [{ n: 'Car repairs', s: 600, g: 1000 }, { n: 'Holidays', s: 350, g: 800 }] });
  L('cancelledsubs', 'Cancelled Subscriptions', 'repeat', Z.g, '$43 a month saved.', 'Subscriptions you cancelled and what they cost, so you see the savings.',
    [['n', 'Subscription'], ['a', 'Was a month', 'money'], ['d', 'Cancelled', 'date']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# cancelled, $ a month saved' }, seed: [{ n: 'Second streaming service', a: 15.99, d: D(-30) }] });
  L('didntbuy', 'Didn’t Buy It', 'shopping-cart', Z.v, '$370 not spent.', 'Things you wanted but decided not to buy. Watch the total grow.',
    [['n', 'Item'], ['a', 'Price', 'money'], ['d', 'Date', 'date']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# things, $ not spent' }, seed: [] });
  L('savingsbonds', 'Savings Bonds', 'file-text', Z.br, '4 bonds, $2,000 face value.', 'Savings bonds you own: serial number, value and when they mature.',
    [['n', 'Serial or name'], ['a', 'Face value', 'money'], ['d', 'Issued', 'date']], { right: 'a', total: { k: 'a', label: '# bonds, $ face value' }, seed: [] });
  L('deposits', 'Deposits Paid', 'key', Z.am, '$2,100 in deposits to get back.', 'Security and utility deposits you’ve paid and should get back.',
    [['n', 'For'], ['a', 'Amount', 'money'], ['d', 'Paid', 'date']], { right: 'a', toggle: { k: 'back', on: 'Returned', note: 'Returned' }, total: { k: 'a', label: '# deposits, $ out', open: true }, seed: [{ n: 'Apartment security deposit', a: 1800, d: D(-300) }] });
  L('creditreports', 'Credit Report Checks', 'list-checks', Z.k, 'Experian checked in May.', 'When you last checked each credit report and anything wrong you found.',
    [['n', 'Bureau'], ['d', 'Checked', 'date'], ['w', 'Anything wrong?']], { sort: { k: 'd', desc: true }, count: '# checks', seed: [{ n: 'Experian', d: D(-60), w: 'All fine' }] });
  L('bankbonuses', 'Bank Sign-Up Bonuses', 'gift', Z.g, '$300 if you deposit by June 1.', 'Bank and card bonuses: what you need to do and by when.',
    [['n', 'Offer'], ['a', 'Bonus', 'money'], ['d', 'Meet by', 'date'], ['w', 'Requirement']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', toggle: { k: 'got', on: 'Paid', note: 'Paid' }, seed: [] });
  L('pointsbalances', 'Points Balances', 'star', Z.y, '84,000 airline miles.', 'How many points and miles you have in each program.',
    [['n', 'Program'], ['p', 'Points', 'number'], ['d', 'Expire', 'date']], { right: 'p', dueIn: 'd', count: '# programs', seed: [{ n: 'Airline miles', p: 84000, d: '' }] });

  return list;
});

/* ---------- Guides, checklists and ideas ---------- */

add(46, (doc) => {
  const { list, G, C, P } = kit(doc, 'money');

  G('creditfactors', 'What Affects Your Credit Score', 'gauge', Z.g, 'Paying on time: 35% of it.', 'What goes into a FICO credit score, and how to raise it.',
    'FICO weights; other scores are similar.', [['Factors', [['Payment history, 35%', 'Pay every bill on time'], ['Amount owed, 30%', 'Keep card balances under 30%, ideally 10%'], ['Length of history, 15%', 'Keep old cards open'], ['New credit, 10%', 'Few new applications'], ['Credit mix, 10%', 'Cards and loans both help a little']]],
      ['Score ranges', [['800+', 'Exceptional'], ['740 to 799', 'Very good'], ['670 to 739', 'Good'], ['580 to 669', 'Fair'], ['Under 580', 'Poor']]]]);
  G('moneyterms', 'Money Terms', 'book-open', Z.br, 'APR: the yearly cost of borrowing.', 'Plain-English meanings of common money words.',
    'No jargon.', [['Terms', [['APR', 'Yearly cost of a loan, with fees'], ['APY', 'What savings really earn in a year'], ['Compound interest', 'Interest on interest'], ['Equity', 'What you own outright'], ['Net worth', 'What you own minus what you owe'], ['Liquidity', 'How fast you can get cash'], ['Index fund', 'A fund that holds a whole market'], ['Expense ratio', 'A fund’s yearly fee'], ['Principal', 'The amount borrowed, not interest'], ['Amortization', 'Paying a loan down over time']]]]);
  G('investingbasics', 'Investing Basics', 'chart-line', Z.b, 'Start with a low-cost index fund.', 'The basics of investing for beginners. Not personal advice.',
    'General ideas, not advice for your situation.', [['Basics', [['Emergency fund first', '3 to 6 months of costs'], ['Start early', 'Time does the heavy lifting'], ['Index funds', 'Cheap and spread out'], ['Diversify', 'Don’t put everything in one stock'], ['Fees matter', 'Small fees add up over decades'], ['Stay the course', 'Don’t sell in a panic']]],
      ['Kinds', [['Stocks', 'Own part of a company; higher risk'], ['Bonds', 'Lend money; steadier'], ['Cash', 'Safe, low return'], ['Real estate', 'Property or REIT funds']]]]);
  G('retirementaccounts', 'Retirement Account Types', 'sun', Z.o, '401(k): from your paycheck, often matched.', 'The main US retirement accounts and how they differ.',
    'Check current yearly limits.', [['Accounts', [['401(k) / 403(b)', 'Through work, pre-tax or Roth, often matched'], ['Traditional IRA', 'Tax break now, taxed later'], ['Roth IRA', 'Taxed now, tax-free later; income limits'], ['SEP IRA', 'For self-employed people'], ['Solo 401(k)', 'Self-employed, higher limits'], ['HSA', 'Health savings that can act as retirement savings']]],
      ['Order many people use', [['1', 'Get the full employer match'], ['2', 'Pay off high-interest debt'], ['3', 'Max an IRA or HSA'], ['4', 'Back to the 401(k)']]]]);
  G('taxforms', 'Common Tax Forms', 'file-text', Z.i, 'W-2: pay from your job.', 'The US tax forms you’re likely to get and what they’re for.',
    'Most arrive by the end of January.', [['Forms', [['W-2', 'Wages from an employer'], ['1099-NEC', 'Freelance or contract income'], ['1099-INT', 'Interest earned'], ['1099-DIV', 'Dividends'], ['1099-B', 'Sales of stocks'], ['1099-K', 'Payment apps and marketplaces'], ['1098', 'Mortgage interest paid'], ['1098-T', 'Tuition'], ['1098-E', 'Student loan interest'], ['1095-A', 'Marketplace health insurance']]]]);
  G('deductions', 'Common Tax Deductions', 'file-text', Z.g, 'Student loan interest: up to $2,500.', 'Deductions and credits people often miss (US). Check current rules.',
    'Rules change; check with a tax preparer.', [['Deductions', [['Student loan interest', 'Up to $2,500'], ['HSA contributions', 'If not through payroll'], ['IRA contributions', 'Traditional, with limits'], ['Self-employed costs', 'Home office, mileage, supplies'], ['Charitable gifts', 'If you itemise']]],
      ['Credits', [['Child tax credit', 'Per qualifying child'], ['Child and dependent care', 'Daycare costs'], ['Earned income credit', 'Low to moderate income'], ['Education credits', 'Tuition'], ['Saver’s credit', 'Retirement saving on lower income']]]]);
  G('insurancetypes', 'Insurance Types', 'umbrella', Z.t, 'Umbrella: extra liability cover.', 'The main kinds of insurance and who needs them.',
    'Cover the things you couldn’t afford to replace.', [['Most people', [['Health', 'Doctor and hospital costs'], ['Car', 'Required to drive'], ['Renters or home', 'Your stuff and liability'], ['Life', 'If anyone depends on your income'], ['Disability', 'Replaces pay if you can’t work']]],
      ['Some people', [['Umbrella', 'Extra liability over home and car'], ['Pet', 'Vet bills'], ['Travel', 'Trips and medical abroad'], ['Flood', 'Not in normal home policies']]]]);
  G('accounttypes', 'Bank Account Types', 'wallet', Z.b, 'High-yield savings: for the emergency fund.', 'Checking, savings, money market and CDs explained.',
    'Look for FDIC or NCUA insurance.', [['Accounts', [['Checking', 'Everyday spending, debit card'], ['Savings', 'Earns interest; a few withdrawals'], ['High-yield savings', 'Online, higher interest'], ['Money market', 'Savings with cheques, often higher rate'], ['CD', 'Locked for a term, fixed rate'], ['Joint account', 'Shared by two people']]]]);
  G('moneypriorities', 'Money Priorities', 'list-checks', Z.g, 'Step 1: a small emergency fund.', 'A common order for getting finances on track. Adjust to your life.',
    'One step at a time.', [['Steps', [['1', 'Budget and pay all minimums'], ['2', 'Small emergency fund ($1,000 or one month)'], ['3', 'Get any employer retirement match'], ['4', 'Pay off high-interest debt'], ['5', 'Full emergency fund, 3 to 6 months'], ['6', 'Save 15% for retirement'], ['7', 'Save for other goals (home, kids)'], ['8', 'Pay off low-interest debt early, invest more']]]]);
  G('phishing', 'Spot a Phishing Email', 'mail', Z.r, 'Urgent and asks for a password? Scam.', 'Signs a message is a scam trying to steal your details.',
    'When unsure, go to the website yourself instead of clicking.', [['Warning signs', [['Urgent', '“Your account will be closed today”'], ['Asks for details', 'Passwords, codes, card numbers'], ['Odd sender', 'Address doesn’t match the company'], ['Links', 'Hover: the address looks wrong'], ['Attachments', 'Unexpected files'], ['Gift cards', 'Nobody real asks to be paid in gift cards'], ['Too good', 'Prizes you didn’t enter']]],
      ['If you clicked', [['1', 'Change the password'], ['2', 'Turn on two-step sign-in'], ['3', 'Call your bank if you gave card details']]]]);
  G('feestoavoid', 'Fees to Avoid', 'receipt', Z.r, 'ATM fees: $3 to $5 each time.', 'Common fees and how to avoid them.',
    'Most fees can be avoided or waived.', [['Banking', [['Overdraft', 'Turn off overdraft, set low-balance alerts'], ['Monthly maintenance', 'Switch to a free account'], ['ATM', 'Use your bank’s network']]],
      ['Cards', [['Late fees', 'Autopay the minimum'], ['Foreign transaction', 'Use a card without them abroad'], ['Annual fee', 'Ask for a downgrade if not worth it']]],
      ['Other', [['Investment fees', 'Choose low-cost funds'], ['Convenience fees', 'Pay by bank transfer'], ['Late rent', 'Set a reminder before the due date']]]]);
  G('loantypes', 'Loan Types', 'coins', Z.k, 'Secured loans cost less.', 'The main kinds of loans and when they’re used.',
    'Borrow only what you need.', [['Loans', [['Mortgage', 'Buying a home, secured by the house'], ['Auto loan', 'Secured by the car'], ['Personal loan', 'Unsecured, fixed payments'], ['Student loan', 'Federal or private'], ['HELOC', 'Credit line against home equity'], ['Credit card', 'Revolving, highest rates'], ['Payday loan', 'Very expensive; avoid']]],
      ['Words', [['Secured', 'Backed by something they can take'], ['Fixed rate', 'Stays the same'], ['Variable rate', 'Can rise or fall']]]]);
  G('mortgageterms', 'Mortgage Terms', 'house', Z.am, 'Escrow: tax and insurance in your payment.', 'Words you’ll hear when getting a mortgage.',
    'Ask your lender to explain anything unclear.', [['Terms', [['Pre-approval', 'Lender’s estimate of what you can borrow'], ['Escrow', 'Account for taxes and insurance'], ['PMI', 'Insurance if under 20% down'], ['Points', 'Pay upfront to lower the rate'], ['Closing costs', '2% to 5% of the price'], ['Rate lock', 'Holds your rate for a time'], ['ARM', 'Adjustable rate after a fixed period'], ['LTV', 'Loan as a share of the home’s value'], ['Underwriting', 'Lender checks everything']]]]);
  G('cardterms', 'Credit Card Terms', 'credit-card', Z.r, 'Grace period: no interest if paid in full.', 'Credit card words in plain English.',
    'Pay the full statement balance to never pay interest.', [['Terms', [['Statement balance', 'What you owed at the cycle end'], ['Current balance', 'What you owe right now'], ['Minimum payment', 'The least you can pay without a late fee'], ['Grace period', 'Time to pay in full with no interest'], ['Credit limit', 'Most you can borrow'], ['Utilisation', 'Balance divided by limit'], ['Cash advance', 'Expensive; interest starts at once'], ['Penalty APR', 'Higher rate after late payments']]]]);
  G('cardealterms', 'Car Deal Terms', 'car', Z.k, 'Invoice: what the dealer paid.', 'Words you’ll hear at a car dealership.',
    'Negotiate the price, not the monthly payment.', [['Terms', [['MSRP', 'Sticker price'], ['Invoice', 'Roughly what the dealer paid'], ['Out-the-door price', 'Total with tax and fees; ask for this'], ['Doc fee', 'Paperwork fee; varies by state'], ['Trade-in value', 'What they’ll give for your car'], ['Gap insurance', 'Covers the gap if the car is totalled'], ['Extended warranty', 'Optional; often negotiable'], ['Residual value', 'Lease: car’s value at the end'], ['Money factor', 'Lease interest rate (× 2,400 for APR)']]]]);

  C('disputecharge', 'Disputing a Charge', 'credit-card', Z.r, 'Contact the merchant first.', 'Steps to dispute a wrong or fraudulent card charge.',
    'Act within 60 days of the statement.', [['First', ['Check it isn’t a family member or renamed shop', 'Contact the merchant', 'Save emails and receipts']], ['Dispute', ['Call the card company or use the app', 'Explain clearly, with dates', 'Note the claim number', 'Watch for a temporary credit']], ['Fraud', ['Freeze or replace the card', 'Check other charges', 'Change passwords']]]);
  C('salarynegotiation', 'Salary Negotiation', 'briefcase', Z.i, 'Know your number before the call.', 'Steps to negotiate a job offer or a raise.',
    'Most employers expect it.', [['Prepare', ['Research pay for the role and area', 'Pick your target and walk-away number', 'List your wins with numbers', 'Practise out loud']], ['In the conversation', ['Thank them first', 'Let them name a number if you can', 'Ask for a bit above your target', 'Consider the whole package: leave, bonus, remote days', 'Get the final offer in writing']]]);
  C('buildingcredit', 'Building Credit', 'gauge', Z.g, 'Secured card, paid in full monthly.', 'Steps to build credit from scratch.',
    'Slow and steady wins.', [['Start', ['Get a secured card or student card', 'Or become an authorised user on a family card', 'Put one small bill on it', 'Autopay in full every month']], ['Keep going', ['Keep balance under 10% of the limit', 'Don’t apply for lots of cards', 'Check your credit report yearly', 'After 6 to 12 months, ask for a higher limit']]]);
  C('newjobmoney', 'New Job Money Checklist', 'briefcase', Z.b, 'Enrol in the 401(k) match.', 'Money things to set up when you start a new job.',
    'Most of these have deadlines.', [['First week', ['Direct deposit set up', 'Tax withholding form (W-4)', 'Enrol in health insurance (30-day window)', 'Enrol in the 401(k), at least to the match', 'Choose beneficiaries']], ['First month', ['Roll over the old 401(k)', 'Check the first pay stub', 'Update your budget', 'Look at FSA or HSA options', 'Commuter benefits']]]);
  C('lostjob', 'Lost Your Job', 'briefcase', Z.r, 'File for unemployment right away.', 'Money steps to take after losing a job.',
    'Take a breath. Then one thing at a time.', [['Right away', ['File for unemployment', 'Ask about severance and final pay', 'Check health insurance options (COBRA or marketplace)', 'Ask about unused vacation pay']], ['Budget', ['List bare-bones costs', 'Pause extras and subscriptions', 'Call lenders about hardship options', 'Don’t cash out retirement unless you must']], ['Next', ['Update CV and LinkedIn', 'Tell your network', 'Roll over the 401(k)']]]);
  C('moneymarriage', 'Money Before Marriage', 'heart', Z.p, 'Share your debts and credit scores.', 'Money conversations to have before getting married.',
    'Honest talks now save fights later.', [['Talk about', ['Debts each of you has', 'Credit scores', 'Income and job plans', 'How you’ll split costs', 'Joint, separate or both accounts', 'Big goals: home, kids, retirement', 'How you each feel about spending and saving']], ['After the wedding', ['Update beneficiaries', 'Insurance changes', 'Name change on accounts', 'Tax filing status']]]);
  C('openaccount', 'Opening a Bank Account', 'wallet', Z.b, 'Bring ID and proof of address.', 'What you need to open a bank account.',
    'Many banks let you open one online.', [['Bring', ['Photo ID', 'Social Security number or ITIN', 'Proof of address', 'Opening deposit']], ['Compare', ['Monthly fees and how to waive them', 'ATM network', 'Interest rate', 'Overdraft policy', 'Mobile app']], ['After', ['Set up online banking', 'Alerts for low balance', 'Move direct deposit']]]);
  C('bigpurchase', 'Before a Big Purchase', 'shopping-cart', Z.o, 'Wait 48 hours.', 'Questions to ask before spending a lot of money.',
    'Tick each one honestly.', [['Ask', ['Did I wait at least 48 hours?', 'Can I pay cash, without debt?', 'Did I compare 3 options?', 'Did I read reviews?', 'Is there a sale coming?', 'Can I buy used or refurbished?', 'What’s the return policy?', 'What’s the cost per use?', 'Will I still want it in a year?']]]);
  C('nearretirement', 'Getting Close to Retirement', 'sun', Z.o, 'Check your Social Security estimate.', 'Money steps in the years before you retire.',
    'Start about 5 years out.', [['5 years out', ['Check your Social Security estimate', 'Work out your retirement budget', 'Pay off debt', 'Catch-up contributions after 50']], ['1 year out', ['Decide when to claim Social Security', 'Plan health insurance until Medicare', 'Plan which accounts to draw from first', 'Talk to a fee-only planner']], ['After', ['Sign up for Medicare at 65', 'Review the plan yearly']]]);
  C('lostwallet', 'Lost Wallet', 'wallet', Z.r, 'Freeze the cards first.', 'What to do when your wallet is lost or stolen.',
    'Cards first, then ID.', [['Right away', ['Freeze or cancel each card', 'Check recent charges', 'Retrace your steps and call places you visited']], ['Next', ['File a police report if stolen', 'Replace your driving licence', 'Replace insurance cards', 'Consider a credit freeze', 'Change passwords if any were written down']]]);
  C('medicalbill', 'Fighting a Medical Bill', 'heart-pulse', Z.t, 'Ask for an itemised bill.', 'Steps to check and lower a medical bill.',
    'Don’t pay until it looks right.', [['Check', ['Ask for an itemised bill', 'Compare with your insurer’s explanation of benefits', 'Look for duplicates and errors', 'Check network status']], ['Lower it', ['Call and ask for a cash discount', 'Ask about financial assistance', 'Ask for a payment plan with no interest', 'Appeal insurance denials']]]);

  P('cheapdates', 'Cheap Date Ideas', 'heart', Z.p, 'Picnic and a sunset.', 'Fun dates for under $20.',
    'Fun doesn’t have to cost much.', 'Pick a date', ['Picnic at sunset', 'Cook a new recipe together', 'Free museum day', 'Board games and takeout', 'Stargazing', 'Long walk somewhere new', 'Thrift-shop challenge', 'Movie marathon at home', 'Free outdoor concert', 'Bike ride and ice cream'], 'Add an idea');
  P('moneysaving', 'Money-Saving Ideas', 'piggy-bank', Z.g, 'Call your internet provider.', 'One quick way to save money, each time you tap.',
    'One small win today.', 'Give me one', ['Call your internet provider for a better rate', 'Cancel one subscription', 'Shop your pantry before buying groceries', 'Switch to a high-yield savings account', 'Compare car insurance quotes', 'Use the library for books and films', 'Set a 48-hour rule for buying', 'Unsubscribe from shop emails', 'Brew coffee at home this week', 'Sell one thing you don’t use'], 'Add an idea');
  P('sidehustles', 'Side Hustle Ideas', 'briefcase', Z.i, 'Dog walking in your area.', 'Ways to make extra money in your spare time.',
    'Start with what you already know.', 'Pick one', ['Dog walking or pet sitting', 'Tutoring', 'Selling unused things', 'Babysitting', 'Freelance writing or design', 'Delivery driving', 'Handyman jobs', 'Photography for events', 'Teaching a class', 'Lawn mowing or snow clearing'], 'Add an idea');
  P('nospendideas', 'No-Spend Weekend Ideas', 'calendar', Z.te, 'Host a potluck.', 'Things to do on a weekend without spending money.',
    'A weekend for $0.', 'Pick one', ['Host a potluck', 'Hike a local trail', 'Declutter and list things to sell', 'Library visit', 'Cook through the pantry', 'Bike ride', 'Free community event', 'Movie night with what you have', 'Learn a skill from videos', 'Call an old friend'], 'Add an idea');

  return list;
});

/* ---------- More calculators, lists and plain-English guides ---------- */

add(46, (doc) => {
  const { list, L, G, P, K } = kit(doc, 'money');

  K('invoicetotal', 'Invoice Total', 'receipt', Z.i, '12 hours at $75 + expenses: $960.', 'Add up an invoice: hours, rate, expenses and tax.',
    '', f('h', 'Hours', 12) + f('r', 'Rate ($/h)', 75) + f('e', 'Expenses ($)', 60) + f('t', 'Tax (%)', 0) + f('dsc', 'Discount ($)', 0, undefined, true),
    R('lab', 'Labour') + R('tx', 'Tax') + M('tot', 'Invoice total'), `function go() { const lab = v('h') * v('r'), sub = lab + v('e') - v('dsc'), tx = sub * v('t') / 100; put('lab', $$(lab)); put('tx', $$(tx)); put('tot', $$(sub + tx)); }`);
  K('networthage', 'Net Worth by Age', 'chart-bar', Z.g, 'Age 40, $90k income: aim for $360k.', 'A common rule of thumb: net worth = age × income ÷ 10. A rough marker only.',
    'Don’t worry if you’re behind; it’s a guideline.', f('a', 'Age', 40) + f('i', 'Yearly income ($)', 90000) + f('n', 'Your net worth ($)', 200000),
    R('t', 'Rule-of-thumb target') + M('d', 'You’re at'), `function go() { const t = v('a') * v('i') / 10; put('t', $$(t)); put('d', t ? num(v('n') / t * 100, 0) + '% of it' : '–'); }`);
  K('retirebyage', 'Retirement Savings by Age', 'sun', Z.o, 'Age 40: 3 times your salary.', 'Common savings milestones as multiples of salary (Fidelity’s guideline).',
    'A guideline; everyone’s path differs.', f('a', 'Age', 40) + f('s', 'Salary ($)', 80000) + f('h', 'Retirement savings now ($)', 150000),
    R('x', 'Milestone') + R('t', 'Target') + M('d', 'You have'), `function go() { const a = v('a'), x = a < 30 ? 0.5 : a < 35 ? 1 : a < 40 ? 2 : a < 45 ? 3 : a < 50 ? 4 : a < 55 ? 6 : a < 60 ? 7 : a < 67 ? 8 : 10; put('x', x + '× salary'); put('t', $$(x * v('s'))); put('d', x * v('s') ? num(v('h') / (x * v('s')) * 100, 0) + '% of target' : '–'); }`);
  K('raiseinflation', 'Did My Raise Beat Inflation?', 'chart-line', Z.b, '4% raise, 3% inflation: up 1%.', 'Whether a raise actually increased what your pay can buy.',
    '', f('o', 'Old salary ($)', 60000) + f('n', 'New salary ($)', 62400) + f('i', 'Inflation (%)', 3),
    R('r', 'Raise') + R('need', 'Needed to keep up') + M('real', 'Real change'), `function go() { const r = v('o') ? (v('n') / v('o') - 1) * 100 : 0, real = ((1 + r / 100) / (1 + v('i') / 100) - 1) * 100; put('r', num(r) + '%'); put('need', $$(v('o') * (1 + v('i') / 100))); put('real', (real >= 0 ? 'Up ' : 'Down ') + num(Math.abs(real), 2) + '%'); }`);
  K('payoffby', 'Pay Off a Card By…', 'credit-card', Z.r, '$3,000 in 12 months: $284 a month.', 'The monthly payment needed to clear a balance by a chosen time.',
    '', f('b', 'Balance ($)', 3000) + f('r', 'APR (%)', 22) + f('m', 'Months', 12),
    R('i', 'Interest paid') + M('p', 'Pay each month'), `function go() { const r = v('r') / 1200, n = v('m'), p = !n ? 0 : r ? v('b') * r / (1 - Math.pow(1 + r, -n)) : v('b') / n; put('p', $$(p)); put('i', $$(p * n - v('b'))); }`);
  K('exchangefee', 'Exchange Fee Check', 'globe', Z.t, 'That booth charges 7.5% hidden.', 'How much a currency exchange really charges, compared with the market rate.',
    'Look up the market rate first.', f('m', 'Market rate (per $1)', 0.92) + f('g', 'Rate offered (per $1)', 0.85) + f('a', 'Changing ($)', 500) + f('fee', 'Flat fee ($)', 0),
    R('get', 'You get') + R('fair', 'At market rate') + M('c', 'Real cost'), `function go() { const get = Math.max(0, v('a') - v('fee')) * v('g'), fair = v('a') * v('m'), c = fair ? (fair - get) / fair * 100 : 0; put('get', num(get, 2)); put('fair', num(fair, 2)); put('c', num(c, 1) + '% (' + $$(v('m') ? (fair - get) / v('m') : 0) + ')'); }`);
  K('newcarfuel', 'New Car Fuel Savings', 'car', Z.g, '22 to 40 MPG: $900 a year.', 'What a more efficient car saves on fuel.',
    '', f('m', 'Miles a year', 12000) + f('a', 'Current MPG', 22) + f('b', 'New MPG', 40) + f('g', 'Gas price ($/gal)', 3.4),
    R('ga', 'Gallons saved') + M('s', 'Saved a year'), `function go() { const ga = (v('a') ? v('m') / v('a') : 0) - (v('b') ? v('m') / v('b') : 0); put('ga', num(ga, 0)); put('s', $$(ga * v('g'))); }`);
  K('debtorsave', 'Pay Debt or Save?', 'scale', Z.v, 'Debt at 18% beats savings at 4%.', 'Compare paying extra on a debt with putting the money in savings.',
    'Keep a small emergency fund either way.', f('a', 'Extra money ($)', 2000) + f('d', 'Debt interest (%)', 18) + f('s', 'Savings interest (%)', 4),
    R('dd', 'Paying debt saves a year') + R('ss', 'Saving earns a year') + M('w', 'Better move'), `function go() { put('dd', $$(v('a') * v('d') / 100)); put('ss', $$(v('a') * v('s') / 100)); put('w', v('d') > v('s') ? 'Pay the debt' : 'Save it'); }`);
  K('hourlyvssalary', 'Hourly vs Salaried Offer', 'briefcase', Z.i, 'Salary is worth $36.50 an hour.', 'Compare an hourly job with a salaried one, overtime and benefits included.',
    '', f('s', 'Salary ($/yr)', 76000) + f('sh', 'Salaried hours a week', 45) + f('h', 'Hourly rate ($)', 34) + f('hh', 'Hourly hours a week', 40) + f('ot', 'Overtime hours a week', 3, undefined, true),
    R('se', 'Salary per hour worked') + R('hy', 'Hourly job a year') + M('w', 'Pays more'), `function go() { const se = v('sh') ? v('s') / (v('sh') * 52) : 0, hy = (v('h') * v('hh') + v('h') * 1.5 * v('ot')) * 52; put('se', $$(se)); put('hy', $$(hy)); put('w', hy > v('s') ? 'Hourly, by ' + $$(hy - v('s')) : 'Salary, by ' + $$(v('s') - hy)); }`);
  K('shareofincome', 'Share of Income', 'chart-bar', Z.b, 'Rent is 34% of your pay.', 'What share of your income a bill takes, against common guidelines.',
    '', f('b', 'Monthly bill ($)', 1700) + f('i', 'Monthly take-home ($)', 5000) + f('t', 'Type', '30', o([['30', 'Housing (aim ≤ 30%)'], ['15', 'Transport (aim ≤ 15%)'], ['12', 'Food (aim ≤ 12%)'], ['20', 'Debt payments (aim ≤ 20%)']])),
    R('g', 'Guideline') + M('p', 'Share of income'), `function go() { const p = v('i') ? v('b') / v('i') * 100 : 0; put('p', num(p, 0) + '%'); put('g', '≤ ' + $('t').value + '% (' + (p <= +$('t').value ? 'within' : 'over') + ')'); }`);
  K('flipprofit', 'Flip Profit', 'tag', Z.am, 'Bought $40, sold $120: $58 profit.', 'Profit from buying, fixing up and reselling something.',
    '', f('b', 'Bought for ($)', 40) + f('fx', 'Fix-up costs ($)', 10) + f('s', 'Sold for ($)', 120) + f('fee', 'Selling fees (%)', 10) + f('h', 'Hours spent', 3),
    R('ph', 'Per hour') + R('roi', 'Return') + M('p', 'Profit'), `function go() { const cost = v('b') + v('fx'), p = v('s') * (1 - v('fee') / 100) - cost; put('p', $$(p)); put('ph', v('h') ? $$(p / v('h')) : '–'); put('roi', cost ? num(p / cost * 100, 0) + '%' : '–'); }`);
  K('rentalcashflow', 'Rental Cash Flow', 'house', Z.g, '$310 a month after costs.', 'Monthly cash flow from a rental property.',
    'Leave room for vacancy and repairs.', f('r', 'Rent ($/month)', 2000) + f('m', 'Mortgage ($/month)', 1150) + f('t', 'Taxes and insurance ($/month)', 330) + f('h', 'HOA ($/month)', 0) + f('v', 'Vacancy and repairs (%)', 10) + f('pm', 'Management (%)', 0),
    R('ex', 'Costs a month') + R('y', 'A year') + M('c', 'Cash flow a month'), `function go() { const ex = v('m') + v('t') + v('h') + v('r') * (v('v') + v('pm')) / 100, c = v('r') - ex; put('ex', $$(ex)); put('c', $$(c)); put('y', $$(c * 12)); }`);
  K('caprate', 'Cap Rate', 'house', Z.br, '$18,000 net on $300,000: 6%.', 'A rental property’s yearly net income as a share of its price.',
    'Net operating income leaves out the mortgage.', f('r', 'Yearly rent ($)', 24000) + f('e', 'Yearly costs, no mortgage ($)', 6000) + f('p', 'Property price ($)', 300000),
    R('noi', 'Net operating income') + M('c', 'Cap rate'), `function go() { const noi = v('r') - v('e'); put('noi', $$(noi)); put('c', v('p') ? num(noi / v('p') * 100, 2) + '%' : '–'); }`);
  K('homesale', 'Home Sale Proceeds', 'house', Z.am, 'Sell for $450k, walk away with $168k.', 'What you’d keep after selling a home, agent fees and the mortgage.',
    '', f('p', 'Sale price ($)', 450000) + f('m', 'Mortgage left ($)', 250000) + f('a', 'Agent commission (%)', 5) + f('c', 'Other closing costs (%)', 1.5) + f('r', 'Repairs and moving ($)', 5000, undefined, true),
    R('fees', 'Commission and costs') + M('n', 'You keep'), `function go() { const fees = v('p') * (v('a') + v('c')) / 100; put('fees', $$(fees)); put('n', $$(v('p') - fees - v('m') - v('r'))); }`);

  L('choresforpay', 'Chores for Pay', 'list-checks', Z.p, 'Maya earned $12 this week.', 'Extra chores kids can do for money, and what they’ve earned.',
    [['n', 'Chore'], ['w', 'Who'], ['a', 'Pays', 'money']], { right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# chores, $ to pay', open: true }, seed: [{ n: 'Wash the car', w: 'Maya', a: 5 }, { n: 'Weed the garden', w: 'Leo', a: 4 }] });
  L('moneygifts', 'Money Gifts Received', 'gift', Z.y, '$350 from birthday cards.', 'Cash and cheques received as gifts, so you can thank people and plan the money.',
    [['n', 'From'], ['d', 'Date', 'date'], ['a', 'Amount', 'money'], ['w', 'Occasion']], { sort: { k: 'd', desc: true }, right: 'a', toggle: { k: 'thanked', on: 'Thanked', note: 'Thanked' }, total: { k: 'a', label: '# gifts, $' }, seed: [{ n: 'Grandma', d: D(-5), a: 50, w: 'Birthday' }] });
  L('autotransfers', 'Automatic Savings Transfers', 'repeat', Z.g, '$650 a month saves itself.', 'Automatic transfers into savings and investments, and the day they run.',
    [['n', 'To'], ['a', 'Amount', 'money'], ['d', 'Day of month', 'number']], { sort: { k: 'd' }, right: 'a', total: { k: 'a', label: '# transfers, $ a month' }, seed: [{ n: 'Emergency fund', a: 200, d: 1 }, { n: 'Roth IRA', a: 450, d: 15 }] });

  G('paystub', 'Reading a Pay Stub', 'file-text', Z.b, 'Gross minus deductions = net.', 'What each line on a US pay stub means.',
    'Check every one in the first month of a new job.', [['Lines', [['Gross pay', 'Before anything comes out'], ['Federal income tax', 'Based on your W-4'], ['Social Security', '6.2%'], ['Medicare', '1.45%'], ['State and local tax', 'Varies'], ['Pre-tax deductions', '401(k), health insurance, HSA'], ['Post-tax deductions', 'Roth 401(k), some insurance'], ['Net pay', 'What reaches your bank'], ['YTD', 'Year-to-date totals']]]]);
  G('advisorqs', 'Questions for a Financial Advisor', 'message-circle', Z.i, 'Are you a fiduciary?', 'Questions to ask before hiring a financial advisor.',
    'You’re interviewing them.', [['Ask', [['Are you a fiduciary?', 'Legally bound to act in your interest'], ['How are you paid?', 'Fee-only avoids commissions'], ['What do you charge?', 'Percent of assets, hourly or flat'], ['What are your credentials?', 'CFP, CFA'], ['Who are your typical clients?', 'People like you?'], ['How often will we talk?', ''], ['What happens to my money if you leave?', ''], ['Where are my assets held?', 'A separate custodian']]]]);
  G('collegeoptions', 'College Savings Options', 'graduation-cap', Z.i, '529: tax-free for education.', 'Ways to save for a child’s education in the US.',
    'Start small and early.', [['Options', [['529 plan', 'Tax-free growth for education; state tax breaks in many states'], ['Coverdell ESA', 'Small yearly limit, more investment choice'], ['Roth IRA', 'Contributions can come out for school'], ['Custodial account (UTMA)', 'Child owns it at 18 or 21'], ['Savings bonds', 'Tax-free for education in some cases']]]]);
  G('socialsecurity', 'Social Security Basics', 'sun', Z.o, 'Waiting to 70 means bigger cheques.', 'How US Social Security retirement benefits work.',
    'Check your estimate at ssa.gov.', [['Basics', [['Earning credits', '40 credits, about 10 years of work'], ['Benefit', 'Based on your 35 highest-earning years'], ['Earliest', 'Age 62, reduced for life'], ['Full retirement age', '67 if born 1960 or later'], ['Waiting to 70', 'About 8% more per year after full age'], ['Spouses', 'Can claim up to half of a spouse’s benefit']]]]);
  G('medicare', 'Medicare Basics', 'heart-pulse', Z.t, 'Sign up around 65.', 'The parts of US Medicare and when to enrol.',
    'Enrol in the 7 months around your 65th birthday to avoid penalties.', [['Parts', [['Part A', 'Hospital; usually free'], ['Part B', 'Doctors and outpatient; monthly premium'], ['Part C', 'Medicare Advantage, private plans'], ['Part D', 'Prescription drugs'], ['Medigap', 'Helps pay what A and B don’t']]]]);
  G('healthinsterms', 'Health Insurance Terms', 'heart-pulse', Z.r, 'Deductible: what you pay before cover starts.', 'Health insurance words in plain English.',
    'Compare total yearly cost, not just the premium.', [['Terms', [['Premium', 'What you pay each month for the plan'], ['Deductible', 'What you pay before the plan pays'], ['Copay', 'Flat fee for a visit'], ['Coinsurance', 'Your share after the deductible, e.g. 20%'], ['Out-of-pocket max', 'Most you’ll pay in a year'], ['In-network', 'Doctors with a deal with your plan'], ['HMO', 'Need referrals, stay in network'], ['PPO', 'More choice, higher cost'], ['HDHP', 'High deductible, can pair with an HSA']]]]);
  G('estateterms', 'Estate Planning Terms', 'file-text', Z.k, 'Power of attorney: someone acts for you.', 'The basic documents of an estate plan, explained.',
    'Talk to a lawyer for your situation.', [['Documents', [['Will', 'Who gets what, guardians for kids'], ['Living trust', 'Avoids probate, private'], ['Power of attorney', 'Someone handles money if you can’t'], ['Healthcare proxy', 'Someone makes medical decisions'], ['Living will', 'Your wishes for end-of-life care'], ['Beneficiary forms', 'Override the will for accounts and insurance']]]]);
  G('carinsurance', 'Car Insurance Coverage', 'car', Z.b, 'Liability is the legal minimum.', 'The parts of a car insurance policy and what each covers.',
    'Check your state minimums.', [['Coverage', [['Liability', 'Damage and injuries you cause to others'], ['Collision', 'Your car in a crash'], ['Comprehensive', 'Theft, weather, animals'], ['Uninsured motorist', 'If the other driver has no insurance'], ['Medical payments / PIP', 'Your medical bills'], ['Rental reimbursement', 'Rental while yours is fixed'], ['Roadside assistance', 'Tows, jump starts']]],
      ['Save', [['Higher deductible', 'Lower premium'], ['Bundle', 'With home or renters'], ['Old car', 'Maybe drop collision']]]]);

  P('giftsunder25', 'Gift Ideas Under $25', 'gift', Z.p, 'A nice candle and matches.', 'Thoughtful gifts that don’t cost much.',
    'Small but thoughtful.', 'Pick a gift', ['A nice candle', 'Fancy hot sauce set', 'A good paperback', 'Cosy socks', 'Plant in a pretty pot', 'Local coffee beans', 'Photo printed and framed', 'Puzzle', 'Baking mix and a whisk', 'Card game'], 'Add an idea');

  return list;
});
