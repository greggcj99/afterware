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
}
