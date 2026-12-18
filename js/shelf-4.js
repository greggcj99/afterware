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

  A('growth', 'people', 'Growth Marks', 'baby', '#d93f4c',
    'The door-frame pencil marks, kept forever.',
    'The heights you’d pencil on the door frame, saved for when you move house. Each child gets their own column of marks and how much they’ve grown since the last one.',
    'kids children child height growth grow tall measure door frame baby toddler family',
    `.kid{padding:16px;margin-top:14px}.kid h2{font:600 22px var(--serif);margin:0}.kid .h{display:flex;justify-content:space-between;align-items:baseline}
.bars{display:flex;align-items:flex-end;gap:6px;height:110px;margin-top:12px;border-bottom:1px solid var(--rule)}.bars div{flex:1;background:var(--accent);border-radius:3px 3px 0 0;opacity:.85;position:relative}
.bars span{position:absolute;bottom:100%;left:0;right:0;text-align:center;font-size:11px;color:var(--mute)}.gr{color:#178a4e;font-weight:600}
${two}.row2 input:last-child{width:96px;flex:none}`,
    `<h1>Growth Marks</h1><div class="mute">Heights in inches.</div><div id="kids"></div>
<form class="add" id="f"><div class="row2"><input id="w" placeholder="Who"><input id="h" type="number" step="0.25" min="0" placeholder="Inches"></div><button class="primary">Mark</button></form>`,
    `let s = load('growth', [{ w: 'Ava', at: +daysAgo(730), h: 38 }, { w: 'Ava', at: +daysAgo(365), h: 40.5 }, { w: 'Ava', at: +daysAgo(150), h: 42 }, { w: 'Ava', at: +daysAgo(10), h: 43.25 }, { w: 'Leo', at: +daysAgo(365), h: 30 }, { w: 'Leo', at: +daysAgo(150), h: 32.5 }, { w: 'Leo', at: +daysAgo(10), h: 34 }]);
function render() {
  const names = [...new Set(s.map((x) => x.w))];
  $('kids').innerHTML = names.map((n) => { const m = s.filter((x) => x.w === n).sort((a, b) => a.at - b.at), last = m[m.length - 1], prev = m[m.length - 2], top = Math.max(...m.map((x) => x.h));
    return '<div class="card kid"><div class="h"><h2>' + esc(n) + '</h2><b>' + last.h + ' in</b></div><small class="mute">' + short(last.at) + (prev ? ' · <span class="gr">+' + (last.h - prev.h).toFixed(2).replace(/\\.?0+$/, '') + ' in</span> since ' + short(prev.at) : '') + '</small><div class="bars">' + m.slice(-8).map((x) => '<div style="height:' + (x.h / top) * 100 + '%"><span>' + x.h + '</span></div>').join('') + '</div></div>'; }).join('') || '<p class="empty">Add the first mark.</p>';
}
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(), h = +$('h').value; if (!w || !h) return; s.push({ w, at: Date.now(), h }); $('h').value = ''; keep('growth', s); render(); };
render();`);

  A('sizes', 'people', 'Their Sizes', 'tag', '#a63fc9',
    'Mum’s a size 8 shoe. Dad’s a large.',
    'Shoe, shirt, trouser and ring sizes for the people you buy for. Look it up in the shop instead of texting to ask and spoiling the surprise.',
    'sizes size clothes shoe shoes shirt ring gift gifts family partner kids shopping',
    `.p{padding:14px 16px;margin-top:12px}.p h2{font:600 20px var(--serif);margin:0 0 8px}.g{display:grid;grid-template-columns:auto 1fr auto;gap:4px 14px;align-items:center}
.g span{color:var(--mute);font-size:15px}.g .x{min-height:30px;padding:2px 8px}.add{flex-wrap:wrap}.add input{flex:1 1 28%}`,
    `<h1>Their Sizes</h1><div class="mute">For gifts without asking.</div><div id="list"></div>
<form class="add" id="f"><input id="w" placeholder="Who"><input id="k" placeholder="What, e.g. Shoe"><input id="v" placeholder="Size"><button class="primary">Add</button></form>`,
    `let s = load('sizes', { Mum: { Shoe: 'US 8', Top: 'Medium', Ring: '6' }, Dad: { Shirt: 'Large, 16½ neck', Trousers: '34 waist, 32 leg', Shoe: 'US 10.5' }, Ava: { Shoe: 'Kids 12', Clothes: '5–6 yrs' } });
function render() {
  $('list').innerHTML = Object.entries(s).map(([w, z]) => '<div class="card p"><h2>' + esc(w) + '</h2><div class="g">' + Object.entries(z).map(([k, v]) => '<span>' + esc(k) + '</span><b>' + esc(v) + '</b><button class="x" data-w="' + esc(w) + '" data-k="' + esc(k) + '" aria-label="Remove">✕</button>').join('') + '</div></div>').join('') || '<p class="empty">Add someone’s size.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.w && s[d.w]) { delete s[d.w][d.k]; if (!Object.keys(s[d.w]).length) delete s[d.w]; keep('sizes', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(), k = $('k').value.trim(), v = $('v').value.trim(); if (!w || !k || !v) return; (s[w] = s[w] || {})[k] = v; $('k').value = $('v').value = ''; keep('sizes', s); render(); };
render();`);

  A('sitter', 'people', 'For the Sitter', 'phone', '#0f8a7e',
    'Bedtime, allergies and who to call.',
    'Everything the babysitter or dog-sitter needs on one screen: bedtime, allergies, the Wi-Fi, and numbers they can tap to call. Hand them your phone or share the app.',
    'babysitter sitter babysitting nanny kids dog sitter pet emergency numbers allergies bedtime notes house',
    `.i{padding:14px 16px;display:flex;gap:12px;align-items:flex-start}.i .t{flex:1}.i .k{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute)}
.i .v{font:500 19px/1.35 var(--serif);margin-top:2px}.i a{color:var(--accent);font-weight:600;text-decoration:none}.add{flex-wrap:wrap}.add input{flex:1 1 40%}`,
    `<h1>For the Sitter</h1><div class="mute">Numbers are tap to call.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="k" placeholder="Heading, e.g. Bedtime"><input id="v" placeholder="Details"><button class="primary">Add</button></form>`,
    `let s = load('sitter', [{ k: 'Bedtime', v: 'Leo 7:00, Ava 7:30. One story each, light on in the hall.' }, { k: 'Allergies', v: 'Ava: peanuts. EpiPen is in the kitchen drawer by the fridge.' }, { k: 'Us', v: 'Sam 555-0142, Jordan 555-0178' }, { k: 'Neighbour', v: 'Rosa next door 555-0199' }, { k: 'Wi-Fi', v: 'Hutch-5G / tealkettle42' }]);
function link(t) { return esc(t).replace(/(\\+?[\\d][\\d ().-]{5,}\\d)/g, (m) => '<a href="tel:' + m.replace(/[^\\d+]/g, '') + '">' + m + '</a>'); }
function render() {
  $('list').innerHTML = s.map((x, i) => '<div class="card i"><div class="t"><div class="k">' + esc(x.k) + '</div><div class="v">' + link(x.v) + '</div></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add bedtime, allergies or a number.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('sitter', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const k = $('k').value.trim(), v = $('v').value.trim(); if (!k || !v) return; s.push({ k, v }); $('k').value = $('v').value = ''; keep('sitter', s); render(); };
render();`);

  A('pocket', 'people', 'Pocket Money', 'piggy-bank', '#ca8a04',
    'Dishes is a dollar. Bins is fifty cents.',
    'Set what each chore is worth, tap it when a kid does it, and their total adds up. Pay out at the end of the week and it starts again.',
    'pocket money allowance kids children chores chore jobs pay reward family',
    `.kid{padding:16px;margin-top:14px}.kid .h{display:flex;justify-content:space-between;align-items:baseline}.kid h2{font:600 22px var(--serif);margin:0}.kid .b{font:600 28px var(--serif);color:var(--accent)}
.ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.ch button{min-height:40px;padding:8px 12px;font-size:15px}.pay{margin-top:12px;width:100%}.last{font-size:14px;color:var(--mute);margin-top:8px}
h3{font:600 18px var(--serif);margin:24px 0 0}${two}.row2 input:last-child{width:90px;flex:none}`,
    `<h1>Pocket Money</h1><div class="mute">Tap a chore under whoever did it.</div><div id="kids"></div>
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

  A('whipround', 'people', 'Whip Round', 'wallet', '#178a4e',
    'Who’s paid in for Priya’s leaving gift?',
    'Collecting money from a group for a gift or a shared bill? List everyone, tap their name when they pay, and see how much is in and who you still need to chase.',
    'collection group gift whip round chip in pay paid money office leaving present bill friends',
    `.top{padding:18px;margin-top:16px}.top input{background:none;border:0;padding:0;font:600 22px var(--serif)}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}
.p{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px}.p .t{flex:1}.paid{color:#178a4e;font-weight:600}.p button.on{background:var(--accent);color:#fff}
.each{display:flex;align-items:center;gap:8px;font-size:15px}.each input{width:90px;padding:6px 8px}`,
    `<h1>Whip Round</h1><div class="card top"><input id="for" aria-label="What for"><div class="bar"><i id="bar"></i></div><div class="mute" id="sum"></div><div class="each mute" style="margin-top:10px">Each pays $<input id="each" type="number" min="0" step="1"></div></div>
<div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Add a person"><button class="primary">Add</button></form>`,
    money + `let s = load('whipround', { for: 'Leaving gift for Priya', each: 10, ppl: [{ n: 'Maya', paid: true }, { n: 'Theo', paid: true }, { n: 'Jon', paid: false }, { n: 'Rosa', paid: true }, { n: 'Dev', paid: false }, { n: 'Kim', paid: false }] });
function render() {
  const paid = s.ppl.filter((p) => p.paid).length;
  $('for').value = s.for; $('each').value = s.each;
  $('bar').style.width = (s.ppl.length ? (paid / s.ppl.length) * 100 : 0) + '%';
  $('sum').textContent = $$(paid * s.each) + ' in of ' + $$(s.ppl.length * s.each) + ' · ' + (s.ppl.length - paid) + ' still to pay';
  s.ppl.sort((a, b) => a.paid - b.paid);
  $('list').innerHTML = s.ppl.map((p, i) => '<div class="card p"><div class="t"><b>' + esc(p.n) + '</b><br><small class="' + (p.paid ? 'paid' : 'mute') + '">' + (p.paid ? 'Paid' : 'Not yet') + '</small></div><button data-p="' + i + '" class="' + (p.paid ? 'on' : '') + '">' + (p.paid ? 'Paid ✓' : 'Mark paid') + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
}
$('for').onchange = () => { s.for = $('for').value; keep('whipround', s); };
$('each').onchange = () => { s.each = +$('each').value || 0; keep('whipround', s); render(); };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.p && s.ppl[d.p]) s.ppl[d.p].paid = !s.ppl[d.p].paid; if (d.x) s.ppl.splice(d.x, 1); keep('whipround', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.ppl.push({ n, paid: false }); $('n').value = ''; keep('whipround', s); render(); };
render();`);

  A('thanks', 'people', 'Thank-You Notes', 'mail', '#c2417a',
    'Who gave what, and who you’ve thanked.',
    'After a wedding, a baby or a big birthday, note each gift as you open it. Tick off the thank-you notes as you send them and see how many are left to write.',
    'thank you thanks notes cards gifts wedding baby shower birthday presents list',
    `.n{font:600 30px var(--serif)}.done{opacity:.5}.done b{text-decoration:line-through}${two}`,
    `<h1>Thank-You Notes</h1><div class="mute"><span class="n" id="n"></span> <span id="nl"></span></div><div class="list" id="list"></div>
<form class="add" id="f"><div class="row2"><input id="w" placeholder="From"><input id="g" placeholder="Gift"></div><button class="primary">Add</button></form>`,
    `let s = load('thanks', [{ w: 'Aunt June', g: 'Le Creuset pot', sent: false }, { w: 'The Parks', g: 'Picture frame and a card', sent: true }, { w: 'Grandpa', g: 'Cheque, $100', sent: false }, { w: 'Maya and Theo', g: 'Plant and a bottle of wine', sent: false }, { w: 'Rosa', g: 'Handmade quilt', sent: true }]);
function render() {
  const left = s.filter((x) => !x.sent).length; $('n').textContent = left; $('nl').textContent = left === 1 ? 'note left to write' : 'notes left to write';
  s.sort((a, b) => a.sent - b.sent);
  $('list').innerHTML = s.map((x, i) => '<div class="card item' + (x.sent ? ' done' : '') + '"><div class="t"><b>' + esc(x.w) + '</b><small>' + esc(x.g) + '</small></div><button data-s="' + i + '">' + (x.sent ? 'Undo' : 'Sent') + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add the first gift.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.s && s[d.s]) s[d.s].sent = !s[d.s].sent; if (d.x) s.splice(d.x, 1); keep('thanks', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(); if (!w) return; s.push({ w, g: $('g').value.trim(), sent: false }); $('w').value = $('g').value = ''; keep('thanks', s); render(); };
render();`);

  A('guests', 'people', 'Dinner Guests', 'salad', '#3f7d3a',
    'Sam’s vegetarian. You made them lasagne last time.',
    'Who eats what, and what you cooked for them last time, so you don’t serve the same dish twice or forget someone’s allergy.',
    'dinner guests party hosting food allergies allergy diet vegetarian vegan menu cooking friends',
    `.diet{display:inline-block;margin-top:4px;font-size:13px;padding:2px 7px;border-radius:4px;background:rgba(194,65,12,.1);color:#9a3412}.add{flex-wrap:wrap}.add input{flex:1 1 28%}`,
    `<h1>Dinner Guests</h1><div class="mute">Who eats what.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="w" placeholder="Who"><input id="d" placeholder="Eats, e.g. No nuts"><input id="l" placeholder="You served"><button class="primary">Add</button></form>`,
    `let s = load('guests', [{ w: 'Sam and Alex', d: 'Sam is vegetarian', l: 'Mushroom lasagne, Oct' }, { w: 'Rosa', d: 'No shellfish', l: 'Roast chicken, Aug' }, { w: 'The Parks', d: 'Kids won’t eat anything green', l: 'Tacos, Nov' }, { w: 'Dev', d: '', l: 'Ramen night, Sep' }]);
function render() {
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.w) + '</b>' + (x.l ? '<small>Last time: ' + esc(x.l) + '</small>' : '') + (x.d ? '<br><span class="diet">' + esc(x.d) + '</span>' : '') + '</div><button data-e="' + i + '">Served</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add someone you cook for.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.e && s[d.e]) { const v = prompt('What did you serve ' + s[d.e].w + '?'); if (v) s[d.e].l = v + ', ' + new Date().toLocaleDateString(undefined, { month: 'short' }); } if (d.x) s.splice(d.x, 1); keep('guests', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(); if (!w) return; s.push({ w, d: $('d').value.trim(), l: $('l').value.trim() }); $('w').value = $('d').value = $('l').value = ''; keep('guests', s); render(); };
render();`);

  /* ---------------- Just for you ---------------- */

  A('glasses', 'you', 'Glasses', 'droplets', '#0e7490',
    'Five of eight glasses of water today.',
    'Tap once for each glass of water. The jar fills as you go, starts fresh each morning, and shows the past week so you can see the dry days.',
    'water drink drinking hydration hydrate glasses health daily habit',
    `.big{text-align:center;padding:24px 16px;margin-top:18px}.big b{font:600 54px var(--serif)}.dots{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:14px 0}
.dots span{width:26px;height:34px;border-radius:3px 3px 7px 7px;box-shadow:inset 0 0 0 1.5px var(--accent)}.dots span.on{background:var(--accent)}
.r{display:flex;gap:10px}.r button{flex:1}.wk{display:flex;align-items:flex-end;gap:8px;height:90px;margin-top:22px}.wk div{flex:1;text-align:center;font-size:12px;color:var(--mute)}.wk i{display:block;background:var(--accent);border-radius:3px;margin-bottom:4px;opacity:.8}`,
    `<h1>Glasses</h1><div class="card big"><b id="n"></b><span class="mute" id="of"></span><div class="dots" id="dots"></div><div class="r"><button id="minus">Undo</button><button class="primary" id="plus">+ A glass</button></div></div><div class="wk" id="wk"></div>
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

  A('caffeine', 'you', 'Caffeine Clock', 'hourglass', '#7c5a3a',
    'Still about 110 mg in you. Clear by 9:40 pm.',
    'Log each coffee, tea or energy drink. It estimates how much caffeine is still in you, using a rough five-hour half-life, and when you’ll drop below the level that keeps most people awake. A guide, not medical advice.',
    'caffeine coffee tea energy drink sleep half life espresso cola mg awake',
    `.big{text-align:center;padding:24px 16px;margin-top:18px}.big b{display:block;font:600 46px var(--serif)}.d{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}.d button{padding:10px 4px}.d small{display:block;color:var(--mute);font-size:13px}`,
    `<h1>Caffeine Clock</h1><div class="card big"><span class="mute">In you now, roughly</span><b id="now"></b><span class="mute" id="clear"></span></div><div class="d" id="d"></div><div class="list" id="list"></div>`,
    `const D = [['Espresso', 65], ['Coffee', 95], ['Big coffee', 190], ['Tea', 45], ['Cola', 35], ['Energy drink', 80]];
const hm = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
let s = load('caffeine', [{ n: 'Coffee', mg: 95, at: Date.now() - 3 * 36e5 }, { n: 'Espresso', mg: 65, at: Date.now() - 1 * 36e5 }]);
const level = (t) => s.reduce((a, x) => a + (t >= x.at ? x.mg * Math.pow(0.5, (t - x.at) / 18e6) : 0), 0);
function render() {
  s = s.filter((x) => Date.now() - x.at < 2 * 864e5);
  const now = Date.now(), l = level(now);
  $('now').textContent = Math.round(l) + ' mg';
  let t = now; while (level(t) > 50 && t - now < 864e5) t += 5 * 6e4;
  $('clear').textContent = l <= 50 ? 'Low enough to sleep' : 'Under 50 mg around ' + hm(t);
  $('d').innerHTML = D.map(([n, mg], i) => '<button data-i="' + i + '">' + n + '<small>' + mg + ' mg</small></button>').join('');
  $('list').innerHTML = s.filter((x) => dayKey(x.at) === dayKey()).reverse().map((x) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + hm(x.at) + ' · ' + x.mg + ' mg</small></div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Nothing today yet.</p>';
}
$('d').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const [n, mg] = D[b.dataset.i]; s.push({ n, mg, at: Date.now() }); keep('caffeine', s); render(); };
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s = s.filter((x) => x.at !== +at); keep('caffeine', s); render(); } };
render(); setInterval(render, 60000);`);

  A('ladder', 'you', 'Rep Ladder', 'activity', '#e4532c',
    'One more push-up than yesterday.',
    'Pick one exercise. Each day you hit the target, tomorrow’s goes up by one. Log reps in small sets through the day, and watch the ladder climb.',
    'push ups pushups squats reps exercise workout daily habit fitness challenge progress',
    `.big{text-align:center;padding:24px 16px;margin-top:18px}.big b{font:600 54px var(--serif)}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:14px 0 16px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}
.r{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.hist{display:flex;align-items:flex-end;gap:5px;height:80px;margin-top:20px}.hist i{flex:1;background:var(--accent);opacity:.75;border-radius:2px}.hist i.miss{opacity:.2}`,
    `<h1 id="what"></h1><div class="mute" id="goal"></div><div class="card big"><b id="n"></b><div class="bar"><i id="bar"></i></div><div class="r" id="r"></div></div><div class="hist" id="hist"></div>
<button id="rename" style="width:100%;margin-top:16px">Change exercise</button>`,
    `let s = load('ladder', { what: 'Push-ups', goal: 24, bumped: dayKey(), days: (() => { const o = {}; [23, 22, 21, 15, 20, 19, 18].forEach((n, i) => (o[dayKey(daysAgo(i + 1))] = n)); o[dayKey()] = 10; return o; })() });
function render() {
  const k = dayKey();
  if (s.bumped !== k) { if ((s.days[dayKey(daysAgo(1))] || 0) >= s.goal) s.goal++; s.bumped = k; keep('ladder', s); }
  const n = s.days[k] || 0;
  $('what').textContent = s.what; $('goal').textContent = 'Today’s target: ' + s.goal + (n >= s.goal ? '. Done. Tomorrow it’s ' + (s.goal + 1) + '.' : '');
  $('n').textContent = n; $('bar').style.width = Math.min(n / s.goal, 1) * 100 + '%';
  $('r').innerHTML = [-1, 1, 5, 10].map((d) => '<button data-d="' + d + '"' + (d === 5 ? ' class="primary"' : '') + '>' + (d < 0 ? 'Undo' : '+' + d) + '</button>').join('');
  const vals = Array.from({ length: 21 }, (_, i) => s.days[dayKey(daysAgo(20 - i))] || 0), top = Math.max(...vals, 1);
  $('hist').innerHTML = vals.map((v) => '<i class="' + (v ? '' : 'miss') + '" style="height:' + Math.max(v / top, 0.06) * 100 + '%"></i>').join('');
}
$('r').onclick = (e) => { const d = +e.target.dataset.d; if (!d) return; const k = dayKey(); s.days[k] = Math.max(0, (s.days[k] || 0) + d); keep('ladder', s); render(); };
$('rename').onclick = () => { const w = prompt('Exercise', s.what); if (w) { s.what = w; keep('ladder', s); render(); } };
render();`);

  A('pagepace', 'you', 'Page Pace', 'bookmark', '#6550e8',
    '18 pages a day to finish by book club.',
    'Add the book you’re reading, how many pages it has and when you want to finish. Update your page and it tells you how many pages a day you need from here.',
    'reading read book books pages book club finish goal pace library',
    `.bk{padding:16px;margin-top:14px}.bk .h{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.bk h2{font:600 20px var(--serif);margin:0}
.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.pace{font-weight:600}
.r{display:flex;gap:8px;margin-top:12px}.r button{flex:1;min-height:42px;padding:8px}.add{flex-wrap:wrap}.add input{flex:1 1 28%}`,
    `<h1>Page Pace</h1><div class="mute">Pages a day to finish on time.</div><div id="list"></div>
<form class="add" id="f"><input id="t" placeholder="Book"><input id="p" type="number" min="1" placeholder="Pages"><input id="b" type="date" aria-label="Finish by"><button class="primary">Add</button></form>`,
    `let s = load('pagepace', [{ t: 'The Overstory', p: 502, at: 214, by: +daysAgo(-16) }, { t: 'Piranesi', p: 245, at: 40, by: +daysAgo(-30) }]);
function render() {
  $('list').innerHTML = s.map((x, i) => { const left = Math.max(0, x.p - x.at), days = Math.max(1, daysBetween(new Date(), x.by)), done = left === 0;
    return '<div class="card bk"><div class="h"><h2>' + esc(x.t) + '</h2><span class="mute">' + x.at + ' / ' + x.p + '</span></div><div class="bar"><i style="width:' + (x.at / x.p) * 100 + '%"></i></div><div class="' + (done ? 'mute' : 'pace') + '">' + (done ? 'Finished' : Math.ceil(left / days) + ' pages a day to finish by ' + short(x.by)) + '</div><div class="r"><button data-a="' + i + '" data-n="10">+10</button><button data-a="' + i + '" data-n="25">+25</button><button data-g="' + i + '">On page…</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add the book you’re reading.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.a && s[d.a]) s[d.a].at = Math.min(s[d.a].p, s[d.a].at + +d.n); if (d.g && s[d.g]) { const p = parseInt(prompt('What page are you on?', s[d.g].at)); if (p >= 0) s[d.g].at = Math.min(p, s[d.g].p); } if (d.x) s.splice(d.x, 1); keep('pagepace', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const t = $('t').value.trim(), p = +$('p').value; if (!t || !p) return; s.push({ t, p, at: 0, by: $('b').value ? +toDate($('b').value) : +daysAgo(-14) }); $('t').value = $('p').value = $('b').value = ''; keep('pagepace', s); render(); };
render();`);

  A('wordjar', 'you', 'Word Jar', 'languages', '#a16207',
    'Petrichor: the smell of rain on dry ground.',
    'Drop in new words when you meet them, in any language, with what they mean. Quiz yourself with one at random until they stick.',
    'words vocabulary vocab language learning new word meaning definition quiz flashcards spanish french',
    `.q{text-align:center;padding:26px 18px;margin-top:18px}.q b{display:block;font:600 34px var(--serif);margin-bottom:8px}.q .m{min-height:24px}.r{display:flex;gap:10px;margin-top:16px}.r button{flex:1}${two}`,
    `<h1>Word Jar</h1><div class="mute"><span id="c"></span> words in the jar</div><div class="card q"><b id="w"></b><div class="m mute" id="m"></div><div class="r"><button id="show">Show meaning</button><button class="primary" id="next">Another</button></div></div>
<form class="add" id="f"><div class="row2"><input id="nw" placeholder="Word"><input id="nm" placeholder="Meaning"></div><button class="primary">Add</button></form><div class="list" id="list"></div>`,
    `let s = load('wordjar', [{ w: 'Petrichor', m: 'The smell of rain on dry ground' }, { w: 'Sobremesa', m: 'Spanish: lingering at the table, talking, after a meal' }, { w: 'Apricity', m: 'The warmth of the sun in winter' }, { w: 'Tsundoku', m: 'Japanese: buying books and letting them pile up unread' }]);
let cur = 0;
function pick() { cur = s.length > 1 ? (cur + 1 + Math.floor(Math.random() * (s.length - 1))) % s.length : 0; $('m').textContent = ''; render(); }
function render() {
  $('c').textContent = s.length; const x = s[cur];
  $('w').textContent = x ? x.w : 'Empty jar';
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.w) + '</b><small>' + esc(x.m) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
}
$('show').onclick = () => { if (s[cur]) $('m').textContent = s[cur].m; };
$('next').onclick = pick;
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); cur = 0; keep('wordjar', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('nw').value.trim(), m = $('nm').value.trim(); if (!w) return; s.unshift({ w, m }); cur = 0; $('nw').value = $('nm').value = ''; $('m').textContent = ''; keep('wordjar', s); render(); };
render();`);

  A('worry', 'you', 'Worry Box', 'brain', '#4338ca',
    'Of 12 worries, 2 actually happened.',
    'Write a worry down and put it away for a week. When it comes back, say whether it actually happened. Over time you get your own proof of how often worries come true.',
    'worry worries anxiety anxious mental health journal stress calm mind reflect',
    `.st{padding:16px;margin-top:16px;text-align:center}.st b{font:600 26px var(--serif)}.due{padding:16px;margin-top:12px}.due p{font:500 19px/1.35 var(--serif);margin:0 0 12px}
.r{display:flex;gap:8px}.r button{flex:1;min-height:42px;padding:8px}textarea{font:inherit;width:100%;min-height:80px;padding:12px 14px;border:0;border-radius:4px;background:var(--card);color:var(--fg);outline:none;box-shadow:inset 0 -1px 0 var(--rule)}
h2{font:600 18px var(--serif);margin:24px 0 0}.res{font-size:13px;font-weight:600}`,
    `<h1>Worry Box</h1><div class="mute">Write it down, then let it wait a week.</div><div class="card st" id="st"></div><div id="due"></div>
<form id="f" style="margin-top:18px"><textarea id="t" placeholder="What’s on your mind?"></textarea><button class="primary" style="width:100%;margin-top:8px">Put it in the box</button></form>
<h2>Waiting</h2><div class="list" id="wait"></div>`,
    `let s = load('worry', [{ t: 'The presentation will go badly', at: +daysAgo(9), res: 'no' }, { t: 'The car is going to need a big repair', at: +daysAgo(8), res: null }, { t: 'I upset Jo at dinner', at: +daysAgo(20), res: 'no' }, { t: 'I won’t finish the report in time', at: +daysAgo(15), res: 'partly' }, { t: 'The landlord will raise the rent', at: +daysAgo(2), res: null }]);
const ready = (x) => !x.res && Date.now() - x.at >= 7 * 864e5;
function render() {
  const done = s.filter((x) => x.res), hap = done.filter((x) => x.res === 'yes').length, part = done.filter((x) => x.res === 'partly').length;
  $('st').innerHTML = done.length ? 'Of <b>' + done.length + '</b> worries, <b>' + hap + '</b> happened' + (part ? ' and ' + part + ' partly did' : '') : '<span class="mute">Results show here after a week.</span>';
  $('due').innerHTML = s.map((x, i) => [x, i]).filter(([x]) => ready(x)).map(([x, i]) => '<div class="card due"><small class="mute">From ' + short(x.at) + '. Did it happen?</small><p>' + esc(x.t) + '</p><div class="r"><button data-i="' + i + '" data-r="yes">Yes</button><button data-i="' + i + '" data-r="partly">Partly</button><button class="primary" data-i="' + i + '" data-r="no">No</button></div></div>').join('');
  $('wait').innerHTML = s.filter((x) => !x.res && !ready(x)).map((x) => '<div class="card item"><div class="t"><b>' + esc(x.t) + '</b><small>Back ' + short(x.at + 7 * 864e5) + '</small></div></div>').join('') || '<p class="empty">Nothing waiting.</p>';
}
$('due').onclick = (e) => { const d = e.target.dataset; if (d.r && s[d.i]) { s[d.i].res = d.r; keep('worry', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const t = $('t').value.trim(); if (!t) return; s.push({ t, at: Date.now(), res: null }); $('t').value = ''; keep('worry', s); render(); };
render();`);

  A('savingfor', 'you', 'Saving For', 'target', '#178a4e',
    '$640 of $1,200 for the new bike.',
    'One jar per thing you’re saving for. Add money as you put it aside and watch each jar fill, with how much is left to go.',
    'saving savings save money goal jar budget target fund holiday bike',
    `.g{padding:16px;margin-top:14px}.g .h{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.g h2{font:600 20px var(--serif);margin:0}
.bar{height:12px;border-radius:6px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.r{display:flex;gap:8px;margin-top:10px}.r button{flex:1;min-height:42px;padding:8px}
${two}.row2 input:last-child{width:110px;flex:none}`,
    `<h1>Saving For</h1><div class="mute">Put a little in each time.</div><div id="list"></div>
<form class="add" id="f"><div class="row2"><input id="n" placeholder="Saving for"><input id="g" type="number" min="1" placeholder="Goal $"></div><button class="primary">Add</button></form>`,
    money + `let s = load('savingfor', [{ n: 'New bike', g: 1200, have: 640 }, { n: 'Lisbon in May', g: 2000, have: 350 }, { n: 'Rainy day', g: 1000, have: 1000 }]);
function render() {
  $('list').innerHTML = s.map((x, i) => '<div class="card g"><div class="h"><h2>' + esc(x.n) + '</h2><b>' + $$(x.have) + '</b></div><div class="bar"><i style="width:' + Math.min(x.have / x.g, 1) * 100 + '%"></i></div><small class="mute">' + (x.have >= x.g ? 'There. ' + $$(x.g) + ' saved.' : $$(x.g - x.have) + ' to go of ' + $$(x.g)) + '</small><div class="r"><button data-a="' + i + '" data-v="20">+$20</button><button data-a="' + i + '" data-v="50">+$50</button><button data-o="' + i + '">Other…</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">What are you saving for?</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.a && s[d.a]) s[d.a].have += +d.v; if (d.o && s[d.o]) { const v = parseFloat(prompt('Amount to add (use minus to take out)')); if (v) s[d.o].have = Math.max(0, s[d.o].have + v); } if (d.x) s.splice(d.x, 1); keep('savingfor', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), g = +$('g').value; if (!n || !g) return; s.push({ n, g, have: 0 }); $('n').value = $('g').value = ''; keep('savingfor', s); render(); };
render();`);

  A('headache', 'you', 'Headache Log', 'thermometer', '#d93f4c',
    '9 days since the last one.',
    'Log a headache in two taps: how bad, and anything that might have set it off. It counts the days since the last one and the month’s total, which helps if you ever talk to a doctor about them.',
    'headache headaches migraine pain health symptom log tracker triggers doctor',
    `.big{text-align:center;padding:22px 16px;margin-top:18px}.big b{display:block;font:600 50px var(--serif)}.lv{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:16px}.lv button{padding:10px 0}
.lv button.on{background:var(--accent);color:#fff}.add{margin-top:10px}`,
    `<h1>Headache Log</h1><div class="card big"><b id="since"></b><span class="mute" id="mo"></span></div><div class="mute" style="margin-top:18px">How bad, 1 to 5?</div><div class="lv" id="lv"></div>
<form class="add" id="f"><input id="n" placeholder="Maybe from… (optional)"><button class="primary">Log it</button></form><div class="list" id="list"></div>`,
    `let s = load('headache', [{ at: +daysAgo(9), l: 3, n: 'Skipped lunch' }, { at: +daysAgo(16), l: 2, n: 'Screen all day' }, { at: +daysAgo(30), l: 4, n: 'Bad sleep' }, { at: +daysAgo(41), l: 2, n: '' }]);
let lv = 2;
function render() {
  s.sort((a, b) => b.at - a.at);
  const last = s[0], d = last ? daysBetween(last.at, new Date()) : null, m = s.filter((x) => Date.now() - x.at < 30 * 864e5).length;
  $('since').textContent = last ? d : '–'; $('mo').textContent = last ? (d === 1 ? 'day' : 'days') + ' since the last one · ' + m + ' in the past 30 days' : 'None logged';
  $('lv').innerHTML = [1, 2, 3, 4, 5].map((n) => '<button type="button" data-l="' + n + '" class="' + (n === lv ? 'on' : '') + '">' + n + '</button>').join('');
  $('list').innerHTML = s.slice(0, 20).map((x, i) => '<div class="card item"><div class="t"><b>' + short(x.at) + ' · ' + x.l + ' of 5</b>' + (x.n ? '<small>' + esc(x.n) + '</small>' : '') + '</div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
}
$('lv').onclick = (e) => { const l = +e.target.dataset.l; if (l) { lv = l; render(); } };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('headache', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); s.push({ at: Date.now(), l: lv, n: $('n').value.trim() }); $('n').value = ''; keep('headache', s); render(); };
render();`);

  return list;
}
