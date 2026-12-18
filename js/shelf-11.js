// Shelf, part eleven: handy tools. Mostly small calculators that work out the answer as you type.
import { H } from './more-apps.js';
import { money, timing, big, sel, seg, fieldCss, result } from './engines.js';

export function shelf11(doc) {
  const list = [];
  const A = (key, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat: 'tools', name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  // A field: number input by default; opts is the raw attribute string or a <select> body.
  const f = (id, label, value = '', opts = 'type="number" step="any" min="0" inputmode="decimal"', wide = false) =>
    `<label${wide ? ' class="w"' : ''}>${label}${opts.startsWith('<option') ? `<select id="${id}">${opts}</select>` : `<input id="${id}" ${opts} value="${value}">`}</label>`;
  const o = (pairs) => pairs.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
  const R = (id, label) => `<div><span>${label}</span><b id="${id}"></b></div>`;
  const M = (id, label) => `<div class="main"><span>${label}</span><b id="${id}"></b></div>`;
  // calc(): fields that remember their values, and go() runs on every change.
  const calc = (key, title, sub, fields, out, js, css = '') => ({
    css: fieldCss + result + sel + css,
    body: `<h1>${title}</h1>${sub ? `<div class="mute">${sub}</div>` : ''}<div class="fl">${fields}</div><div class="card res" id="res">${out}</div>`,
    js: money + `const v = (id) => parseFloat($(id).value) || 0;
const sv = load('${key}', {});
document.querySelectorAll('.fl input,.fl select').forEach((e) => { if (sv[e.id] != null) e.value = sv[e.id]; const h = () => { sv[e.id] = e.value; keep('${key}', sv); go(); }; e.addEventListener('input', h); e.addEventListener('change', h); });
const put = (id, t) => ($(id).textContent = t);
const num = (n, d = 1) => (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toLocaleString();
` + js + `
go();`,
  });

  /* ---------------- Money calculators ---------------- */

  A('compound', 'Compound Interest', 'chart-line', '#3f7d3a', 'What $200 a month grows to.',
    'See how savings grow with compound interest: a starting amount, a monthly deposit, a yearly rate and a number of years.',
    'compound interest calculator savings investing growth retirement returns monthly deposit',
    calc('compound', 'Compound Interest', 'Interest added monthly.',
      f('p', 'Starting amount ($)', 1000) + f('m', 'Monthly deposit ($)', 200) + f('r', 'Yearly rate (%)', 5) + f('y', 'Years', 10),
      R('c', 'You put in') + R('i', 'Interest earned') + M('t', 'Total'),
      `function go() { const r = v('r') / 100 / 12, n = Math.round(v('y') * 12); let t = v('p'); for (let i = 0; i < n; i++) t = t * (1 + r) + v('m'); const c = v('p') + v('m') * n;
  put('c', $$(c)); put('i', $$(t - c)); put('t', $$(t)); }`));

  A('salary', 'Salary to Hourly', 'briefcase', '#4338ca', '$60,000 a year is $28.85 an hour.',
    'Turn a yearly salary into an hourly, weekly and monthly figure, or an hourly wage into a yearly one.',
    'salary hourly wage calculator yearly annual pay convert weekly monthly income',
    calc('salary', 'Salary to Hourly', 'Before tax.',
      f('mode', 'I know my', '', o([['y', 'Yearly salary'], ['h', 'Hourly wage']])) + f('a', 'Amount ($)', 60000) + f('hw', 'Hours a week', 40) + f('wk', 'Weeks a year', 52),
      R('h', 'Hourly') + R('w', 'Weekly') + R('mo', 'Monthly') + M('yr', 'Yearly'),
      `function go() { const hrs = v('hw') * v('wk') || 1; const yr = $('mode').value === 'y' ? v('a') : v('a') * hrs;
  put('h', $$(yr / hrs)); put('w', $$(yr / (v('wk') || 1))); put('mo', $$(yr / 12)); put('yr', $$(yr)); }`));

  A('overtime', 'Overtime Pay', 'clock', '#ea7a24', 'Time and a half, worked out.',
    'Work out a week’s pay with overtime: your hourly rate, regular hours, overtime hours and the overtime rate.',
    'overtime pay calculator time and a half double time wages hourly paycheck',
    calc('overtime', 'Overtime Pay', 'Before tax.',
      f('r', 'Hourly rate ($)', 20) + f('x', 'Overtime rate', '', o([['1.5', 'Time and a half'], ['2', 'Double time'], ['1.25', '1.25×']])) + f('h', 'Regular hours', 40) + f('ot', 'Overtime hours', 6),
      R('rp', 'Regular pay') + R('op', 'Overtime pay') + M('t', 'Total'),
      `function go() { const rp = v('r') * v('h'), op = v('r') * (+$('x').value) * v('ot'); put('rp', $$(rp)); put('op', $$(op)); put('t', $$(rp + op)); }`));

  A('budget503020', '50/30/20 Budget', 'piggy-bank', '#c2417a', 'Needs, wants and savings.',
    'Split your monthly take-home pay with the 50/30/20 rule: half for needs, 30% for wants and 20% for savings and debt.',
    'budget 50 30 20 rule needs wants savings monthly income take home pay plan',
    calc('budget503020', '50/30/20 Budget', 'A simple starting point for a budget.',
      f('i', 'Monthly take-home pay ($)', 4000, undefined, true),
      R('n', 'Needs (50%): rent, bills, groceries') + R('w', 'Wants (30%): eating out, fun') + M('s', 'Savings and debt (20%)'),
      `function go() { const i = v('i'); put('n', $$(i * 0.5)); put('w', $$(i * 0.3)); put('s', $$(i * 0.2)); }`));

  A('savingscalc', 'Savings Calculator', 'wallet', '#0e7490', '$85 a week gets you there.',
    'How much to put aside each month and each week to reach a savings goal by a certain time.',
    'savings calculator goal how much save per month week target plan',
    calc('savingscalc', 'Savings Calculator', '',
      f('g', 'Goal ($)', 5000) + f('h', 'Saved so far ($)', 600) + f('m', 'Months to go', 12, undefined, true),
      R('l', 'Still to save') + R('w', 'Each week') + M('mo', 'Each month'),
      `function go() { const l = Math.max(0, v('g') - v('h')), m = v('m') || 1; put('l', $$(l)); put('mo', $$(l / m)); put('w', $$(l / (m * 52 / 12))); }`));

  A('cashcount', 'Cash Counter', 'coins', '#ca8a04', 'Count the till or the piggy bank.',
    'Type how many of each bill and coin you have and see the total. Handy for a cash drawer, a fundraiser or a piggy bank.',
    'cash counter count money bills coins till drawer register piggy bank total',
    calc('cashcount', 'Cash Counter', 'How many of each?',
      f('b100', '$100 bills', '') + f('b50', '$50 bills', '') + f('b20', '$20 bills', '') + f('b10', '$10 bills', '') + f('b5', '$5 bills', '') + f('b1', '$1 bills', '') + f('c25', 'Quarters', '') + f('c10', 'Dimes', '') + f('c5', 'Nickels', '') + f('c1', 'Pennies', ''),
      R('bt', 'Bills') + R('ct', 'Coins') + M('t', 'Total'),
      `function go() { const b = v('b100') * 100 + v('b50') * 50 + v('b20') * 20 + v('b10') * 10 + v('b5') * 5 + v('b1'), c = v('c25') * 0.25 + v('c10') * 0.1 + v('c5') * 0.05 + v('c1') * 0.01;
  put('bt', $$(b)); put('ct', $$(c)); put('t', $$(b + c)); }`));

  A('electric', 'Electricity Cost', 'zap', '#ca8a04', 'What the space heater costs to run.',
    'Work out what an appliance costs to run from its watts, how many hours a day you use it and your price per kilowatt-hour.',
    'electricity cost calculator appliance watts kwh power bill energy usage space heater',
    calc('electric', 'Electricity Cost', 'The watts are on the label or plug.',
      f('w', 'Watts', 1500) + f('h', 'Hours a day', 4) + f('p', 'Price per kWh ($)', 0.16, undefined, true),
      R('d', 'Per day') + R('mo', 'Per month') + M('y', 'Per year'),
      `function go() { const d = (v('w') / 1000) * v('h') * v('p'); put('d', $$(d)); put('mo', $$(d * 30.4)); put('y', $$(d * 365)); }`));

  /* ---------------- Home and DIY ---------------- */

  A('sqft', 'Square Footage', 'ruler', '#7c5a3a', 'Add up the rooms.',
    'Add up the floor area of up to four rooms in feet, for flooring, carpet or paint estimates.',
    'square footage calculator area room floor feet carpet flooring measure',
    calc('sqft', 'Square Footage', 'Length × width in feet.',
      f('l1', 'Room 1 length', 12) + f('w1', 'Room 1 width', 10) + f('l2', 'Room 2 length', '') + f('w2', 'Room 2 width', '') + f('l3', 'Room 3 length', '') + f('w3', 'Room 3 width', '') + f('l4', 'Room 4 length', '') + f('w4', 'Room 4 width', ''),
      R('m', 'In square metres') + M('t', 'Total square feet'),
      `function go() { let t = 0; for (let i = 1; i <= 4; i++) t += v('l' + i) * v('w' + i); put('t', num(t) + ' sq ft'); put('m', num(t * 0.0929) + ' m²'); }`));

  A('tilecalc', 'Tile Calculator', 'layout-grid', '#2f6fe4', 'How many boxes of tile to buy.',
    'How many tiles and boxes you need for a floor or wall, with 10% extra for cuts and breakage.',
    'tile calculator flooring backsplash tiles how many boxes square feet waste bathroom kitchen',
    calc('tilecalc', 'Tile Calculator', 'Includes 10% extra for cuts.',
      f('l', 'Area length (ft)', 8) + f('w', 'Area width (ft)', 6) + f('tl', 'Tile length (in)', 12) + f('tw', 'Tile width (in)', 12) + f('b', 'Tiles per box', 10, undefined, true),
      R('a', 'Area') + R('n', 'Tiles') + M('bx', 'Boxes'),
      `function go() { const a = v('l') * v('w'), t = (v('tl') * v('tw')) / 144 || 1, n = Math.ceil((a / t) * 1.1); put('a', num(a) + ' sq ft'); put('n', n.toLocaleString()); put('bx', v('b') ? Math.ceil(n / v('b')) + '' : '–'); }`));

  A('mulch', 'Mulch Calculator', 'sprout', '#3f7d3a', 'Bags or cubic yards of mulch.',
    'How much mulch, soil or gravel you need for a bed: in cubic yards for a delivery, or in 2 cubic foot bags.',
    'mulch calculator soil gravel garden bed cubic yards bags landscaping topsoil',
    calc('mulch', 'Mulch Calculator', '2 to 3 inches deep is typical.',
      f('l', 'Length (ft)', 20) + f('w', 'Width (ft)', 4) + f('d', 'Depth (in)', 3) + f('bag', 'Bag size', '', o([['2', '2 cu ft bag'], ['1.5', '1.5 cu ft bag'], ['3', '3 cu ft bag']])),
      R('cf', 'Cubic feet') + R('cy', 'Cubic yards') + M('b', 'Bags'),
      `function go() { const cf = v('l') * v('w') * (v('d') / 12); put('cf', num(cf)); put('cy', num(cf / 27, 2)); put('b', Math.ceil(cf / (+$('bag').value)) + ''); }`));

  /* ---------------- Food and party ---------------- */

  A('recipescaler', 'Recipe Scaler', 'utensils', '#d93f4c', 'Make it for 10 instead of 4.',
    'Paste an ingredient list, say how many it serves and how many you need, and every amount is scaled for you, fractions included.',
    'recipe scaler scale servings double halve ingredients cooking baking multiply',
    {
      css: fieldCss + `textarea{width:100%;min-height:150px;font:inherit;font-size:16px;padding:12px;border:0;border-radius:4px;background:var(--card);box-shadow:inset 0 -1px 0 var(--rule);margin-top:12px}.out{padding:14px 16px;margin-top:14px;white-space:pre-wrap;line-height:1.7}`,
      body: `<h1>Recipe Scaler</h1><div class="mute">One ingredient per line.</div><div class="fl"><label>Recipe serves<input id="a" type="number" min="1" value="4"></label><label>You need<input id="b" type="number" min="1" value="6"></label></div><textarea id="t"></textarea><div class="card out" id="out"></div>`,
      js: `const sv = load('recipescaler', { a: 4, b: 6, t: '2 cups flour\\n1 1/2 tsp baking powder\\n3/4 cup sugar\\n2 eggs\\n1/2 cup milk\\n100 g butter' });
$('a').value = sv.a; $('b').value = sv.b; $('t').value = sv.t;
const FR = [[1 / 8, '1/8'], [1 / 4, '1/4'], [1 / 3, '1/3'], [3 / 8, '3/8'], [1 / 2, '1/2'], [5 / 8, '5/8'], [2 / 3, '2/3'], [3 / 4, '3/4'], [7 / 8, '7/8']];
const nice = (n) => { const w = Math.floor(n), r = n - w; if (r < 0.06) return String(w); if (r > 0.94) return String(w + 1); const m = FR.find(([x]) => Math.abs(x - r) < 0.04); return m ? (w ? w + ' ' : '') + m[1] : String(Math.round(n * 100) / 100); };
const parse = (q) => q.trim().split(/\\s+/).reduce((t, p) => t + (p.includes('/') ? +p.split('/')[0] / +p.split('/')[1] : +p), 0);
function go() { const a = +$('a').value || 1, b = +$('b').value || 1, k = b / a; keep('recipescaler', { a, b, t: $('t').value });
  $('out').textContent = $('t').value.split('\\n').map((l) => l.replace(/^(\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d*\\.?\\d+)/, (q) => nice(parse(q) * k))).join('\\n'); }
['a', 'b', 't'].forEach((id) => ($(id).oninput = go)); go();`,
    });

  A('coffeeratio', 'Coffee Ratio', 'coffee', '#7c5a3a', 'How much coffee for 4 cups.',
    'How many grams (and tablespoons) of coffee for the water you’re using, by brewing method.',
    'coffee ratio calculator grams water brew pour over french press drip cold brew beans',
    calc('coffeeratio', 'Coffee Ratio', '1 tablespoon of ground coffee is about 5 g.',
      f('cups', 'Cups (8 fl oz)', 4) + f('m', 'Method', '', o([['16', 'Drip or pour-over (1:16)'], ['15', 'French press (1:15)'], ['8', 'Cold brew (1:8)'], ['2', 'Espresso (1:2)']])),
      R('w', 'Water') + R('tb', 'Tablespoons') + M('g', 'Coffee'),
      `function go() { const ml = v('cups') * 237, g = ml / (+$('m').value); put('w', num(ml, 0) + ' ml'); put('g', num(g, 0) + ' g'); put('tb', num(g / 5, 1)); }`));

  A('pizzacalc', 'Pizza Calculator', 'utensils', '#ea7a24', 'How many pizzas for 12 people.',
    'How many pizzas to order for a group, depending on how hungry everyone is.',
    'pizza calculator how many pizzas order party people slices',
    calc('pizzacalc', 'Pizza Calculator', '',
      f('a', 'Adults', 8) + f('k', 'Kids', 4) + f('h', 'Hunger', '', o([['3', 'Normal (3 slices)'], ['2', 'Light (2 slices)'], ['4', 'Starving (4 slices)']])) + f('s', 'Slices per pizza', '', o([['8', 'Large (8)'], ['6', 'Medium (6)'], ['12', 'Extra large (12)']])),
      R('sl', 'Slices needed') + M('p', 'Pizzas'),
      `function go() { const sl = Math.ceil(v('a') * (+$('h').value) + v('k') * 2); put('sl', sl + ''); put('p', Math.ceil(sl / (+$('s').value)) + ''); }`));

  A('partyquant', 'Party Food Calculator', 'party-popper', '#c2417a', 'Drinks, ice and nibbles for 20.',
    'Rough amounts for a party: drinks, ice, appetizers, plates and cups, based on guests and how long it runs.',
    'party food calculator how much drinks ice appetizers guests planning hosting',
    calc('partyquant', 'Party Food Calculator', 'Rough amounts, round up if unsure.',
      f('g', 'Guests', 20) + f('h', 'Hours', 3) + f('meal', 'Is there a meal?', '', o([['0', 'No, just snacks'], ['1', 'Yes']])),
      R('d', 'Drinks') + R('ap', 'Appetizer pieces') + R('ice', 'Ice') + R('pl', 'Plates and napkins') + M('c', 'Cups'),
      `function go() { const g = v('g'), h = Math.max(1, v('h')); put('d', Math.ceil(g * (2 + (h - 1))) + ''); put('ap', Math.ceil(g * ($('meal').value === '1' ? 4 : 5 * h)) + ''); put('ice', Math.ceil(g * 1) + ' lb'); put('pl', Math.ceil(g * 2) + ''); put('c', Math.ceil(g * 3) + ''); }`));

  A('carttotal', 'Cart Total', 'shopping-cart', '#2f6fe4', 'Stay on budget in the store.',
    'Add prices as you shop and see the running total with sales tax, so there are no surprises at the till.',
    'cart total shopping grocery running total budget sales tax store calculator',
    {
      css: `${big}.big b{font-size:48px}.fl2{display:flex;gap:8px;margin-top:10px}.fl2 input{flex:1;min-width:0}.fl2 .q{flex:0 0 70px}`,
      body: `<h1>Cart Total</h1><div class="card big"><span class="mute" id="k"></span><b id="tot"></b><span class="mute" id="sub"></span></div>
<form class="add" id="f"><input id="n" placeholder="Item (optional)"><input id="p" type="number" step="any" min="0" placeholder="Price" style="flex:0 0 100px"><input id="q" type="number" min="1" value="1" style="flex:0 0 60px" aria-label="Quantity"><button class="primary">Add</button></form>
<div class="fl2"><label class="mute" style="align-self:center">Tax %</label><input id="tax" type="number" step="any" min="0"><label class="mute" style="align-self:center">Budget $</label><input id="bud" type="number" step="any" min="0"></div>
<div class="list" id="list"></div><button id="clr" style="width:100%;margin-top:12px">Clear the cart</button>`,
      js: money + `let s = load('carttotal', { items: [{ n: 'Milk', p: 3.49, q: 1 }, { n: 'Bread', p: 2.99, q: 2 }], tax: 6, bud: 60 });
$('tax').value = s.tax; $('bud').value = s.bud;
function render() { const sub = s.items.reduce((t, x) => t + x.p * x.q, 0), tot = sub * (1 + (+s.tax || 0) / 100);
  $('tot').textContent = $$(tot); $('sub').textContent = $$(sub) + ' + tax'; $('k').innerHTML = s.bud ? (tot > s.bud ? '<b style="display:inline;font:inherit;color:#b8441f">' + $$(tot - s.bud) + ' over budget</b>' : $$(s.bud - tot) + ' left of ' + $$(+s.bud)) : s.items.length + ' items';
  $('list').innerHTML = s.items.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n || 'Item') + '</b><small>' + (x.q > 1 ? x.q + ' × ' + $$(x.p) : '') + '</small></div><span style="font-weight:600">' + $$(x.p * x.q) + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').reverse().join(''); }
$('f').onsubmit = (e) => { e.preventDefault(); const p = parseFloat($('p').value); if (isNaN(p)) return; s.items.push({ n: $('n').value.trim(), p, q: Math.max(1, parseInt($('q').value, 10) || 1) }); $('n').value = $('p').value = ''; $('q').value = 1; keep('carttotal', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.items.splice(x, 1); keep('carttotal', s); render(); } };
$('tax').oninput = () => { s.tax = +$('tax').value; keep('carttotal', s); render(); }; $('bud').oninput = () => { s.bud = +$('bud').value; keep('carttotal', s); render(); };
$('clr').onclick = () => { if (confirm('Clear the cart?')) { s.items = []; keep('carttotal', s); render(); } };
render();`,
    });

  A('itemsplit', 'Itemized Bill Split', 'receipt', '#6550e8', 'Who had what, tax and tip shared fairly.',
    'Add what each person ordered. Tax and tip are shared in proportion, so everyone pays for what they had.',
    'itemized bill split restaurant who owes what each person tax tip share fair dinner',
    {
      css: fieldCss + result,
      body: `<h1>Itemized Bill Split</h1><div class="mute">Add each person’s items.</div><form class="add" id="f"><input id="w" placeholder="Who" style="flex:0 0 110px"><input id="n" placeholder="Item"><input id="p" type="number" step="any" min="0" placeholder="$" style="flex:0 0 80px"><button class="primary">Add</button></form>
<div class="fl"><label>Tax ($)<input id="tax" type="number" step="any" min="0"></label><label>Tip (%)<input id="tip" type="number" step="any" min="0"></label></div><div class="card res" id="res"></div><div class="list" id="list"></div>`,
      js: money + `let s = load('itemsplit', { items: [{ w: 'Sam', n: 'Burger', p: 16 }, { w: 'Jo', n: 'Salad', p: 12 }, { w: 'Sam', n: 'Beer', p: 7 }, { w: 'Ana', n: 'Pasta', p: 19 }], tax: 4.5, tip: 20 });
$('tax').value = s.tax; $('tip').value = s.tip;
function render() { const sub = s.items.reduce((t, x) => t + x.p, 0), extra = (+s.tax || 0) + sub * (+s.tip || 0) / 100, who = {};
  s.items.forEach((x) => (who[x.w] = (who[x.w] || 0) + x.p));
  $('res').innerHTML = Object.keys(who).map((w) => '<div><span>' + esc(w) + '</span><b>' + $$(who[w] + (sub ? extra * who[w] / sub : 0)) + '</b></div>').join('') + '<div class="main"><span>Total</span><b>' + $$(sub + extra) + '</b></div>';
  $('list').innerHTML = s.items.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n || 'Item') + '</b><small>' + esc(x.w) + '</small></div><span>' + $$(x.p) + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join(''); }
$('f').onsubmit = (e) => { e.preventDefault(); const p = parseFloat($('p').value), w = $('w').value.trim(); if (isNaN(p) || !w) return; s.items.push({ w, n: $('n').value.trim(), p }); $('n').value = $('p').value = ''; keep('itemsplit', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.items.splice(x, 1); keep('itemsplit', s); render(); } };
$('tax').oninput = () => { s.tax = +$('tax').value; keep('itemsplit', s); render(); }; $('tip').oninput = () => { s.tip = +$('tip').value; keep('itemsplit', s); render(); };
render();`,
    });

  /* ---------------- Health numbers ---------------- */

  A('hrzones', 'Heart Rate Zones', 'heart-pulse', '#d93f4c', 'Zone 2 is 114 to 133 bpm.',
    'Your five heart rate training zones from your age, using the common 220 minus age estimate of maximum heart rate.',
    'heart rate zones training zone 2 cardio max heart rate age bpm exercise running',
    calc('hrzones', 'Heart Rate Zones', 'Estimates. A fitness test gives a truer maximum.',
      f('a', 'Your age', 40, undefined, true),
      R('z1', 'Zone 1, easy (50–60%)') + R('z2', 'Zone 2, steady (60–70%)') + R('z3', 'Zone 3, moderate (70–80%)') + R('z4', 'Zone 4, hard (80–90%)') + R('z5', 'Zone 5, max (90–100%)') + M('mx', 'Max heart rate'),
      `function go() { const m = 220 - v('a'); [[1, 0.5], [2, 0.6], [3, 0.7], [4, 0.8], [5, 0.9]].forEach(([z, p]) => put('z' + z, Math.round(m * p) + '–' + Math.round(m * (p + 0.1)) + ' bpm')); put('mx', m + ' bpm'); }`));

  A('caloriesburned', 'Calories Burned', 'flame', '#ea7a24', '30 minutes of cycling: about 290.',
    'Rough calories burned for common activities, from your weight and how long you did it. Uses standard MET values.',
    'calories burned calculator exercise activity walking running cycling swimming met weight',
    calc('caloriesburned', 'Calories Burned', 'A rough estimate.',
      f('act', 'Activity', '', o([['3.5', 'Walking'], ['9.8', 'Running (6 mph)'], ['7.5', 'Cycling'], ['6', 'Swimming'], ['5', 'Weight training'], ['3', 'Yoga'], ['4', 'Gardening'], ['3.3', 'Housework']]), true) + f('w', 'Weight (lb)', 160) + f('m', 'Minutes', 30),
      M('k', 'Calories'),
      `function go() { const kg = v('w') * 0.4536; put('k', Math.round((+$('act').value) * 3.5 * kg / 200 * v('m')) + ' cal'); }`));

  A('bodyfat', 'Body Fat Estimate', 'scale', '#0e7490', 'With just a tape measure.',
    'Estimate body fat percentage from a few tape-measure readings, using the US Navy method. Measure in inches.',
    'body fat percentage calculator navy method tape measure waist neck hip fitness',
    calc('bodyfat', 'Body Fat Estimate', 'US Navy method. Measure in inches.',
      f('sex', 'Body', '', o([['m', 'Male'], ['f', 'Female']])) + f('h', 'Height (in)', 70) + f('n', 'Neck (in)', 15) + f('wa', 'Waist at navel (in)', 34) + f('hip', 'Hips (female only)', 38, undefined, true),
      M('bf', 'Body fat'),
      `function go() { const L = Math.log10, h = v('h'), n = v('n'), w = v('wa'), hp = v('hip');
  const bf = $('sex').value === 'm' ? 86.010 * L(w - n) - 70.041 * L(h) + 36.76 : 163.205 * L(w + hp - n) - 97.684 * L(h) - 78.387;
  put('bf', isFinite(bf) && bf > 0 ? num(bf) + '%' : 'Check the numbers'); }`));

  A('naptimer', 'Power Nap', 'bed', '#4338ca', '20 minutes, then a gentle beep.',
    'A nap timer with the usual lengths: 10 or 20 minutes for a power nap, 90 for a full sleep cycle. Keep the screen on.',
    'nap timer power nap 20 minutes sleep cycle alarm rest',
    {
      css: `${big}${seg}.big b{font-size:72px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Power Nap</h1><div class="seg" id="seg"></div><div class="card big"><span class="mute" id="k">Pick a length</span><b id="t"></b></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start nap</button>`,
      js: timing + `const O = [10, 20, 30, 90];
let m = load('naptimer', 20), end = 0, timer = null;
function show() { const left = end ? Math.max(0, (end - Date.now()) / 1000) : m * 60; $('t').textContent = mmss(left);
  $('seg').innerHTML = O.map((o) => '<button data-o="' + o + '" class="' + (o === m ? 'on' : '') + '">' + o + ' min</button>').join('');
  $('k').textContent = end ? 'Wake up at ' + hm(end) : m === 90 ? 'One full sleep cycle' : 'Power nap'; }
$('seg').onclick = (e) => { const o = +e.target.dataset.o; if (!o || timer) return; m = o; keep('naptimer', m); show(); };
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; end = 0; $('go').textContent = 'Start nap'; return show(); }
  end = Date.now() + m * 60000; $('go').textContent = 'Stop';
  timer = setInterval(() => { if (Date.now() >= end) { clearInterval(timer); timer = null; end = 0; beep(); setTimeout(beep, 700); setTimeout(beep, 1400); $('go').textContent = 'Start nap'; $('k').textContent = 'Time to get up'; return; } show(); }, 500); show(); };
show();`,
    });

  /* ---------------- School and numbers ---------------- */

  A('grade', 'Test Grade', 'graduation-cap', '#2f6fe4', '43 out of 50 is an 86%, a B.',
    'Turn a test score into a percentage and letter grade. Teachers can also type how many were wrong.',
    'test grade calculator percentage score letter grade teacher quiz marks out of',
    calc('grade', 'Test Grade', '',
      f('got', 'Points scored', 43) + f('of', 'Out of', 50),
      R('wr', 'Missed') + R('l', 'Letter grade') + M('p', 'Percentage'),
      `function go() { const p = v('of') ? (v('got') / v('of')) * 100 : 0; put('p', num(p) + '%'); put('wr', num(v('of') - v('got'), 2) + ' points');
  put('l', p >= 97 ? 'A+' : p >= 93 ? 'A' : p >= 90 ? 'A−' : p >= 87 ? 'B+' : p >= 83 ? 'B' : p >= 80 ? 'B−' : p >= 77 ? 'C+' : p >= 73 ? 'C' : p >= 70 ? 'C−' : p >= 67 ? 'D+' : p >= 60 ? 'D' : 'F'); }`));

  A('gpa', 'GPA Calculator', 'graduation-cap', '#6550e8', 'Your grades, averaged by credits.',
    'Add each class with its letter grade and credits to work out your GPA on a 4.0 scale.',
    'gpa calculator grade point average college high school credits 4.0 scale semester',
    {
      css: `${big}${sel}.add select{flex:0 0 90px}`,
      body: `<h1>GPA Calculator</h1><div class="card big"><span class="mute" id="k"></span><b id="g"></b></div>
<form class="add" id="f"><input id="n" placeholder="Class"><select id="gr"></select><input id="c" type="number" step="any" min="0" value="3" style="flex:0 0 70px" aria-label="Credits"><button class="primary">Add</button></form><div class="list" id="list"></div>`,
      js: `const P = { 'A': 4, 'A−': 3.7, 'B+': 3.3, 'B': 3, 'B−': 2.7, 'C+': 2.3, 'C': 2, 'C−': 1.7, 'D+': 1.3, 'D': 1, 'F': 0 };
$('gr').innerHTML = Object.keys(P).map((g) => '<option>' + g + '</option>').join('');
let s = load('gpa', [{ n: 'English', g: 'A', c: 3 }, { n: 'Biology', g: 'B+', c: 4 }, { n: 'History', g: 'A−', c: 3 }]);
function render() { const cr = s.reduce((t, x) => t + x.c, 0), pts = s.reduce((t, x) => t + P[x.g] * x.c, 0);
  $('g').textContent = cr ? (pts / cr).toFixed(2) : '–'; $('k').textContent = s.length + ' classes · ' + cr + ' credits';
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n || 'Class') + '</b><small>' + x.c + ' credits</small></div><span style="font-weight:600">' + x.g + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join(''); }
$('f').onsubmit = (e) => { e.preventDefault(); const c = parseFloat($('c').value); if (!(c > 0)) return; s.push({ n: $('n').value.trim(), g: $('gr').value, c }); $('n').value = ''; keep('gpa', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('gpa', s); render(); } };
render();`,
    });

  A('fraction', 'Fraction Calculator', 'calculator', '#ea7a24', '3/4 + 2/3 = 1 5/12.',
    'Add, subtract, multiply or divide two fractions. The answer is simplified and shown as a mixed number and a decimal.',
    'fraction calculator add subtract multiply divide fractions simplify mixed number math homework',
    calc('fraction', 'Fraction Calculator', '',
      f('an', 'First: top', 3, 'type="number" step="1"') + f('ad', 'First: bottom', 4, 'type="number" step="1"') + f('op', 'Operation', '', o([['+', 'Add (+)'], ['-', 'Subtract (−)'], ['*', 'Multiply (×)'], ['/', 'Divide (÷)']]), true) + f('bn', 'Second: top', 2, 'type="number" step="1"') + f('bd', 'Second: bottom', 3, 'type="number" step="1"'),
      R('mx', 'Mixed number') + R('dc', 'Decimal') + M('r', 'Answer'),
      `const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
function go() { const a = Math.round(v('an')), b = Math.round(v('ad')), c = Math.round(v('bn')), d = Math.round(v('bd')), op = $('op').value; let n, m;
  if (!b || !d) { put('r', 'Bottom can’t be 0'); put('mx', '–'); put('dc', '–'); return; }
  if (op === '+') { n = a * d + c * b; m = b * d; } else if (op === '-') { n = a * d - c * b; m = b * d; } else if (op === '*') { n = a * c; m = b * d; } else { n = a * d; m = b * c; }
  if (!m) { put('r', 'Can’t divide by 0'); put('mx', '–'); put('dc', '–'); return; }
  if (m < 0) { n = -n; m = -m; } const g = gcd(n, m) || 1; n /= g; m /= g;
  put('r', m === 1 ? n + '' : n + '/' + m); const w = Math.trunc(n / m), r = Math.abs(n % m); put('mx', m === 1 || !w ? (m === 1 ? n + '' : n + '/' + m) : w + ' ' + r + '/' + m); put('dc', num(n / m, 4)); }`));

  A('average', 'Average Calculator', 'chart-bar', '#0e7490', 'Mean, median, highest and lowest.',
    'Type or paste a list of numbers to get the average, median, total, highest and lowest.',
    'average calculator mean median mode total numbers list statistics sum',
    {
      css: result + `textarea{width:100%;min-height:120px;font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);box-shadow:inset 0 -1px 0 var(--rule);margin-top:12px}`,
      body: `<h1>Average Calculator</h1><div class="mute">Separate numbers with spaces, commas or new lines.</div><textarea id="t"></textarea><div class="card res" id="res"></div>`,
      js: `$('t').value = load('average', '72, 85, 90, 64, 88');
const n2 = (n) => (Math.round(n * 100) / 100).toLocaleString();
function go() { keep('average', $('t').value); const a = ($('t').value.match(/-?\\d*\\.?\\d+/g) || []).map(Number).sort((x, y) => x - y);
  if (!a.length) { $('res').innerHTML = '<div><span>Type some numbers</span></div>'; return; }
  const sum = a.reduce((t, x) => t + x, 0), mid = a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2;
  $('res').innerHTML = [['How many', a.length], ['Total', n2(sum)], ['Median', n2(mid)], ['Lowest', n2(a[0])], ['Highest', n2(a[a.length - 1])]].map(([k, x]) => '<div><span>' + k + '</span><b>' + x + '</b></div>').join('') + '<div class="main"><span>Average</span><b>' + n2(sum / a.length) + '</b></div>'; }
$('t').oninput = go; go();`,
    });

  A('roman', 'Roman Numerals', 'hash', '#7c5a3a', 'MMXXVI is 2026.',
    'Convert numbers to Roman numerals and back. Type in either box.',
    'roman numerals converter convert numbers years movie dates super bowl',
    {
      css: fieldCss + big + `.big b{font-size:38px;word-break:break-all}`,
      body: `<h1>Roman Numerals</h1><div class="fl"><label>Number (1–3999)<input id="n" type="number" min="1" max="3999" value="2026"></label><label>Roman numeral<input id="r" autocapitalize="characters" value=""></label></div><div class="card big"><span class="mute" id="k"></span><b id="out"></b></div>`,
      js: `const T = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const toR = (n) => T.reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
const toN = (r) => { r = r.toUpperCase(); let n = 0, i = 0; for (const [v, k] of T) while (r.startsWith(k, i)) { n += v; i += k.length; } return i === r.length && r && toR(n) === r ? n : 0; };
$('n').oninput = () => { const n = parseInt($('n').value, 10); if (n >= 1 && n <= 3999) { $('r').value = toR(n); $('out').textContent = toR(n); $('k').textContent = n + ' is'; } else { $('out').textContent = '–'; $('k').textContent = 'Use 1 to 3999'; } };
$('r').oninput = () => { const n = toN($('r').value.trim()); if (n) { $('n').value = n; $('out').textContent = n; $('k').textContent = $('r').value.toUpperCase() + ' is'; } else { $('out').textContent = '–'; $('k').textContent = 'Not a valid numeral'; } };
$('n').oninput();`,
    });

  A('checkwriter', 'Check Writer', 'pencil', '#3f7d3a', '$1,250.50 in words, for a check.',
    'Type an amount and get it written out in words the way it goes on a check.',
    'check writer amount in words write a check cheque dollars spell out number to words',
    {
      css: fieldCss + `.out{padding:18px;margin-top:16px;font:500 22px/1.4 var(--serif)}`,
      body: `<h1>Check Writer</h1><div class="mute">How to write the amount line.</div><div class="fl"><label class="w">Amount ($)<input id="a" type="number" step="0.01" min="0" value="1250.50"></label></div><div class="card out" id="out"></div>`,
      js: `const O = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const h = (n) => { let s = ''; if (n >= 100) { s = O[Math.floor(n / 100)] + ' hundred'; n %= 100; if (n) s += ' '; } if (n >= 20) { s += TN[Math.floor(n / 10)] + (n % 10 ? '-' + O[n % 10] : ''); } else s += O[n]; return s; };
const words = (n) => { if (!n) return 'zero'; const parts = [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand'], [1, '']]; let s = []; for (const [v, w] of parts) { const k = Math.floor(n / v); if (k) { s.push(h(k) + (w ? ' ' + w : '')); n -= k * v; } } return s.join(' '); };
function go() { const a = Math.round((parseFloat($('a').value) || 0) * 100), d = Math.floor(a / 100), c = a % 100; keep('checkwriter', $('a').value);
  const w = words(d); $('out').textContent = w.charAt(0).toUpperCase() + w.slice(1) + ' and ' + String(c).padStart(2, '0') + '/100 dollars'; }
$('a').value = load('checkwriter', '1250.50'); $('a').oninput = go; go();`,
    });

  A('wordcount', 'Word Counter', 'file-text', '#4338ca', 'Words, characters, reading time.',
    'Paste or type text to count words, characters, sentences and paragraphs, with a reading time.',
    'word counter count words characters essay reading time letters writing',
    {
      css: result + `textarea{width:100%;min-height:200px;font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);box-shadow:inset 0 -1px 0 var(--rule);margin-top:12px}`,
      body: `<h1>Word Counter</h1><textarea id="t" placeholder="Type or paste text here"></textarea><div class="card res" id="res"></div>`,
      js: `$('t').value = load('wordcount', '');
function go() { const t = $('t').value; keep('wordcount', t); const w = (t.match(/\\S+/g) || []).length;
  const rows = [['Characters', t.length], ['Without spaces', t.replace(/\\s/g, '').length], ['Sentences', (t.match(/[^.!?]+[.!?]+/g) || []).length], ['Paragraphs', t.split(/\\n\\s*\\n/).filter((p) => p.trim()).length], ['Reading time', Math.max(w ? 1 : 0, Math.round(w / 230)) + ' min']];
  $('res').innerHTML = rows.map(([k, x]) => '<div><span>' + k + '</span><b>' + x.toLocaleString() + '</b></div>').join('') + '<div class="main"><span>Words</span><b>' + w.toLocaleString() + '</b></div>'; }
$('t').oninput = go; go();`,
    });

  /* ---------------- Dates and time ---------------- */

  A('timecalc', 'Time Adder', 'timer', '#ea7a24', 'Add up 1:45 + 2:30 + 0:50.',
    'Add up hours and minutes, for timesheets, video lengths or practice time. Type times like 1:45 or 90m.',
    'time adder add hours minutes calculator timesheet durations total sum',
    {
      css: `${big}.big b{font-size:54px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Time Adder</h1><div class="card big"><span class="mute" id="k"></span><b id="tot"></b><span class="mute" id="dec"></span></div>
<form class="add" id="f"><input id="t" placeholder="e.g. 1:45, 90m or 2h"><input id="n" placeholder="Note (optional)"><button class="primary">Add</button></form><div class="list" id="list"></div><button id="clr" style="width:100%;margin-top:12px">Clear all</button>`,
      js: `let s = load('timecalc', [{ m: 105, n: 'Monday' }, { m: 150, n: 'Tuesday' }]);
const hmm = (m) => Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0');
const parse = (t) => { t = t.trim().toLowerCase(); let m; if ((m = t.match(/^(\\d+):(\\d{1,2})$/))) return +m[1] * 60 + +m[2]; if ((m = t.match(/^(\\d*\\.?\\d+)\\s*h$/))) return Math.round(+m[1] * 60); if ((m = t.match(/^(\\d+)\\s*m?$/))) return +m[1]; return null; };
function render() { const t = s.reduce((a, x) => a + x.m, 0); $('tot').textContent = hmm(t); $('dec').textContent = (Math.round((t / 60) * 100) / 100) + ' hours'; $('k').textContent = s.length + ' times';
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + hmm(x.m) + '</b>' + (x.n ? '<small>' + esc(x.n) + '</small>' : '') + '</div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join(''); }
$('f').onsubmit = (e) => { e.preventDefault(); const m = parse($('t').value); if (m == null) { $('t').value = ''; $('t').placeholder = 'Try 1:45 or 90m'; return; } s.push({ m, n: $('n').value.trim() }); $('t').value = $('n').value = ''; keep('timecalc', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('timecalc', s); render(); } };
$('clr').onclick = () => { if (confirm('Clear all times?')) { s = []; keep('timecalc', s); render(); } };
render();`,
    });

  A('workdays', 'Business Days', 'calendar-check', '#2f6fe4', '12 working days until the deadline.',
    'Count the working days (Monday to Friday) between two dates, minus any holidays you’re off.',
    'business days working days calculator weekdays between dates deadline holidays',
    calc('workdays', 'Business Days', 'Counts both dates, Monday to Friday.',
      f('a', 'From', '', 'type="date"') + f('b', 'To', '', 'type="date"') + f('h', 'Holidays off in between', 0, undefined, true),
      R('cal', 'Calendar days') + R('we', 'Weekend days') + M('wd', 'Working days'),
      `if (!$('a').value) $('a').value = dayKey(); if (!$('b').value) $('b').value = dayKey(new Date(Date.now() + 20 * 864e5));
function go() { let a = toDate($('a').value), b = toDate($('b').value); if (isNaN(a) || isNaN(b)) return; if (a > b) [a, b] = [b, a];
  let wd = 0, n = 0; for (const d = new Date(a); d <= b && n < 40000; d.setDate(d.getDate() + 1), n++) if (d.getDay() % 6) wd++;
  put('cal', n + ''); put('we', (n - wd) + ''); put('wd', Math.max(0, wd - v('h')) + ''); }`));

  A('moonphase', 'Moon Phase', 'moon', '#23201b', 'Tonight: waxing gibbous, 82% lit.',
    'Tonight’s moon phase and how much of it is lit, plus the dates of the next full moon and new moon.',
    'moon phase tonight full moon new moon lunar calendar crescent gibbous astronomy',
    {
      css: `.mn{text-align:center;padding:24px 16px;margin-top:16px}.mn svg{width:170px;height:170px}.mn b{display:block;font:600 28px var(--serif);margin-top:10px}${result}`,
      body: `<h1>Moon Phase</h1><div class="card mn"><svg viewBox="0 0 100 100" id="m"></svg><b id="ph"></b><span class="mute" id="il"></span></div><div class="card res" id="res"></div>`,
      js: `const SYN = 29.530588853, REF = Date.UTC(2000, 0, 6, 18, 14);
const age = (t) => ((((t - REF) / 864e5) % SYN) + SYN) % SYN;
const N = ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
const nice = (t) => new Date(t).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
const now = Date.now(), a = age(now), p = a / SYN, lit = (1 - Math.cos(2 * Math.PI * p)) / 2;
const rx = 45 * Math.abs(Math.cos(2 * Math.PI * p));
const path = p < 0.5 ? 'M50,5 A45,45 0 0,1 50,95 A' + rx + ',45 0 0,' + (p < 0.25 ? 0 : 1) + ' 50,5' : 'M50,5 A45,45 0 0,0 50,95 A' + rx + ',45 0 0,' + (p < 0.75 ? 0 : 1) + ' 50,5';
$('m').innerHTML = '<circle cx="50" cy="50" r="45" fill="#3a352d"/><path d="' + path + '" fill="#f3ead2"/>';
$('ph').textContent = N[Math.round(p * 8) % 8]; $('il').textContent = Math.round(lit * 100) + '% lit · day ' + Math.floor(a) + ' of the cycle';
const toFull = ((SYN / 2 - a) + SYN) % SYN, toNew = SYN - a;
$('res').innerHTML = '<div><span>Next full moon</span><b>' + nice(now + toFull * 864e5) + '</b></div><div><span>Next new moon</span><b>' + nice(now + toNew * 864e5) + '</b></div>';`,
    });

  A('bigclock', 'Big Clock', 'clock', '#23201b', 'The time, huge, across the room.',
    'A big, readable clock with the date. Turn your phone sideways on the nightstand or desk.',
    'big clock large time display desk nightstand bedside clock date',
    {
      css: `body{min-height:100vh}.bc{text-align:center;margin-top:12vh}.bc b{display:block;font:600 clamp(72px,26vw,220px)/1 var(--serif);font-variant-numeric:tabular-nums;letter-spacing:-2px}.bc span{font-size:clamp(18px,5vw,34px);color:var(--mute)}.sw{display:flex;justify-content:center;gap:8px;margin-top:30px}.sw button.on{background:var(--accent);color:#fff}`,
      body: `<div class="bc"><b id="t"></b><span id="d"></span></div><div class="sw"><button id="h12">12-hour</button><button id="h24">24-hour</button><button id="sec">Seconds</button></div>`,
      js: `let s = load('bigclock', { h24: false, sec: false });
function tick() { const n = new Date(); let h = n.getHours(); const m = String(n.getMinutes()).padStart(2, '0'), sc = String(n.getSeconds()).padStart(2, '0');
  if (!s.h24) h = h % 12 || 12; $('t').textContent = (s.h24 ? String(h).padStart(2, '0') : h) + ':' + m + (s.sec ? ':' + sc : '');
  $('d').textContent = n.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }); $('h12').className = s.h24 ? '' : 'on'; $('h24').className = s.h24 ? 'on' : ''; $('sec').className = s.sec ? 'on' : ''; }
$('h12').onclick = () => { s.h24 = false; keep('bigclock', s); tick(); }; $('h24').onclick = () => { s.h24 = true; keep('bigclock', s); tick(); }; $('sec').onclick = () => { s.sec = !s.sec; keep('bigclock', s); tick(); };
tick(); setInterval(tick, 1000);`,
    });

  /* ---------------- Gadgets ---------------- */

  A('password', 'Password Maker', 'lock', '#4338ca', 'A strong password in one tap.',
    'Makes strong random passwords on your phone, or easy-to-type passphrases from words. Nothing leaves the device.',
    'password generator strong random secure passphrase security make password',
    {
      css: `${seg}.pw{padding:20px 16px;margin-top:16px;font:600 22px/1.4 ui-monospace,Menlo,monospace;word-break:break-all;text-align:center}label.r{display:flex;align-items:center;gap:10px;margin-top:14px}label.r input[type=range]{flex:1}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}`,
      body: `<h1>Password Maker</h1><div class="seg" id="mode"><button data-m="c">Characters</button><button data-m="w">Words</button></div><div class="card pw" id="out"></div>
<label class="r"><span id="ll"></span><input id="len" type="range" min="4" max="32"></label><label class="r"><input type="checkbox" id="sym"> Include symbols</label>
<div class="two"><button id="copy">Copy</button><button class="primary" id="go">New password</button></div>`,
      js: `const W = 'apple river candle tiger orbit maple pencil cloud harbor violet lemon rocket meadow pepper silver garden falcon puzzle copper winter sunny basket marble ocean velvet cactus ladder planet button thunder'.split(' ');
let s = load('password', { m: 'c', len: 16, sym: true });
const rnd = (n) => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
function make() { if (s.m === 'w') return Array.from({ length: Math.max(3, Math.min(8, Math.round(s.len / 4))) }, () => W[rnd(W.length)]).join('-') + '-' + rnd(100);
  const cs = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789' + (s.sym ? '!@#$%&*?-_' : ''); return Array.from({ length: s.len }, () => cs[rnd(cs.length)]).join(''); }
function ui() { $('len').value = s.len; $('sym').checked = s.sym; $('ll').textContent = s.m === 'w' ? Math.max(3, Math.min(8, Math.round(s.len / 4))) + ' words' : s.len + ' characters'; [...$('mode').children].forEach((b) => (b.className = b.dataset.m === s.m ? 'on' : '')); }
const go = () => { ui(); $('out').textContent = make(); };
$('mode').onclick = (e) => { const m = e.target.dataset.m; if (m) { s.m = m; keep('password', s); go(); } };
$('len').oninput = () => { s.len = +$('len').value; keep('password', s); go(); }; $('sym').onchange = () => { s.sym = $('sym').checked; keep('password', s); go(); };
$('go').onclick = go;
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('out').textContent); $('copy').textContent = 'Copied'; } catch { $('copy').textContent = 'Press and hold to copy'; } setTimeout(() => ($('copy').textContent = 'Copy'), 1500); };
go();`,
    });

  A('wheel', 'Decision Wheel', 'target', '#d93f4c', 'Spin it to decide.',
    'Put your options on a wheel and spin it. Good for choosing a restaurant, a chore or who goes first.',
    'decision wheel spin the wheel random picker choose options wheel of names',
    {
      css: `.wh{position:relative;width:min(300px,80vw);margin:18px auto 0}.wh svg{width:100%;display:block;transition:transform 3.5s cubic-bezier(.17,.67,.2,1)}.wh .pin{position:absolute;top:-6px;left:50%;margin-left:-10px;width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-top:20px solid var(--fg)}#out{text-align:center;font:600 26px var(--serif);margin-top:14px;min-height:34px}.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.chips span{padding:5px 4px 5px 10px;border-radius:6px;background:var(--card);box-shadow:inset 0 0 0 1px var(--rule)}`,
      body: `<h1>Decision Wheel</h1><div class="wh"><div class="pin"></div><svg id="w" viewBox="-100 -100 200 200"></svg></div><div id="out"></div><button class="primary" id="spin" style="width:100%;margin-top:8px">Spin</button>
<div class="chips" id="list"></div><form class="add" id="f"><input id="n" placeholder="Add an option"><button>Add</button></form>`,
      js: `let s = load('wheel', ['Pizza', 'Tacos', 'Sushi', 'Burgers', 'Thai', 'Pasta']);
let rot = 0, busy = false;
function draw() { const n = s.length || 1, a = (2 * Math.PI) / n;
  $('w').innerHTML = s.map((t, i) => { const a0 = i * a - Math.PI / 2, a1 = a0 + a, x0 = 98 * Math.cos(a0), y0 = 98 * Math.sin(a0), x1 = 98 * Math.cos(a1), y1 = 98 * Math.sin(a1), m = a0 + a / 2, deg = (m * 180) / Math.PI;
    return '<path d="M0,0 L' + x0 + ',' + y0 + ' A98,98 0 ' + (a > Math.PI ? 1 : 0) + ',1 ' + x1 + ',' + y1 + ' Z" fill="' + (i % 2 ? 'var(--accent)' : '#fbf8f1') + '" stroke="var(--rule)"/><text transform="rotate(' + deg + ') translate(58,0)" text-anchor="middle" dominant-baseline="middle" font-size="' + (n > 8 ? 9 : 12) + '" font-weight="600" fill="' + (i % 2 ? '#fff' : '#23201b') + '">' + esc(t.slice(0, 14)) + '</text>'; }).join('') + '<circle r="10" fill="var(--fg)"/>';
  $('list').innerHTML = s.map((x, i) => '<span>' + esc(x) + ' <button class="x" data-x="' + i + '" aria-label="Remove">✕</button></span>').join(''); }
$('spin').onclick = () => { if (busy || s.length < 2) return; busy = true; $('out').textContent = ''; rot += 1440 + Math.random() * 360; $('w').style.transform = 'rotate(' + rot + 'deg)';
  setTimeout(() => { const n = s.length, deg = ((360 - (rot % 360)) % 360), i = Math.floor(deg / (360 / n)) % n; $('out').textContent = s[i]; busy = false; }, 3600); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x && !busy) { s.splice(x, 1); keep('wheel', s); draw(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n || busy) return; s.push(n); $('n').value = ''; keep('wheel', s); draw(); };
draw();`,
    });

  A('metronome', 'Metronome', 'music', '#6550e8', 'Steady beats for practice.',
    'A simple metronome for music practice. Set the tempo with the slider or tap it in, and choose the beats in a bar.',
    'metronome tempo bpm music practice beat piano guitar drums tap tempo',
    {
      css: `${big}${seg}.big b{font-size:72px;font-variant-numeric:tabular-nums}.dots{display:flex;justify-content:center;gap:10px;margin-top:12px}.dots i{width:16px;height:16px;border-radius:50%;background:rgba(35,32,27,.12)}.dots i.on{background:var(--accent)}input[type=range]{width:100%;margin-top:16px}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}`,
      body: `<h1>Metronome</h1><div class="card big"><span class="mute">beats per minute</span><b id="bpm"></b><div class="dots" id="dots"></div></div><input type="range" id="r" min="40" max="220"><div class="seg" id="seg"></div>
<div class="two"><button id="tap">Tap tempo</button><button class="primary" id="go">Start</button></div>`,
      js: `let s = load('metronome', { bpm: 100, beats: 4 }), timer = null, n = 0, ctx = null, taps = [];
function click(acc) { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = acc ? 1500 : 1000; g.gain.setValueAtTime(0.3, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05); o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.06); } catch {} }
function ui() { $('bpm').textContent = s.bpm; $('r').value = s.bpm; $('seg').innerHTML = [2, 3, 4, 6].map((b) => '<button data-b="' + b + '" class="' + (b === s.beats ? 'on' : '') + '">' + b + '/4</button>').join('');
  $('dots').innerHTML = Array.from({ length: s.beats }, (_, i) => '<i class="' + (timer && (n - 1 + s.beats) % s.beats === i ? 'on' : '') + '"></i>').join(''); }
function beat() { click(n % s.beats === 0); n = (n + 1) % s.beats; ui(); }
function start() { clearInterval(timer); n = 0; timer = setInterval(beat, 60000 / s.bpm); beat(); $('go').textContent = 'Stop'; }
function stop() { clearInterval(timer); timer = null; $('go').textContent = 'Start'; ui(); }
const set = (b) => { s.bpm = Math.max(40, Math.min(220, Math.round(b))); keep('metronome', s); if (timer) start(); ui(); };
$('r').oninput = () => set(+$('r').value);
$('seg').onclick = (e) => { const b = +e.target.dataset.b; if (b) { s.beats = b; keep('metronome', s); if (timer) start(); ui(); } };
$('go').onclick = () => (timer ? stop() : start());
$('tap').onclick = () => { const t = Date.now(); taps = taps.filter((x) => t - x < 2500).concat(t); if (taps.length > 1) set(60000 / ((taps[taps.length - 1] - taps[0]) / (taps.length - 1))); };
ui();`,
    });

  A('whitenoise', 'White Noise', 'waves', '#0e7490', 'Shh. Soft noise for sleep or focus.',
    'Soft background noise for sleeping, a fussy baby or focusing: white, pink or deep brown noise, with an optional sleep timer.',
    'white noise brown noise pink noise sleep sounds baby focus background sound machine',
    {
      css: `${seg}${big}.big b{font-size:30px}input[type=range]{width:100%;margin-top:12px}`,
      body: `<h1>White Noise</h1><div class="seg" id="kind"></div><div class="card big"><span class="mute" id="k">Off</span><b id="name"></b></div><label class="mute" style="display:block;margin-top:12px">Volume<input type="range" id="vol" min="0" max="100"></label>
<div class="seg" id="tm"></div><button class="primary" id="go" style="width:100%;margin-top:14px">Play</button>`,
      js: `const K = { white: 'White', pink: 'Pink', brown: 'Brown' }, TM = [0, 15, 30, 60];
let s = load('whitenoise', { kind: 'brown', vol: 50, tm: 30 }), ctx = null, src = null, gain = null, end = 0, tick = null;
function buf(kind) { const n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let last = 0, b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1;
    if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    else if (kind === 'pink') { b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.11; }
    else d[i] = w * 0.5; } return b; }
function play() { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); stopSrc(); gain = ctx.createGain(); gain.gain.value = s.vol / 100; src = ctx.createBufferSource(); src.buffer = buf(s.kind); src.loop = true; src.connect(gain); gain.connect(ctx.destination); src.start(); } catch {}
  end = s.tm ? Date.now() + s.tm * 60000 : 0; clearInterval(tick); tick = setInterval(ui, 1000); ui(); }
function stopSrc() { try { if (src) src.stop(); } catch {} src = null; }
function stop() { stopSrc(); clearInterval(tick); end = 0; ui(); }
function ui() { if (src && end && Date.now() >= end) return stop(); $('name').textContent = K[s.kind] + ' noise'; $('vol').value = s.vol;
  $('k').textContent = src ? (end ? 'Stops in ' + Math.ceil((end - Date.now()) / 60000) + ' min' : 'Playing') : 'Off'; $('go').textContent = src ? 'Stop' : 'Play';
  $('kind').innerHTML = Object.keys(K).map((k) => '<button data-k="' + k + '" class="' + (k === s.kind ? 'on' : '') + '">' + K[k] + '</button>').join('');
  $('tm').innerHTML = TM.map((t) => '<button data-t="' + t + '" class="' + (t === s.tm ? 'on' : '') + '">' + (t ? t + ' min' : 'No timer') + '</button>').join(''); }
$('kind').onclick = (e) => { const k = e.target.dataset.k; if (k) { s.kind = k; keep('whitenoise', s); if (src) play(); else ui(); } };
$('tm').onclick = (e) => { const t = e.target.dataset.t; if (t != null) { s.tm = +t; keep('whitenoise', s); if (src) end = s.tm ? Date.now() + s.tm * 60000 : 0; ui(); } };
$('vol').oninput = () => { s.vol = +$('vol').value; keep('whitenoise', s); if (gain) gain.gain.value = s.vol / 100; };
$('go').onclick = () => (src ? stop() : play());
ui();`,
    });

  A('screenlight', 'Screen Light', 'lightbulb', '#ca8a04', 'Your screen as a soft lamp.',
    'Turns the whole screen into a soft light: bright white for finding things, warm for reading, or red that’s easy on your eyes at night. Turn the brightness up.',
    'screen light flashlight lamp night light red light reading light torch bright',
    {
      css: `#lamp{position:fixed;inset:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:40px;transition:background .3s}#lamp .sw{display:flex;gap:8px}#lamp .sw button{min-width:64px;opacity:.85}`,
      body: `<div id="lamp"><div class="sw" id="sw"></div></div>`,
      js: `const C = { White: '#ffffff', Warm: '#ffd9a0', Soft: '#fff3e0', Red: '#b3120f' };
let s = load('screenlight', 'Warm');
function ui() { $('lamp').style.background = C[s]; $('sw').innerHTML = Object.keys(C).map((k) => '<button data-k="' + k + '"' + (k === s ? ' class="primary"' : '') + '>' + k + '</button>').join(''); }
$('sw').onclick = (e) => { const k = e.target.dataset.k; if (k) { s = k; keep('screenlight', s); ui(); } };
ui();`,
    });

  A('bigsign', 'Big Text Sign', 'newspaper', '#2f6fe4', 'Hold up a sign at arrivals.',
    'Type a word or name and show it in huge letters across the screen: for airport pickups, a noisy room or across the street.',
    'big text sign large letters display airport pickup name sign message screen',
    {
      css: `.sign{min-height:52vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:16px;margin-top:14px;font:700 20px/1.05 var(--serif);word-break:normal;overflow-wrap:normal;overflow:hidden;cursor:pointer}.sign.full{position:fixed;inset:0;margin:0;z-index:5;border-radius:0}.sw{display:flex;gap:8px;margin-top:10px}.sw button.on{background:var(--accent);color:#fff}`,
      body: `<h1>Big Text Sign</h1><input id="t" placeholder="Type your sign"><div class="sw" id="sw"></div><div class="card sign" id="sign"></div><div class="mute" style="font-size:14px;margin-top:8px">Tap the sign to fill the screen. Turn your phone sideways for longer words.</div>`,
      js: `let s = load('bigsign', { t: 'WELCOME HOME', c: 0 });
const CS = [['#fbf8f1', '#23201b'], ['#23201b', '#fbf8f1'], ['#ca8a04', '#fff'], ['#b8441f', '#fff']];
function fit() { const e = $('sign'), t = s.t || ' '; e.textContent = t; e.style.background = CS[s.c][0]; e.style.color = CS[s.c][1];
  let size = 300; e.style.fontSize = size + 'px'; while (size > 18 && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1)) { size -= 6; e.style.fontSize = size + 'px'; }
  $('sw').innerHTML = CS.map((c, i) => '<button data-c="' + i + '" class="' + (i === s.c ? 'on' : '') + '">' + ['Paper', 'Ink', 'Gold', 'Red'][i] + '</button>').join(''); }
$('t').value = s.t; $('t').oninput = () => { s.t = $('t').value; keep('bigsign', s); fit(); };
$('sw').onclick = (e) => { const c = e.target.dataset.c; if (c != null) { s.c = +c; keep('bigsign', s); fit(); } };
$('sign').onclick = () => { $('sign').classList.toggle('full'); fit(); };
addEventListener('resize', fit); fit();`,
    });

  /* ---------------- Look-ups ---------------- */

  A('sizeconv', 'Clothing Sizes', 'shirt', '#c2417a', 'US 8 is a UK 10 is an EU 38.',
    'Convert clothing and shoe sizes between the US, UK and Europe. Sizes vary by brand, so use it as a guide.',
    'clothing sizes converter shoe size us uk eu europe women men conversion chart',
    {
      css: `.sec{padding:12px 14px;margin-top:14px;overflow-x:auto}.sec h2{font:600 19px var(--serif);margin:0 0 6px}table{width:100%;border-collapse:collapse;font-size:15px}th,td{padding:7px 6px;text-align:center;border-top:1px solid var(--rule)}th{color:var(--mute);font-weight:600}`,
      body: `<h1>Clothing Sizes</h1><div class="mute">A guide. Brands vary.</div><div id="list"></div>`,
      js: `const T = [['Women’s clothing', ['US', 'UK', 'EU'], [['2', '6', '34'], ['4', '8', '36'], ['6', '10', '38'], ['8', '12', '40'], ['10', '14', '42'], ['12', '16', '44'], ['14', '18', '46']]],
  ['Women’s shoes', ['US', 'UK', 'EU'], [['5', '3', '35.5'], ['6', '4', '36.5'], ['7', '5', '37.5'], ['8', '6', '38.5'], ['9', '7', '40'], ['10', '8', '41']]],
  ['Men’s shoes', ['US', 'UK', 'EU'], [['7', '6', '40'], ['8', '7', '41'], ['9', '8', '42'], ['10', '9', '43'], ['11', '10', '44.5'], ['12', '11', '46']]],
  ['Men’s shirts (neck)', ['US/UK', 'EU', 'Size'], [['14', '36', 'S'], ['15', '38', 'M'], ['16', '41', 'L'], ['17', '43', 'XL'], ['18', '46', 'XXL']]]];
$('list').innerHTML = T.map(([n, h, rows]) => '<div class="card sec"><h2>' + n + '</h2><table><tr>' + h.map((x) => '<th>' + x + '</th>').join('') + '</tr>' + rows.map((r) => '<tr>' + r.map((x) => '<td>' + x + '</td>').join('') + '</tr>').join('') + '</table></div>').join('');`,
    });

  A('dogage', 'Dog Age', 'dog', '#7c5a3a', 'A 6-year-old lab is about 45.',
    'Roughly how old your dog is in human years, allowing for size, since big dogs age faster.',
    'dog age calculator human years dog years puppy size breed pet',
    calc('dogage', 'Dog Age', 'A rough guide based on vet charts.',
      f('y', 'Dog’s age (years)', 6) + f('sz', 'Size', '', o([['5', 'Medium (21–50 lb)'], ['4', 'Small (20 lb or less)'], ['6', 'Large (over 50 lb)']])),
      M('h', 'In human years'),
      `function go() { const y = v('y'), k = +$('sz').value; const h = y <= 1 ? y * 15 : y <= 2 ? 15 + (y - 1) * 9 : 24 + (y - 2) * k; put('h', 'About ' + Math.round(h)); }`));

  return list;
}
