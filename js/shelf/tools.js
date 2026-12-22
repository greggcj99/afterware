// The shelf: handy tools. Each section returns its apps, as { key, cat, name, …, code }.
// Copy inside app code uses ’ so the template strings stay simple.
import { big, fieldCss, money, ref, result, seg, sel, timing } from '../engines.js';
import { D, DATE, M, R, TXT, calc, f, o, shelfOf, H } from '../kit.js';
import { Z, kit } from '../kit2.js';

export const sections = [];
// Adds a section, with the Afterware version it arrived in.
const add = (since, apps) => sections.push({ since, apps });

/* ---------- More everyday apps ---------- */

add(42, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });
  const calc = (title, sub, fields, out, js, extraCss = '') => ({
    css: fieldCss + result + sel + extraCss,
    body: `<h1>${title}</h1>${sub ? `<div class="mute">${sub}</div>` : ''}<div class="fl">${fields}</div><div class="card res" id="res">${out}</div>`,
    js,
  });

  /* ---------------- Handy tools ---------------- */

  A('stopwatch', 'tools', 'Stopwatch', 'timer', '#3f3f46', 'Start, lap, stop.',
    'A simple stopwatch with laps. It keeps running even if you leave the app and come back.',
    'stopwatch timer lap laps time race running stop watch',
    {
      css: `${big}.big b{font-size:60px;font-variant-numeric:tabular-nums}.r{display:flex;gap:10px;margin-top:14px}.r button{flex:1}.lap{display:flex;justify-content:space-between;padding:12px 16px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Stopwatch</h1><div class="card big"><b id="t">0:00.0</b></div><div class="r"><button class="primary" id="go">Start</button><button id="lap">Lap</button><button id="reset">Reset</button></div><div class="list" id="list"></div>`,
      js: `let s = load('stopwatch', { start: null, acc: 0, laps: [] }), raf = 0;
const el = () => s.acc + (s.start ? Date.now() - s.start : 0);
const fmt = (ms) => { const t = Math.floor(ms / 100), m = Math.floor(t / 600), sec = Math.floor((t % 600) / 10); return m + ':' + String(sec).padStart(2, '0') + '.' + (t % 10); };
function show() { $('t').textContent = fmt(el()); $('go').textContent = s.start ? 'Stop' : el() ? 'Resume' : 'Start';
  $('list').innerHTML = s.laps.map((l, i) => '<div class="card lap"><span class="mute">Lap ' + (s.laps.length - i) + '</span><span>' + fmt(l - (s.laps[i + 1] || 0)) + '</span><span class="mute">' + fmt(l) + '</span></div>').join(''); }
function loop() { $('t').textContent = fmt(el()); raf = requestAnimationFrame(loop); }
$('go').onclick = () => { if (s.start) { s.acc = el(); s.start = null; cancelAnimationFrame(raf); } else { s.start = Date.now(); loop(); } keep('stopwatch', s); show(); };
$('lap').onclick = () => { if (s.start) { s.laps.unshift(el()); keep('stopwatch', s); show(); } };
$('reset').onclick = () => { s = { start: null, acc: 0, laps: [] }; cancelAnimationFrame(raf); keep('stopwatch', s); show(); };
show(); if (s.start) loop();`,
    });

  A('tally', 'tools', 'Tally Counter', 'hash', '#0f8a7e', 'Count anything with a tap.',
    'Big tap-to-count buttons for anything: laps, people through the door, rows knitted. Keep several counters at once.',
    'tally counter count clicker counting tap people laps rows knitting score',
    {
      css: `.c{padding:16px}.c .h{display:flex;justify-content:space-between;align-items:center}.c b.n{font:600 44px var(--serif);font-variant-numeric:tabular-nums}.c .r{display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:10px}.c .r button.primary{font-size:24px}.add input{min-width:0}`,
      body: `<h1>Tally Counter</h1><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="New counter"><button class="primary">Add</button></form>`,
      js: `let s = load('tally', [{ n: 'Laps', v: 7 }, { n: 'Rows knitted', v: 42 }]);
function render() { $('list').innerHTML = s.map((c, i) => '<div class="card c"><div class="h"><span><b>' + esc(c.n) + '</b><br><button class="x" data-z="' + i + '" style="padding:4px 0;min-height:30px">Reset</button> <button class="x" data-x="' + i + '" style="padding:4px 0;min-height:30px">Remove</button></span><b class="n">' + c.v + '</b></div><div class="r"><button data-m="' + i + '">–1</button><button class="primary" data-p="' + i + '">+1</button></div></div>').join('') || '<p class="empty">Add a counter.</p>'; }
$('list').onclick = (e) => { const d = e.target.dataset; if (d.p && s[d.p]) s[d.p].v++; if (d.m && s[d.m]) s[d.m].v = Math.max(0, s[d.m].v - 1); if (d.z && s[d.z] && confirm('Reset ' + s[d.z].n + ' to zero?')) s[d.z].v = 0; if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('tally', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, v: 0 }); $('n').value = ''; keep('tally', s); render(); };
render();`,
    });

  A('randomnum', 'tools', 'Random Number', 'sparkles', '#6550e8', 'Pick a number from 1 to 100.',
    'Pick a random number between any two numbers. Handy for raffles, games and settling who goes first.',
    'random number generator pick raffle lottery draw range',
    calc('Random Number', '', `<label>From<input id="a" type="number"></label><label>To<input id="b" type="number"></label>`, `<div class="main" style="justify-content:center;font-size:64px;border:0;margin:0" id="r">?</div><button class="primary" id="go" style="width:100%;margin-top:10px">Pick a number</button><div class="mute" style="justify-content:center;font-size:14px" id="hist"></div>`,
      `let s = load('randomnum', { a: 1, b: 100, h: [] });
$('a').value = s.a; $('b').value = s.b; $('hist').textContent = s.h.length ? 'Before: ' + s.h.join(', ') : '';
$('go').onclick = () => { s.a = Math.round(+$('a').value); s.b = Math.round(+$('b').value); const lo = Math.min(s.a, s.b), hi = Math.max(s.a, s.b), r = lo + Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) * (hi - lo + 1)); $('r').textContent = r; s.h = [r].concat(s.h).slice(0, 10); $('hist').textContent = 'Before: ' + s.h.slice(1).join(', '); keep('randomnum', s); };`));

  A('percent', 'tools', 'Percent Calculator', 'calculator', '#4338ca', 'What’s 15% of 80? 80 is what % of 200?',
    'The three percentage questions everyone asks: what’s X% of a number, what percent one number is of another, and the percent change between two numbers.',
    'percent percentage calculator increase decrease change math of what',
    {
      css: `.q{padding:14px 16px;margin-top:14px}.q .r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.q input{width:90px;padding:10px}.q b{font:600 24px var(--serif);display:block;margin-top:8px;color:var(--accent)}`,
      body: `<h1>Percent Calculator</h1>
<div class="card q"><div class="r">What is <input id="a1" type="number" step="any" value="15">% of <input id="a2" type="number" step="any" value="80">?</div><b id="r1"></b></div>
<div class="card q"><div class="r"><input id="b1" type="number" step="any" value="80"> is what % of <input id="b2" type="number" step="any" value="200">?</div><b id="r2"></b></div>
<div class="card q"><div class="r">From <input id="c1" type="number" step="any" value="50"> to <input id="c2" type="number" step="any" value="65"></div><b id="r3"></b></div>`,
      js: `const v = (id) => parseFloat($(id).value), f = (n) => (isFinite(n) ? Math.round(n * 100) / 100 : '–').toLocaleString();
function calc() { $('r1').textContent = f((v('a1') / 100) * v('a2')); $('r2').textContent = f((v('b1') / v('b2')) * 100) + '%'; const c = ((v('c2') - v('c1')) / v('c1')) * 100; $('r3').textContent = (c > 0 ? 'Up ' : c < 0 ? 'Down ' : '') + f(Math.abs(c)) + '%'; }
document.querySelectorAll('input').forEach((i) => (i.oninput = calc)); calc();`,
    });

  A('discount', 'tools', 'Sale Price', 'tag', '#e4532c', '30% off $79.99 is $55.99.',
    'Type the price and the discount to see what you’ll actually pay and how much you save, with sales tax if you like.',
    'sale price discount percent off calculator shopping save savings tax coupon',
    calc('Sale Price', '', `<label>Price, $<input id="p" type="number" step="0.01" min="0"></label><label>Percent off<input id="d" type="number" step="any" min="0" max="100"></label><label class="w">Sales tax %, optional<input id="t" type="number" step="any" min="0"></label>`,
      `<div><span class="mute">You save</span><span id="sv"></span></div><div><span class="mute">Tax</span><span id="tx"></span></div><div class="main"><span>You pay</span><span id="pay"></span></div>`,
      money + `let s = load('discount', { p: 79.99, d: 30, t: 0 });
['p', 'd', 't'].forEach((k) => { $(k).value = s[k] || ''; $(k).oninput = () => { s[k] = +$(k).value || 0; keep('discount', s); calc(); }; });
function calc() { const sale = s.p * (1 - s.d / 100), tax = sale * (s.t / 100); $('sv').textContent = $$(s.p - sale); $('tx').textContent = $$(tax); $('pay').textContent = $$(sale + tax); }
calc();`));

  A('loan', 'tools', 'Loan Calculator', 'chart-line', '#178a4e', '$25,000 over 5 years at 6%: $483/mo.',
    'Work out the monthly payment on a car loan, mortgage or personal loan, and how much interest you’ll pay in total.',
    'loan calculator mortgage car loan payment monthly interest rate apr finance borrow',
    calc('Loan Calculator', '', `<label>Amount, $<input id="a" type="number" step="100" min="0"></label><label>Interest rate, %<input id="r" type="number" step="0.01" min="0"></label><label class="w">Length, years<input id="y" type="number" step="0.5" min="0.5"></label>`,
      `<div class="main" style="border:0;margin:0;padding-top:0"><span>Monthly</span><span id="m"></span></div><div><span class="mute">Total paid</span><span id="tp"></span></div><div><span class="mute">Total interest</span><span id="ti"></span></div>`,
      money + `let s = load('loan', { a: 25000, r: 6, y: 5 });
['a', 'r', 'y'].forEach((k) => { $(k).value = s[k]; $(k).oninput = () => { s[k] = +$(k).value || 0; keep('loan', s); calc(); }; });
function calc() { const n = s.y * 12, i = s.r / 1200, m = !n ? 0 : i ? (s.a * i) / (1 - Math.pow(1 + i, -n)) : s.a / n; $('m').textContent = $$(m); $('tp').textContent = $$(m * n); $('ti').textContent = $$(m * n - s.a); }
calc();`));

  A('datediff', 'tools', 'Days Between Dates', 'calendar', '#0e7490', 'How many days until, or since?',
    'Pick two dates to see the days, weeks and months between them. Also tells you how old someone is, or how long ago something was.',
    'days between dates calculator how many days until since age date difference weeks months',
    calc('Days Between Dates', '', `<label>From<input id="a" type="date"></label><label>To<input id="b" type="date"></label>`,
      `<div class="main" style="border:0;margin:0;padding-top:0"><span>Days</span><span id="d"></span></div><div><span class="mute">Weeks</span><span id="w"></span></div><div><span class="mute">Months and days</span><span id="m"></span></div><div><span class="mute">Years</span><span id="y"></span></div>`,
      `let s = load('datediff', { a: dayKey(), b: '${D(100)}' });
$('a').value = s.a; $('b').value = s.b;
['a', 'b'].forEach((k) => ($(k).onchange = () => { s[k] = $(k).value; keep('datediff', s); calc(); }));
function calc() { if (!s.a || !s.b) return; let a = toDate(s.a), b = toDate(s.b); if (b < a) [a, b] = [b, a]; const d = daysBetween(a, b);
  let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(); if (b.getDate() < a.getDate()) m--; const rest = daysBetween(new Date(a.getFullYear(), a.getMonth() + m, a.getDate()), b);
  $('d').textContent = d.toLocaleString(); $('w').textContent = Math.floor(d / 7) + (d % 7 ? ' and ' + dd(d % 7) : ''); $('m').textContent = m + ' months, ' + dd(rest); $('y').textContent = (d / 365.25).toFixed(2); }
calc();`));

  A('bmi', 'tools', 'BMI Calculator', 'scale', '#d93f4c', 'Height and weight to body mass index.',
    'Type your height and weight to get your body mass index and the standard range it falls in. A rough guide only: BMI doesn’t account for muscle or build.',
    'bmi body mass index calculator weight height health obesity range',
    calc('BMI Calculator', 'Feet, inches and pounds.', `<label>Feet<input id="ft" type="number" min="0"></label><label>Inches<input id="in" type="number" min="0" step="any"></label><label class="w">Weight, lb<input id="lb" type="number" min="0" step="any"></label>`,
      `<div class="main" style="border:0;margin:0;padding-top:0"><span>BMI</span><span id="b"></span></div><div><span class="mute">Range</span><span id="r"></span></div><div class="mute" style="font-size:13px;display:block">Under 18.5 underweight · 18.5–24.9 healthy · 25–29.9 overweight · 30 and over obese</div>`,
      `let s = load('bmi', { ft: 5, in: 9, lb: 165 });
['ft', 'in', 'lb'].forEach((k) => { $(k).value = s[k]; $(k).oninput = () => { s[k] = +$(k).value || 0; keep('bmi', s); calc(); }; });
function calc() { const h = s.ft * 12 + s.in, b = h ? (703 * s.lb) / (h * h) : 0; $('b').textContent = b ? b.toFixed(1) : '–'; $('r').textContent = !b ? '' : b < 18.5 ? 'Underweight' : b < 25 ? 'Healthy weight' : b < 30 ? 'Overweight' : 'Obese'; }
calc();`));

  A('pace', 'tools', 'Pace Calculator', 'footprints', '#ea580c', 'What pace for a sub-30 5K?',
    'For runners: type a distance and a finish time to get your pace per mile and per kilometre, or pick a race to plan for.',
    'pace calculator running run race 5k 10k half marathon marathon per mile km speed time',
    calc('Pace Calculator', '', `<label class="w">Distance<select id="race"><option value="3.10686">5K</option><option value="6.21371">10K</option><option value="13.1094">Half marathon</option><option value="26.2188">Marathon</option><option value="1">1 mile</option><option value="0">Other…</option></select></label><label>Miles<input id="mi" type="number" step="any" min="0"></label><label>Finish time<input id="t" placeholder="h:mm:ss or mm:ss"></label>`,
      `<div class="main" style="border:0;margin:0;padding-top:0"><span>Per mile</span><span id="pm"></span></div><div><span class="mute">Per km</span><span id="pk"></span></div><div><span class="mute">Speed</span><span id="sp"></span></div>`,
      `let s = load('pace', { mi: 3.10686, t: '28:30' });
const secs = (t) => t.split(':').reduce((a, x) => a * 60 + (+x || 0), 0);
const clock = (x) => { x = Math.round(x); const h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60), r = x % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(r).padStart(2, '0'); };
$('mi').value = +s.mi.toFixed(2); $('t').value = s.t; const o = [...$('race').options].find((x) => Math.abs(+x.value - s.mi) < 0.001); $('race').value = o ? o.value : '0';
$('race').onchange = () => { if (+$('race').value) { s.mi = +$('race').value; $('mi').value = +s.mi.toFixed(2); keep('pace', s); calc(); } };
$('mi').oninput = () => { s.mi = +$('mi').value || 0; $('race').value = '0'; keep('pace', s); calc(); };
$('t').oninput = () => { s.t = $('t').value; keep('pace', s); calc(); };
function calc() { const sec = secs(s.t); if (!sec || !s.mi) { $('pm').textContent = $('pk').textContent = $('sp').textContent = '–'; return; } $('pm').textContent = clock(sec / s.mi); $('pk').textContent = clock(sec / (s.mi * 1.60934)); $('sp').textContent = (s.mi / (sec / 3600)).toFixed(1) + ' mph'; }
calc();`));

  A('currency', 'tools', 'Currency Converter', 'globe', '#0f8a7e', 'Dollars to euros at your own rate.',
    'Convert between dollars and another currency at a rate you set (check today’s rate once, then use it offline all trip). Quick buttons for common amounts.',
    'currency converter exchange rate dollars euros pounds yen money travel convert',
    {
      css: `${fieldCss}.big{text-align:center;padding:20px 16px;margin-top:18px}.big b{display:block;font:600 40px var(--serif)}.sw{width:100%;margin-top:10px}.qk{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:16px}.qk div{padding:10px 4px;text-align:center;font-size:14px}.qk b{display:block}`,
      body: `<h1>Currency Converter</h1><div class="fl"><label>Currency code<input id="c"></label><label id="rl">1 USD =<input id="r" type="number" step="any" min="0"></label><label class="w" id="al">Amount<input id="a" type="number" step="any" min="0"></label></div>
<div class="card big"><span class="mute" id="from"></span><b id="out"></b></div><button class="sw" id="sw">Swap direction</button><div class="qk" id="qk"></div><p class="mute" style="font-size:13px">Rates change daily. Set the rate from your bank or a news site.</p>`,
      js: `let s = load('currency', { c: 'EUR', r: 0.92, a: 50, back: false });
const f = (n, c) => { try { return n.toLocaleString(undefined, { style: 'currency', currency: c }); } catch { return n.toFixed(2) + ' ' + c; } };
function render() {
  ['c', 'r', 'a'].forEach((k) => { if (document.activeElement !== $(k)) $(k).value = s[k]; }); $('rl').firstChild.textContent = '1 USD = '; const C = (s.c || 'EUR').toUpperCase();
  const conv = (x) => (s.back ? x / (s.r || 1) : x * s.r), [fc, tc] = s.back ? [C, 'USD'] : ['USD', C];
  $('from').textContent = f(+s.a || 0, fc) + ' is'; $('out').textContent = f(conv(+s.a || 0), tc);
  $('qk').innerHTML = [1, 5, 10, 20, 50, 100, 200, 500].map((x) => '<div class="card"><b>' + f(x, fc).replace(/\\.00$/, '') + '</b>' + f(conv(x), tc) + '</div>').join('');
}
['c', 'r', 'a'].forEach((k) => ($(k).oninput = () => { s[k] = k === 'c' ? $(k).value.trim().slice(0, 3) : +$(k).value || 0; keep('currency', s); render(); }));
$('sw').onclick = () => { s.back = !s.back; keep('currency', s); render(); };
render();`,
    });

  A('units', 'tools', 'Unit Converter', 'ruler', '#a16207', 'Miles to km, pounds to kilos, °F to °C.',
    'Convert length, weight, temperature, speed and volume. Type a number and it shows it in every other unit of the same kind.',
    'unit converter convert units metric imperial miles km feet meters inches cm pounds kg fahrenheit celsius',
    {
      css: `${seg}${sel}.top{display:flex;gap:8px;margin-top:16px}.top input{flex:1;min-width:0}.top select{width:150px}.res{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.res div{padding:14px}.res b{display:block;font:600 22px var(--serif)}.res small{color:var(--mute)}`,
      body: `<h1>Unit Converter</h1><div class="seg" id="k"></div><div class="top"><input id="v" type="number" step="any" aria-label="Amount"><select id="u"></select></div><div class="res" id="res"></div>`,
      js: `const K = { Length: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 }, Weight: { g: 1, kg: 1000, oz: 28.3495, lb: 453.592, stone: 6350.29 }, Temp: { '°F': 0, '°C': 0, K: 0 }, Speed: { 'mph': 0.44704, 'km/h': 0.277778, 'm/s': 1, knots: 0.514444 }, Volume: { ml: 1, l: 1000, 'fl oz': 29.5735, cup: 236.588, pint: 473.176, quart: 946.353, gallon: 3785.41 } };
let s = load('units', { k: 'Length', u: 'mi', v: 1 });
const fmt = (n) => (Math.abs(n) >= 1000 ? Math.round(n).toLocaleString() : Math.abs(n) >= 1 ? (Math.round(n * 100) / 100).toLocaleString() : (+n.toPrecision(3)).toString());
const toC = (v, u) => (u === '°C' ? v : u === '°F' ? ((v - 32) * 5) / 9 : v - 273.15), fromC = (c, u) => (u === '°C' ? c : u === '°F' ? (c * 9) / 5 + 32 : c + 273.15);
function render() {
  $('k').innerHTML = Object.keys(K).map((k) => '<button data-k="' + k + '" class="' + (k === s.k ? 'on' : '') + '">' + k + '</button>').join('');
  $('u').innerHTML = Object.keys(K[s.k]).map((u) => '<option' + (u === s.u ? ' selected' : '') + '>' + u + '</option>').join('');
  if (document.activeElement !== $('v')) $('v').value = s.v;
  const U = K[s.k], v = +s.v || 0;
  $('res').innerHTML = Object.keys(U).filter((u) => u !== s.u).map((u) => '<div class="card"><b>' + fmt(s.k === 'Temp' ? fromC(toC(v, s.u), u) : (v * U[s.u]) / U[u]) + '</b><small>' + u + '</small></div>').join('');
}
$('k').onclick = (e) => { const k = e.target.dataset.k; if (k) { s.k = k; s.u = Object.keys(K[k])[0]; keep('units', s); render(); } };
$('u').onchange = () => { s.u = $('u').value; keep('units', s); render(); };
$('v').oninput = () => { s.v = $('v').value; keep('units', s); render(); };
render();`,
    });

  A('fuelcost', 'tools', 'Trip Fuel Cost', 'car', '#2f6fe4', '340 miles at 30 mpg: about $41.',
    'How much will the drive cost in gas? Type the distance, your car’s miles per gallon and the gas price. Split it between passengers too.',
    'trip fuel cost gas road trip drive calculator mpg gallons price split passengers',
    calc('Trip Fuel Cost', '', `<label>Miles<input id="mi" type="number" min="0" step="any"></label><label>Car’s mpg<input id="mpg" type="number" min="1" step="any"></label><label>Gas price, $/gal<input id="p" type="number" min="0" step="0.01"></label><label>People splitting<input id="n" type="number" min="1"></label><label class="w" style="display:flex;align-items:center;gap:8px;color:var(--fg)"><input id="rt" type="checkbox" style="width:22px;height:22px;margin:0;accent-color:var(--accent)"> Round trip</label>`,
      `<div><span class="mute">Gallons</span><span id="g"></span></div><div class="main"><span>Gas cost</span><span id="c"></span></div><div><span class="mute">Each person</span><span id="e"></span></div>`,
      money + `let s = load('fuelcost', { mi: 340, mpg: 30, p: 3.6, n: 2, rt: false });
['mi', 'mpg', 'p', 'n'].forEach((k) => { $(k).value = s[k]; $(k).oninput = () => { s[k] = +$(k).value || 0; keep('fuelcost', s); calc(); }; });
$('rt').checked = s.rt; $('rt').onchange = () => { s.rt = $('rt').checked; keep('fuelcost', s); calc(); };
function calc() { const g = (s.mi * (s.rt ? 2 : 1)) / (s.mpg || 1), c = g * s.p; $('g').textContent = g.toFixed(1); $('c').textContent = $$(c); $('e').textContent = $$(c / Math.max(1, s.n)); }
calc();`));

  A('sleepcalc', 'tools', 'Bedtime Calculator', 'moon', '#4338ca', 'Up at 6:30? Try bed at 10:45.',
    'Tell it when you need to get up and it suggests bedtimes that line up with full 90-minute sleep cycles, allowing about 15 minutes to fall asleep. Or see when to wake if you go to bed now.',
    'sleep calculator bedtime wake up cycles rem alarm when to sleep rest',
    {
      css: `${fieldCss}${seg}.opts{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:16px}.opts div{padding:14px;text-align:center}.opts b{display:block;font:600 24px var(--serif)}.opts small{color:var(--mute)}.opts .best{box-shadow:inset 0 0 0 2px var(--accent)}`,
      body: `<h1>Bedtime Calculator</h1><div class="seg" id="m"></div><div class="fl" id="wk"><label class="w">I need to wake up at<input id="w" type="time"></label></div><div class="opts" id="o"></div><p class="mute" style="font-size:13px">Based on 90-minute cycles plus 15 minutes to fall asleep. Most adults need 5 or 6 cycles.</p>`,
      js: `let s = load('sleepcalc', { m: 'wake', w: '06:30' });
const hm = (d) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
function render() {
  $('m').innerHTML = [['wake', 'I need to wake at…'], ['now', 'Going to bed now']].map(([k, n]) => '<button data-m="' + k + '" class="' + (k === s.m ? 'on' : '') + '">' + n + '</button>').join('');
  $('wk').style.display = s.m === 'wake' ? '' : 'none'; $('w').value = s.w;
  let out = [];
  if (s.m === 'wake') { const [h, mi] = s.w.split(':'); const t = new Date(); t.setHours(+h, +mi, 0, 0); out = [6, 5, 4, 3].map((c) => [new Date(t - (c * 90 + 15) * 6e4), c]); }
  else out = [3, 4, 5, 6].map((c) => [new Date(Date.now() + (c * 90 + 15) * 6e4), c]);
  $('o').innerHTML = out.map(([d, c]) => '<div class="card' + (c === 5 || c === 6 ? ' best' : '') + '"><b>' + hm(d) + '</b><small>' + (s.m === 'wake' ? 'bed for ' : 'wake after ') + c + ' cycles, ' + (c * 1.5) + 'h</small></div>').join('');
}
$('m').onclick = (e) => { const m = e.target.dataset.m; if (m) { s.m = m; keep('sleepcalc', s); render(); } };
$('w').onchange = () => { if ($('w').value) { s.w = $('w').value; keep('sleepcalc', s); render(); } };
render();`,
    });

  return list;
});

/* ---------- Small calculators that work out the answer as you type ---------- */

add(43, (doc) => {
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
});

/* ---------- Everyday apps, more of them ---------- */

add(44, (doc) => {
  const { list, A: add } = shelfOf(doc);
  const A = (key, ...rest) => add(key, 'tools', ...rest);
  const area = 'textarea{width:100%;min-height:150px;font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);box-shadow:inset 0 -1px 0 var(--rule);margin-top:12px}.btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.btns button{flex:1 1 30%}';
  const copyJs = `const copy = async (t, b) => { try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; } catch { b.textContent = 'Select and copy'; } setTimeout(() => (b.textContent = 'Copy'), 1500); };`;

  A('timezone', 'Time Zone Converter', 'globe', '#2f6fe4', '3 pm in New York is 8 pm in London.',
    'Convert a time from one time zone to another, with daylight saving handled for today’s date.',
    'time zone converter convert time zones meeting call international est pst gmt',
    calc('timezone', 'Time Zone Converter', 'For today’s date.',
      f('t', 'Time', '15:00', 'type="time"', true) + f('a', 'From', '', o([['America/New_York', 'New York'], ['America/Chicago', 'Chicago'], ['America/Denver', 'Denver'], ['America/Los_Angeles', 'Los Angeles'], ['Europe/London', 'London'], ['Europe/Paris', 'Paris, Berlin'], ['Asia/Kolkata', 'India'], ['Asia/Tokyo', 'Tokyo'], ['Australia/Sydney', 'Sydney'], ['Pacific/Honolulu', 'Honolulu']])) + f('b', 'To', '', o([['Europe/London', 'London'], ['America/New_York', 'New York'], ['America/Chicago', 'Chicago'], ['America/Denver', 'Denver'], ['America/Los_Angeles', 'Los Angeles'], ['Europe/Paris', 'Paris, Berlin'], ['Asia/Kolkata', 'India'], ['Asia/Tokyo', 'Tokyo'], ['Australia/Sydney', 'Sydney'], ['Pacific/Honolulu', 'Honolulu']])),
      R('day', 'Day') + M('out', 'Time there'),
      `const off = (tz, t) => { const d = new Date(t), p = (z) => Date.parse(d.toLocaleString('en-US', { timeZone: z })); return p(tz) - p('UTC'); };
function go() { const [h, m] = ($('t').value || '00:00').split(':').map(Number), n = new Date(), g = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate(), h, m), utc = g - off($('a').value, g);
  const tb = new Date(utc); put('out', tb.toLocaleTimeString([], { timeZone: $('b').value, hour: 'numeric', minute: '2-digit' })); put('day', tb.toLocaleDateString([], { timeZone: $('b').value, weekday: 'long', month: 'short', day: 'numeric' })); }`));

  A('agecalc', 'Age Calculator', 'cake', '#c2417a', '34 years, 2 months, 9 days.',
    'Exact age from a birth date in years, months and days, plus days alive and the next birthday.',
    'age calculator how old birthday birth date years months days alive',
    calc('agecalc', 'Age Calculator', '',
      f('b', 'Born on', '1990-06-15', DATE, true),
      R('days', 'Days alive') + R('next', 'Next birthday') + M('age', 'Age'),
      `function go() { const b = toDate($('b').value), t = toDate(dayKey()); if (isNaN(b) || b > t) { put('age', '–'); put('days', '–'); put('next', '–'); return; }
  let y = t.getFullYear() - b.getFullYear(), m = t.getMonth() - b.getMonth(), d = t.getDate() - b.getDate();
  if (d < 0) { m--; d += new Date(t.getFullYear(), t.getMonth(), 0).getDate(); } if (m < 0) { y--; m += 12; }
  put('age', y + ' years, ' + m + ' months, ' + dd(d)); put('days', daysBetween(b, t).toLocaleString());
  let nb = new Date(t.getFullYear(), b.getMonth(), b.getDate()); if (nb < t) nb = new Date(t.getFullYear() + 1, b.getMonth(), b.getDate()); const n = daysBetween(t, nb); put('next', n ? 'In ' + dd(n) : 'Today!'); }`));

  A('dateplus', 'Add Days to a Date', 'calendar', '#0e7490', '90 days from today is…',
    'Add or subtract days, weeks or months from a date. Good for deadlines, returns and due dates.',
    'add days to date calculator days from today date plus minus weeks months deadline',
    calc('dateplus', 'Add Days to a Date', '',
      f('d', 'Start date', '', DATE) + f('n', 'Add (use − to go back)', 90, 'type="number" step="1"') + f('u', 'Unit', '', o([['d', 'Days'], ['w', 'Weeks'], ['m', 'Months']]), true),
      M('out', 'Date'),
      `if (!$('d').value) $('d').value = dayKey();
function go() { const d = toDate($('d').value), n = Math.round(v('n')), u = $('u').value; if (isNaN(d)) return; if (u === 'm') d.setMonth(d.getMonth() + n); else d.setDate(d.getDate() + n * (u === 'w' ? 7 : 1));
  put('out', d.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })); }`));

  A('weeknumber', 'Week Number', 'calendar-check', '#4338ca', 'This is week 51.',
    'The ISO week number for today or any date, as used in many workplaces and schools.',
    'week number iso week what week is it calendar week of year',
    calc('weeknumber', 'Week Number', 'ISO weeks start on Monday.',
      f('d', 'Date', '', DATE, true),
      R('y', 'Day of the year') + M('w', 'Week'),
      `if (!$('d').value) $('d').value = dayKey();
function go() { const d = toDate($('d').value); if (isNaN(d)) return; const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), dn = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - dn);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)), w = Math.ceil(((t - y0) / 864e5 + 1) / 7); put('w', w + ' of ' + t.getUTCFullYear()); put('y', daysBetween(new Date(d.getFullYear(), 0, 1), d) + 1 + ''); }`));

  A('dayofweek', 'What Day Was It?', 'calendar', '#7c5a3a', 'You were born on a Tuesday.',
    'Find the day of the week for any date, past or future.',
    'day of the week calculator what day was i born date weekday',
    calc('dayofweek', 'What Day Was It?', '',
      f('d', 'Date', '1990-06-15', DATE, true),
      R('ago', 'From today') + M('out', 'Day'),
      `function go() { const d = toDate($('d').value); if (isNaN(d)) return; put('out', d.toLocaleDateString(undefined, { weekday: 'long' })); const n = daysBetween(new Date(), d); put('ago', n === 0 ? 'Today' : n > 0 ? 'In ' + dd(n).replace(/^(\\d+)/, (x) => (+x).toLocaleString()) : dd(-n).replace(/^(\\d+)/, (x) => (+x).toLocaleString()) + ' ago'); }`));

  A('tempconv', 'Temperature Converter', 'thermometer', '#d93f4c', '72°F is 22°C.',
    'Convert between Fahrenheit, Celsius and Kelvin.',
    'temperature converter fahrenheit celsius kelvin convert degrees weather',
    calc('tempconv', 'Temperature Converter', '',
      f('t', 'Temperature', 72, 'type="number" step="any"') + f('u', 'In', '', o([['f', 'Fahrenheit'], ['c', 'Celsius'], ['k', 'Kelvin']])),
      R('f', 'Fahrenheit') + R('c', 'Celsius') + M('k', 'Kelvin'),
      `function go() { const t = v('t'), u = $('u').value, c = u === 'c' ? t : u === 'f' ? ((t - 32) * 5) / 9 : t - 273.15; put('c', num(c) + '°C'); put('f', num((c * 9) / 5 + 32) + '°F'); put('k', num(c + 273.15) + ' K'); }`));

  A('ringsizes', 'Ring Sizes', 'heart', '#ca8a04', 'US 7 is a UK N.',
    'Ring sizes across the US, UK and Europe, with the inside diameter in millimetres.',
    'ring sizes chart us uk eu diameter mm jewelry engagement ring',
    ref({ title: 'Ring Sizes', sub: 'US · UK · EU · inside diameter.', note: 'Measure a ring that fits, or get sized at a jeweller.', sections: [
      ['Sizes', [['US 4', 'UK H½ · EU 47 · 14.9 mm'], ['US 5', 'UK J½ · EU 49 · 15.7 mm'], ['US 6', 'UK L½ · EU 52 · 16.5 mm'], ['US 7', 'UK N½ · EU 54 · 17.3 mm'], ['US 8', 'UK P½ · EU 57 · 18.1 mm'], ['US 9', 'UK R½ · EU 59 · 18.9 mm'], ['US 10', 'UK T½ · EU 62 · 19.8 mm'], ['US 11', 'UK V½ · EU 64 · 20.6 mm'], ['US 12', 'UK Y · EU 67 · 21.4 mm']]]] }));

  A('papersizes', 'Paper Sizes', 'file-text', '#4338ca', 'A4 vs US Letter.',
    'Common paper and photo sizes in inches and millimetres.',
    'paper sizes a4 letter legal a5 tabloid photo sizes dimensions inches mm',
    ref({ title: 'Paper Sizes', sub: 'Width × height.', sections: [
      ['US', [['Letter', '8.5 × 11 in · 216 × 279 mm'], ['Legal', '8.5 × 14 in · 216 × 356 mm'], ['Tabloid', '11 × 17 in · 279 × 432 mm'], ['Index card', '3 × 5 in']]],
      ['International', [['A3', '297 × 420 mm · 11.7 × 16.5 in'], ['A4', '210 × 297 mm · 8.3 × 11.7 in'], ['A5', '148 × 210 mm · 5.8 × 8.3 in'], ['A6 (postcard)', '105 × 148 mm']]],
      ['Photos', [['4 × 6', 'Standard print'], ['5 × 7', 'Small frame'], ['8 × 10', 'Large frame']]]] }));

  A('screensize', 'Screen Size', 'tv', '#23201b', 'How wide is a 65-inch TV?',
    'The width and height of a screen from its diagonal size and shape, to check it fits the wall or cabinet.',
    'screen size tv dimensions width height diagonal 65 inch 16:9 monitor fit',
    calc('screensize', 'Screen Size', 'Screen only; add an inch or two for the frame.',
      f('d', 'Diagonal (in)', 65) + f('r', 'Shape', '', o([['16:9', '16:9 (TV)'], ['16:10', '16:10'], ['4:3', '4:3'], ['21:9', '21:9 (ultrawide)']])),
      R('h', 'Height') + M('w', 'Width'),
      `function go() { const [a, b] = $('r').value.split(':').map(Number), k = v('d') / Math.hypot(a, b); put('w', num(k * a) + ' in (' + num(k * a * 2.54, 0) + ' cm)'); put('h', num(k * b) + ' in (' + num(k * b * 2.54, 0) + ' cm)'); }`));

  A('aspect', 'Aspect Ratio', 'image', '#6550e8', 'Resize 1920×1080 to 1280 wide.',
    'Find the aspect ratio of an image or video, and the new height for a new width.',
    'aspect ratio calculator resize image video width height 16:9 pixels',
    calc('aspect', 'Aspect Ratio', '',
      f('w', 'Width', 1920) + f('h', 'Height', 1080) + f('nw', 'New width', 1280, undefined, true),
      R('r', 'Ratio') + M('nh', 'New height'),
      `const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function go() { const w = Math.round(v('w')), h = Math.round(v('h')), g = gcd(w, h) || 1; put('r', w && h ? w / g + ':' + h / g : '–'); put('nh', w ? Math.round((v('nw') * h) / w) + '' : '–'); }`));

  A('download', 'Download Time', 'gauge', '#0e7490', 'A 50 GB game on 100 Mbps.',
    'How long a download takes for a file size and connection speed.',
    'download time calculator internet speed mbps file size gb how long',
    calc('download', 'Download Time', 'Real speeds are often a bit slower.',
      f('s', 'File size', 50) + f('u', 'Unit', '', o([['1000', 'GB'], ['1', 'MB'], ['1000000', 'TB']])) + f('sp', 'Speed (Mbps)', 100, undefined, true),
      M('t', 'About'),
      `function go() { const sec = v('sp') ? (v('s') * +$('u').value * 8) / v('sp') : 0; const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.round(sec % 60);
  put('t', !sec ? '–' : h ? h + ' h ' + m + ' min' : m ? m + ' min ' + s + ' s' : s + ' seconds'); }`));

  A('feelslike', 'Feels Like', 'cloud-sun', '#ea7a24', '95°F with humidity feels like 107°F.',
    'The heat index in hot, humid weather and the wind chill in cold, windy weather, using the National Weather Service formulas.',
    'feels like heat index wind chill temperature humidity weather calculator',
    calc('feelslike', 'Feels Like', '',
      f('t', 'Temperature (°F)', 95, 'type="number" step="any"') + f('rh', 'Humidity (%)', 60) + f('w', 'Wind (mph)', 5, undefined, true),
      R('k', 'Using') + M('fl', 'Feels like'),
      `function go() { const T = v('t'), RH = v('rh'), V = v('w'); let fl = T, k = 'Air temperature';
  if (T >= 80) { fl = -42.379 + 2.04901523 * T + 10.14333127 * RH - 0.22475541 * T * RH - 0.00683783 * T * T - 0.05481717 * RH * RH + 0.00122874 * T * T * RH + 0.00085282 * T * RH * RH - 0.00000199 * T * T * RH * RH; k = 'Heat index'; }
  else if (T <= 50 && V > 3) { const p = Math.pow(V, 0.16); fl = 35.74 + 0.6215 * T - 35.75 * p + 0.4275 * T * p; k = 'Wind chill'; }
  put('fl', Math.round(fl) + '°F'); put('k', k); }`));

  A('raffle', 'Raffle Draw', 'gift', '#d93f4c', 'And the winner is…',
    'Paste or type names, one per line, and draw a winner. Winners can be taken out so nobody wins twice.',
    'raffle draw random name picker winner giveaway prize names list',
    {
      css: area + big + `.big b{font-size:34px}`,
      body: `<h1>Raffle Draw</h1><div class="mute">One name per line. Repeat a name for extra tickets.</div><textarea id="t"></textarea><label class="mute" style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="rm" checked> Take winners out</label><button class="primary" id="go" style="width:100%;margin-top:10px">Draw a winner</button><div class="card big"><span class="mute" id="k">Winner</span><b id="out">?</b></div><div class="mute" id="past"></div>`,
      js: `let s = load('raffle', { t: 'Ava\\nLeo\\nSam\\nPriya\\nJo\\nMarcus', won: [] });
$('t').value = s.t;
const names = () => $('t').value.split('\\n').map((x) => x.trim()).filter(Boolean);
const past = () => ($('past').textContent = s.won.length ? 'Winners so far: ' + s.won.join(', ') : '');
$('t').oninput = () => { s.t = $('t').value; keep('raffle', s); };
$('go').onclick = () => { const n = names(); if (!n.length) return; let i = 0; const spin = setInterval(() => { $('out').textContent = n[Math.floor(Math.random() * n.length)]; if (++i > 14) { clearInterval(spin);
  const a = new Uint32Array(1); crypto.getRandomValues(a); const w = n[a[0] % n.length]; $('out').textContent = w; s.won.push(w);
  if ($('rm').checked) { s.t = n.filter((x) => x !== w).join('\\n'); $('t').value = s.t; } keep('raffle', s); past(); } }, 70); };
past();`,
    });

  A('morse', 'Morse Code', 'zap', '#23201b', 'SOS is ··· ––– ···.',
    'Turn text into Morse code and back, and play it as beeps.',
    'morse code translator text to morse dots dashes beep sos learn',
    {
      css: area + `.out{padding:16px;margin-top:12px;font:600 20px/1.6 ui-monospace,Menlo,monospace;word-break:break-word}`,
      body: `<h1>Morse Code</h1><div class="mute">Type text, or Morse with spaces between letters and / between words.</div><textarea id="t"></textarea><div class="card out" id="out"></div><div class="btns"><button class="primary" id="play">Play</button><button id="stop">Stop</button></div>`,
      js: `const MC = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.', '.': '.-.-.-', ',': '--..--', '?': '..--..' };
const RV = Object.fromEntries(Object.entries(MC).map(([k, v]) => [v, k]));
let code = '', ctx = null, timers = [];
$('t').value = load('morse', 'SOS');
function go() { const t = $('t').value.trim(); keep('morse', $('t').value); const isCode = /^[.\\-\\s\\/]+$/.test(t) && t.length;
  if (isCode) { code = t; $('out').textContent = t.split('/').map((w) => w.trim().split(/\\s+/).map((c) => RV[c] || '?').join('')).join(' '); }
  else { code = t.toUpperCase().split(/\\s+/).map((w) => [...w].map((c) => MC[c] || '').filter(Boolean).join(' ')).join(' / '); $('out').textContent = code.replace(/\\./g, '·').replace(/-/g, '–'); } }
$('t').oninput = go;
$('stop').onclick = () => { timers.forEach(clearTimeout); timers = []; };
$('play').onclick = () => { $('stop').onclick(); try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); } catch { return; } const u = 0.08; let t = ctx.currentTime + 0.05;
  for (const ch of code) { if (ch === '.' || ch === '-') { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 650; o.connect(g); g.connect(ctx.destination); g.gain.value = 0.2; const d = ch === '.' ? u : u * 3; o.start(t); o.stop(t + d); t += d + u; } else if (ch === ' ') t += u * 2; else if (ch === '/') t += u * 4; } };
go();`,
    });

  A('phonetic', 'Spell It Out', 'phone', '#0f8a7e', 'B as in Bravo, 4 as in Four.',
    'Type a name, code or confirmation number and get it in the NATO phonetic alphabet, for spelling things out on the phone.',
    'phonetic alphabet nato spell out alpha bravo charlie phone confirmation code letters',
    {
      css: `.out{padding:14px 16px;margin-top:12px}.out div{display:flex;gap:14px;padding:7px 0;border-top:1px solid var(--rule);font-size:18px}.out div:first-child{border-top:0}.out b{width:32px;font-family:ui-monospace,Menlo,monospace}`,
      body: `<h1>Spell It Out</h1><input id="t" placeholder="Type a name or code" autocapitalize="characters" style="margin-top:12px"><div class="card out" id="out"></div>`,
      js: `const N = { A: 'Alpha', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima', M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo', S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray', Y: 'Yankee', Z: 'Zulu', 0: 'Zero', 1: 'One', 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Niner' };
$('t').value = load('phonetic', 'K7QP2M');
function go() { keep('phonetic', $('t').value); $('out').innerHTML = [...$('t').value.toUpperCase()].map((c) => c === ' ' ? '<div><b></b><span class="mute">(space)</span></div>' : '<div><b>' + esc(c) + '</b><span>' + (N[c] || esc(c)) + '</span></div>').join(''); }
$('t').oninput = go; go();`,
    });

  A('bases', 'Binary and Hex', 'hash', '#4338ca', '255 is 11111111 is FF.',
    'Convert numbers between decimal, binary, hexadecimal and octal. Type in any box.',
    'binary hex hexadecimal octal decimal converter number base programming',
    {
      css: fieldCss,
      body: `<h1>Binary and Hex</h1><div class="fl"><label class="w">Decimal<input id="b10" inputmode="numeric"></label><label class="w">Binary<input id="b2" inputmode="numeric"></label><label>Hexadecimal<input id="b16" autocapitalize="characters"></label><label>Octal<input id="b8" inputmode="numeric"></label></div>`,
      js: `const B = [10, 2, 16, 8];
function from(base) { const raw = $('b' + base).value.trim(), n = parseInt(raw, base); if (raw === '' || isNaN(n)) return; keep('bases', n); B.filter((b) => b !== base).forEach((b) => ($('b' + b).value = n.toString(b).toUpperCase())); }
B.forEach((b) => ($('b' + b).oninput = () => from(b)));
$('b10').value = load('bases', 255); from(10);`,
    });

  A('textcase', 'Text Case', 'file-text', '#7c5a3a', 'UPPER, lower, Title Case.',
    'Change text to upper case, lower case, title case or sentence case, then copy it.',
    'text case converter uppercase lowercase title case sentence case capitalize copy',
    {
      css: area,
      body: `<h1>Text Case</h1><textarea id="t" placeholder="Type or paste text"></textarea><div class="btns"><button data-c="u">UPPER</button><button data-c="l">lower</button><button data-c="t">Title Case</button><button data-c="s">Sentence case</button><button class="primary" id="copy">Copy</button></div>`,
      js: copyJs + `$('t').value = load('textcase', 'the quick brown fox jumps over the lazy dog');
const small = ['a', 'an', 'the', 'and', 'or', 'but', 'of', 'to', 'in', 'on', 'at', 'for', 'by'];
const C = { u: (x) => x.toUpperCase(), l: (x) => x.toLowerCase(), t: (x) => x.toLowerCase().replace(/\\S+/g, (w, i) => (i && small.includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))), s: (x) => x.toLowerCase().replace(/(^\\s*|[.!?]\\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase()) };
document.querySelector('.btns').onclick = (e) => { const c = e.target.dataset.c; if (c) { $('t').value = C[c]($('t').value); keep('textcase', $('t').value); } };
$('t').oninput = () => keep('textcase', $('t').value);
$('copy').onclick = () => copy($('t').value, $('copy'));`,
    });

  A('listsorter', 'List Sorter', 'list-todo', '#3f7d3a', 'Sort, shuffle, remove duplicates.',
    'Paste a list, one item per line, and sort it A to Z, shuffle it, remove duplicates or number it.',
    'list sorter sort alphabetical shuffle remove duplicates lines number list tool',
    {
      css: area,
      body: `<h1>List Sorter</h1><div class="mute" id="k"></div><textarea id="t"></textarea><div class="btns"><button data-c="az">A to Z</button><button data-c="za">Z to A</button><button data-c="sh">Shuffle</button><button data-c="dd">Remove duplicates</button><button data-c="nu">Number</button><button data-c="un">Un-number</button><button class="primary" id="copy">Copy</button></div>`,
      js: copyJs + `$('t').value = load('listsorter', 'Pears\\nApples\\nBananas\\nApples\\nCherries');
const lines = () => $('t').value.split('\\n').map((x) => x.trim()).filter(Boolean);
const k = () => ($('k').textContent = lines().length + ' items');
const C = { az: (l) => l.sort((a, b) => a.localeCompare(b, undefined, { numeric: true })), za: (l) => l.sort((a, b) => b.localeCompare(a, undefined, { numeric: true })), sh: (l) => l.sort(() => Math.random() - 0.5),
  dd: (l) => l.filter((x, i) => l.findIndex((y) => y.toLowerCase() === x.toLowerCase()) === i), nu: (l) => l.map((x, i) => i + 1 + '. ' + x.replace(/^\\d+\\.\\s*/, '')), un: (l) => l.map((x) => x.replace(/^\\d+\\.\\s*/, '')) };
document.querySelector('.btns').onclick = (e) => { const c = e.target.dataset.c; if (c) { $('t').value = C[c](lines()).join('\\n'); keep('listsorter', $('t').value); k(); } };
$('t').oninput = () => { keep('listsorter', $('t').value); k(); };
$('copy').onclick = () => copy($('t').value, $('copy')); k();`,
    });

  A('colors', 'Color Codes', 'palette', '#c2417a', '#2F6FE4 is rgb(47, 111, 228).',
    'Pick a colour or type a hex code to get its RGB and HSL values.',
    'color codes hex rgb hsl converter picker colour web design',
    {
      css: fieldCss + result + `.sw{height:120px;border-radius:8px;margin-top:14px;box-shadow:inset 0 0 0 1px var(--rule)}input[type=color]{height:48px;padding:2px}`,
      body: `<h1>Color Codes</h1><div class="sw" id="sw"></div><div class="fl"><label>Pick<input id="p" type="color"></label><label>Hex<input id="h" autocapitalize="characters"></label></div><div class="card res" id="res"></div>`,
      js: `function show(hex) { const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; keep('colors', hex);
  const R = r / 255, G = g / 255, Bb = b / 255, mx = Math.max(R, G, Bb), mn = Math.min(R, G, Bb), l = (mx + mn) / 2, d = mx - mn; let h = 0, s = 0;
  if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === R ? ((G - Bb) / d) % 6 : mx === G ? (Bb - R) / d + 2 : (R - G) / d + 4; h = Math.round(h * 60); if (h < 0) h += 360; }
  $('sw').style.background = hex; $('p').value = hex.toLowerCase();
  $('res').innerHTML = '<div><span>Hex</span><b>' + hex.toUpperCase() + '</b></div><div><span>RGB</span><b>rgb(' + r + ', ' + g + ', ' + b + ')</b></div><div><span>HSL</span><b>hsl(' + h + ', ' + Math.round(s * 100) + '%, ' + Math.round(l * 100) + '%)</b></div>'; }
const norm = (x) => { x = x.trim().replace(/^#/, ''); if (/^[0-9a-f]{3}$/i.test(x)) x = [...x].map((c) => c + c).join(''); return /^[0-9a-f]{6}$/i.test(x) ? '#' + x : null; };
$('p').oninput = () => { $('h').value = $('p').value.toUpperCase(); show($('p').value); };
$('h').oninput = () => { const x = norm($('h').value); if (x) show(x); };
const start = load('colors', '#2F6FE4'); $('h').value = start.toUpperCase(); show(start);`,
    });

  A('scaleconv', 'Scale Converter', 'ruler', '#ea7a24', '1:87 scale: 40 ft is 5.5 inches.',
    'Convert real sizes to a model or map scale and back, for model railways, miniatures, plans and maps.',
    'scale converter model scale 1:87 ho 1:24 map scale plans miniature size',
    calc('scaleconv', 'Scale Converter', '',
      f('r', 'Scale 1 to', 87) + f('s', 'Real size (ft)', 40) + f('m', 'Or model size (in)', '', 'type="number" step="any" min="0"', true),
      R('back', 'That model size is, full size') + M('out', 'Model size'),
      `function go() { const r = v('r') || 1; put('out', num((v('s') * 12) / r, 2) + ' in (' + num((v('s') * 304.8) / r, 0) + ' mm)'); put('back', v('m') ? num((v('m') * r) / 12, 1) + ' ft' : '–'); }`));

  A('boardfeet', 'Lumber Calculator', 'hammer', '#7c5a3a', 'Board feet and cost for your boards.',
    'Board feet and cost for lumber from thickness, width, length and quantity.',
    'board feet lumber calculator wood cost hardwood thickness width length woodworking',
    calc('boardfeet', 'Lumber Calculator', 'Use actual thickness in inches.',
      f('t', 'Thickness (in)', 1) + f('w', 'Width (in)', 6) + f('l', 'Length (ft)', 8) + f('q', 'How many', 4) + f('p', 'Price per board foot ($)', 6.5, undefined, true),
      R('bf', 'Board feet') + M('c', 'Cost'),
      `function go() { const bf = ((v('t') * v('w') * v('l')) / 12) * v('q'); put('bf', num(bf, 2)); put('c', $$(bf * v('p'))); }`));

  A('concrete', 'Concrete Calculator', 'package', '#23201b', 'How many bags for the slab?',
    'How much concrete for a slab or footing, in cubic yards and in 60 or 80 lb bags, with 10% extra.',
    'concrete calculator slab bags cubic yards 80 lb 60 lb patio footing post',
    calc('concrete', 'Concrete Calculator', 'Includes 10% extra.',
      f('l', 'Length (ft)', 10) + f('w', 'Width (ft)', 10) + f('d', 'Depth (in)', 4, undefined, true),
      R('cy', 'Cubic yards') + R('b60', '60 lb bags') + M('b80', '80 lb bags'),
      `function go() { const cf = v('l') * v('w') * (v('d') / 12) * 1.1; put('cy', num(cf / 27, 2)); put('b80', Math.ceil(cf / 0.6) + ''); put('b60', Math.ceil(cf / 0.45) + ''); }`));

  A('fence', 'Fence Calculator', 'layout-grid', '#3f7d3a', 'Posts, rails and pickets.',
    'Posts, rails and pickets for a straight run of wooden fence.',
    'fence calculator posts pickets rails wood fence how many materials',
    calc('fence', 'Fence Calculator', 'A rough estimate for one straight run.',
      f('l', 'Fence length (ft)', 100) + f('sp', 'Post spacing (ft)', 8) + f('pw', 'Picket width (in)', 5.5) + f('g', 'Gap between pickets (in)', 0.5) + f('r', 'Rails per section', '', o([['2', '2'], ['3', '3']])),
      R('posts', 'Posts') + R('rails', 'Rails') + M('pk', 'Pickets'),
      `function go() { const sec = Math.ceil(v('l') / (v('sp') || 8)); put('posts', sec + 1 + ''); put('rails', sec * +$('r').value + ''); put('pk', Math.ceil((v('l') * 12) / (v('pw') + v('g') || 1)) + ''); }`));

  A('wallpaper', 'Wallpaper Calculator', 'image', '#c2417a', 'Six rolls for the bedroom.',
    'How many rolls of wallpaper for a room, allowing for doors and windows and some waste.',
    'wallpaper calculator rolls room walls doors windows how much wallpaper',
    calc('wallpaper', 'Wallpaper Calculator', 'Includes 15% for pattern matching.',
      f('p', 'Room perimeter (ft)', 48) + f('h', 'Wall height (ft)', 8) + f('dw', 'Doors and windows', 3) + f('c', 'Coverage per roll (sq ft)', 28),
      R('a', 'Wall area to cover') + M('r', 'Rolls'),
      `function go() { const a = Math.max(0, v('p') * v('h') - v('dw') * 18); put('a', num(a, 0) + ' sq ft'); put('r', Math.ceil((a * 1.15) / (v('c') || 28)) + ''); }`));

  A('flooring', 'Flooring Cost', 'layout-grid', '#b45309', '$3,240 for the living room.',
    'The cost of new flooring from the area, price per square foot and installation, with extra for waste.',
    'flooring cost calculator laminate hardwood vinyl carpet price per square foot install',
    calc('flooring', 'Flooring Cost', '',
      f('a', 'Area (sq ft)', 300) + f('p', 'Material ($/sq ft)', 4.5) + f('i', 'Installation ($/sq ft)', 3) + f('w', 'Extra for waste (%)', 10),
      R('buy', 'Material to buy') + R('m', 'Material') + R('in', 'Installation') + M('t', 'Total'),
      `function go() { const buy = v('a') * (1 + v('w') / 100), m = buy * v('p'), i = v('a') * v('i'); put('buy', Math.ceil(buy) + ' sq ft'); put('m', $$(m)); put('in', $$(i)); put('t', $$(m + i)); }`));

  A('poolvolume', 'Pool Volume', 'waves', '#0e7490', '18,000 gallons, give or take.',
    'How many gallons a pool or hot tub holds, for dosing chemicals.',
    'pool volume gallons calculator swimming pool hot tub chemicals liters round rectangle',
    calc('poolvolume', 'Pool Volume', '',
      f('sh', 'Shape', '', o([['r', 'Rectangle'], ['c', 'Round'], ['o', 'Oval']]), true) + f('l', 'Length or diameter (ft)', 32) + f('w', 'Width (ft)', 16) + f('d', 'Average depth (ft)', 5, undefined, true),
      R('lt', 'Litres') + M('g', 'Gallons'),
      `function go() { const sh = $('sh').value, cf = sh === 'r' ? v('l') * v('w') * v('d') : sh === 'c' ? Math.PI * Math.pow(v('l') / 2, 2) * v('d') : 0.89 * v('l') * v('w') * v('d'); put('g', Math.round(cf * 7.48).toLocaleString()); put('lt', Math.round(cf * 28.32).toLocaleString()); }`));

  A('fuelmix', 'Fuel Mix', 'droplet', '#ea7a24', '50:1 for the leaf blower.',
    'How much two-stroke oil to mix with gas for chainsaws, trimmers and blowers.',
    'fuel mix two stroke oil ratio 50:1 40:1 chainsaw trimmer gas oil mix',
    calc('fuelmix', 'Fuel Mix', 'Check your tool’s manual for its ratio.',
      f('g', 'Gas (gallons)', 1) + f('r', 'Ratio', '', o([['50', '50:1'], ['40', '40:1'], ['32', '32:1'], ['25', '25:1']])),
      R('ml', 'In millilitres') + M('oz', 'Oil'),
      `function go() { const oz = (v('g') * 128) / +$('r').value; put('oz', num(oz, 1) + ' fl oz'); put('ml', Math.round(oz * 29.57) + ' ml'); }`));

  A('ohms', 'Ohm’s Law', 'zap', '#4338ca', 'Volts, amps, ohms and watts.',
    'Work out voltage, current or resistance from the other two, plus power, using Ohm’s law.',
    'ohms law calculator voltage current resistance power watts amps electronics',
    calc('ohms', 'Ohm’s Law', 'Fill in two; leave the one to find at 0.',
      f('V', 'Voltage (V)', 12) + f('I', 'Current (A)', 0.5) + f('Rr', 'Resistance (Ω)', 0, undefined, true),
      R('vv', 'Voltage') + R('ii', 'Current') + R('rr', 'Resistance') + M('p', 'Power'),
      `function go() { let V = v('V'), I = v('I'), Rr = v('Rr'); if (!V && I && Rr) V = I * Rr; else if (!I && V && Rr) I = V / Rr; else if (!Rr && V && I) Rr = V / I;
  put('vv', num(V, 3) + ' V'); put('ii', num(I, 3) + ' A'); put('rr', num(Rr, 3) + ' Ω'); put('p', num(V * I, 3) + ' W'); }`));

  A('acsize', 'AC Size', 'thermometer', '#2f6fe4', 'A 12,000 BTU unit for this room.',
    'A rough air conditioner size for a room in BTUs, using the common Energy Star guidelines.',
    'air conditioner size btu room calculator window ac cooling square feet',
    calc('acsize', 'AC Size', 'About 20 BTU per square foot, adjusted.',
      f('a', 'Room size (sq ft)', 400) + f('sun', 'Sun', '', o([['1', 'Normal'], ['1.1', 'Very sunny'], ['0.9', 'Shady']])) + f('p', 'People usually in it', 2) + f('k', 'Is it a kitchen?', '', o([['0', 'No'], ['1', 'Yes']])),
      M('btu', 'About'),
      `function go() { let b = v('a') * 20 * +$('sun').value + Math.max(0, v('p') - 2) * 600 + ($('k').value === '1' ? 4000 : 0); put('btu', (Math.ceil(b / 1000) * 1000).toLocaleString() + ' BTU'); }`));

  A('turkey', 'Turkey Calculator', 'utensils', '#b45309', 'A 14 lb bird: 4 days to thaw.',
    'How big a turkey to buy, how long to thaw it in the fridge and roughly how long to roast it at 325°F.',
    'turkey calculator thaw time roast time how big pounds per person thanksgiving christmas',
    calc('turkey', 'Turkey Calculator', 'Done when the thickest part reaches 165°F.',
      f('w', 'Turkey weight (lb)', 14) + f('st', 'Stuffed?', '', o([['0', 'No'], ['1', 'Yes']])),
      R('ppl', 'Feeds about') + R('th', 'Thaw in the fridge') + M('rt', 'Roast time'),
      `function go() { const w = v('w'), min = w * ($('st').value === '1' ? 15 : 13); put('ppl', Math.floor(w / 1.25) + ' people'); put('th', dd(Math.ceil(w / 4))); put('rt', 'About ' + Math.floor(min / 60) + ' h ' + Math.round(min % 60) + ' min'); }`));

  A('speeddist', 'Speed, Distance, Time', 'gauge', '#d93f4c', '120 miles at 60 mph is 2 hours.',
    'Work out speed, distance or travel time from the other two.',
    'speed distance time calculator mph travel time how long how fast',
    calc('speeddist', 'Speed, Distance, Time', '',
      f('find', 'Find', '', o([['t', 'Time'], ['d', 'Distance'], ['s', 'Speed']]), true) + f('d', 'Distance (miles)', 120) + f('s', 'Speed (mph)', 60) + f('t', 'Time (hours)', 2, undefined, true),
      M('out', 'Answer'),
      `function go() { const k = $('find').value; if (k === 't') { const h = v('s') ? v('d') / v('s') : 0; put('out', Math.floor(h) + ' h ' + Math.round((h % 1) * 60) + ' min'); } else if (k === 'd') put('out', num(v('s') * v('t')) + ' miles'); else put('out', v('t') ? num(v('d') / v('t')) + ' mph' : '–'); }`));

  A('dec2frac', 'Decimal to Fraction', 'ruler', '#6550e8', '0.3125 is 5/16.',
    'Turn decimal inches into the nearest fraction on a tape measure, and into millimetres.',
    'decimal to fraction inches tape measure sixteenths conversion mm woodworking',
    calc('dec2frac', 'Decimal to Fraction', '',
      f('x', 'Decimal inches', 2.3125) + f('p', 'Nearest', '', o([['16', '1/16'], ['32', '1/32'], ['8', '1/8'], ['64', '1/64']])),
      R('mm', 'Millimetres') + M('fr', 'Fraction'),
      `const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function go() { const x = v('x'), p = +$('p').value, w = Math.floor(x), n = Math.round((x - w) * p); let out;
  if (n === 0) out = w + ''; else if (n === p) out = w + 1 + ''; else { const g = gcd(n, p); out = (w ? w + ' ' : '') + n / g + '/' + p / g; } put('fr', out + '"'); put('mm', num(x * 25.4, 2) + ' mm'); }`));

  A('bakingweights', 'Cups to Grams', 'scale', '#ca8a04', '1 cup of flour is 120 g.',
    'Convert cups of common baking ingredients to grams, since each weighs something different.',
    'cups to grams baking conversion flour sugar butter weight scale recipe',
    calc('bakingweights', 'Cups to Grams', 'Spoon-and-level cups.',
      f('i', 'Ingredient', '', o([['120', 'All-purpose flour'], ['200', 'Granulated sugar'], ['213', 'Brown sugar, packed'], ['120', 'Powdered sugar'], ['227', 'Butter'], ['85', 'Cocoa powder'], ['90', 'Rolled oats'], ['240', 'Milk or water'], ['340', 'Honey'], ['170', 'Chocolate chips']]), true) + f('c', 'Cups', 1) + f('fr', 'Plus', '', o([['0', 'Nothing'], ['0.25', '¼ cup'], ['0.333', '⅓ cup'], ['0.5', '½ cup'], ['0.667', '⅔ cup'], ['0.75', '¾ cup']])),
      R('oz', 'Ounces') + M('g', 'Grams'),
      `function go() { const g = (v('c') + +$('fr').value) * +$('i').value; put('g', Math.round(g) + ' g'); put('oz', num(g / 28.35) + ' oz'); }`));

  A('ladder', 'Ladder Safety', 'ruler', '#d93f4c', 'Put the feet 4 ft from the wall.',
    'How far to place a ladder’s feet from the wall (the 4-to-1 rule) and how long a ladder you need.',
    'ladder safety 4 to 1 rule angle distance from wall extension ladder length',
    calc('ladder', 'Ladder Safety', 'One foot out for every four feet up.',
      f('h', 'Height to reach (ft)', 16) + f('roof', 'Stepping onto a roof?', '', o([['0', 'No'], ['1', 'Yes']])),
      R('base', 'Feet of the ladder from the wall') + M('len', 'Ladder length needed'),
      `function go() { const h = v('h'), base = h / 4, len = Math.hypot(h, base) + ($('roof').value === '1' ? 3 : 0); put('base', num(base) + ' ft'); put('len', 'At least ' + Math.ceil(len) + ' ft'); }`));

  A('tonegen', 'Tone Generator', 'headphones', '#0f8a7e', 'A steady 440 Hz.',
    'Play a steady tone at any pitch, for tuning, testing speakers or checking your hearing range. Start quiet.',
    'tone generator frequency hz sound test speaker tuning sine wave hearing',
    {
      css: `${big}${seg}.big b{font-size:56px;font-variant-numeric:tabular-nums}input[type=range]{width:100%;margin-top:14px}`,
      body: `<h1>Tone Generator</h1><div class="card big"><span class="mute">frequency</span><b id="hz"></b></div><input type="range" id="f" min="0" max="1000"><div class="seg" id="w"></div><label class="mute" style="display:block;margin-top:12px">Volume<input type="range" id="vol" min="0" max="100"></label><button class="primary" id="go" style="width:100%;margin-top:14px">Play</button>`,
      js: `let s = load('tonegen', { hz: 440, w: 'sine', vol: 20 }), ctx = null, osc = null, gain = null;
const toHz = (x) => Math.round(20 * Math.pow(1000, x / 1000)), toX = (hz) => Math.round((Math.log(hz / 20) / Math.log(1000)) * 1000);
function ui() { $('hz').textContent = s.hz.toLocaleString() + ' Hz'; $('f').value = toX(s.hz); $('vol').value = s.vol; $('go').textContent = osc ? 'Stop' : 'Play';
  $('w').innerHTML = ['sine', 'square', 'triangle', 'sawtooth'].map((w) => '<button data-w="' + w + '" class="' + (w === s.w ? 'on' : '') + '">' + w.charAt(0).toUpperCase() + w.slice(1) + '</button>').join(''); }
function apply() { if (osc) { osc.frequency.value = s.hz; osc.type = s.w; gain.gain.value = (s.vol / 100) * 0.5; } keep('tonegen', s); ui(); }
$('f').oninput = () => { s.hz = toHz(+$('f').value); apply(); }; $('vol').oninput = () => { s.vol = +$('vol').value; apply(); };
$('w').onclick = (e) => { const w = e.target.dataset.w; if (w) { s.w = w; apply(); } };
$('go').onclick = () => { if (osc) { try { osc.stop(); } catch {} osc = null; return ui(); } try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); osc = ctx.createOscillator(); gain = ctx.createGain(); osc.connect(gain); gain.connect(ctx.destination); osc.start(); } catch { osc = null; } apply(); };
ui();`,
    });

  A('pocketcal', 'Pocket Calendar', 'calendar', '#23201b', 'A plain month view.',
    'A simple month calendar with today marked. Swipe or tap the arrows to move through the months.',
    'calendar month view pocket calendar dates week numbers year planner',
    {
      css: `.hd{display:flex;align-items:center;justify-content:space-between;margin-top:12px}.hd b{font:600 24px var(--serif)}.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:12px;text-align:center}.cal span{padding:10px 0;border-radius:6px;font-variant-numeric:tabular-nums}.cal .h{font-size:13px;color:var(--mute);padding:4px 0}.cal .o{color:transparent}.cal .t{background:var(--accent);color:#fff;font-weight:700}.cal .we{color:var(--mute)}`,
      body: `<h1>Pocket Calendar</h1><div class="hd"><button id="prev" aria-label="Previous month">‹</button><b id="m"></b><button id="next" aria-label="Next month">›</button></div><div class="cal" id="cal"></div><button id="today" style="width:100%;margin-top:14px">Today</button>`,
      js: `let y, mo; const now = new Date();
function render() { const first = new Date(y, mo, 1), days = new Date(y, mo + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
  $('m').textContent = first.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  $('cal').innerHTML = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => '<span class="h">' + d + '</span>').join('') + '<span class="o"></span>'.repeat(lead)
    + Array.from({ length: days }, (_, i) => { const d = i + 1, wd = (lead + i) % 7, t = y === now.getFullYear() && mo === now.getMonth() && d === now.getDate(); return '<span class="' + (t ? 't' : wd > 4 ? 'we' : '') + '">' + d + '</span>'; }).join(''); }
$('prev').onclick = () => { mo--; if (mo < 0) { mo = 11; y--; } render(); }; $('next').onclick = () => { mo++; if (mo > 11) { mo = 0; y++; } render(); };
$('today').onclick = () => { y = now.getFullYear(); mo = now.getMonth(); render(); };
let sx = 0; addEventListener('touchstart', (e) => (sx = e.touches[0].clientX)); addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) (dx < 0 ? $('next') : $('prev')).onclick(); });
$('today').onclick();`,
    });

  return list;
});

/* ---------- Calculators and converters ---------- */

add(45, (doc) => {
  const { list, A: A0 } = shelfOf(doc);
  const A = (key, name, icon, color, blurb, about, tags, parts) => A0(key, 'tools', name, icon, color, blurb, about, tags, parts);

  A('ratio', 'Ratio Calculator', 'scale', '#4338ca', '3 : 4 = 12 : 16.',
    'Solve a ratio: if A is to B, what is C to? Handy for recipes, maps and mixing.',
    'ratio calculator proportion a b c d solve scale mixing',
    calc('ratio', 'Ratio Calculator', 'A : B = C : ?',
      f('a', 'A', 3) + f('b', 'B', 4) + f('c', 'C', 12, undefined, true),
      R('s', 'Simplest form of A : B') + M('d', '?'),
      `function go() { const a = v('a'), b = v('b'); const g = (x, y) => (y ? g(y, x % y) : x); const k = Number.isInteger(a) && Number.isInteger(b) && a && b ? g(a, b) : 1; put('s', num(a / k, 4) + ' : ' + num(b / k, 4)); put('d', a ? num(v('c') * b / a, 4) : '–'); }`));

  A('powers', 'Powers and Roots', 'calculator', '#2f6fe4', '2 to the 10th is 1,024.',
    'Raise a number to a power, or take its square or cube root.',
    'powers exponents roots square root cube root calculator',
    calc('powers', 'Powers and Roots', '',
      f('x', 'Number', 2) + f('p', 'Power', 10),
      R('sq', 'Square root') + R('cb', 'Cube root') + M('r', 'Number to the power'),
      `function go() { put('r', num(Math.pow(v('x'), v('p')), 6)); put('sq', num(Math.sqrt(v('x')), 6)); put('cb', num(Math.cbrt(v('x')), 6)); }`));

  A('factors', 'Factors and Primes', 'hash', '#0e7490', '84 = 2 × 2 × 3 × 7.',
    'Is a number prime? See its factors and prime factors.',
    'factors prime numbers factorization divisors maths homework',
    calc('factors', 'Factors and Primes', '',
      f('n', 'Whole number', 84, 'type="number" min="1" step="1" inputmode="numeric"', true),
      R('f', 'Factors') + R('pf', 'Prime factors') + M('p', 'Prime?'),
      `function go() { let n = Math.floor(v('n')); if (n < 1 || n > 1e9) { put('p', '–'); put('f', ''); put('pf', ''); return; } const fs = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { fs.push(i); if (i * i !== n) fs.push(n / i); } fs.sort((a, b) => a - b);
  const pf = []; let m = n; for (let d = 2; d * d <= m; d++) while (m % d === 0) { pf.push(d); m /= d; } if (m > 1) pf.push(m);
  put('p', n === 1 ? 'No' : fs.length === 2 ? 'Yes' : 'No'); put('f', fs.length > 40 ? fs.length + ' factors' : fs.join(', ')); put('pf', pf.join(' × ') || '–'); }`));

  A('gcdlcm', 'GCF and LCM', 'hash', '#6550e8', '12 and 18: GCF 6, LCM 36.',
    'Greatest common factor and least common multiple of two or three numbers.',
    'gcf gcd lcm greatest common factor least common multiple maths',
    calc('gcdlcm', 'GCF and LCM', '',
      f('a', 'First', 12) + f('b', 'Second', 18) + f('c', 'Third (optional)', '', undefined, true),
      R('g', 'Greatest common factor') + M('l', 'Least common multiple'),
      `function go() { const g = (x, y) => (y ? g(y, x % y) : x), l = (x, y) => (x && y ? (x / g(x, y)) * y : 0); const ns = [v('a'), v('b'), v('c')].map(Math.floor).filter((x) => x > 0); if (ns.length < 2) { put('g', '–'); put('l', '–'); return; } put('g', ns.reduce(g)); put('l', ns.reduce(l).toLocaleString()); }`));

  A('triangle', 'Right Triangle', 'ruler', '#ca8a04', 'Sides 3 and 4: the long side is 5.',
    'Find the long side (hypotenuse) of a right triangle, or a missing short side, plus the angles.',
    'right triangle pythagoras hypotenuse calculator sides angles diagonal',
    calc('triangle', 'Right Triangle', 'Leave the side you want blank.',
      f('a', 'Side a', 3) + f('b', 'Side b', 4) + f('c', 'Long side c', '', undefined, true),
      R('A', 'Angle opposite a') + R('B', 'Angle opposite b') + M('x', 'Missing side'),
      `function go() { let a = v('a'), b = v('b'), c = v('c'); if (!c && a && b) { c = Math.hypot(a, b); put('x', 'c = ' + num(c, 4)); } else if (c && a && !b && c > a) { b = Math.sqrt(c * c - a * a); put('x', 'b = ' + num(b, 4)); } else if (c && b && !a && c > b) { a = Math.sqrt(c * c - b * b); put('x', 'a = ' + num(a, 4)); } else { put('x', 'Fill in two sides'); put('A', ''); put('B', ''); return; }
  const deg = (r) => num((r * 180) / Math.PI, 2) + '°'; put('A', deg(Math.asin(a / c))); put('B', deg(Math.asin(b / c))); }`));

  A('circle', 'Circle Calculator', 'target', '#d93f4c', '10 in across: 78.5 sq in.',
    'Area, circumference and radius of a circle from its diameter or radius.',
    'circle calculator area circumference radius diameter pi',
    calc('circle', 'Circle Calculator', '',
      f('d', 'Size', 10) + f('k', 'That is the', '', o([['d', 'Diameter'], ['r', 'Radius'], ['c', 'Circumference']])),
      R('r', 'Radius') + R('dd', 'Diameter') + R('c', 'Circumference') + M('a', 'Area'),
      `function go() { const k = $('k').value, x = v('d'), r = k === 'd' ? x / 2 : k === 'r' ? x : x / (2 * Math.PI); put('r', num(r, 3)); put('dd', num(2 * r, 3)); put('c', num(2 * Math.PI * r, 3)); put('a', num(Math.PI * r * r, 3)); }`));

  A('shapearea', 'Shape Area', 'layout-grid', '#3f7d3a', 'Triangle 10 × 6: 30.',
    'Area of rectangles, triangles, trapezoids and other common shapes.',
    'shape area calculator rectangle triangle trapezoid parallelogram ellipse',
    calc('shapearea', 'Shape Area', '',
      f('s', 'Shape', '', o([['rect', 'Rectangle'], ['tri', 'Triangle'], ['trap', 'Trapezoid'], ['para', 'Parallelogram'], ['ell', 'Ellipse']]), true) + f('a', 'Width or base (or top for trapezoid)', 10) + f('b', 'Height', 6) + f('c', 'Bottom (trapezoid) or 2nd radius (ellipse)', 14, undefined, true),
      M('ar', 'Area'),
      `function go() { const s = $('s').value, a = v('a'), b = v('b'), c = v('c'); const r = s === 'rect' || s === 'para' ? a * b : s === 'tri' ? (a * b) / 2 : s === 'trap' ? ((a + c) / 2) * b : Math.PI * (a / 2) * (c / 2); put('ar', num(r, 3) + ' square units'); }`));

  A('volume', 'Volume Calculator', 'package', '#7c5a3a', 'Box 2 × 3 × 4: 24.',
    'Volume of a box, cylinder, sphere or cone, with litres and gallons if you measure in inches or centimetres.',
    'volume calculator box cylinder sphere cone cubic litres gallons',
    calc('volume', 'Volume Calculator', '',
      f('s', 'Shape', '', o([['box', 'Box'], ['cyl', 'Cylinder'], ['sph', 'Sphere'], ['cone', 'Cone']])) + f('u', 'Measured in', '', o([['in', 'inches'], ['cm', 'cm'], ['ft', 'feet']])) + f('a', 'Length or diameter', 12) + f('b', 'Width (box)', 10) + f('c', 'Height', 8, undefined, true),
      R('l', 'Litres') + R('g', 'US gallons') + M('v', 'Volume'),
      `function go() { const s = $('s').value, a = v('a'), b = v('b'), c = v('c'), r = a / 2; const V = s === 'box' ? a * b * c : s === 'cyl' ? Math.PI * r * r * c : s === 'sph' ? (4 / 3) * Math.PI * r * r * r : (Math.PI * r * r * c) / 3;
  const u = $('u').value, L = V * (u === 'in' ? 0.016387 : u === 'cm' ? 0.001 : 28.3168); put('v', num(V, 2) + ' cubic ' + u); put('l', num(L, 2)); put('g', num(L / 3.78541, 2)); }`));

  A('shoesizes', 'Shoe Sizes', 'footprints', '#c2417a', 'US men’s 10 is EU 44.',
    'Convert shoe sizes between US, UK and EU, for men and women.',
    'shoe size converter us uk eu european mens womens chart',
    calc('shoesizes', 'Shoe Sizes', 'Brands vary. Try them on if you can.',
      f('g', 'For', '', o([['m', 'Men'], ['w', 'Women']])) + f('us', 'US size', 10),
      R('uk', 'UK') + R('cm', 'Foot length') + M('eu', 'EU'),
      `function go() { const w = $('g').value === 'w', us = v('us'), uk = w ? us - 2 : us - 1, eu = Math.round(w ? us + 31 : us + 33.5), cm = ((us + (w ? 22.5 : 24)) / 3) * 2.54; put('uk', num(uk)); put('eu', eu); put('cm', 'about ' + num(cm) + ' cm'); }`));

  A('pressure', 'Pressure Converter', 'gauge', '#23201b', '32 psi is 2.2 bar.',
    'Convert pressure between psi, bar, kPa and atmospheres. Handy for tires and bike pumps.',
    'pressure converter psi bar kpa atm tire pressure units',
    calc('pressure', 'Pressure Converter', '',
      f('x', 'Value', 32) + f('u', 'Unit', '', o([['psi', 'psi'], ['bar', 'bar'], ['kpa', 'kPa'], ['atm', 'atm']])),
      R('psi', 'psi') + R('bar', 'bar') + R('kpa', 'kPa') + R('atm', 'atm'),
      `function go() { const K = { psi: 6.89476, bar: 100, kpa: 1, atm: 101.325 }, k = v('x') * K[$('u').value]; Object.keys(K).forEach((u) => put(u, num(k / K[u], 3))); }`));

  A('speedconv', 'Speed Converter', 'gauge', '#ea7a24', '60 mph is 97 km/h.',
    'Convert speeds between mph, km/h, knots and metres per second, and running pace.',
    'speed converter mph kmh knots m/s pace per mile convert',
    calc('speedconv', 'Speed Converter', '',
      f('x', 'Speed', 60) + f('u', 'Unit', '', o([['mph', 'mph'], ['kmh', 'km/h'], ['kn', 'knots'], ['ms', 'm/s']])),
      R('mph', 'mph') + R('kmh', 'km/h') + R('kn', 'knots') + R('ms', 'm/s') + R('pace', 'Pace per mile'),
      `function go() { const K = { mph: 0.44704, kmh: 0.277778, kn: 0.514444, ms: 1 }, ms = v('x') * K[$('u').value]; Object.keys(K).forEach((u) => put(u, num(ms / K[u], 2)));
  const mph = ms / 0.44704; if (mph > 0) { const p = 3600 / mph; put('pace', Math.floor(p / 60) + ':' + String(Math.round(p % 60)).padStart(2, '0')); } else put('pace', '–'); }`));

  A('fueleconomy', 'Fuel Economy Converter', 'car', '#3f7d3a', '30 mpg is 7.8 L/100 km.',
    'Convert between US mpg, UK mpg, L/100 km and km per litre.',
    'fuel economy converter mpg l/100km km per litre uk us',
    calc('fueleconomy', 'Fuel Economy Converter', '',
      f('x', 'Value', 30) + f('u', 'Unit', '', o([['us', 'US mpg'], ['uk', 'UK mpg'], ['l', 'L/100 km'], ['kml', 'km per litre']])),
      R('us', 'US mpg') + R('uk', 'UK mpg') + R('l', 'L/100 km') + R('kml', 'km per litre'),
      `function go() { const x = v('x'), u = $('u').value; if (!x) return; const kml = u === 'us' ? x * 0.425144 : u === 'uk' ? x * 0.354006 : u === 'l' ? 100 / x : x;
  put('us', num(kml / 0.425144)); put('uk', num(kml / 0.354006)); put('l', num(100 / kml)); put('kml', num(kml)); }`));

  A('datasize', 'Data Size Converter', 'hash', '#4338ca', '1.5 GB is 1,536 MB.',
    'Convert between bytes, KB, MB, GB and TB (in 1,024 steps, as phones and computers show).',
    'data size converter bytes kb mb gb tb storage file size',
    calc('datasize', 'Data Size Converter', 'Using 1,024 steps.',
      f('x', 'Size', 1.5) + f('u', 'Unit', '', o([['3', 'GB'], ['2', 'MB'], ['1', 'KB'], ['4', 'TB'], ['0', 'bytes']])),
      R('b', 'Bytes') + R('kb', 'KB') + R('mb', 'MB') + R('gb', 'GB') + R('tb', 'TB'),
      `function go() { const b = v('x') * Math.pow(1024, +$('u').value); ['b', 'kb', 'mb', 'gb', 'tb'].forEach((k, i) => put(k, num(b / Math.pow(1024, i), 4))); }`));

  A('areaconv', 'Area Converter', 'map', '#0f8a7e', '1 acre is 43,560 sq ft.',
    'Convert land and floor areas: square feet, square metres, acres and hectares.',
    'area converter square feet metres acres hectares land convert',
    calc('areaconv', 'Area Converter', '',
      f('x', 'Area', 1) + f('u', 'Unit', '', o([['ac', 'acres'], ['ha', 'hectares'], ['ft', 'sq ft'], ['m', 'sq m'], ['mi', 'sq miles'], ['km', 'sq km']])),
      R('ft', 'Square feet') + R('m', 'Square metres') + R('ac', 'Acres') + R('ha', 'Hectares') + R('mi', 'Square miles') + R('km', 'Square km'),
      `function go() { const K = { ft: 0.092903, m: 1, ac: 4046.86, ha: 10000, mi: 2589988, km: 1e6 }, m = v('x') * K[$('u').value]; Object.keys(K).forEach((u) => put(u, num(m / K[u], 4))); }`));

  A('timeunits', 'Time Units', 'clock', '#6550e8', '10,000 minutes is about 7 days.',
    'Convert between seconds, minutes, hours, days, weeks and years.',
    'time units converter seconds minutes hours days weeks years convert',
    calc('timeunits', 'Time Units', '',
      f('x', 'Amount', 10000) + f('u', 'Unit', '', o([['60', 'minutes'], ['1', 'seconds'], ['3600', 'hours'], ['86400', 'days'], ['604800', 'weeks'], ['31557600', 'years']])),
      R('s', 'Seconds') + R('m', 'Minutes') + R('h', 'Hours') + R('d', 'Days') + R('w', 'Weeks') + R('y', 'Years'),
      `function go() { const s = v('x') * +$('u').value; [['s', 1], ['m', 60], ['h', 3600], ['d', 86400], ['w', 604800], ['y', 31557600]].forEach(([k, d]) => put(k, num(s / d, 3))); }`));

  A('hoursdecimal', 'Hours to Decimal', 'clock', '#0e7490', '7 h 45 min is 7.75 hours.',
    'Turn hours and minutes into decimal hours for timesheets and invoices, and back.',
    'hours to decimal convert minutes timesheet payroll invoice',
    calc('hoursdecimal', 'Hours to Decimal', '',
      f('h', 'Hours', 7) + f('m', 'Minutes', 45) + f('dec', 'Or decimal hours', '', undefined, true),
      R('back', 'Decimal to hours and minutes') + M('d', 'Decimal hours'),
      `function go() { put('d', num(v('h') + v('m') / 60, 2)); const x = v('dec'); put('back', x ? Math.floor(x) + ' h ' + Math.round((x % 1) * 60) + ' min' : '–'); }`));

  A('militarytime', '24-Hour Time', 'clock', '#23201b', '1900 is 7:00 pm.',
    'Convert between 24-hour (military) time and 12-hour time.',
    '24 hour time military time converter 12 hour am pm',
    calc('militarytime', '24-Hour Time', '',
      f('t', '24-hour time, e.g. 1930', '1930', TXT + ' inputmode="numeric"', true),
      M('r', '12-hour time'),
      `function go() { const s = $('t').value.replace(/[^0-9]/g, '').padStart(4, '0').slice(-4), h = +s.slice(0, 2), m = +s.slice(2); if (h > 23 || m > 59) { put('r', 'Not a time'); return; } put('r', ((h + 11) % 12 + 1) + ':' + String(m).padStart(2, '0') + (h < 12 ? ' am' : ' pm')); }`));

  A('unixtime', 'Unix Timestamp', 'hash', '#2f6fe4', '1735689600 is Jan 1, 2025.',
    'Convert a Unix timestamp (seconds since 1970) to a date, or see the timestamp right now.',
    'unix timestamp epoch converter date seconds milliseconds developer',
    calc('unixtime', 'Unix Timestamp', '',
      f('t', 'Timestamp (seconds or ms)', 1735689600, 'type="number" inputmode="numeric"', true),
      R('utc', 'UTC') + R('now', 'Right now') + M('loc', 'Your time'),
      `function go() { let t = v('t'); if (t > 1e12) t = t / 1000; const d = new Date(t * 1000); put('loc', isNaN(d) ? '–' : d.toLocaleString()); put('utc', isNaN(d) ? '–' : d.toUTCString()); put('now', String(Math.floor(Date.now() / 1000))); }`));

  A('shiftrotation', 'Shift Rotation', 'repeat', '#d93f4c', 'On shift: Tue, Wed. Off Thu–Sat.',
    'For rotating shifts, like 4 on and 4 off: enter a day you started, and see which of the next days you work.',
    'shift rotation schedule 4 on 4 off rotating shifts work days calendar nurse',
    calc('shiftrotation', 'Shift Rotation', '',
      f('s', 'First day of a stretch on', '', 'type="date"', true) + f('on', 'Days on', 4) + f('off', 'Days off', 4),
      '<div id="cal" style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px"></div>',
      `function go() { const st = $('s').value ? toDate($('s').value) : new Date(), on = Math.max(1, v('on')), off = Math.max(0, v('off')), cy = on + off, t = new Date(); t.setHours(0, 0, 0, 0); let h = '';
  for (let i = 0; i < 28; i++) { const d = new Date(t); d.setDate(t.getDate() + i); const k = ((Math.round((d - st) / 864e5) % cy) + cy) % cy, w = k < on; h += '<div style="text-align:center;padding:6px 0;border-radius:4px;font-size:13px;' + (w ? 'background:var(--accent);color:#fff;font-weight:600' : 'background:rgba(35,32,27,.06)') + '">' + d.toLocaleDateString(undefined, { weekday: 'narrow' }) + '<br>' + d.getDate() + '</div>'; }
  $('cal').innerHTML = h; }`, '.res #cal{display:grid}.res #cal div{display:block}'));

  A('timesheet', 'Timesheet', 'calendar-check', '#3f7d3a', '8:30 to 5:15, 30 min lunch: 8.25 h.',
    'Hours worked from start and end times, minus breaks, with pay.',
    'timesheet hours worked calculator start end break lunch pay',
    calc('timesheet', 'Timesheet', '',
      f('s', 'Start', '08:30', 'type="time"') + f('e', 'End', '17:15', 'type="time"') + f('b', 'Break (minutes)', 30) + f('r', 'Pay rate ($/h)', 0),
      R('pay', 'Pay') + M('h', 'Hours worked'),
      `function go() { const p = (x) => { const [h, m] = (x || '0:0').split(':').map(Number); return h * 60 + m; }; let m = p($('e').value) - p($('s').value); if (m < 0) m += 1440; m -= v('b'); m = Math.max(0, m); put('h', Math.floor(m / 60) + ' h ' + (m % 60) + ' min (' + num(m / 60, 2) + ')'); put('pay', v('r') ? $$(m / 60 * v('r')) : '–'); }`));

  A('weightedavg', 'Weighted Average', 'chart-bar', '#6550e8', 'Tests 50%, homework 30%…',
    'A weighted average, like a course grade where tests, homework and projects count for different amounts.',
    'weighted average grade calculator percent weights categories course',
    calc('weightedavg', 'Weighted Average', 'Score and weight (%) for each part.',
      f('a', 'Score 1', 88) + f('wa', 'Weight 1 (%)', 50) + f('b', 'Score 2', 95) + f('wb', 'Weight 2 (%)', 30) + f('c', 'Score 3', 78) + f('wc', 'Weight 3 (%)', 20) + f('d', 'Score 4', '') + f('wd', 'Weight 4 (%)', ''),
      R('tw', 'Weights add up to') + M('avg', 'Weighted average'),
      `function go() { const P = [['a', 'wa'], ['b', 'wb'], ['c', 'wc'], ['d', 'wd']].filter(([s, w]) => v(w)); const tw = P.reduce((t, [, w]) => t + v(w), 0); put('tw', num(tw) + '%'); put('avg', tw ? num(P.reduce((t, [s, w]) => t + v(s) * v(w), 0) / tw, 2) : '–'); }`));

  A('finalgrade', 'Final Exam Grade Needed', 'graduation-cap', '#d93f4c', 'You need 84% on the final.',
    'What you need on the final exam to get the course grade you want.',
    'final exam grade needed calculator what do i need score course',
    calc('finalgrade', 'Final Exam Grade Needed', '',
      f('c', 'Current grade (%)', 86) + f('w', 'Final is worth (%)', 25) + f('g', 'Grade you want (%)', 85, undefined, true),
      M('n', 'You need'),
      `function go() { const w = v('w') / 100; if (!w) { put('n', '–'); return; } const n = (v('g') - v('c') * (1 - w)) / w; put('n', n <= 0 ? 'You’re already there' : n > 100 ? num(n, 1) + '% (out of reach)' : num(n, 1) + '%'); }`));

  A('readingtime', 'Reading Time', 'book-open', '#0e7490', '2,000 words: 8 min to read.',
    'How long a text takes to read silently, or to say out loud as a speech.',
    'reading time words minutes speech length speaking time calculator',
    calc('readingtime', 'Reading Time', 'About 238 words a minute reading, 140 speaking.',
      f('w', 'Words', 2000, undefined, true),
      R('s', 'To say out loud') + M('r', 'To read'),
      `function go() { const f = (m) => (m < 1 ? Math.round(m * 60) + ' s' : Math.floor(m) + ' min ' + (Math.round((m % 1) * 60) ? Math.round((m % 1) * 60) + ' s' : '')); put('r', f(v('w') / 238)); put('s', f(v('w') / 140)); }`));

  A('printsize', 'Print Size', 'image', '#c2417a', '4000 × 3000 px: sharp at 13 × 10 in.',
    'How big a photo can be printed sharply, from its pixel size.',
    'print size photo pixels dpi resolution how big can i print',
    calc('printsize', 'Print Size', '300 DPI is sharp, 150 is fine on a wall.',
      f('w', 'Width (px)', 4000) + f('h', 'Height (px)', 3000) + f('d', 'Quality', '', o([['300', '300 DPI (sharp)'], ['200', '200 DPI (good)'], ['150', '150 DPI (wall)']])),
      R('cm', 'In cm') + M('in', 'Print up to'),
      `function go() { const d = +$('d').value, w = v('w') / d, h = v('h') / d; put('in', num(w) + ' × ' + num(h) + ' in'); put('cm', num(w * 2.54) + ' × ' + num(h * 2.54) + ' cm'); }`));

  A('videosize', 'Video File Size', 'film', '#7c5a3a', '10 min of 4K: about 2.6 GB.',
    'Roughly how much space a video takes at common phone quality settings.',
    'video file size storage 4k 1080p minutes gb phone recording',
    calc('videosize', 'Video File Size', 'Rough. Depends on the phone and scene.',
      f('m', 'Minutes', 10) + f('q', 'Quality', '', o([['35', '4K 30 fps'], ['60', '4K 60 fps'], ['16', '1080p 60 fps'], ['10', '1080p 30 fps'], ['5', '720p']])),
      M('s', 'About'),
      `function go() { const mb = (+$('q').value * 60 * v('m')) / 8; put('s', mb >= 1024 ? num(mb / 1024, 1) + ' GB' : num(mb, 0) + ' MB'); }`));

  A('photosfit', 'How Many Photos Fit', 'camera', '#2f6fe4', '64 GB free: about 16,000 photos.',
    'Roughly how many photos or minutes of video fit in your free storage.',
    'how many photos fit storage free space gb phone memory',
    calc('photosfit', 'How Many Photos Fit', 'Rough averages.',
      f('g', 'Free space (GB)', 64) + f('p', 'Photo size', '', o([['3.5', 'Typical phone photo'], ['25', 'RAW / ProRAW'], ['1.5', 'Compressed']])),
      R('v', 'Or 1080p video') + M('n', 'Photos'),
      `function go() { const mb = v('g') * 1024; put('n', Math.floor(mb / +$('p').value).toLocaleString()); put('v', num(mb / (10 * 60 / 8), 0) + ' minutes'); }`));

  A('batterylife', 'Battery Life', 'zap', '#ca8a04', '10,000 mAh charges a phone about 2 times.',
    'How long a battery lasts at a given draw, or how many phone charges a power bank gives.',
    'battery life calculator mah power bank charges hours runtime',
    calc('batterylife', 'Battery Life', 'Power banks lose about a third to heat and voltage.',
      f('c', 'Battery or bank (mAh)', 10000) + f('d', 'Device draws (mA)', 500) + f('p', 'Phone battery (mAh)', 3500, undefined, true),
      R('h', 'Runs for') + M('ch', 'Phone charges'),
      `function go() { put('h', v('d') ? num(v('c') / v('d'), 1) + ' hours' : '–'); put('ch', v('p') ? num((v('c') * 0.65) / v('p'), 1) : '–'); }`));

  A('power', 'Watts, Volts, Amps', 'zap', '#d93f4c', '1,500 W at 120 V is 12.5 A.',
    'Work out watts, volts or amps from the other two. Check a circuit isn’t overloaded.',
    'watts volts amps calculator power current circuit breaker load',
    calc('power', 'Watts, Volts, Amps', 'Leave one blank. A 15 A circuit handles about 1,800 W.',
      f('w', 'Watts', 1500) + f('vv', 'Volts', 120) + f('a', 'Amps', '', undefined, true),
      M('r', 'Answer'),
      `function go() { const w = v('w'), V = v('vv'), a = v('a'); if (w && V && !a) put('r', num(w / V, 2) + ' amps'); else if (w && a && !V) put('r', num(w / a, 2) + ' volts'); else if (V && a && !w) put('r', num(V * a, 2) + ' watts'); else put('r', 'Fill in two of the three'); }`));

  A('solar', 'Solar Panel Estimate', 'sun', '#ea7a24', 'About 7 kW of panels.',
    'A rough estimate of solar panel size from your electricity use and sun hours.',
    'solar panel estimate system size kw kwh sun hours how many panels',
    calc('solar', 'Solar Panel Estimate', 'A rough first guess. Get a proper quote.',
      f('k', 'Electricity used (kWh/month)', 900) + f('s', 'Peak sun hours a day', 4.5) + f('p', 'Panel size (W)', 400),
      R('n', 'Panels') + M('kw', 'System size'),
      `function go() { const kw = v('k') / 30 / Math.max(0.1, v('s')) / 0.8; put('kw', num(kw, 1) + ' kW'); put('n', v('p') ? Math.ceil((kw * 1000) / v('p')) + ' panels' : '–'); }`));

  A('generator', 'Generator Size', 'zap', '#23201b', 'Fridge, furnace, lights: 5,500 W.',
    'Add up what you’d run in an outage to choose a generator size, including the start-up surge.',
    'generator size calculator watts running starting surge power outage',
    calc('generator', 'Generator Size', 'Running watts; surge for the biggest motor.',
      f('fr', 'Fridge (≈700 W)', 1, 'type="number" min="0" step="1" inputmode="numeric"') + f('fu', 'Furnace fan (≈800 W)', 1, 'type="number" min="0" step="1" inputmode="numeric"') + f('sp', 'Sump pump (≈1,000 W)', 0, 'type="number" min="0" step="1" inputmode="numeric"') + f('li', 'Lights (≈100 W per room)', 4, 'type="number" min="0" step="1" inputmode="numeric"') + f('ot', 'Other watts', 300, undefined, true),
      R('run', 'Running watts') + M('g', 'Generator at least'),
      `function go() { const run = v('fr') * 700 + v('fu') * 800 + v('sp') * 1000 + v('li') * 100 + v('ot'); const surge = Math.max(v('fr') ? 1400 : 0, v('fu') ? 1600 : 0, v('sp') ? 2000 : 0); put('run', run.toLocaleString() + ' W'); put('g', Math.ceil((run + surge) / 500) * 500 + ' W'); }`));

  A('flowrate', 'Water Flow Rate', 'droplets', '#0e7490', '2.1 gallons a minute.',
    'Time how long it takes to fill a bucket to find a tap or shower’s flow rate.',
    'water flow rate gpm bucket test shower tap gallons per minute',
    calc('flowrate', 'Water Flow Rate', 'Fill a bucket and time it.',
      f('g', 'Bucket (gallons)', 1) + f('s', 'Seconds to fill', 28),
      R('lpm', 'Litres a minute') + M('gpm', 'Gallons a minute'),
      `function go() { const gpm = v('s') ? (v('g') / v('s')) * 60 : 0; put('gpm', num(gpm, 2)); put('lpm', num(gpm * 3.785, 1)); }`));

  A('rainbarrel', 'Rainwater', 'umbrella', '#2f6fe4', '1 inch on 1,000 sq ft: 623 gallons.',
    'How much rainwater a roof collects from a storm.',
    'rainwater harvest rain barrel roof gallons collect inches storm',
    calc('rainbarrel', 'Rainwater', '',
      f('a', 'Roof area (sq ft)', 1000) + f('r', 'Rain (inches)', 1),
      R('b', '55-gallon barrels') + M('g', 'Gallons'),
      `function go() { const g = v('a') * v('r') * 0.623; put('g', num(g, 0)); put('b', num(g / 55, 1)); }`));

  A('gravel', 'Gravel and Soil', 'package', '#7c5a3a', '2.5 cubic yards of gravel.',
    'How much gravel, sand or topsoil to order for an area and depth.',
    'gravel sand topsoil calculator cubic yards tons area depth landscaping',
    calc('gravel', 'Gravel and Soil', '',
      f('l', 'Length (ft)', 20) + f('w', 'Width (ft)', 10) + f('d', 'Depth (in)', 4) + f('m', 'Material', '', o([['1.4', 'Gravel'], ['1.35', 'Sand'], ['1.1', 'Topsoil']])),
      R('t', 'Weight') + R('b', 'Or 0.5 cu ft bags') + M('y', 'Cubic yards'),
      `function go() { const cf = v('l') * v('w') * v('d') / 12, y = cf / 27; put('y', num(y, 2)); put('t', num(y * +$('m').value, 1) + ' tons'); put('b', Math.ceil(cf / 0.5) + ' bags'); }`));

  A('deckboards', 'Deck Boards', 'hammer', '#b45309', '68 boards for a 12 × 16 deck.',
    'How many deck boards and screws a deck needs.',
    'deck boards calculator decking how many boards screws joists',
    calc('deckboards', 'Deck Boards', 'Plus about 10% for waste.',
      f('l', 'Deck length along boards (ft)', 16) + f('w', 'Deck width (ft)', 12) + f('bl', 'Board length (ft)', 16) + f('bw', 'Board width (in)', 5.5),
      R('s', 'Screws (2 per joist, 16 in centres)') + M('n', 'Boards'),
      `function go() { const rows = Math.ceil((v('w') * 12) / (v('bw') + 0.1875)), per = Math.ceil(v('l') / Math.max(1, v('bl'))), n = Math.ceil(rows * per * 1.1); put('n', n); put('s', Math.ceil(rows * (Math.floor((v('l') * 12) / 16) + 1) * 2 * 1.05).toLocaleString()); }`));

  A('drywall', 'Drywall Sheets', 'layout-grid', '#23201b', '12 × 12 room: 16 sheets.',
    'How many 4 × 8 drywall sheets a room needs, walls and ceiling.',
    'drywall sheets calculator sheetrock 4x8 room walls ceiling how many',
    calc('drywall', 'Drywall Sheets', 'Plus 10% for waste.',
      f('l', 'Room length (ft)', 12) + f('w', 'Room width (ft)', 12) + f('h', 'Wall height (ft)', 8) + f('c', 'Ceiling too?', '', o([['1', 'Yes'], ['0', 'No']])),
      R('a', 'Area') + M('n', '4 × 8 sheets'),
      `function go() { const a = 2 * (v('l') + v('w')) * v('h') + (+$('c').value ? v('l') * v('w') : 0); put('a', num(a, 0) + ' sq ft'); put('n', Math.ceil((a / 32) * 1.1)); }`));

  A('roofing', 'Roofing Squares', 'house', '#d93f4c', '24 squares, 72 bundles.',
    'Roof area in squares (100 sq ft) and shingle bundles, from the house footprint and pitch.',
    'roofing squares shingles bundles calculator roof area pitch',
    calc('roofing', 'Roofing Squares', 'Plus 10–15% waste.',
      f('l', 'House length (ft)', 50) + f('w', 'House width (ft)', 30) + f('o', 'Overhang (ft)', 1) + f('p', 'Pitch', '', o([['1.118', '6/12'], ['1.054', '4/12'], ['1.202', '8/12'], ['1.302', '10/12'], ['1.414', '12/12']])),
      R('a', 'Roof area') + R('b', 'Bundles (3 a square)') + M('s', 'Squares'),
      `function go() { const a = (v('l') + 2 * v('o')) * (v('w') + 2 * v('o')) * +$('p').value * 1.1; put('a', num(a, 0) + ' sq ft'); put('s', num(a / 100, 1)); put('b', Math.ceil((a / 100) * 3)); }`));

  A('stairs', 'Stair Calculator', 'ruler', '#4338ca', '14 steps of 7.3 in.',
    'Number of steps, riser height and run for a set of stairs.',
    'stair calculator steps riser height tread run stringer',
    calc('stairs', 'Stair Calculator', 'Comfortable risers are about 7 in.',
      f('h', 'Total rise (in)', 102) + f('t', 'Tread depth (in)', 10),
      R('r', 'Each riser') + R('run', 'Total run') + M('n', 'Steps'),
      `function go() { const n = Math.max(1, Math.round(v('h') / 7)); put('n', n + ' risers, ' + (n - 1) + ' treads'); put('r', num(v('h') / n, 2) + ' in'); put('run', num(((n - 1) * v('t')) / 12, 1) + ' ft'); }`));

  A('slope', 'Slope and Grade', 'mountain', '#3f7d3a', '1 in 12: a wheelchair ramp.',
    'Slope as a percent, angle and ratio, from rise and run.',
    'slope grade calculator percent angle ratio rise run ramp drainage',
    calc('slope', 'Slope and Grade', '',
      f('r', 'Rise', 1) + f('n', 'Run', 12),
      R('a', 'Angle') + R('rt', 'Ratio') + M('p', 'Grade'),
      `function go() { const p = v('n') ? (v('r') / v('n')) * 100 : 0; put('p', num(p, 2) + '%'); put('a', num((Math.atan2(v('r'), v('n')) * 180) / Math.PI, 2) + '°'); put('rt', v('r') ? '1 in ' + num(v('n') / v('r'), 2) : '–'); }`));

  return list;
});

/* ---------- More calculators, references and text tools ---------- */

add(45, (doc) => {
  const { list, A: A0 } = shelfOf(doc);
  const A = (key, name, icon, color, blurb, about, tags, parts) => A0(key, 'tools', name, icon, color, blurb, about, tags, parts);
  const G = (key, name, icon, color, blurb, about, tags, sub, sections, note) => A(key, name, icon, color, blurb, about, tags, ref({ title: name, sub, sections, note }));
  const TA = 'textarea{width:100%;min-height:150px;font:inherit;font-size:16px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule);margin-top:10px;box-sizing:border-box}';

  A('bricks', 'Brick Calculator', 'layout-grid', '#d93f4c', '100 sq ft: about 690 bricks.',
    'How many bricks or pavers for a wall or patio, with mortar bags.',
    'brick calculator pavers wall patio how many bricks mortar',
    calc('bricks', 'Brick Calculator', 'Standard bricks with 3/8 in joints. Plus 5–10% waste.',
      f('a', 'Area (sq ft)', 100) + f('k', 'Type', '', o([['6.9', 'Standard brick (wall)'], ['4.5', '4 × 8 in paver'], ['1', '12 × 12 in paver']])),
      R('m', 'Mortar (80 lb bags)') + M('n', 'Bricks'),
      `function go() { const n = Math.ceil(v('a') * +$('k').value * 1.05); put('n', n.toLocaleString()); put('m', $('k').value === '6.9' ? Math.ceil(n / 40) + ' bags' : 'Not needed (sand-set)'); }`));

  A('grassseed', 'Grass Seed', 'sprout', '#3f7d3a', '5,000 sq ft: 20 lb of seed.',
    'How much grass seed for a new lawn or for overseeding.',
    'grass seed calculator lawn pounds overseed new lawn square feet',
    calc('grassseed', 'Grass Seed', 'Check your seed bag’s own rate.',
      f('a', 'Lawn area (sq ft)', 5000) + f('k', 'Job', '', o([['4', 'New lawn'], ['2', 'Overseeding']])),
      M('lb', 'Seed'),
      `function go() { put('lb', num((v('a') / 1000) * +$('k').value, 1) + ' lb'); }`));

  A('dimweight', 'Shipping Box Weight', 'package', '#7c5a3a', 'Billed as 12 lb, not 4.',
    'Carriers charge by the larger of the real weight and the box’s size (dimensional weight). See which you’ll pay for.',
    'dimensional weight shipping box size billed weight ups fedex divisor',
    calc('dimweight', 'Shipping Box Weight', 'Using the common 139 divisor (inches, pounds).',
      f('l', 'Length (in)', 16) + f('w', 'Width (in)', 12) + f('h', 'Height (in)', 8) + f('wt', 'Actual weight (lb)', 4),
      R('dw', 'Dimensional weight') + M('b', 'Billed as'),
      `function go() { const dw = Math.ceil((v('l') * v('w') * v('h')) / 139); put('dw', dw + ' lb'); put('b', Math.max(dw, Math.ceil(v('wt'))) + ' lb'); }`));

  A('dewpoint', 'Dew Point', 'droplet', '#0e7490', '75°F, 60% humidity: dew point 60°F.',
    'Dew point from temperature and humidity. Over 65°F feels muggy.',
    'dew point calculator humidity temperature muggy comfort',
    calc('dewpoint', 'Dew Point', '',
      f('t', 'Temperature (°F)', 75) + f('h', 'Humidity (%)', 60),
      R('feel', 'Feels') + M('d', 'Dew point'),
      `function go() { const c = (v('t') - 32) * 5 / 9, a = 17.27, b = 237.7, g = (a * c) / (b + c) + Math.log(Math.max(1, v('h')) / 100), dc = (b * g) / (a - g), df = dc * 9 / 5 + 32;
  put('d', num(df, 0) + '°F (' + num(dc, 0) + '°C)'); put('feel', df < 55 ? 'Dry and comfortable' : df < 65 ? 'A bit sticky' : df < 70 ? 'Muggy' : 'Oppressive'); }`));

  A('boilingpoint', 'Boiling Point at Altitude', 'mountain', '#6550e8', 'Denver: water boils at 202°F.',
    'The temperature water boils at your altitude, which changes cooking times.',
    'boiling point altitude elevation water temperature high altitude cooking',
    calc('boilingpoint', 'Boiling Point at Altitude', '',
      f('e', 'Elevation (ft)', 5280, undefined, true),
      R('c', 'In Celsius') + M('f', 'Water boils at'),
      `function go() { const f = 212 - v('e') / 500; put('f', num(f, 1) + '°F'); put('c', num((f - 32) * 5 / 9, 1) + '°C'); }`));

  A('sunrise', 'Sunrise and Sunset', 'sun', '#ea7a24', 'Sunrise 7:16, sunset 4:32.',
    'Sunrise, sunset and day length for any place and date, from its latitude and longitude. Times show in your phone’s time zone.',
    'sunrise sunset times day length latitude longitude daylight golden hour',
    calc('sunrise', 'Sunrise and Sunset', 'Search your town’s coordinates. West and south are negative.',
      f('la', 'Latitude', 40.71) + f('lo', 'Longitude', -74.01) + f('d', 'Date', '', DATE, true),
      R('up', 'Sunrise') + R('dn', 'Sunset') + R('gh', 'Golden hour starts') + M('len', 'Day length'),
      `function go() { const d = $('d').value ? toDate($('d').value) : new Date(), y = d.getFullYear(), N = Math.round((Date.UTC(y, d.getMonth(), d.getDate()) - Date.UTC(y, 0, 0)) / 864e5), R = Math.PI / 180, lat = v('la'), lo = parseFloat($('lo').value) || 0, lh = lo / 15;
  const sun = (rise) => { const t = N + ((rise ? 6 : 18) - lh) / 24, Mm = 0.9856 * t - 3.289; let L = (Mm + 1.916 * Math.sin(Mm * R) + 0.02 * Math.sin(2 * Mm * R) + 282.634 + 360) % 360;
    let RA = (Math.atan(0.91764 * Math.tan(L * R)) / R + 360) % 360; RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
    const sd = 0.39782 * Math.sin(L * R), cd = Math.cos(Math.asin(sd)), ch = (Math.cos(90.833 * R) - sd * Math.sin(lat * R)) / (cd * Math.cos(lat * R)); if (ch > 1 || ch < -1) return null;
    const H = (rise ? 360 - Math.acos(ch) / R : Math.acos(ch) / R) / 15, T = H + RA - 0.06571 * t - 6.622; return (((T - lh) % 24) + 24) % 24; };
  const at = (u) => new Date(Date.UTC(y, d.getMonth(), d.getDate()) + u * 36e5), tm = (x) => x.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const a = sun(true), b = sun(false); if (a == null || b == null) { put('up', '–'); put('dn', '–'); put('gh', '–'); put('len', 'No sunrise or sunset that day'); return; }
  let up = at(a), dn = at(b); if (dn < up) dn = new Date(+dn + 864e5); put('up', tm(up)); put('dn', tm(dn)); put('gh', tm(new Date(+dn - 36e5))); const m = Math.round((dn - up) / 6e4); put('len', Math.floor(m / 60) + ' h ' + (m % 60) + ' min'); }`));

  A('distancelatlon', 'Distance Between Places', 'map-pin', '#2f6fe4', 'New York to London: 3,459 miles.',
    'The straight-line (as the crow flies) distance between two places from their coordinates.',
    'distance between two places coordinates latitude longitude as the crow flies haversine',
    calc('distancelatlon', 'Distance Between Places', 'West and south are negative.',
      f('a', 'From latitude', 40.71) + f('b', 'From longitude', -74.01) + f('c', 'To latitude', 51.51) + f('d', 'To longitude', -0.13),
      R('km', 'Kilometres') + M('mi', 'Miles'),
      `function go() { const R = Math.PI / 180, p = (id) => parseFloat($(id).value) || 0; const la1 = p('a') * R, la2 = p('c') * R, dl = (p('d') - p('b')) * R, dp = la2 - la1;
  const h = Math.sin(dp / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dl / 2) ** 2, km = 2 * 6371 * Math.asin(Math.sqrt(h)); put('km', num(km, 0)); put('mi', num(km / 1.60934, 0)); }`));

  A('coords', 'Coordinates Converter', 'compass', '#0f8a7e', '40.7128° is 40° 42′ 46″.',
    'Convert map coordinates between decimal degrees and degrees, minutes and seconds.',
    'coordinates converter decimal degrees dms minutes seconds gps latitude longitude',
    calc('coords', 'Coordinates Converter', '',
      f('x', 'Decimal degrees', 40.7128) + f('d', 'Or degrees', '') + f('m', 'Minutes', '') + f('s', 'Seconds', ''),
      R('dec', 'Degrees, minutes, seconds → decimal') + M('dms', 'Decimal → degrees, minutes, seconds'),
      `function go() { const x = parseFloat($('x').value); if (!isNaN(x)) { const a = Math.abs(x), D = Math.floor(a), m = Math.floor((a - D) * 60), s = ((a - D) * 60 - m) * 60; put('dms', (x < 0 ? '−' : '') + D + '° ' + m + '′ ' + num(s, 1) + '″'); } else put('dms', '–');
  const d = parseFloat($('d').value); put('dec', isNaN(d) ? '–' : num((d < 0 ? -1 : 1) * (Math.abs(d) + v('m') / 60 + v('s') / 3600), 6) + '°'); }`));

  A('odds', 'Odds Calculator', 'dice-5', '#c2417a', '1 in 6, 10 tries: 84% chance.',
    'The chance something happens at least once if you try several times.',
    'odds probability chance at least once tries calculator percent',
    calc('odds', 'Odds Calculator', '',
      f('a', 'Chance each time: 1 in', 6) + f('n', 'Tries', 10),
      R('each', 'Each time') + R('never', 'Never happens') + M('p', 'At least once'),
      `function go() { const p = v('a') ? 1 / v('a') : 0, q = Math.pow(1 - p, v('n')); put('each', num(p * 100, 2) + '%'); put('never', num(q * 100, 2) + '%'); put('p', num((1 - q) * 100, 2) + '%'); }`));

  A('planetweight', 'Weight on Other Planets', 'globe', '#6550e8', '150 lb on Earth, 25 on the Moon.',
    'What you’d weigh on the Moon and the other planets.',
    'weight on other planets moon mars jupiter gravity kids space',
    calc('planetweight', 'Weight on Other Planets', '',
      f('w', 'Weight on Earth', 150, undefined, true),
      R('mo', 'Moon') + R('me', 'Mercury') + R('ve', 'Venus') + R('ma', 'Mars') + R('ju', 'Jupiter') + R('sa', 'Saturn') + R('ur', 'Uranus') + R('ne', 'Neptune'),
      `function go() { const G = { mo: 0.165, me: 0.378, ve: 0.907, ma: 0.377, ju: 2.36, sa: 0.916, ur: 0.889, ne: 1.12 }; Object.keys(G).forEach((k) => put(k, num(v('w') * G[k], 1))); }`));

  G('wiregauge', 'Wire Gauge Guide', 'zap', '#ca8a04', '15 A circuit: 14-gauge wire.',
    'Which wire gauge goes with which breaker, and extension cord sizes.',
    'wire gauge awg breaker amps extension cord size guide electrical',
    'Copper house wiring. Ask an electrician.', [
      ['House wiring', [['14 AWG', '15 A breaker'], ['12 AWG', '20 A breaker'], ['10 AWG', '30 A breaker'], ['8 AWG', '40 A breaker'], ['6 AWG', '55 A breaker']]],
      ['Extension cords (up to 50 ft)', [['16 AWG', 'Up to 10 A: lamps, chargers'], ['14 AWG', 'Up to 13 A: tools'], ['12 AWG', 'Up to 15 A: heaters, saws']]]],
    'Lower gauge numbers are thicker wire. Electrical work may need a licensed electrician.');

  G('appliancewatts', 'Appliance Wattage', 'zap', '#23201b', 'Space heater: 1,500 W.',
    'Typical power use of household appliances, for planning circuits, generators and bills.',
    'appliance wattage power usage watts fridge microwave heater hair dryer',
    'Typical running watts.', [
      ['Kitchen', [['Fridge', '150–800 W'], ['Microwave', '1,000–1,500 W'], ['Toaster', '800–1,500 W'], ['Coffee maker', '800–1,200 W'], ['Dishwasher', '1,200–2,400 W']]],
      ['Home', [['Space heater', '1,500 W'], ['Hair dryer', '1,200–1,875 W'], ['Window AC', '500–1,500 W'], ['TV', '50–200 W'], ['Laptop', '50–100 W'], ['LED bulb', '8–12 W'], ['Washer', '400–1,300 W'], ['Electric dryer', '2,000–5,000 W']]]]);

  G('envelopesizes', 'Envelope Sizes', 'mail', '#2f6fe4', '#10: the standard business envelope.',
    'Common envelope sizes and what fits in each.',
    'envelope sizes #10 a7 a2 c4 c5 dl card letter fits',
    'US and international.', [
      ['US', [['#10', '4⅛ × 9½ in · letter folded in three'], ['A2', '4⅜ × 5¾ in · small cards'], ['A7', '5¼ × 7¼ in · 5 × 7 cards'], ['#9', 'Fits inside #10 · reply envelope'], ['9 × 12', 'Flat letter-size paper']]],
      ['International', [['DL', '110 × 220 mm · A4 folded in three'], ['C6', '114 × 162 mm · A4 folded in four'], ['C5', '162 × 229 mm · A4 folded once'], ['C4', '229 × 324 mm · A4 flat']]]]);

  G('wrenchsizes', 'Wrench Sizes', 'wrench', '#7c5a3a', '½ in is about 13 mm.',
    'Close matches between inch (SAE) and metric wrench and socket sizes.',
    'wrench sizes socket sae metric conversion inch mm equivalent',
    'Inch · nearest metric.', [
      ['Sizes', [['¼ in', '6–7 mm'], ['5/16 in', '8 mm'], ['⅜ in', '10 mm (close)'], ['7/16 in', '11 mm'], ['½ in', '13 mm'], ['9/16 in', '14 mm'], ['⅝ in', '16 mm'], ['11/16 in', '17–18 mm'], ['¾ in', '19 mm (exact)'], ['13/16 in', '21 mm'], ['⅞ in', '22 mm']]]],
    'Close isn’t exact. Use the right one on tight bolts to avoid rounding them.');

  G('pilotholes', 'Pilot Hole Sizes', 'hammer', '#b45309', '#8 screw in softwood: 3/32 in.',
    'Drill bit sizes for pilot holes, by screw size and wood.',
    'pilot hole size drill bit screw size softwood hardwood chart',
    'Screw · softwood · hardwood.', [
      ['Wood screws', [['#4', '1/16 · 5/64 in'], ['#6', '5/64 · 3/32 in'], ['#8', '3/32 · 7/64 in'], ['#10', '7/64 · 1/8 in'], ['#12', '1/8 · 9/64 in']]],
      ['Tip', [['Rule of thumb', 'Bit the size of the screw’s core, not the threads']]]]);

  G('nailsizes', 'Nail Sizes', 'hammer', '#23201b', '16d is 3½ inches.',
    'What the “penny” sizes of nails mean in inches, and what each is for.',
    'nail sizes penny d inches length framing finish common',
    'Penny size · length · use.', [
      ['Nails', [['2d', '1 in · small trim'], ['4d', '1½ in · thin trim'], ['6d', '2 in · trim, light framing'], ['8d', '2½ in · sheathing, subfloor'], ['10d', '3 in · framing'], ['16d', '3½ in · framing'], ['20d', '4 in · heavy framing']]]]);

  G('sandpaper', 'Sandpaper Grits', 'layout-grid', '#ca8a04', 'Finish with 220.',
    'Which sandpaper grit to use for each job.',
    'sandpaper grit guide coarse fine 80 120 220 sanding wood paint',
    'Lower is rougher.', [
      ['Grits', [['40–60', 'Heavy removal, stripping paint'], ['80–120', 'Smoothing, removing marks'], ['150–180', 'Before stain or paint'], ['220–240', 'Between coats, final finish'], ['320–600', 'Super-fine finishing, polishing']]]]);

  G('needlesizes', 'Needle and Hook Sizes', 'scissors', '#c2417a', 'US 8 needle is 5 mm.',
    'Knitting needle and crochet hook sizes in US and metric.',
    'knitting needle sizes crochet hook sizes us metric mm conversion chart',
    'US · metric.', [
      ['Knitting needles', [['US 3', '3.25 mm'], ['US 4', '3.5 mm'], ['US 6', '4 mm'], ['US 7', '4.5 mm'], ['US 8', '5 mm'], ['US 9', '5.5 mm'], ['US 10', '6 mm'], ['US 11', '8 mm'], ['US 13', '9 mm']]],
      ['Crochet hooks', [['E-4', '3.5 mm'], ['G-6', '4 mm'], ['H-8', '5 mm'], ['I-9', '5.5 mm'], ['J-10', '6 mm'], ['K-10½', '6.5 mm']]]]);

  G('braille', 'Braille Alphabet', 'hash', '#4338ca', 'A is dot 1.',
    'The braille alphabet by dot numbers. Dots 1-2-3 go down the left, 4-5-6 down the right.',
    'braille alphabet dots letters chart learn',
    'Dots 1-2-3 left column, 4-5-6 right.', [
      ['A–J', [['A', '1'], ['B', '1 2'], ['C', '1 4'], ['D', '1 4 5'], ['E', '1 5'], ['F', '1 2 4'], ['G', '1 2 4 5'], ['H', '1 2 5'], ['I', '2 4'], ['J', '2 4 5']]],
      ['K–T (add dot 3)', [['K', '1 3'], ['L', '1 2 3'], ['M', '1 3 4'], ['N', '1 3 4 5'], ['O', '1 3 5'], ['P', '1 2 3 4'], ['Q', '1 2 3 4 5'], ['R', '1 2 3 5'], ['S', '2 3 4'], ['T', '2 3 4 5']]],
      ['U–Z (add dots 3 and 6)', [['U', '1 3 6'], ['V', '1 2 3 6'], ['W', '2 4 5 6'], ['X', '1 3 4 6'], ['Y', '1 3 4 5 6'], ['Z', '1 3 5 6']]]]);

  G('greek', 'Greek Alphabet', 'languages', '#0e7490', 'Δ is delta.',
    'The Greek letters, capital and small, with their names. Handy for maths, science and fraternities.',
    'greek alphabet letters alpha beta gamma delta names symbols',
    'Capital, small · name.', [
      ['Letters', [['Α α', 'alpha'], ['Β β', 'beta'], ['Γ γ', 'gamma'], ['Δ δ', 'delta'], ['Ε ε', 'epsilon'], ['Ζ ζ', 'zeta'], ['Η η', 'eta'], ['Θ θ', 'theta'], ['Ι ι', 'iota'], ['Κ κ', 'kappa'], ['Λ λ', 'lambda'], ['Μ μ', 'mu'], ['Ν ν', 'nu'], ['Ξ ξ', 'xi'], ['Ο ο', 'omicron'], ['Π π', 'pi'], ['Ρ ρ', 'rho'], ['Σ σ', 'sigma'], ['Τ τ', 'tau'], ['Υ υ', 'upsilon'], ['Φ φ', 'phi'], ['Χ χ', 'chi'], ['Ψ ψ', 'psi'], ['Ω ω', 'omega']]]]);

  G('shortcuts', 'Keyboard Shortcuts', 'layout-grid', '#23201b', 'Undo: Cmd-Z or Ctrl-Z.',
    'The keyboard shortcuts everyone should know, for Mac and Windows.',
    'keyboard shortcuts mac windows copy paste undo screenshot cmd ctrl',
    'Mac · Windows.', [
      ['Everyday', [['Copy / paste', '⌘C ⌘V · Ctrl+C Ctrl+V'], ['Undo / redo', '⌘Z ⇧⌘Z · Ctrl+Z Ctrl+Y'], ['Select all', '⌘A · Ctrl+A'], ['Find', '⌘F · Ctrl+F'], ['Save', '⌘S · Ctrl+S']]],
      ['Handy', [['Screenshot', '⇧⌘4 · Win+Shift+S'], ['Switch apps', '⌘Tab · Alt+Tab'], ['Reopen closed tab', '⇧⌘T · Ctrl+Shift+T'], ['Lock screen', '⌃⌘Q · Win+L'], ['Emoji picker', '⌃⌘Space · Win+.']]]]);

  G('metricprefixes', 'Metric Prefixes', 'ruler', '#3f7d3a', 'Kilo is a thousand.',
    'What kilo, mega, milli and the other metric prefixes mean.',
    'metric prefixes kilo mega giga milli micro nano meaning',
    'Prefix · symbol · times.', [
      ['Big', [['tera', 'T · 1,000,000,000,000'], ['giga', 'G · 1,000,000,000'], ['mega', 'M · 1,000,000'], ['kilo', 'k · 1,000'], ['hecto', 'h · 100'], ['deca', 'da · 10']]],
      ['Small', [['deci', 'd · 0.1'], ['centi', 'c · 0.01'], ['milli', 'm · 0.001'], ['micro', 'µ · 0.000001'], ['nano', 'n · 0.000000001']]]]);

  G('bignumbers', 'Big Numbers', 'hash', '#6550e8', 'A billion has 9 zeros.',
    'Names of big numbers and how many zeros they have.',
    'big numbers names million billion trillion zeros how many',
    'US names.', [
      ['Numbers', [['Thousand', '3 zeros'], ['Million', '6 zeros'], ['Billion', '9 zeros'], ['Trillion', '12 zeros'], ['Quadrillion', '15 zeros'], ['Quintillion', '18 zeros'], ['Googol', '100 zeros']]],
      ['To picture it', [['A million seconds', 'About 11½ days'], ['A billion seconds', 'About 31½ years']]]]);

  G('elements', 'Element Symbols', 'sparkles', '#d93f4c', 'Au is gold.',
    'Common chemical elements and their symbols.',
    'element symbols periodic table chemistry gold silver iron atomic number',
    'Symbol · element · atomic number.', [
      ['First 20', [['H', 'Hydrogen · 1'], ['He', 'Helium · 2'], ['Li', 'Lithium · 3'], ['Be', 'Beryllium · 4'], ['B', 'Boron · 5'], ['C', 'Carbon · 6'], ['N', 'Nitrogen · 7'], ['O', 'Oxygen · 8'], ['F', 'Fluorine · 9'], ['Ne', 'Neon · 10'], ['Na', 'Sodium · 11'], ['Mg', 'Magnesium · 12'], ['Al', 'Aluminium · 13'], ['Si', 'Silicon · 14'], ['P', 'Phosphorus · 15'], ['S', 'Sulfur · 16'], ['Cl', 'Chlorine · 17'], ['Ar', 'Argon · 18'], ['K', 'Potassium · 19'], ['Ca', 'Calcium · 20']]],
      ['Others you hear about', [['Fe', 'Iron · 26'], ['Cu', 'Copper · 29'], ['Zn', 'Zinc · 30'], ['Ag', 'Silver · 47'], ['Sn', 'Tin · 50'], ['Pt', 'Platinum · 78'], ['Au', 'Gold · 79'], ['Hg', 'Mercury · 80'], ['Pb', 'Lead · 82'], ['U', 'Uranium · 92']]]]);

  A('timeschart', 'Times Table Chart', 'layout-grid', '#ca8a04', 'Tap 7 and 8: 56.',
    'A 12 × 12 times table. Tap a square to light up its row and column.',
    'times table chart multiplication grid 12x12 kids maths',
    {
      css: '#t{display:grid;grid-template-columns:repeat(13,1fr);gap:2px;margin-top:14px;font-size:13px;text-align:center}#t span{padding:7px 0;border-radius:3px;background:var(--card)}#t .h{font-weight:700;background:rgba(35,32,27,.08)}#t .l{background:rgba(202,138,4,.2)}#t .on{background:var(--accent);color:#fff;font-weight:700}.big{text-align:center;font:600 26px var(--serif);margin-top:12px;min-height:34px}',
      body: '<h1>Times Table Chart</h1><div class="big" id="r">Tap a square</div><div id="t"></div>',
      js: `let h = '<span class="h">×</span>'; for (let c = 1; c <= 12; c++) h += '<span class="h">' + c + '</span>';
for (let r = 1; r <= 12; r++) { h += '<span class="h">' + r + '</span>'; for (let c = 1; c <= 12; c++) h += '<span data-r="' + r + '" data-c="' + c + '">' + r * c + '</span>'; } $('t').innerHTML = h;
$('t').onclick = (e) => { const d = e.target.dataset; if (!d.r) return; document.querySelectorAll('#t span[data-r]').forEach((x) => { x.className = x === e.target ? 'on' : x.dataset.r === d.r || x.dataset.c === d.c ? 'l' : ''; }); $('r').textContent = d.r + ' × ' + d.c + ' = ' + d.r * d.c; };`,
    });

  A('randomorder', 'Random Order', 'repeat', '#c2417a', 'Who goes first? Sam, then Jo…',
    'Put a list of names in a random order: turns, presentations, chores.',
    'random order shuffle names list turn order who goes first',
    {
      css: TA + '.ol{margin-top:14px;padding:12px 16px 12px 36px}.ol li{padding:6px 0;font-size:18px}',
      body: '<h1>Random Order</h1><div class="mute">One name per line.</div><textarea id="n"></textarea><button class="primary" id="go" style="width:100%;margin-top:10px">Shuffle</button><ol class="card ol" id="out"></ol>',
      js: `$('n').value = load('randomorder', 'Sam\\nJo\\nAlex\\nPriya'); $('n').oninput = () => keep('randomorder', $('n').value);
$('go').onclick = () => { const a = $('n').value.split('\\n').map((x) => x.trim()).filter(Boolean); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } $('out').innerHTML = a.map((x) => '<li>' + esc(x) + '</li>').join(''); };`,
    });

  A('yesno', 'Yes or No', 'sparkles', '#0f8a7e', 'Ask, then tap.',
    'Can’t decide? Ask a yes-or-no question and tap for an answer.',
    'yes or no decision maker random answer coin flip choice',
    {
      css: '.big{text-align:center;padding:50px 16px;margin-top:16px}.big b{display:block;font:600 72px/1 var(--serif)}',
      body: '<h1>Yes or No</h1><div class="mute">Think of a question, then tap.</div><div class="card big"><b id="a">?</b></div><button class="primary" id="go" style="width:100%;margin-top:14px">Answer me</button>',
      js: `$('go').onclick = () => { $('a').textContent = '…'; setTimeout(() => ($('a').textContent = Math.random() < 0.5 ? 'Yes' : 'No'), 400); };`,
    });

  A('typingtest', 'Typing Speed Test', 'zap', '#2f6fe4', '62 words a minute, 97% accurate.',
    'Type the sentence as fast as you can to see your words per minute and accuracy.',
    'typing speed test wpm words per minute accuracy keyboard practice',
    {
      css: TA + '.q{padding:14px 16px;margin-top:12px;font:500 18px/1.5 var(--serif)}.res2{text-align:center;font:600 22px var(--serif);margin-top:12px;min-height:30px}textarea{min-height:110px}',
      body: '<h1>Typing Speed Test</h1><div class="mute" id="best"></div><div class="card q" id="q"></div><textarea id="t" placeholder="Start typing here…" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><div class="res2" id="r"></div><button id="nw" style="width:100%;margin-top:10px">New sentence</button>',
      js: `const Q = ['The quick brown fox jumps over the lazy dog near the river bank.', 'A good cup of coffee makes a slow morning feel much brighter.', 'Pack an umbrella, a snack and a book before you leave for the trip.', 'Every small step forward still counts as real progress.', 'The library opens at nine and closes early on Sundays.', 'Practice a little each day and your typing will get faster.'];
let s = load('typingtest', { best: 0 }), q, st = 0, done = false;
function nw() { q = Q[Math.floor(Math.random() * Q.length)]; $('q').textContent = q; $('t').value = ''; $('r').textContent = ''; st = 0; done = false; $('best').textContent = s.best ? 'Best: ' + s.best + ' wpm' : ''; }
$('t').oninput = () => { if (done) return; const t = $('t').value; if (!st) st = Date.now(); if (t.length >= q.length) { done = true; const min = (Date.now() - st) / 60000; let ok = 0; for (let i = 0; i < q.length; i++) if (t[i] === q[i]) ok++; const wpm = Math.round(q.length / 5 / min), acc = Math.round((ok / q.length) * 100);
  $('r').textContent = wpm + ' wpm · ' + acc + '% accurate'; if (acc >= 90 && wpm > s.best) { s.best = wpm; keep('typingtest', s); } } };
$('nw').onclick = nw; nw();`,
    });

  A('removedupes', 'Remove Duplicates', 'list-checks', '#4338ca', '48 lines, 31 unique.',
    'Paste a list and get it back with duplicate lines removed, optionally sorted.',
    'remove duplicates list unique lines dedupe text tool sort',
    {
      css: TA + '.row{display:flex;gap:8px;margin-top:10px;align-items:center}.row label{flex:1;font-size:15px}',
      body: '<h1>Remove Duplicates</h1><div class="mute">One item per line.</div><textarea id="in" placeholder="Paste your list"></textarea><div class="row"><label><input type="checkbox" id="ci" checked> Ignore capitals</label><label><input type="checkbox" id="so"> Sort A–Z</label></div><div class="mute" id="c" style="margin-top:10px"></div><textarea id="out" readonly></textarea>',
      js: `function go() { const seen = new Set(), out = []; $('in').value.split('\\n').map((x) => x.trim()).filter(Boolean).forEach((x) => { const k = $('ci').checked ? x.toLowerCase() : x; if (!seen.has(k)) { seen.add(k); out.push(x); } });
  if ($('so').checked) out.sort((a, b) => a.localeCompare(b)); const n = $('in').value.split('\\n').filter((x) => x.trim()).length; $('c').textContent = n + ' lines, ' + out.length + ' unique'; $('out').value = out.join('\\n'); }
['in', 'ci', 'so'].forEach((id) => ($(id).oninput = $(id).onchange = go)); go();`,
    });

  A('findreplace', 'Find and Replace', 'pencil', '#7c5a3a', 'Swap every “Mon” for “Monday”.',
    'Paste text, then replace every match of a word or phrase.',
    'find and replace text tool words swap edit bulk',
    {
      css: TA + '.fr{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.fr input{min-width:0}',
      body: '<h1>Find and Replace</h1><textarea id="in" placeholder="Paste your text"></textarea><div class="fr"><input id="f" placeholder="Find"><input id="r" placeholder="Replace with"></div><div class="mute" id="c" style="margin-top:10px"></div><textarea id="out" readonly></textarea>',
      js: `function go() { const t = $('in').value, f = $('f').value; if (!f) { $('out').value = t; $('c').textContent = ''; return; } const parts = t.split(f); $('c').textContent = (parts.length - 1) + ' replaced'; $('out').value = parts.join($('r').value); }
['in', 'f', 'r'].forEach((id) => ($(id).oninput = go)); go();`,
    });

  A('scratchpad', 'Scratch Pad', 'sticky-note', '#ca8a04', 'Jot it down, it’s saved.',
    'A plain page for quick notes, numbers and phone numbers. Saves as you type.',
    'scratch pad quick notes jot down text saved notepad',
    {
      css: TA + 'textarea{min-height:60vh}',
      body: '<h1>Scratch Pad</h1><div class="mute" id="c">Saves as you type.</div><textarea id="t" placeholder="Type anything…"></textarea><button id="clr" style="width:100%;margin-top:10px">Clear</button>',
      js: `$('t').value = load('scratchpad', ''); const cnt = () => ($('c').textContent = 'Saves as you type · ' + ($('t').value.trim() ? $('t').value.trim().split(/\\s+/).length : 0) + ' words');
$('t').oninput = () => { keep('scratchpad', $('t').value); cnt(); }; $('clr').onclick = () => { if (confirm('Clear the scratch pad?')) { $('t').value = ''; keep('scratchpad', ''); cnt(); } }; cnt();`,
    });

  A('addingmachine', 'Adding Machine', 'calculator', '#3f7d3a', 'A running total with a paper tape.',
    'Add up a column of numbers like an old adding machine, with a tape you can check and edit.',
    'adding machine running total tape add up numbers calculator column sum',
    {
      css: '.tot{text-align:right;padding:18px;margin-top:14px;font:600 36px var(--serif)}.tape{margin-top:10px}.tape .item{font-variant-numeric:tabular-nums}',
      body: '<h1>Adding Machine</h1><div class="card tot" id="tot">0</div><form class="add" id="f"><input id="n" type="number" step="any" inputmode="decimal" placeholder="Number (minus to subtract)"><button class="primary">Add</button></form><div class="list tape" id="list"></div><button id="clr" style="width:100%;margin-top:10px">Clear tape</button>',
      js: `let s = load('addingmachine', []);
function render() { const t = s.reduce((a, x) => a + x, 0); $('tot').textContent = (Math.round(t * 1e6) / 1e6).toLocaleString(); $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + (x < 0 ? '− ' : '+ ') + Math.abs(x).toLocaleString() + '</b></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').reverse().join(''); }
$('f').onsubmit = (e) => { e.preventDefault(); const v = parseFloat($('n').value); if (isNaN(v)) return; s.push(v); $('n').value = ''; keep('addingmachine', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x != null) { s.splice(+x, 1); keep('addingmachine', s); render(); } };
$('clr').onclick = () => { if (confirm('Clear the tape?')) { s = []; keep('addingmachine', s); render(); } }; render();`,
    });

  A('specialchars', 'Special Characters', 'hash', '#c2417a', '° © ½ — tap to grab.',
    'Symbols that are hard to type on a phone: degrees, fractions, arrows, accents. Tap to add them to the box, then copy.',
    'special characters symbols degree copyright fractions arrows accents copy paste',
    {
      css: '.g{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:10px}.g button{min-height:48px;font-size:22px;padding:0}h2{font:600 17px var(--serif);margin:16px 0 0}#box{width:100%;margin-top:12px;font-size:20px}',
      body: '<h1>Special Characters</h1><input id="box" placeholder="Tap symbols, then copy"><button id="cp" style="width:100%;margin-top:8px">Copy</button><div id="g"></div>',
      js: `const S = [['Common', '° © ® ™ € £ ¥ ¢ § ¶ • …'], ['Maths', '± × ÷ ≈ ≠ ≤ ≥ √ ∞ π µ ‰'], ['Fractions', '½ ⅓ ⅔ ¼ ¾ ⅛ ⅜ ⅝ ⅞ ¹ ² ³'], ['Arrows', '← → ↑ ↓ ↔ ⇒ ↩ ↪'], ['Punctuation', '— – “ ” ‘ ’ « » ¿ ¡ ‹ ›'], ['Accents', 'é è ê ë á à â ä ñ ç ö ü']];
$('g').innerHTML = S.map(([n, c]) => '<h2>' + n + '</h2><div class="g">' + c.split(' ').map((x) => '<button data-c="' + x + '">' + x + '</button>').join('') + '</div>').join('');
$('g').onclick = (e) => { const c = e.target.dataset.c; if (c) $('box').value += c; };
$('cp').onclick = async () => { const b = $('box'); b.select(); try { await navigator.clipboard.writeText(b.value); $('cp').textContent = 'Copied'; } catch { try { document.execCommand('copy'); $('cp').textContent = 'Copied'; } catch { $('cp').textContent = 'Select and copy the box'; } } setTimeout(() => ($('cp').textContent = 'Copy'), 1500); };`,
    });

  A('energyconv', 'Calories and Kilojoules', 'flame', '#ea7a24', '250 Cal is 1,046 kJ.',
    'Convert food energy between calories (kcal) and kilojoules, for labels from other countries.',
    'calories kilojoules converter kcal kj food energy labels',
    calc('energyconv', 'Calories and Kilojoules', 'Food “Calories” are kilocalories.',
      f('x', 'Amount', 250) + f('u', 'Unit', '', o([['kcal', 'Calories (kcal)'], ['kj', 'Kilojoules']])),
      M('r', 'Converted'),
      `function go() { put('r', $('u').value === 'kcal' ? num(v('x') * 4.184, 0) + ' kJ' : num(v('x') / 4.184, 0) + ' Cal'); }`));

  A('meetingcost', 'Meeting Cost', 'users', '#d93f4c', 'This meeting costs $420.',
    'What a meeting costs in salaries, by people, average pay and length.',
    'meeting cost calculator salaries people time hourly expensive meetings',
    calc('meetingcost', 'Meeting Cost', '',
      f('n', 'People', 8) + f('s', 'Average salary ($/yr)', 90000) + f('m', 'Minutes', 60, undefined, true),
      R('w', 'Every week, for a year') + M('c', 'This meeting'),
      `function go() { const c = v('n') * (v('s') / 2080) * (v('m') / 60); put('c', $$(c)); put('w', $$(c * 50)); }`));

  A('tippool', 'Tip Pool Split', 'coins', '#3f7d3a', '$640 split by hours worked.',
    'Split pooled tips between staff by hours worked.',
    'tip pool split servers staff hours worked share tips restaurant',
    calc('tippool', 'Tip Pool Split', 'Enter up to five people’s hours.',
      f('t', 'Total tips ($)', 640, undefined, true) + f('a', 'Person 1 hours', 8) + f('b', 'Person 2 hours', 6) + f('c', 'Person 3 hours', 6) + f('d', 'Person 4 hours', 4) + f('e', 'Person 5 hours', ''),
      R('pa', 'Person 1') + R('pb', 'Person 2') + R('pc', 'Person 3') + R('pd', 'Person 4') + R('pe', 'Person 5') + M('ph', 'Per hour'),
      `function go() { const ks = ['a', 'b', 'c', 'd', 'e'], h = ks.reduce((t, k) => t + v(k), 0), r = h ? v('t') / h : 0; ks.forEach((k) => put('p' + k, v(k) ? $$(v(k) * r) : '–')); put('ph', $$(r)); }`));

  G('tzabbrev', 'Time Zone Abbreviations', 'clock', '#0e7490', 'PT is 3 hours behind ET.',
    'What time zone abbreviations mean, and how far apart they are.',
    'time zone abbreviations est pst cst gmt utc bst cet meaning',
    'Standard time · offset from UTC.', [
      ['North America', [['ET (EST / EDT)', 'Eastern · UTC−5 / −4'], ['CT (CST / CDT)', 'Central · UTC−6 / −5'], ['MT (MST / MDT)', 'Mountain · UTC−7 / −6'], ['PT (PST / PDT)', 'Pacific · UTC−8 / −7'], ['AKT', 'Alaska · UTC−9 / −8'], ['HST', 'Hawaii · UTC−10']]],
      ['Elsewhere', [['GMT / UTC', 'UTC+0'], ['BST', 'British Summer · UTC+1'], ['CET / CEST', 'Central Europe · UTC+1 / +2'], ['IST', 'India · UTC+5:30'], ['JST', 'Japan · UTC+9'], ['AEST', 'Sydney · UTC+10']]]],
    'Daylight saving dates differ by country.');

  return list;
});

/* ---------- Unit converters and everyday maths ---------- */

add(46, (doc) => {
  const { list, K } = kit(doc, 'tools');
  const fmt = `const fmtn = (n) => (!isFinite(n) ? '–' : n !== 0 && (Math.abs(n) >= 1e9 || Math.abs(n) < 1e-4) ? n.toPrecision(4) : num(n, Math.abs(n) < 1 ? 5 : 3));`;
  // A converter: units are [label, size in a shared base unit].
  const conv = (k, n, i, c, b, a, sub, units, from, to, x = 1) => {
    const opts = o(units.map((u) => [u[0], u[0]]));
    K(k, n, i, c, b, a, sub, f('x', 'Amount', x, undefined, true) + f('a', 'From', '', opts) + f('b', 'To', '', opts),
      M('r', 'Result') + '<div id="all"></div>', fmt + `
const U = ${JSON.stringify(Object.fromEntries(units))};
if (!sv.a) $('a').value = ${JSON.stringify(from)};
if (!sv.b) $('b').value = ${JSON.stringify(to)};
function go() { const base = v('x') * U[$('a').value]; put('r', fmtn(base / U[$('b').value]) + ' ' + $('b').value); $('all').innerHTML = Object.keys(U).map((k) => '<div><span>' + k + '</span><b>' + fmtn(base / U[k]) + '</b></div>').join(''); }`,
      '#all{display:block!important;margin-top:10px;border-top:1px solid var(--rule);padding-top:6px;font-size:15px}#all span{color:var(--mute)}');
  };

  conv('angleconv', 'Angle Converter', 'compass', Z.i, '90° = 1.571 radians.', 'Convert degrees, radians, gradians, turns and minutes of arc.',
    '', [['degrees', 1], ['radians', 57.29578], ['gradians', 0.9], ['turns', 360], ['arcminutes', 1 / 60], ['arcseconds', 1 / 3600]], 'degrees', 'radians', 90);
  conv('torqueconv', 'Torque Converter', 'wrench', Z.k, '100 Nm = 73.8 ft-lb.', 'Convert torque between newton metres, foot-pounds and inch-pounds, for wheel nuts and bolts.',
    '', [['Nm', 1], ['ft-lb', 1.35582], ['in-lb', 0.112985], ['kgf-m', 9.80665]], 'Nm', 'ft-lb', 100);
  conv('forceconv', 'Force Converter', 'weight', Z.o, '1 kgf = 9.81 newtons.', 'Convert between newtons, kilonewtons, pounds-force and kilograms-force.',
    '', [['N', 1], ['kN', 1000], ['lbf', 4.44822], ['kgf', 9.80665], ['dyne', 1e-5]], 'kgf', 'N');
  conv('netspeed', 'Internet Speed Converter', 'zap', Z.v, '100 Mbps = 12.5 MB/s.', 'Turn megabits per second (what providers sell) into megabytes per second (what downloads show).',
    'Bits (b) are 1/8 of bytes (B).', [['Kbps', 1e3], ['Mbps', 1e6], ['Gbps', 1e9], ['KB/s', 8e3], ['MB/s', 8e6], ['GB/s', 8e9]], 'Mbps', 'MB/s', 100);
  conv('fontsizes', 'Font Size Converter', 'file-text', Z.p, '12 pt = 16 px.', 'Convert font sizes between points, pixels, ems and millimetres.',
    'Assumes 96 pixels per inch and a 16 px base.', [['pt', 4 / 3], ['px', 1], ['em / rem', 16], ['mm', 3.7795], ['inch', 96]], 'pt', 'px', 12);
  conv('glucoseconv', 'Blood Sugar Units', 'droplet', Z.r, '100 mg/dL = 5.6 mmol/L.', 'Convert blood glucose between mg/dL (US) and mmol/L (most other countries).',
    '', [['mg/dL', 1], ['mmol/L', 18.016]], 'mg/dL', 'mmol/L', 100);
  conv('cholconv', 'Cholesterol Units', 'heart-pulse', Z.r, '200 mg/dL = 5.17 mmol/L.', 'Convert cholesterol between mg/dL and mmol/L.',
    '', [['mg/dL', 1], ['mmol/L', 38.67]], 'mg/dL', 'mmol/L', 200);
  conv('stonelb', 'Stone and Pounds', 'weight', Z.g, '11 stone = 154 lb.', 'Convert UK stone to pounds and kilograms.',
    '1 stone = 14 pounds.', [['stone', 14], ['lb', 1], ['kg', 2.20462]], 'stone', 'lb', 11);
  conv('accelconv', 'Acceleration Converter', 'gauge', Z.b, '1 g = 9.81 m/s².', 'Convert acceleration between g, m/s² and ft/s².',
    '', [['m/s²', 1], ['ft/s²', 0.3048], ['g', 9.80665], ['km/h per s', 1 / 3.6], ['mph per s', 0.44704]], 'g', 'm/s²');
  conv('flowconv', 'Flow Rate Converter', 'droplets', Z.t, '1 GPM = 3.785 L/min.', 'Convert water flow between gallons per minute and litres per minute or hour.',
    '', [['L/min', 1], ['L/hour', 1 / 60], ['GPM (US)', 3.78541], ['GPH (US)', 3.78541 / 60], ['cu m/hour', 1000 / 60]], 'GPM (US)', 'L/min');

  K('feetinches', 'Feet and Inches to cm', 'ruler', Z.b, '5 ft 10 in = 177.8 cm.', 'Turn a height in feet and inches into centimetres, and back.',
    '', f('ft', 'Feet', 5) + f('in', 'Inches', 10) + f('cm', 'Or centimetres', '', undefined, true),
    M('a', 'Centimetres') + R('b', 'Feet and inches'), `function go() { const cm = v('cm') || (v('ft') * 12 + v('in')) * 2.54, t = cm / 2.54; put('a', num(cm, 1) + ' cm'); put('b', Math.floor(t / 12) + ' ft ' + num(t % 12, 1) + ' in'); }`);
  K('inchfractions', 'Inch Fractions', 'ruler', Z.br, '0.69 in ≈ 11/16 in.', 'Turn decimal inches or millimetres into the nearest tape-measure fraction.',
    '', f('x', 'Measurement', 0.69) + f('u', 'Unit', '', o([['in', 'Inches'], ['mm', 'Millimetres']])) + f('d', 'Nearest', '', o([['16', '1/16 in'], ['8', '1/8 in'], ['32', '1/32 in'], ['4', '1/4 in']])),
    M('r', 'Fraction') + R('mm', 'Millimetres'), `function go() { const inch = $('u').value === 'mm' ? v('x') / 25.4 : v('x'), d = +$('d').value; let w = Math.floor(inch), n = Math.round((inch - w) * d), den = d; if (n === den) { w++; n = 0; } while (n && n % 2 === 0) { n /= 2; den /= 2; } put('r', (w || !n ? w : '') + (n ? (w ? ' ' : '') + n + '/' + den : '') + ' in'); put('mm', num(inch * 25.4, 2) + ' mm'); }`);
  K('roots', 'Square and Cube Roots', 'calculator', Z.i, '√144 = 12.', 'Square root, cube root and any root of a number.',
    '', f('x', 'Number', 144) + f('n', 'Root (n)', 4),
    M('s', 'Square root') + R('c', 'Cube root') + R('r', 'nth root'), `function go() { const x = v('x'); put('s', num(Math.sqrt(x), 6)); put('c', num(Math.cbrt(x), 6)); put('r', v('n') ? num(Math.pow(x, 1 / v('n')), 6) : '–'); }`);
  K('logarithm', 'Logarithms', 'calculator', Z.k, 'log₁₀ 1000 = 3.', 'Common, natural and any-base logarithms.',
    '', f('x', 'Number', 1000) + f('b', 'Base', 2),
    M('l', 'log₁₀') + R('n', 'ln (base e)') + R('o', 'Your base'), `function go() { const x = v('x'); if (x <= 0) return; put('l', num(Math.log10(x), 6)); put('n', num(Math.log(x), 6)); put('o', v('b') > 0 && v('b') !== 1 ? num(Math.log(x) / Math.log(v('b')), 6) : '–'); }`);
  K('quadratic', 'Quadratic Solver', 'calculator', Z.v, 'x² − 5x + 6 = 0: x = 2 or 3.', 'Solve ax² + bx + c = 0.',
    'Enter a, b and c.', f('a', 'a', 1, 'type="number" step="any" inputmode="decimal"') + f('b', 'b', -5, 'type="number" step="any" inputmode="decimal"') + f('c', 'c', 6, 'type="number" step="any" inputmode="decimal"'),
    M('r', 'x =') + R('d', 'Discriminant'), `function go() { const a = v('a'), b = v('b'), c = v('c'); if (!a) return put('r', b ? num(-c / b, 4) : '–'); const d = b * b - 4 * a * c; put('d', num(d, 4)); if (d >= 0) { const x1 = (-b + Math.sqrt(d)) / (2 * a), x2 = (-b - Math.sqrt(d)) / (2 * a); put('r', d === 0 ? num(x1, 4) : num(x1, 4) + ' or ' + num(x2, 4)); } else { const re = -b / (2 * a), im = Math.sqrt(-d) / (2 * a); put('r', num(re, 4) + ' ± ' + num(Math.abs(im), 4) + 'i'); } }`);
  K('rounding', 'Round a Number', 'calculator', Z.b, '3.14159 to 2 places: 3.14.', 'Round to decimal places, to the nearest 10, 100 or 1,000, or to significant figures.',
    '', f('x', 'Number', 3.14159, 'type="number" step="any" inputmode="decimal"', true) + f('d', 'Decimal places', 2) + f('s', 'Significant figures', 3),
    M('r', 'Rounded') + R('t', 'Nearest 10') + R('h', 'Nearest 100') + R('k', 'Nearest 1,000') + R('sf', 'Significant figures'), `function go() { const x = v('x'), d = Math.min(12, v('d')); put('r', x.toFixed(d)); put('t', Math.round(x / 10) * 10); put('h', Math.round(x / 100) * 100); put('k', Math.round(x / 1000) * 1000); put('sf', x ? Number(x.toPrecision(Math.max(1, Math.min(21, v('s'))))) : 0); }`);
  K('primecheck', 'Prime Number Check', 'hash', Z.r, '97 is prime.', 'Check whether a number is prime and see its prime factors.',
    '', f('x', 'Whole number', 97, undefined, true),
    M('r', 'Prime?') + R('fct', 'Prime factors') + R('nx', 'Next prime'), `function go() { let n = Math.floor(v('x')); const isP = (k) => { if (k < 2) return false; for (let i = 2; i * i <= k; i++) if (k % i === 0) return false; return true; }; if (n > 1e12) return put('r', 'Too big'); put('r', isP(n) ? 'Yes' : 'No'); const fs = []; let m = n; for (let i = 2; i * i <= m; i++) while (m % i === 0) { fs.push(i); m /= i; } if (m > 1) fs.push(m); put('fct', n > 1 ? fs.join(' × ') : '–'); let k = n + 1; while (!isP(k)) k++; put('nx', k); }`);
  K('factorial', 'Factorial', 'calculator', Z.y, '5! = 120.', 'n factorial (n × (n−1) × … × 1).',
    '', f('n', 'n', 5, undefined, true),
    M('r', 'n!'), `function go() { const n = Math.floor(v('n')); if (n > 170) return put('r', 'Too big'); let r = 1; for (let i = 2; i <= n; i++) r *= i; put('r', r > 1e15 ? r.toPrecision(6) : r.toLocaleString()); }`);
  K('combinations', 'Combinations and Permutations', 'layout-grid', Z.te, 'Pick 3 of 10: 120 ways.', 'How many ways to choose or arrange items, with nCr and nPr.',
    'Combinations ignore order; permutations count it.', f('n', 'Items (n)', 10) + f('r', 'Choose (r)', 3),
    M('c', 'Combinations (nCr)') + R('p', 'Permutations (nPr)'), `function go() { const n = Math.floor(v('n')), r = Math.floor(v('r')); if (r > n) return put('c', '0'); let c = 1, p = 1; for (let i = 0; i < r; i++) { p *= n - i; c = c * (n - i) / (i + 1); } const s = (x) => (x > 1e15 ? x.toPrecision(6) : Math.round(x).toLocaleString()); put('c', s(c)); put('p', s(p)); }`);
  K('medianmode', 'Median, Mode and Range', 'chart-bar', Z.b, 'Middle value: 7.', 'Paste a list of numbers to get mean, median, mode, range, min and max.',
    'Separate numbers with commas, spaces or new lines.', f('t', 'Numbers', '4, 7, 7, 9, 12, 3, 8', 'type="text"', true),
    M('md', 'Median') + R('mn', 'Mean') + R('mo', 'Mode') + R('rg', 'Range') + R('ct', 'Count') + R('sm', 'Sum'), `function go() { const a = $('t').value.split(/[\\s,;]+/).map(Number).filter((x) => !isNaN(x) && x !== '').sort((x, y) => x - y); if (!a.length) return; const n = a.length, s = a.reduce((x, y) => x + y, 0), m = n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2, c = {}; a.forEach((x) => (c[x] = (c[x] || 0) + 1)); const top = Math.max(...Object.values(c)), mo = Object.keys(c).filter((k) => c[k] === top); put('md', num(m, 4)); put('mn', num(s / n, 4)); put('mo', top > 1 ? mo.join(', ') : 'None'); put('rg', num(a[n - 1] - a[0], 4) + ' (' + a[0] + ' to ' + a[n - 1] + ')'); put('ct', n); put('sm', num(s, 4)); }`);
  K('stddev', 'Standard Deviation', 'chart-bar', Z.i, 'Spread of your numbers.', 'Standard deviation and variance for a list of numbers.',
    'Use “sample” for a sample of a bigger group.', f('t', 'Numbers', '10, 12, 23, 23, 16, 23, 21, 16', 'type="text"', true) + f('k', 'Type', '', o([['s', 'Sample'], ['p', 'Population']]), true),
    M('sd', 'Standard deviation') + R('va', 'Variance') + R('mn', 'Mean'), `function go() { const a = $('t').value.split(/[\\s,;]+/).filter(Boolean).map(Number).filter((x) => !isNaN(x)); const n = a.length; if (n < 2) return; const m = a.reduce((x, y) => x + y, 0) / n, ss = a.reduce((x, y) => x + (y - m) * (y - m), 0), va = ss / ($('k').value === 's' ? n - 1 : n); put('sd', num(Math.sqrt(va), 4)); put('va', num(va, 4)); put('mn', num(m, 4)); }`);
  K('scinotation', 'Scientific Notation', 'calculator', Z.k, '45,000,000 = 4.5 × 10⁷.', 'Write a number in scientific notation, or turn one back into a plain number.',
    '', f('x', 'Number', 45000000, 'type="number" step="any" inputmode="decimal"', true) + f('m', 'Or: number', '') + f('e', '× 10 to the power', ''),
    M('r', 'Scientific') + R('p', 'Plain number') + R('en', 'E notation'), `function go() { const x = $('m').value !== '' && $('e').value !== '' ? parseFloat($('m').value) * Math.pow(10, parseFloat($('e').value)) : v('x'); if (!x) return; const e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e), sup = String(e).replace(/[-0-9]/g, (d) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(d)]); put('r', num(m, 4) + ' × 10' + sup); put('p', x.toLocaleString(undefined, { maximumFractionDigits: 12 })); put('en', x.toExponential(3)); }`);
  K('polygonangles', 'Polygon Angles', 'layout-grid', Z.o, 'Hexagon: 120° each.', 'Interior and exterior angles of a regular polygon, plus area from side length.',
    '', f('n', 'Number of sides', 6) + f('s', 'Side length (optional)', 1),
    M('i', 'Each interior angle') + R('e', 'Each exterior angle') + R('t', 'Sum of interior angles') + R('a', 'Area'), `function go() { const n = Math.floor(v('n')); if (n < 3) return put('i', '–'); put('i', num(180 * (n - 2) / n, 2) + '°'); put('e', num(360 / n, 2) + '°'); put('t', 180 * (n - 2) + '°'); put('a', num(n * v('s') * v('s') / (4 * Math.tan(Math.PI / n)), 3)); }`);
  K('arcsector', 'Arc and Sector', 'target', Z.p, '90° of a 10 cm circle: 15.7 cm arc.', 'Arc length, sector area and chord for part of a circle.',
    '', f('r', 'Radius', 10) + f('a', 'Angle (degrees)', 90),
    M('l', 'Arc length') + R('s', 'Sector area') + R('c', 'Chord length'), `function go() { const t = v('a') * Math.PI / 180, r = v('r'); put('l', num(r * t, 3)); put('s', num(r * r * t / 2, 3)); put('c', num(2 * r * Math.sin(t / 2), 3)); }`);
  K('trig', 'Sine, Cosine, Tangent', 'calculator', Z.t, 'sin 30° = 0.5.', 'Trig values for an angle, in degrees or radians, and the inverse functions.',
    '', f('x', 'Angle or value', 30, 'type="number" step="any" inputmode="decimal"') + f('u', 'Mode', '', o([['deg', 'Angle in degrees'], ['rad', 'Angle in radians'], ['inv', 'Inverse (value → degrees)']])),
    R('s', 'sin') + R('c', 'cos') + M('t', 'tan'), `function go() { const x = v('x'); if ($('u').value === 'inv') { const d = (y) => (isNaN(y) ? '–' : num(y * 180 / Math.PI, 4) + '°'); put('s', 'asin: ' + d(Math.asin(x))); put('c', 'acos: ' + d(Math.acos(x))); put('t', 'atan: ' + d(Math.atan(x))); return; } const r = $('u').value === 'deg' ? x * Math.PI / 180 : x, cl = (y) => (Math.abs(y) < 1e-12 ? 0 : y); put('s', num(cl(Math.sin(r)), 6)); put('c', num(cl(Math.cos(r)), 6)); put('t', Math.abs(Math.cos(r)) < 1e-12 ? 'undefined' : num(cl(Math.tan(r)), 6)); }`);
  K('twopoints', 'Distance Between Points', 'map-pin', Z.r, '(1, 2) to (4, 6): 5.', 'Distance, midpoint and slope between two points on a graph.',
    '', f('x1', 'x₁', 1, 'type="number" step="any" inputmode="decimal"') + f('y1', 'y₁', 2, 'type="number" step="any" inputmode="decimal"') + f('x2', 'x₂', 4, 'type="number" step="any" inputmode="decimal"') + f('y2', 'y₂', 6, 'type="number" step="any" inputmode="decimal"'),
    M('d', 'Distance') + R('m', 'Midpoint') + R('s', 'Slope') + R('e', 'Line'), `function go() { const dx = v('x2') - v('x1'), dy = v('y2') - v('y1'); put('d', num(Math.hypot(dx, dy), 4)); put('m', '(' + num((v('x1') + v('x2')) / 2, 3) + ', ' + num((v('y1') + v('y2')) / 2, 3) + ')'); if (!dx) { put('s', 'Vertical'); put('e', 'x = ' + v('x1')); return; } const m = dy / dx, b = v('y1') - m * v('x1'); put('s', num(m, 4)); put('e', 'y = ' + num(m, 3) + 'x ' + (b < 0 ? '− ' : '+ ') + num(Math.abs(b), 3)); }`);
  K('lcd', 'Common Denominator', 'calculator', Z.y, '1/4 and 1/6: twelfths.', 'Find the lowest common denominator for a set of fractions and rewrite them.',
    'Type fractions separated by spaces.', f('t', 'Fractions', '1/4 1/6 2/3', 'type="text"', true),
    M('d', 'Lowest common denominator') + R('r', 'Rewritten') + R('s', 'Sum'), `function go() { const fr = $('t').value.trim().split(/[\\s,]+/).map((x) => x.split('/').map(Number)).filter((p) => p.length === 2 && p[1]); if (!fr.length) return; const g = (a, b) => (b ? g(b, a % b) : Math.abs(a)), l = fr.reduce((acc, p) => acc * p[1] / g(acc, p[1]), 1); const nums = fr.map((p) => p[0] * l / p[1]); put('d', l); put('r', nums.map((n) => n + '/' + l).join('  ')); const s = nums.reduce((a, b) => a + b, 0), k = g(s, l); put('s', s / k + '/' + l / k); }`);

  return list;
});

/* ---------- Dates, times and text tools ---------- */

add(46, (doc) => {
  const { list, K } = kit(doc, 'tools');
  const dd = `const day = (id) => { const x = $(id).value; return x ? new Date(x + 'T00:00') : null; };
const fmt = (d) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });`;
  const tcss = 'textarea{width:100%;margin-top:4px;font:inherit;font-size:16px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule);resize:vertical}#o{white-space:pre-wrap;word-break:break-word;font:15px/1.5 ui-monospace,Menlo,monospace;margin:10px 0 0;max-height:50vh;overflow:auto}#cp{margin-top:12px;min-height:44px;padding:8px 18px}';
  // A text tool: a big text box in, text (or rows) out, with Copy.
  const txt = (k, n, i, c, b, a, sub, sample, extra, rows, js) => K(k, n, i, c, b, a, sub,
    `<label class="w">Text<textarea id="t" rows="6">${sample}</textarea></label>` + (extra || ''),
    (rows || '') + `<pre id="o"></pre><button id="cp">Copy</button>`, `
const T = $('t'); if (sv.t != null) T.value = sv.t;
T.addEventListener('input', () => { sv.t = T.value; keep('${k}', sv); go(); });
const out = (s) => ($('o').textContent = s);
$('cp').onclick = () => { const s = $('o').textContent; const done = () => { $('cp').textContent = 'Copied'; setTimeout(() => ($('cp').textContent = 'Copy'), 1200); }; try { navigator.clipboard.writeText(s).then(done, () => { fallback(s); done(); }); } catch (e) { fallback(s); done(); } };
function fallback(s) { const x = document.createElement('textarea'); x.value = s; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); }
` + js, tcss);

  // Dates and times
  K('yearcal', 'Year Calendar', 'calendar', Z.r, 'The whole year on one page.', 'A full-year calendar with today marked and week numbers.',
    '', f('y', 'Year', new Date().getFullYear(), 'type="number" inputmode="numeric"', true), '<div id="cal"></div>', `
function go() { const y = Math.floor(v('y')) || new Date().getFullYear(), now = new Date(), wd = ['M', 'T', 'W', 'T', 'F', 'S', 'S']; let h = ''; for (let m = 0; m < 12; m++) { const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), off = (first.getDay() + 6) % 7; h += '<section><h3>' + first.toLocaleDateString(undefined, { month: 'long' }) + '</h3><p>' + wd.map((d) => '<i>' + d + '</i>').join(''); for (let i = 0; i < off; i++) h += '<span></span>'; for (let d = 1; d <= days; d++) { const t = y === now.getFullYear() && m === now.getMonth() && d === now.getDate(); h += '<span' + (t ? ' class="t"' : '') + '>' + d + '</span>'; } h += '</p></section>'; } $('cal').innerHTML = h; }`,
    '#cal{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}#cal section{display:block}#cal h3{margin:0 0 4px;font:600 15px var(--serif)}#cal p{display:grid;grid-template-columns:repeat(7,1fr);margin:0;font-size:12px;text-align:center;gap:2px 0}#cal i{color:var(--mute);font-style:normal}#cal .t{background:var(--accent);color:#fff;border-radius:3px}');
  K('holidaydates', 'Holiday Dates', 'calendar-check', Z.r, 'Thanksgiving: Thu, Nov 26.', 'When the main US holidays fall in any year, including the moving ones.',
    '', f('y', 'Year', new Date().getFullYear(), 'type="number" inputmode="numeric"', true), '<div id="l"></div>', `
function nth(y, m, wd, n) { const d = new Date(y, m, 1); const add = (wd - d.getDay() + 7) % 7; d.setDate(1 + add + (n - 1) * 7); return d; }
function last(y, m, wd) { const d = new Date(y, m + 1, 0); d.setDate(d.getDate() - ((d.getDay() - wd + 7) % 7)); return d; }
function easter(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); }
function go() { const y = Math.floor(v('y')); if (y < 1600) return; const E = easter(y), gf = new Date(E); gf.setDate(E.getDate() - 2); const L = [["New Year’s Day", new Date(y, 0, 1)], ['Martin Luther King Jr. Day', nth(y, 0, 1, 3)], ['Valentine’s Day', new Date(y, 1, 14)], ['Presidents’ Day', nth(y, 1, 1, 3)], ['St Patrick’s Day', new Date(y, 2, 17)], ['Good Friday', gf], ['Easter', E], ['Mother’s Day', nth(y, 4, 0, 2)], ['Memorial Day', last(y, 4, 1)], ['Father’s Day', nth(y, 5, 0, 3)], ['Juneteenth', new Date(y, 5, 19)], ['Independence Day', new Date(y, 6, 4)], ['Labor Day', nth(y, 8, 1, 1)], ['Columbus / Indigenous Peoples’ Day', nth(y, 9, 1, 2)], ['Halloween', new Date(y, 9, 31)], ['Veterans Day', new Date(y, 10, 11)], ['Thanksgiving', nth(y, 10, 4, 4)], ['Christmas Eve', new Date(y, 11, 24)], ['Christmas Day', new Date(y, 11, 25)], ['New Year’s Eve', new Date(y, 11, 31)]]; $('l').innerHTML = L.map(([n, d]) => '<div><span>' + n + '</span><b>' + d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) + '</b></div>').join(''); }`,
    '#l{display:block!important}#l b{font-weight:500}');
  K('dayofyear', 'Day of the Year', 'calendar', Z.b, 'Today is day 354 of 365.', 'Which day of the year a date is, and how much of the year has gone.',
    '', f('d', 'Date', D(0), DATE, true),
    M('n', 'Day number') + R('l', 'Days left in the year') + R('p', 'Year gone'), dd + `
function go() { const d = day('d'); if (!d) return; const y = d.getFullYear(), s = new Date(y, 0, 1), tot = (new Date(y + 1, 0, 1) - s) / 864e5, n = Math.round((d - s) / 864e5) + 1; put('n', n + ' of ' + tot); put('l', tot - n); put('p', num(n / tot * 100, 1) + '%'); }`);
  K('leapyear', 'Leap Year Check', 'calendar', Z.g, '2028 is a leap year.', 'Is a year a leap year? Plus the next and previous ones.',
    '', f('y', 'Year', new Date().getFullYear(), 'type="number" inputmode="numeric"', true),
    M('r', 'Leap year?') + R('p', 'Previous') + R('n', 'Next'), `
function go() { const L = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0, y = Math.floor(v('y')); put('r', L(y) ? 'Yes, 366 days' : 'No, 365 days'); let p = y - 1; while (!L(p)) p--; let n = y + 1; while (!L(n)) n++; put('p', p); put('n', n); }`);
  K('datemidpoint', 'Halfway Date', 'calendar', Z.p, 'Halfway: Mar 3.', 'The date exactly halfway between two dates.',
    '', f('a', 'Start', D(0), DATE) + f('b', 'End', D(120), DATE),
    M('m', 'Halfway') + R('t', 'Days between'), dd + `
function go() { const a = day('a'), b = day('b'); if (!a || !b) return; const n = Math.round((b - a) / 864e5), m = new Date(a); m.setDate(m.getDate() + Math.round(n / 2)); put('m', fmt(m)); put('t', Math.abs(n)); }`);
  K('hoursbetween', 'Hours Between Times', 'clock', Z.k, '8:45 am to 5:15 pm: 8 h 30 m.', 'How long between two clock times, even overnight.',
    '', f('a', 'Start', '08:45', 'type="time"') + f('b', 'End', '17:15', 'type="time"') + f('br', 'Minus break (minutes)', 0, undefined, true),
    M('r', 'Time') + R('d', 'Decimal hours'), `
function go() { const p = (s) => { const [h, m] = (s || '0:0').split(':').map(Number); return h * 60 + m; }; let m = p($('b').value) - p($('a').value); if (m < 0) m += 1440; m = Math.max(0, m - v('br')); put('r', Math.floor(m / 60) + ' h ' + (m % 60) + ' m'); put('d', num(m / 60, 2)); }`);
  K('timesince', 'Time Since', 'hourglass', Z.v, '1,204 days since we met.', 'A live count of the years, days, hours and seconds since any date and time.',
    '', f('d', 'Date', D(-1204), DATE) + f('t', 'Time', '00:00', 'type="time"'),
    M('dy', 'Days') + R('ym', 'Years and months') + R('h', 'Hours') + R('s', 'Seconds'), `
function go() { const x = $('d').value; if (!x) return; const st = new Date(x + 'T' + ($('t').value || '00:00')), ms = Date.now() - st; if (ms < 0) return put('dy', 'In the future'); let m = (new Date().getFullYear() - st.getFullYear()) * 12 + new Date().getMonth() - st.getMonth(); if (new Date().getDate() < st.getDate()) m--; put('dy', Math.floor(ms / 864e5).toLocaleString()); put('ym', Math.floor(m / 12) + ' years, ' + (m % 12) + ' months'); put('h', Math.floor(ms / 36e5).toLocaleString()); put('s', Math.floor(ms / 1000).toLocaleString()); }
setInterval(go, 1000);`);
  K('meetingplanner', 'Meeting Time Planner', 'globe', Z.t, '9 am New York = 3 pm Paris.', 'Find a meeting time that works across time zones, hour by hour.',
    'Green hours are 8 am to 6 pm.', f('a', 'Zone 1', '', o([['America/New_York', 'New York'], ['America/Chicago', 'Chicago'], ['America/Denver', 'Denver'], ['America/Los_Angeles', 'Los Angeles'], ['Europe/London', 'London'], ['Europe/Paris', 'Paris'], ['Asia/Kolkata', 'India'], ['Asia/Tokyo', 'Tokyo'], ['Australia/Sydney', 'Sydney']])) +
      f('b', 'Zone 2', '', o([['Europe/London', 'London'], ['America/New_York', 'New York'], ['America/Chicago', 'Chicago'], ['America/Denver', 'Denver'], ['America/Los_Angeles', 'Los Angeles'], ['Europe/Paris', 'Paris'], ['Asia/Kolkata', 'India'], ['Asia/Tokyo', 'Tokyo'], ['Australia/Sydney', 'Sydney']])) +
      f('c', 'Zone 3', '', o([['', 'None'], ['Asia/Tokyo', 'Tokyo'], ['Australia/Sydney', 'Sydney'], ['Asia/Kolkata', 'India'], ['Europe/Paris', 'Paris'], ['Europe/London', 'London'], ['America/New_York', 'New York'], ['America/Chicago', 'Chicago'], ['America/Denver', 'Denver'], ['America/Los_Angeles', 'Los Angeles']]), true),
    '<div id="g"></div>', `
function go() { const z = [$('a').value, $('b').value, $('c').value].filter(Boolean), base = new Date(); base.setMinutes(0, 0, 0); let h = '<table><tr>' + z.map((x) => '<th>' + x.split('/')[1].replace('_', ' ') + '</th>').join('') + '</tr>'; for (let i = 0; i < 24; i++) { const t = new Date(base.getTime() + i * 36e5); h += '<tr>' + z.map((x) => { const hr = +new Intl.DateTimeFormat('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: x }).format(t); return '<td class="' + (hr >= 8 && hr < 18 ? 'ok' : hr >= 22 || hr < 6 ? 'no' : '') + '">' + t.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', timeZone: x }) + '</td>'; }).join('') + '</tr>'; } $('g').innerHTML = h + '</table>'; }`,
    '#g{display:block!important}#g table{width:100%;border-collapse:collapse;font-size:14px}#g th{text-align:left;font-weight:600;padding:4px}#g td{padding:5px 4px;border-top:1px solid var(--rule)}#g .ok{background:rgba(63,125,58,.14)}#g .no{color:var(--mute)}');
  K('dstdates', 'Daylight Saving Dates', 'clock', Z.y, 'Clocks go forward Sun, Mar 14.', 'When the clocks change in the US and Europe in any year.',
    'US: second Sunday in March to first Sunday in November. EU and UK: last Sunday in March to last Sunday in October.', f('y', 'Year', new Date().getFullYear(), 'type="number" inputmode="numeric"', true),
    R('us1', 'US forward') + R('us2', 'US back') + R('eu1', 'Europe forward') + R('eu2', 'Europe back'), `
function nth(y, m, n) { const d = new Date(y, m, 1); d.setDate(1 + (7 - d.getDay()) % 7 + (n - 1) * 7); return d; }
function last(y, m) { const d = new Date(y, m + 1, 0); d.setDate(d.getDate() - d.getDay()); return d; }
function go() { const y = Math.floor(v('y')), f = (d) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }); put('us1', f(nth(y, 2, 2)) + ', 2 am'); put('us2', f(nth(y, 10, 1)) + ', 2 am'); put('eu1', f(last(y, 2)) + ', 1 am UTC'); put('eu2', f(last(y, 9)) + ', 1 am UTC'); }`);
  K('deadlineback', 'Work Back From a Deadline', 'flag', Z.r, 'Start by Tue, Feb 3.', 'When to start, counting back working days (or all days) from a due date.',
    '', f('d', 'Deadline', D(30), DATE) + f('n', 'Days needed', 10) + f('k', 'Count', '', o([['w', 'Working days (Mon to Fri)'], ['a', 'All days']]), true),
    M('s', 'Start by'), dd + `
function go() { const d = day('d'); if (!d) return; let n = Math.floor(v('n')); const x = new Date(d); const work = $('k').value === 'w'; while (n > 0) { x.setDate(x.getDate() - 1); if (!work || (x.getDay() % 6)) n--; } put('s', fmt(x)); }`);
  K('minutesuntil', 'Time Until', 'alarm-clock', Z.o, '2 h 15 m until 5:00 pm.', 'A live countdown to a time today or tomorrow.',
    '', f('t', 'Time', '17:00', 'type="time"', true),
    M('r', 'Left') + R('m', 'In minutes'), `
function go() { const [h, m] = ($('t').value || '17:00').split(':').map(Number), n = new Date(), t = new Date(); t.setHours(h, m, 0, 0); if (t <= n) t.setDate(t.getDate() + 1); const s = Math.floor((t - n) / 1000); put('r', Math.floor(s / 3600) + ' h ' + Math.floor(s % 3600 / 60) + ' m ' + (s % 60) + ' s'); put('m', Math.ceil(s / 60).toLocaleString()); }
setInterval(go, 1000);`);
  K('easter', 'Easter Date', 'calendar', Z.p, 'Easter: Sun, Apr 5.', 'When Easter falls in any year, plus the days around it, for Western and Orthodox churches.',
    '', f('y', 'Year', new Date().getFullYear(), 'type="number" inputmode="numeric"', true),
    M('e', 'Easter Sunday') + R('a', 'Ash Wednesday') + R('p', 'Palm Sunday') + R('g', 'Good Friday') + R('o', 'Orthodox Easter'), `
function west(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); }
function orth(y) { const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7, mo = Math.floor((d + e + 114) / 31), da = ((d + e + 114) % 31) + 1, x = new Date(y, mo - 1, da); x.setDate(x.getDate() + 13); return x; }
function go() { const y = Math.floor(v('y')); if (y < 1600) return; const E = west(y), off = (n) => { const d = new Date(E); d.setDate(d.getDate() + n); return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }); }; put('e', off(0)); put('a', off(-46)); put('p', off(-7)); put('g', off(-2)); put('o', orth(y).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })); }`);
  K('weekdates', 'Dates of a Week', 'calendar', Z.i, 'Week 12: Mar 16 to 22.', 'The Monday-to-Sunday dates of any ISO week number.',
    '', f('y', 'Year', new Date().getFullYear(), 'type="number" inputmode="numeric"') + f('w', 'Week number', 12, 'type="number" inputmode="numeric"'),
    M('r', 'Monday to Sunday'), `
function go() { const y = Math.floor(v('y')), w = Math.floor(v('w')), j4 = new Date(y, 0, 4), mon = new Date(j4); mon.setDate(j4.getDate() - ((j4.getDay() + 6) % 7) + (w - 1) * 7); const sun = new Date(mon); sun.setDate(mon.getDate() + 6); const f = (d) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); put('r', f(mon) + ' to ' + f(sun)); }`);

  // Text tools
  txt('reversetext', 'Reverse Text', 'repeat', Z.v, 'olleH ← Hello.', 'Reverse text by letters, by words or by lines.',
    '', 'Hello there, how are you?', f('m', 'Reverse', '', o([['c', 'Letters'], ['w', 'Words'], ['l', 'Lines']]), true), '', `
function go() { const t = T.value, m = $('m').value; out(m === 'c' ? [...t].reverse().join('') : m === 'w' ? t.split(/(\\s+)/).reverse().join('') : t.split('\\n').reverse().join('\\n')); }`);
  txt('linebreaks', 'Remove Line Breaks', 'file-text', Z.b, 'Fix text pasted from a PDF.', 'Join broken lines back into paragraphs, for text copied from PDFs and emails.',
    '', 'This line was\nbroken in the\nmiddle.\n\nNew paragraph\nhere.', f('m', 'Mode', '', o([['p', 'Keep paragraphs'], ['a', 'Remove all']]), true), '', `
function go() { const t = T.value.replace(/\\r/g, ''); out($('m').value === 'p' ? t.split(/\\n\\s*\\n/).map((p) => p.replace(/\\s*\\n\\s*/g, ' ').trim()).join('\\n\\n') : t.replace(/\\s*\\n\\s*/g, ' ').trim()); }`);
  txt('linenumbers', 'Number the Lines', 'list-checks', Z.g, '1. eggs  2. milk  3. bread', 'Add numbers, bullets or checkboxes to every line.',
    '', 'eggs\nmilk\nbread', f('m', 'Add', '', o([['n', '1. 2. 3.'], ['b', '• bullets'], ['c', '☐ checkboxes'], ['d', '- dashes']]), true), '', `
function go() { let i = 0; out(T.value.split('\\n').map((l) => (l.trim() ? ({ n: ++i + '. ', b: '• ', c: '☐ ', d: '- ' })[$('m').value] + l.trim() : l)).join('\\n')); }`);
  txt('urlencode', 'URL Encoder', 'globe', Z.t, 'a b → a%20b.', 'Encode or decode text for web addresses.',
    '', 'hello world & friends', f('m', 'Mode', '', o([['e', 'Encode'], ['d', 'Decode']]), true), '', `
function go() { try { out($('m').value === 'e' ? encodeURIComponent(T.value) : decodeURIComponent(T.value)); } catch (e) { out('That doesn’t look like encoded text.'); } }`);
  txt('base64', 'Base64 Encoder', 'lock', Z.k, 'Hi → SGk=.', 'Encode or decode Base64 text.',
    '', 'Hello', f('m', 'Mode', '', o([['e', 'Encode'], ['d', 'Decode']]), true), '', `
function go() { try { out($('m').value === 'e' ? btoa(unescape(encodeURIComponent(T.value))) : decodeURIComponent(escape(atob(T.value.trim())))); } catch (e) { out('That isn’t valid Base64.'); } }`);
  txt('cleanspaces', 'Clean Up Spaces', 'sparkles', Z.te, 'Double spaces, gone.', 'Remove extra spaces, tabs and blank lines from pasted text.',
    '', 'Too    many   spaces\n\n\n\nand   blank lines.  ', '', '', `
function go() { out(T.value.replace(/[\\t ]+/g, ' ').split('\\n').map((l) => l.trim()).join('\\n').replace(/\\n{3,}/g, '\\n\\n').trim()); }`);
  txt('jsonformat', 'JSON Formatter', 'file-text', Z.i, 'Tidy and check JSON.', 'Pretty-print or minify JSON, and see where it’s broken.',
    '', '{"name":"Sam","pets":["cat","dog"],"age":31}', f('m', 'Mode', '', o([['p', 'Pretty'], ['m', 'Minify']]), true), '', `
function go() { try { const j = JSON.parse(T.value); out($('m').value === 'p' ? JSON.stringify(j, null, 2) : JSON.stringify(j)); } catch (e) { out('Not valid JSON: ' + e.message); } }`);
  txt('wordfreq', 'Word Frequency', 'chart-bar', Z.o, '“the” used 14 times.', 'Which words you use most in a piece of writing.',
    '', 'The quick brown fox jumps over the lazy dog. The dog sleeps.', f('s', 'Skip small words', '', o([['y', 'Yes'], ['n', 'No']]), true), '', `
const SKIP = 'the a an and or but of to in on at for is it that this with as was be by are i you'.split(' ');
function go() { const c = {}; (T.value.toLowerCase().match(/[a-z’']+/g) || []).forEach((w) => { if ($('s').value === 'y' && SKIP.includes(w)) return; c[w] = (c[w] || 0) + 1; }); out(Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([w, n]) => n + '  ' + w).join('\\n') || 'No words yet.'); }`);
  txt('readinglevel', 'Reading Level', 'book-open', Z.br, 'Grade 7: easy to read.', 'How easy your writing is to read (Flesch scores), with word and sentence counts.',
    'Aim for grade 8 or below for everyday writing.', 'Afterware finds you apps. Ask for what you need, and it shows up. You keep it on your phone.', '', M('g', 'Grade level') + R('e', 'Reading ease') + R('w', 'Words per sentence'), `
function syl(w) { w = w.toLowerCase().replace(/[^a-z]/g, ''); if (w.length <= 3) return 1; w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, ''); const m = w.match(/[aeiouy]{1,2}/g); return m ? m.length : 1; }
function go() { const t = T.value, words = t.match(/[A-Za-z’']+/g) || [], sents = Math.max(1, (t.match(/[.!?]+/g) || []).length), s = words.reduce((a, w) => a + syl(w), 0), n = words.length; if (!n) return; const wps = n / sents, spw = s / n, ease = 206.835 - 1.015 * wps - 84.6 * spw, grade = 0.39 * wps + 11.8 * spw - 15.59; put('g', num(Math.max(0, grade), 1)); put('e', num(ease, 0) + (ease > 70 ? ' (easy)' : ease > 50 ? ' (fairly hard)' : ' (hard)')); put('w', num(wps, 1)); out(n + ' words, ' + sents + ' sentences, ' + s + ' syllables'); }`);
  txt('upsidedown', 'Upside Down Text', 'repeat', Z.p, 'ʇxǝʇ uʍop ǝpısdn', 'Flip text upside down to paste into messages.',
    '', 'hello world', '', '', `
const A = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,!?\\'()', B = 'ɐqɔpǝɟƃɥıɾʞlɯuodbɹsʇnʌʍxʎz∀qƆpƎℲפHſʞ˥WNOԀQɹS┴∩ΛMX⅄Z0ƖᄅƐㄣϛ9ㄥ86˙\\'¡¿,)(';
function go() { out([...T.value].reverse().map((c) => { const i = A.indexOf(c); return i < 0 ? c : [...B][i]; }).join('')); }`);
  txt('repeattext', 'Repeat Text', 'repeat', Z.y, 'Say it 10 times.', 'Repeat a word or line as many times as you like, with any separator.',
    '', 'Happy birthday!', f('n', 'Times', 10) + f('s', 'Separator', '', o([['n', 'New line'], ['s', 'Space'], ['c', 'Comma']])), '', `
function go() { out(Array(Math.min(1000, Math.max(0, Math.floor(v('n'))))).fill(T.value).join(({ n: '\\n', s: ' ', c: ', ' })[$('s').value])); }`);
  txt('extractlinks', 'Pull Out Emails and Links', 'mail', Z.b, 'Find every email in a page.', 'Paste any text and get a clean list of the email addresses, links and phone numbers in it.',
    '', 'Email sam@example.com or visit https://example.com. Call 555-123-4567.', f('m', 'Find', '', o([['e', 'Emails'], ['u', 'Links'], ['p', 'Phone numbers']]), true), '', `
function go() { const re = { e: /[\\w.+-]+@[\\w-]+\\.[\\w.-]+/g, u: /https?:\\/\\/[^\\s<>"')]+/g, p: /\\+?\\d[\\d\\s().-]{7,}\\d/g }[$('m').value]; const m = [...new Set((T.value.match(re) || []).map((x) => x.trim()))]; out(m.join('\\n') || 'None found.'); }`);
  txt('csvview', 'CSV Viewer', 'layout-grid', Z.g, 'See a CSV as a table.', 'Paste comma-separated data to view it as a neat table.',
    '', 'Name,Age,City\nSam,31,Boston\nAlex,27,Denver', '', '<div id="tb"></div>', `
function parse(s) { const rows = []; let r = [], c = '', q = false; for (let i = 0; i < s.length; i++) { const ch = s[i]; if (q) { if (ch === '"' && s[i + 1] === '"') { c += '"'; i++; } else if (ch === '"') q = false; else c += ch; } else if (ch === '"') q = true; else if (ch === ',' || ch === '\\t') { r.push(c); c = ''; } else if (ch === '\\n') { r.push(c); rows.push(r); r = []; c = ''; } else if (ch !== '\\r') c += ch; } r.push(c); rows.push(r); return rows.filter((x) => x.some((y) => y !== '')); }
function go() { const rows = parse(T.value); if (!rows.length) return; const e = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]); $('tb').innerHTML = '<table><tr>' + rows[0].map((h) => '<th>' + e(h) + '</th>').join('') + '</tr>' + rows.slice(1).map((r) => '<tr>' + r.map((x) => '<td>' + e(x) + '</td>').join('') + '</tr>').join('') + '</table>'; out(rows.length - 1 + ' rows, ' + rows[0].length + ' columns'); }`);
  txt('placeholdertext', 'Placeholder Text', 'file-text', Z.k, 'Filler text for layouts.', 'Plain filler paragraphs for mock-ups, cards and printouts.',
    'Type how many paragraphs in the box below.', '', f('n', 'Paragraphs', 3, undefined, true), '', `
const S = ['The morning light came in slowly over the kitchen table.', 'Nobody had planned the trip, but everyone agreed it was a good idea.', 'A small list on the fridge kept the week in order.', 'The rain stopped just long enough for a walk around the block.', 'She wrote the numbers down so she would not forget them later.', 'Every shelf in the garage had a label, at least for now.', 'They made soup with whatever was left in the drawer.', 'The bus was late again, so he read another chapter.', 'Plans changed, as they often do, and that was fine.', 'By evening the house was quiet and the dishes were done.'];
T.style.display = 'none'; T.parentNode.firstChild.textContent = '';
function go() { const n = Math.min(20, Math.max(1, Math.floor(v('n')))), p = []; for (let i = 0; i < n; i++) { const s = []; for (let j = 0; j < 4 + (i % 3); j++) s.push(S[(i * 3 + j * 7) % S.length]); p.push(s.join(' ')); } out(p.join('\\n\\n')); }`);
  txt('textstats', 'Text Statistics', 'hash', Z.r, '312 words, 1,844 characters.', 'Characters with and without spaces, words, sentences, paragraphs and speaking time.',
    '', 'Paste or type your text here to count it.', '', R('ch', 'Characters') + R('ns', 'Without spaces') + R('w', 'Words') + R('se', 'Sentences') + R('pa', 'Paragraphs') + M('sp', 'Speaking time'), `
function go() { const t = T.value, w = (t.match(/\\S+/g) || []).length; put('ch', t.length.toLocaleString()); put('ns', t.replace(/\\s/g, '').length.toLocaleString()); put('w', w.toLocaleString()); put('se', (t.match(/[^.!?]+[.!?]+/g) || []).length); put('pa', t.split(/\\n\\s*\\n/).filter((x) => x.trim()).length); const m = w / 130; put('sp', m < 1 ? Math.round(m * 60) + ' seconds' : num(m, 1) + ' minutes'); out(''); }`);
  txt('compare2', 'Compare Two Lists', 'list-checks', Z.te, 'What’s on one list but not the other.', 'Paste two lists to see items in both, only in the first, or only in the second.',
    'First list above, second list below. One item per line.', 'apples\nbread\nmilk\neggs', `<label class="w">Second list<textarea id="t2" rows="6">milk\neggs\ncheese</textarea></label>` + f('m', 'Show', '', o([['b', 'In both'], ['1', 'Only in first'], ['2', 'Only in second']]), true), '', `
const T2 = $('t2'); if (sv.t2 != null) T2.value = sv.t2; T2.addEventListener('input', () => { sv.t2 = T2.value; keep('compare2', sv); go(); });
function go() { const n = (s) => s.split('\\n').map((x) => x.trim()).filter(Boolean), a = n(T.value), b = n(T2.value), lb = b.map((x) => x.toLowerCase()), la = a.map((x) => x.toLowerCase()), m = $('m').value; const r = m === 'b' ? a.filter((x) => lb.includes(x.toLowerCase())) : m === '1' ? a.filter((x) => !lb.includes(x.toLowerCase())) : b.filter((x) => !la.includes(x.toLowerCase())); out([...new Set(r)].join('\\n') || 'Nothing.'); }`);
  txt('secretcode', 'Secret Code', 'key', Z.v, 'Hello → Khoor.', 'Scramble a message with a simple shift code, and unscramble it again. For fun, not security.',
    '', 'Meet me at the park', f('s', 'Shift', 3, 'type="number" step="1" inputmode="numeric"') + f('m', 'Mode', '', o([['e', 'Encode'], ['d', 'Decode']])), '', `
function go() { const k = ((Math.floor(v('s')) % 26) + 26) % 26 * ($('m').value === 'e' ? 1 : -1); out(T.value.replace(/[a-z]/gi, (c) => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode(((c.charCodeAt(0) - b + k + 26) % 26) + b); })); }`);
  txt('charcodes', 'Character Codes', 'hash', Z.k, 'A = 65 = U+0041.', 'See the Unicode code and name-free details of every character you type, handy for odd symbols.',
    '', 'Hi ✓', '', '', `
function go() { out([...T.value].map((c) => (c === '\\n' ? '\\\\n' : c === ' ' ? 'space' : c) + '   U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0') + '   ' + c.codePointAt(0)).join('\\n')); }`);
  txt('sortnumbers', 'Sort Numbers', 'chart-bar', Z.b, '3, 12, 7 → 3, 7, 12.', 'Sort a list of numbers small to big or big to small, and total them.',
    '', '12\n3\n7.5\n100', f('m', 'Order', '', o([['a', 'Smallest first'], ['d', 'Biggest first']]), true), R('s', 'Total'), `
function go() { const a = T.value.split(/[\\s,;]+/).filter(Boolean).map(Number).filter((x) => !isNaN(x)).sort((x, y) => ($('m').value === 'a' ? x - y : y - x)); put('s', num(a.reduce((x, y) => x + y, 0), 4)); out(a.join('\\n')); }`);

  return list;
});

/* ---------- Reference charts and tech-help checklists ---------- */

add(46, (doc) => {
  const { list, G, C } = kit(doc, 'tools');
  const sq = []; for (let i = 1; i <= 25; i++) sq.push([String(i), i * i + '   √' + i + ' = ' + (Math.round(Math.sqrt(i) * 1000) / 1000) + '   ' + i + '³ = ' + i * i * i]);
  const pr = []; for (let n = 2; n < 500; n++) { let p = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; } if (p) pr.push(n); }
  const prRows = []; for (let i = 0; i < pr.length; i += 10) prRows.push([pr[i] + ' to ' + pr[Math.min(i + 9, pr.length - 1)], pr.slice(i, i + 10).join(', ')]);
  const fr = []; [2, 3, 4, 5, 8, 16].forEach((d) => { for (let n = 1; n < d; n++) { const g = (a, b) => (b ? g(b, a % b) : a); if (g(n, d) === 1) fr.push([n + '/' + d, (n / d).toFixed(4).replace(/0+$/, '') + '   ' + Math.round(n / d * 1000) / 10 + '%']); } });
  const mm = []; for (let s = 1; s <= 16; s++) { const g = (a, b) => (b ? g(b, a % b) : a), k = g(s, 16); mm.push([s === 16 ? '1"' : s / k + '/' + 16 / k + '"', (s / 16 * 25.4).toFixed(2) + ' mm']); }

  G('mathformulas', 'Math Formulas', 'calculator', Z.i, 'Circle area: πr².', 'The everyday formulas for area, volume, percentages and more.',
    '', [['Area', [['Rectangle', 'length × width'], ['Triangle', '½ × base × height'], ['Circle', 'π × r²'], ['Trapezoid', '½ × (a + b) × height']]], ['Perimeter', [['Rectangle', '2 × (length + width)'], ['Circle', '2 × π × r']]], ['Volume', [['Box', 'l × w × h'], ['Cylinder', 'π × r² × h'], ['Sphere', '4/3 × π × r³'], ['Cone', '⅓ × π × r² × h']]], ['Other', [['Pythagoras', 'a² + b² = c²'], ['Percent of', 'number × percent ÷ 100'], ['Percent change', '(new − old) ÷ old × 100'], ['Average', 'sum ÷ count'], ['Speed', 'distance ÷ time']]]]);
  G('squarestable', 'Squares and Roots Table', 'layout-grid', Z.b, '12² = 144.', 'Squares, square roots and cubes from 1 to 25.',
    '', [['n   n²   √n   n³', sq]]);
  G('primes', 'Prime Numbers to 500', 'hash', Z.r, '2, 3, 5, 7, 11…', 'Every prime number under 500, ten to a row.',
    pr.length + ' primes under 500.', [['Primes', prRows]]);
  G('fractionchart', 'Fraction to Decimal Chart', 'calculator', Z.y, '3/8 = 0.375.', 'Common fractions as decimals and percentages.',
    '', [['Fractions', fr]]);
  G('inchmm', 'Inch to mm Chart', 'ruler', Z.br, '3/8" = 9.53 mm.', 'Tape-measure fractions of an inch in millimetres.',
    '', [['Sixteenths', mm], ['Whole inches', [['1"', '25.4 mm'], ['2"', '50.8 mm'], ['6"', '152.4 mm'], ['12" (1 ft)', '304.8 mm']]]]);
  G('lumber', 'Lumber Sizes', 'hammer', Z.br, 'A 2×4 is really 1.5″ × 3.5″.', 'Nominal lumber sizes and what they actually measure.',
    'Actual sizes are for dried, planed softwood.', [['Boards', [['1×2', '¾ × 1½ in'], ['1×4', '¾ × 3½ in'], ['1×6', '¾ × 5½ in'], ['1×8', '¾ × 7¼ in'], ['1×12', '¾ × 11¼ in']]], ['Dimensional', [['2×2', '1½ × 1½ in'], ['2×4', '1½ × 3½ in'], ['2×6', '1½ × 5½ in'], ['2×8', '1½ × 7¼ in'], ['2×10', '1½ × 9¼ in'], ['2×12', '1½ × 11¼ in'], ['4×4', '3½ × 3½ in']]], ['Sheets', [['Plywood', '4 × 8 ft; ¼, ½, ¾ in thick'], ['Drywall', '4 × 8 or 4 × 12 ft']]]]);
  G('screwsizes', 'Screw Sizes', 'wrench', Z.k, '#8 is the everyday screw.', 'Common screw gauges, uses and the drill bit for a pilot hole.',
    'Pilot bit sizes are for softwood; go a size up for hardwood.', [['Wood screws', [['#4', 'Small hinges, crafts. Pilot 1/16"'], ['#6', 'Cabinet hardware. Pilot 3/32"'], ['#8', 'Most general jobs. Pilot 7/64"'], ['#10', 'Heavier fixings. Pilot 1/8"'], ['#12', 'Structural, gates. Pilot 9/64"']]], ['Heads', [['Phillips', 'Cross'], ['Square (Robertson)', 'Doesn’t slip'], ['Torx (star)', 'Best grip'], ['Flat', 'Slotted, old style']]], ['Types', [['Drywall screws', 'Not for structural'], ['Deck screws', 'Coated for outdoors'], ['Machine screws', 'Into nuts or threaded holes'], ['Self-tapping', 'For metal']]]]);
  G('pipesizes', 'Pipe Sizes', 'wrench', Z.t, '½″ copper is about ⅝″ outside.', 'Common household pipe sizes and what they measure on the outside.',
    'Pipe names are nominal; measure the outside to match fittings.', [['Copper (type L/M)', [['⅜″', '½″ outside'], ['½″', '⅝″ outside'], ['¾″', '⅞″ outside'], ['1″', '1⅛″ outside']]], ['PVC / steel', [['½″', '0.84″ outside'], ['¾″', '1.05″ outside'], ['1″', '1.315″ outside'], ['1½″', '1.9″ outside (drains)'], ['2″', '2.375″ outside']]], ['PEX', [['Same as copper', 'Uses copper tube sizes']]]]);
  G('batterytypes', 'Battery Types', 'zap', Z.y, 'CR2032: the coin cell in car keys.', 'Common battery sizes and what usually uses them.',
    'Recycle lithium and button batteries; keep coin cells away from kids.', [['Household', [['AA', 'Remotes, toys, clocks'], ['AAA', 'Small remotes, mice'], ['C', 'Torches, toys'], ['D', 'Big torches, radios'], ['9V', 'Smoke alarms']]], ['Coin cells', [['CR2032', 'Car keys, scales, AirTags'], ['CR2025', 'Thinner, same width'], ['CR2016', 'Thinnest'], ['LR44 / AG13', 'Calculators, toys'], ['CR123A', 'Cameras, security sensors']]], ['Hearing aids', [['10 (yellow)', ''], ['312 (brown)', ''], ['13 (orange)', ''], ['675 (blue)', '']]]]);
  G('cabletypes', 'Cables and Ports', 'zap', Z.b, 'USB-C charges almost everything.', 'Which cable is which, and what each is for.',
    '', [['USB', [['USB-C', 'Oval, reversible. Phones, laptops, most new gadgets'], ['USB-A', 'Flat rectangle. Older chargers, computers'], ['Micro-USB', 'Small, older Android and gadgets'], ['Lightning', 'Older iPhones and accessories']]], ['Video', [['HDMI', 'TVs, consoles, laptops'], ['DisplayPort', 'Computer monitors'], ['USB-C / Thunderbolt', 'Can carry video too']]], ['Other', [['Ethernet', 'Wired internet'], ['3.5 mm', 'Headphones'], ['Optical (Toslink)', 'TV to soundbar'], ['Coax', 'Cable TV and modems']]]]);
  G('filetypes', 'File Types Explained', 'file-text', Z.k, '.heic is an iPhone photo.', 'What common file endings mean and what opens them.',
    '', [['Photos', [['.jpg / .jpeg', 'Standard photo'], ['.heic', 'iPhone photo; can save as JPG'], ['.png', 'Screenshots, graphics'], ['.gif', 'Short animations'], ['.webp', 'Web images']]], ['Documents', [['.pdf', 'Fixed document, opens anywhere'], ['.docx', 'Word'], ['.xlsx / .csv', 'Spreadsheets'], ['.pptx', 'PowerPoint'], ['.txt', 'Plain text']]], ['Media', [['.mp4 / .mov', 'Video'], ['.mp3 / .m4a', 'Audio']]], ['Other', [['.zip', 'Compressed folder; tap to open'], ['.ics', 'Calendar invite'], ['.vcf', 'Contact card']]]]);
  G('screenres', 'Screen Resolutions', 'tv', Z.v, '4K = 3840 × 2160.', 'Common screen and video resolutions and their names.',
    '', [['Names', [['720p (HD)', '1280 × 720'], ['1080p (Full HD)', '1920 × 1080'], ['1440p (QHD)', '2560 × 1440'], ['4K (UHD)', '3840 × 2160'], ['8K', '7680 × 4320']]], ['Shapes', [['16:9', 'TVs, most video'], ['4:3', 'Old TV, iPad'], ['21:9', 'Ultrawide'], ['9:16', 'Phone videos and stories'], ['1:1', 'Square posts']]]]);
  G('cansizes', 'Can Sizes', 'utensils', Z.r, 'A #10 can is about 13 cups.', 'Common can sizes in recipes and how much is inside.',
    '', [['Cans', [['8 oz', '1 cup'], ['#1 / 10.75 oz (soup)', '1¼ cups'], ['14.5 to 15 oz', '1¾ cups (most beans, tomatoes)'], ['28 oz', '3½ cups'], ['#10', '12 to 13 cups']]], ['Tins', [['400 g', 'UK/EU standard, about 1¾ cups'], ['Tomato paste 6 oz', '¾ cup']]]]);
  G('winebottles', 'Wine Bottle Sizes', 'party-popper', Z.p, 'Magnum = 2 bottles.', 'Bottle sizes from splits to big party bottles, and glasses per bottle.',
    'A standard 750 ml bottle pours about 5 glasses.', [['Sizes', [['Split', '187 ml, 1 glass'], ['Half', '375 ml, 2 to 3 glasses'], ['Standard', '750 ml, 5 glasses'], ['Magnum', '1.5 L, 10 glasses'], ['Double magnum', '3 L, 20 glasses'], ['Rehoboam', '4.5 L'], ['Methuselah', '6 L'], ['Nebuchadnezzar', '15 L']]]]);
  G('quakescale', 'Earthquake Sizes', 'activity', Z.br, 'Magnitude 5: moderate damage.', 'What earthquake magnitudes mean, and what to do in one.',
    'Each step up is about 32 times more energy.', [['Magnitude', [['Under 3', 'Rarely felt'], ['3 to 3.9', 'Felt, little damage'], ['4 to 4.9', 'Shaking, rattling'], ['5 to 5.9', 'Some damage to weak buildings'], ['6 to 6.9', 'Serious damage near the centre'], ['7+', 'Major, widespread damage']]], ['During one', [['Drop, cover, hold on', 'Under a sturdy table'], ['Stay inside', 'Away from windows'], ['Outside', 'Away from buildings and lines']]]]);
  G('hurricanecats', 'Hurricane Categories', 'waves', Z.b, 'Category 3+: major hurricane.', 'The hurricane wind scale and what each category can do.',
    'Water (surge and flooding) causes most deaths. Follow evacuation orders.', [['Categories', [['Tropical storm', '39 to 73 mph'], ['Cat 1', '74 to 95 mph: some damage'], ['Cat 2', '96 to 110 mph: extensive damage'], ['Cat 3', '111 to 129 mph: devastating'], ['Cat 4', '130 to 156 mph: catastrophic'], ['Cat 5', '157 mph+: catastrophic']]], ['Alerts', [['Watch', 'Possible within 48 hours'], ['Warning', 'Expected within 36 hours']]]]);
  G('textspeak', 'Text Abbreviations', 'message-circle', Z.p, 'IYKYK: if you know, you know.', 'What common texting abbreviations mean.',
    '', [['Common', [['BRB', 'Be right back'], ['IDK', 'I don’t know'], ['IMO / IMHO', 'In my (humble) opinion'], ['TBH', 'To be honest'], ['NVM', 'Never mind'], ['ICYMI', 'In case you missed it'], ['IYKYK', 'If you know, you know'], ['FYI', 'For your information'], ['TTYL', 'Talk to you later'], ['OMW', 'On my way']]], ['Newer', [['NGL', 'Not gonna lie'], ['FR', 'For real'], ['RN', 'Right now'], ['LMK', 'Let me know'], ['SMH', 'Shaking my head'], ['TL;DR', 'Too long; didn’t read (the summary)'], ['IRL', 'In real life'], ['GOAT', 'Greatest of all time']]]]);
  G('latinphrases', 'Latin Phrases', 'book', Z.br, 'e.g. = for example.', 'Latin abbreviations and phrases you see in everyday writing.',
    '', [['Abbreviations', [['e.g.', 'For example'], ['i.e.', 'That is'], ['etc.', 'And so on'], ['vs.', 'Against'], ['et al.', 'And others'], ['N.B.', 'Note well'], ['P.S.', 'Written after'], ['a.m. / p.m.', 'Before / after noon']]], ['Phrases', [['Per se', 'In itself'], ['Ad hoc', 'For this purpose'], ['Bona fide', 'Genuine'], ['Status quo', 'The way things are'], ['Pro bono', 'Free, for the public good'], ['Quid pro quo', 'Something for something'], ['Vice versa', 'The other way round'], ['Carpe diem', 'Seize the day']]]]);
  G('dialcodes', 'Country Calling Codes', 'phone', Z.t, 'UK: +44. Drop the first 0.', 'Calling codes for common countries.',
    'From a mobile, + works everywhere. Drop a leading 0 from the local number.', [['Codes', [['US and Canada', '+1'], ['Mexico', '+52'], ['UK', '+44'], ['Ireland', '+353'], ['France', '+33'], ['Germany', '+49'], ['Spain', '+34'], ['Italy', '+39'], ['Portugal', '+351'], ['Netherlands', '+31'], ['India', '+91'], ['China', '+86'], ['Japan', '+81'], ['South Korea', '+82'], ['Philippines', '+63'], ['Australia', '+61'], ['New Zealand', '+64'], ['Brazil', '+55'], ['South Africa', '+27'], ['Nigeria', '+234']]]]);
  G('stateabbr', 'State Abbreviations', 'map', Z.b, 'Michigan: MI. Mississippi: MS.', 'Postal abbreviations for every US state.',
    '', [['A to M', [['Alabama', 'AL'], ['Alaska', 'AK'], ['Arizona', 'AZ'], ['Arkansas', 'AR'], ['California', 'CA'], ['Colorado', 'CO'], ['Connecticut', 'CT'], ['Delaware', 'DE'], ['Florida', 'FL'], ['Georgia', 'GA'], ['Hawaii', 'HI'], ['Idaho', 'ID'], ['Illinois', 'IL'], ['Indiana', 'IN'], ['Iowa', 'IA'], ['Kansas', 'KS'], ['Kentucky', 'KY'], ['Louisiana', 'LA'], ['Maine', 'ME'], ['Maryland', 'MD'], ['Massachusetts', 'MA'], ['Michigan', 'MI'], ['Minnesota', 'MN'], ['Mississippi', 'MS'], ['Missouri', 'MO'], ['Montana', 'MT']]],
      ['N to W', [['Nebraska', 'NE'], ['Nevada', 'NV'], ['New Hampshire', 'NH'], ['New Jersey', 'NJ'], ['New Mexico', 'NM'], ['New York', 'NY'], ['North Carolina', 'NC'], ['North Dakota', 'ND'], ['Ohio', 'OH'], ['Oklahoma', 'OK'], ['Oregon', 'OR'], ['Pennsylvania', 'PA'], ['Rhode Island', 'RI'], ['South Carolina', 'SC'], ['South Dakota', 'SD'], ['Tennessee', 'TN'], ['Texas', 'TX'], ['Utah', 'UT'], ['Vermont', 'VT'], ['Virginia', 'VA'], ['Washington', 'WA'], ['West Virginia', 'WV'], ['Wisconsin', 'WI'], ['Wyoming', 'WY'], ['Washington, DC', 'DC']]]]);
  G('iphonegestures', 'iPhone Gestures', 'phone', Z.k, 'Shake to undo typing.', 'Handy iPhone gestures and hidden tricks.',
    'Some depend on your iPhone model and settings.', [['Gestures', [['Home', 'Swipe up from the bottom'], ['Switch apps', 'Swipe along the bottom edge'], ['Control Center', 'Swipe down from top right'], ['Search', 'Swipe down on the Home Screen'], ['Reach', 'Swipe down on the bottom edge'], ['Scroll to top', 'Tap the clock']]], ['Typing', [['Move cursor', 'Hold the space bar and slide'], ['Undo', 'Three-finger swipe left, or shake'], ['Select a word', 'Double tap'], ['Accents', 'Hold a letter']]], ['Other', [['Screenshot', 'Side + volume up'], ['Text from a photo', 'Hold on text in a picture'], ['Back Tap', 'Settings > Accessibility > Touch']]]]);
  G('bodyruler', 'Measure Without a Ruler', 'ruler', Z.o, 'A dollar bill is 6.14 inches.', 'Everyday objects and body parts you can use to estimate size.',
    'Measure your own hand once and remember it.', [['Objects', [['US dollar bill', '6.14 × 2.61 in'], ['Credit card', '3.37 × 2.13 in (85.6 × 54 mm)'], ['US quarter', '0.96 in across'], ['A4 paper', '210 × 297 mm'], ['Letter paper', '8.5 × 11 in'], ['Standard brick', 'About 8 in long']]], ['Body (average adult)', [['Top thumb joint', 'About 1 in'], ['Hand span', '7 to 9 in'], ['Elbow to fingertip', '17 to 19 in'], ['Step', '2 to 2.5 ft'], ['Arm span', 'About your height']]]]);
  G('framesizes', 'Frame and Mat Sizes', 'image', Z.br, 'An 8×10 print fits an 11×14 matted frame.', 'Standard picture frame sizes and the photo each holds with a mat.',
    '', [['With mat', [['4×6 photo', '8×10 frame'], ['5×7 photo', '8×10 or 11×14 frame'], ['8×10 photo', '11×14 frame'], ['11×14 print', '16×20 frame'], ['16×20 print', '20×24 frame']]], ['Common frames', [['4×6, 5×7, 8×10', 'Desk and shelf'], ['11×14, 16×20', 'Wall'], ['18×24, 24×36', 'Posters']]]]);
  G('boxsizes', 'Shipping Box Sizes', 'package', Z.br, 'Small flat-rate: 8⅝ × 5⅜ × 1⅝ in.', 'Common box sizes and what fits in them.',
    'Weigh and measure before printing a label.', [['Moving boxes', [['Small', '16 × 12 × 12 in; books, heavy items'], ['Medium', '18 × 18 × 16 in; kitchen, toys'], ['Large', '18 × 18 × 24 in; bedding, lampshades'], ['Wardrobe', '24 × 21 × 46 in; hanging clothes']]], ['Shipping', [['Padded mailer', 'Clothes, books'], ['Shoebox size', '14 × 10 × 5 in'], ['Cube', '12 × 12 × 12 in']]]]);
  G('screwdrivers', 'Screwdriver and Bit Types', 'wrench', Z.k, 'PH2 fits most screws.', 'Screwdriver heads and sizes you’ll meet most.',
    'Using the right size stops screws stripping.', [['Heads', [['Phillips PH2', 'Most household screws'], ['Phillips PH1', 'Smaller screws, electronics'], ['Flat / slotted', 'Old screws, prying'], ['Torx T10–T30', 'Appliances, cars, decks'], ['Square #2', 'Decking, cabinets'], ['Hex / Allen', 'Flat-pack furniture'], ['Pentalobe', 'Phones and laptops']]]]);
  G('paperweights', 'Paper Weights', 'file-text', Z.v, '80 gsm: everyday printer paper.', 'Paper thickness in gsm and pounds, and what each is good for.',
    '', [['Weights', [['75 to 90 gsm (20 to 24 lb)', 'Printer and copy paper'], ['100 to 120 gsm (28 to 32 lb)', 'Letterheads, nicer flyers'], ['150 to 170 gsm (80 lb text)', 'Posters, brochures'], ['200 to 250 gsm (80 to 90 lb cover)', 'Light card, invites'], ['300 to 350 gsm (110 to 130 lb cover)', 'Business cards, postcards']]]]);
  G('pencilgrades', 'Pencil Grades', 'pencil', Z.k, 'HB is the middle.', 'What pencil letters and numbers mean.',
    'H = hard (lighter). B = black (softer, darker).', [['Grades', [['9H to 4H', 'Very light; technical drawing'], ['2H, H', 'Light lines, sketch outlines'], ['HB / #2', 'Everyday writing, tests'], ['B, 2B', 'Sketching'], ['4B to 9B', 'Dark shading, art']]]]);
  G('mathsymbols', 'Math Symbols', 'calculator', Z.i, '≠ means not equal.', 'What common maths symbols mean.',
    '', [['Symbols', [['≈', 'About equal'], ['≠', 'Not equal'], ['< / >', 'Less than / greater than'], ['≤ / ≥', 'Less / greater than or equal'], ['±', 'Plus or minus'], ['√', 'Square root'], ['π', 'Pi, about 3.14159'], ['∞', 'Infinity'], ['∑', 'Sum'], ['!', 'Factorial'], ['%', 'Percent'], ['‰', 'Per thousand'], ['°', 'Degrees'], ['∴', 'Therefore']]]]);
  G('unitabbr', 'Unit Abbreviations', 'ruler', Z.te, 'oz, lb, fl oz, qt…', 'What common unit abbreviations stand for.',
    '', [['Cooking', [['tsp / t', 'Teaspoon'], ['tbsp / T', 'Tablespoon'], ['c', 'Cup'], ['pt', 'Pint'], ['qt', 'Quart'], ['gal', 'Gallon'], ['oz', 'Ounce'], ['lb', 'Pound']]], ['Metric', [['mm, cm, m, km', 'Millimetre to kilometre'], ['mg, g, kg', 'Milligram to kilogram'], ['ml, L', 'Millilitre, litre']]], ['Other', [['mph / km/h', 'Speed'], ['sq ft', 'Square feet'], ['kWh', 'Kilowatt-hour'], ['psi', 'Pounds per square inch'], ['rpm', 'Revolutions per minute']]]]);
  G('misspellings', 'Commonly Misspelled Words', 'pencil', Z.r, 'Definitely, not definately.', 'Words people often get wrong, spelled right.',
    '', [['Right spelling', [['accommodate', 'two c’s, two m’s'], ['definitely', '“finite” inside'], ['separate', 'there’s “a rat” in it'], ['necessary', 'one collar, two sleeves'], ['occurrence', ''], ['receive', 'i before e except after c'], ['embarrass', ''], ['calendar', ''], ['restaurant', ''], ['rhythm', ''], ['privilege', ''], ['maintenance', ''], ['tomorrow', ''], ['weird', ''], ['conscience', '']]]]);
  G('confusedwords', 'Easily Confused Words', 'book-open', Z.b, 'Affect is a verb, effect a noun.', 'Pairs of words that trip people up, and how to tell them apart.',
    '', [['Pairs', [['affect / effect', 'Rain affects plans. The effect was big.'], ['their / there / they’re', 'Their car. Over there. They’re late.'], ['your / you’re', 'Your coat. You’re right.'], ['its / it’s', 'Its tail. It’s raining.'], ['then / than', 'Then we left. Taller than me.'], ['lose / loose', 'Don’t lose it. A loose screw.'], ['fewer / less', 'Fewer cups, less water'], ['compliment / complement', 'Nice compliment. Colours that complement'], ['stationary / stationery', 'Standing still / paper and pens'], ['principal / principle', 'School principal / a moral principle']]]]);
  G('punctuation', 'Punctuation Guide', 'pencil', Z.k, 'Semicolon: two linked sentences.', 'Quick rules for commas, apostrophes, colons and dashes.',
    '', [['Marks', [['Comma', 'Lists, after intro words, before “but” joining sentences'], ['Apostrophe', 'Ownership (Sam’s) or missing letters (don’t); not plurals'], ['Semicolon', 'Joins two related full sentences'], ['Colon', 'Before a list or explanation'], ['Dash', 'An aside or a sudden break'], ['Hyphen', 'Joins words: well-known'], ['Quotation marks', 'Exact words'], ['Ellipsis', 'Something left out…']]]]);
  G('addressenvelope', 'How to Address an Envelope', 'mail', Z.t, 'Name, street, city ST ZIP.', 'Where everything goes on an envelope, in the US and for international post.',
    'Stamp goes top right.', [['Recipient (centre)', [['Line 1', 'Name'], ['Line 2', 'Street address, apt'], ['Line 3', 'City, STATE ZIP']]], ['Return (top left)', [['Your name and address', 'Same format, smaller']]], ['International', [['Last line', 'COUNTRY in capitals'], ['Postcode', 'In the local format']]]]);
  G('hatsizes', 'Hat Sizes', 'shirt', Z.br, '22½ in head = 7⅛ hat.', 'Turn your head measurement into a hat size.',
    'Measure around your forehead, just above the ears.', [['Sizes', [['21⅛ in / 54 cm', '6¾ (S)'], ['21½ in / 55 cm', '6⅞ (S)'], ['21⅞ in / 56 cm', '7 (M)'], ['22¼ in / 57 cm', '7⅛ (M)'], ['22⅝ in / 58 cm', '7¼ (L)'], ['23 in / 59 cm', '7⅜ (L)'], ['23½ in / 60 cm', '7½ (XL)'], ['23⅞ in / 61 cm', '7⅝ (XL)']]]]);
  G('glovesizes', 'Glove Sizes', 'shirt', Z.k, '8 in around the palm: medium.', 'Find your glove size from your hand measurement.',
    'Measure around your palm, below the knuckles, dominant hand.', [['Adult', [['6 to 7 in', 'XS / S'], ['7 to 8 in', 'S / M'], ['8 to 9 in', 'M / L'], ['9 to 10 in', 'L'], ['10 to 11 in', 'XL'], ['11 in+', 'XXL']]]]);

  C('wififix', 'Fix Slow Wi-Fi', 'zap', Z.b, 'Restart the router first.', 'Steps to try when the internet is slow or dropping.',
    'Work down the list; most fixes are near the top.', [['Quick', ['Restart the router (unplug 30 seconds)', 'Toggle Wi-Fi off and on', 'Restart your phone or laptop', 'Move closer to the router']], ['Better', ['Router up high, out in the open', 'Away from microwaves and fish tanks', 'Check for a firmware update', 'Use the 5 GHz network nearby', 'Forget and rejoin the network']], ['Still slow', ['Run a speed test', 'Check if other devices are downloading', 'Call your provider', 'Consider mesh Wi-Fi for big homes']]]);
  C('newphone', 'New Phone Setup', 'phone', Z.k, 'Back up the old one first.', 'Moving to a new phone without losing anything.',
    'Keep the old phone until everything works.', [['Before', ['Back up the old phone', 'Check photos are in the cloud', 'Note two-factor codes (move authenticator apps)', 'Check WhatsApp or chat backups']], ['Set up', ['Transfer or restore', 'Sign in to email and apps', 'Set up Face ID or fingerprint', 'Wallet cards', 'Emergency contacts and medical ID']], ['After', ['Test calls and texts', 'Case and screen protector', 'Wipe and trade in or sell the old phone']]]);
  C('phonespace', 'Free Up Phone Space', 'phone', Z.o, 'Delete old videos first.', 'Where your phone storage goes and how to get it back.',
    'Check Settings > Storage to see what’s biggest.', [['Biggest wins', ['Delete or offload old videos', 'Empty “Recently Deleted” in Photos', 'Offload unused apps', 'Clear downloaded shows and music', 'Delete old message attachments']], ['Smaller', ['Clear browser cache', 'Delete old voice memos', 'Turn on “optimise storage” for photos', 'Set messages to delete after a year']]]);
  C('backupcheck', 'Back Up Your Stuff', 'lock', Z.g, '3 copies, 2 places, 1 off-site.', 'A checklist to make sure your photos and files are safe.',
    'Test a restore once a year.', [['Phone', ['Cloud backup on', 'Photos syncing', 'Messages backing up', 'Authenticator codes saved']], ['Computer', ['Cloud backup or sync', 'External drive backup monthly', 'Important documents in two places']], ['Accounts', ['Download a copy of social media photos', 'Recovery codes printed and stored', 'Afterware backup file saved']]]);
  C('printerfix', 'Printer Not Working', 'file-text', Z.k, 'Turn it off and on again.', 'Steps to get a stubborn printer printing.',
    '', [['Check', ['Power on and no error lights', 'Paper loaded and no jam', 'Ink or toner not empty', 'On the same Wi-Fi as your device']], ['Try', ['Restart the printer', 'Restart your device', 'Cancel stuck print jobs', 'Remove and re-add the printer', 'Update the printer app or driver', 'Print a test page from the printer itself']]]);
  C('slowcomputer', 'Slow Computer Fixes', 'zap', Z.r, 'Restart, update, clear space.', 'Things to try when a computer is sluggish.',
    '', [['Quick', ['Restart (not just sleep)', 'Close extra browser tabs', 'Quit apps you’re not using', 'Install updates']], ['Deeper', ['Free up disk space (aim for 15%+ free)', 'Remove startup apps', 'Uninstall programs you don’t use', 'Run a malware scan', 'Check for an overheating fan']]]);
  C('accountsecurity', 'Secure Your Accounts', 'lock', Z.i, 'Turn on two-factor everywhere.', 'A checklist to lock down your important accounts.',
    'Start with email: it resets everything else.', [['Do', ['Two-factor on email', 'Two-factor on bank and money apps', 'Two-factor on social media', 'Use a password manager', 'Unique password for email', 'Update recovery phone and email', 'Review logged-in devices', 'Remove old app permissions']], ['Watch for', ['Unexpected login codes', 'Password reset emails you didn’t ask for']]]);
  C('sellphone', 'Before Selling a Device', 'phone', Z.te, 'Sign out, then erase.', 'Steps before selling, trading in or giving away a phone, tablet or computer.',
    '', [['Steps', ['Back it up', 'Unpair watches and earbuds', 'Sign out of iCloud / Google account', 'Turn off Find My', 'Remove SIM or eSIM', 'Erase all content and settings', 'Remove from your account’s device list', 'Gather box, charger and receipt']]]);
  C('phoneforparent', 'Set Up a Phone for a Parent', 'users', Z.p, 'Bigger text, fewer apps.', 'Make a phone easier for an older relative.',
    'Sit with them and go slowly.', [['Make it easier', ['Bigger text and bold', 'Fewer apps on the Home Screen', 'Favourite contacts with photos', 'Turn on Medical ID', 'Emergency SOS set up', 'Hearing aid or captions settings']], ['Keep them safe', ['Silence unknown callers', 'Share location with family', 'Set up backups', 'Write down passcode somewhere safe', 'Talk about scam calls and texts']]]);
  C('videocallsetup', 'Video Call Setup', 'camera', Z.b, 'Light in front, camera at eye level.', 'Look and sound good on video calls.',
    '', [['Look', ['Camera at eye level', 'Light facing you, not behind', 'Tidy background or blur', 'Clean the lens']], ['Sound', ['Headphones to stop echo', 'Quiet room', 'Mute when not talking']], ['Tech', ['Join a few minutes early', 'Close other apps', 'Plug in the charger', 'Test the link']]]);

  return list;
});

/* ---------- DIY and tech calculators, small gadgets, lists and how-tos ---------- */

add(46, (doc) => {
  const { list, A, L, G, C, P, K } = kit(doc, 'tools');

  // DIY
  K('shelfspacing', 'Shelf Spacing', 'ruler', Z.br, '5 shelves in 72″: 11.4″ gaps.', 'Space shelves evenly up a bookcase or wall.',
    'Measure the inside height.', f('h', 'Height (in or cm)', 72) + f('n', 'Number of shelves', 5) + f('t', 'Shelf thickness', 0.75) + f('e', 'Count top and bottom as shelves?', '', o([['n', 'No'], ['y', 'Yes']])),
    M('g', 'Gap between shelves') + R('p', 'Shelf tops at'), `function go() { const n = Math.floor(v('n')), inc = $('e').value === 'y'; if (n < 1) return; const k = inc ? n - 1 : n + 1, used = (inc ? n : n) * v('t'), g = (v('h') - used) / Math.max(1, k); put('g', num(g, 2)); const p = []; for (let i = inc ? 0 : 1; i < (inc ? n : n + 1); i++) p.push(num(i * (g + v('t')) + (inc ? v('t') : 0), 1)); put('p', p.join(', ')); }`);
  K('evenspacing', 'Even Spacing', 'ruler', Z.o, '4 frames on a 120″ wall: 14.4″ gaps.', 'Space pictures, hooks, posts or anything evenly along a wall or fence.',
    'Gaps are equal, including at both ends.', f('w', 'Total length', 120) + f('n', 'How many items', 4) + f('s', 'Width of each item', 12, undefined, true),
    M('g', 'Gap') + R('c', 'Centres at'), `function go() { const n = Math.floor(v('n')); if (n < 1) return; const g = (v('w') - n * v('s')) / (n + 1); put('g', num(g, 2)); const c = []; for (let i = 0; i < n; i++) c.push(num(g * (i + 1) + v('s') * i + v('s') / 2, 1)); put('c', c.join(', ')); }`);
  K('cutlist', 'Board Cut Count', 'hammer', Z.br, '8 ft board: 5 pieces of 18″.', 'How many pieces you can cut from a board, allowing for the saw blade.',
    '', f('b', 'Board length (in)', 96) + f('p', 'Piece length (in)', 18) + f('k', 'Blade width (in)', 0.125) + f('n', 'Pieces needed', 12),
    M('c', 'Pieces per board') + R('w', 'Left over per board') + R('bd', 'Boards needed'), `function go() { if (!v('p')) return; const c = Math.floor((v('b') + v('k')) / (v('p') + v('k'))); put('c', c); put('w', num(v('b') - c * v('p') - Math.max(0, c - 1) * v('k'), 2) + ' in'); put('bd', c ? Math.ceil(v('n') / c) : '–'); }`);
  K('mixratio', 'Mix Ratio', 'droplet', Z.t, '4:1 for 500 ml: 400 + 100.', 'Split a total amount by a ratio, for epoxy, paint, cleaners or drinks.',
    '', f('a', 'Part A', 4) + f('b', 'Part B', 1) + f('t', 'Total wanted', 500, undefined, true),
    R('pa', 'Part A amount') + R('pb', 'Part B amount') + M('r', 'Ratio'), `function go() { const s = v('a') + v('b'); if (!s) return; put('pa', num(v('t') * v('a') / s, 2)); put('pb', num(v('t') * v('b') / s, 2)); put('r', v('a') + ' : ' + v('b')); }`);
  K('dilution', 'Dilution Calculator', 'droplets', Z.te, '1:10 in a 32 oz bottle: 2.9 oz.', 'How much concentrate and water for a 1-to-X mix, like cleaners and garden feed.',
    'Always follow the product label.', f('r', 'Ratio 1 :', 10) + f('t', 'Bottle size', 32),
    R('c', 'Concentrate') + M('w', 'Water'), `function go() { const p = v('t') / (1 + v('r')); put('c', num(p, 2)); put('w', num(v('t') - p, 2)); }`);
  K('grout', 'Grout Calculator', 'layout-grid', Z.k, '50 sq ft of 12″ tile: 4 lb.', 'Roughly how much grout to buy for a tiling job.',
    'Estimate; add 10% for waste.', f('a', 'Area (sq ft)', 50) + f('l', 'Tile length (in)', 12) + f('w', 'Tile width (in)', 12) + f('j', 'Joint width (in)', 0.125) + f('d', 'Tile thickness (in)', 0.375, undefined, true),
    M('g', 'Grout needed'), `function go() { if (!v('l') || !v('w')) return; const lb = ((v('l') + v('w')) / (v('l') * v('w'))) * v('j') * v('d') * 144 * v('a') * 0.0518 * 1.1; put('g', num(lb, 1) + ' lb (' + num(lb * 0.4536, 1) + ' kg)'); }`);
  K('caulktubes', 'Caulk Tubes', 'droplet', Z.b, '60 ft of ¼″ bead: 2 tubes.', 'How many tubes of caulk or sealant you need.',
    'Based on a standard 10 oz tube.', f('l', 'Length (ft)', 60) + f('b', 'Bead size', '0.25', o([['0.125', '⅛ in'], ['0.25', '¼ in'], ['0.375', '⅜ in'], ['0.5', '½ in']])),
    M('t', 'Tubes'), `function go() { const b = +$('b').value, ftPerTube = 18.05 / (b * b * 12) * 1; put('t', Math.ceil(v('l') / ftPerTube * 1.1) + ' (about ' + num(ftPerTube, 0) + ' ft per tube)'); }`);
  K('insulation', 'Insulation Rolls', 'house', Z.y, '400 sq ft attic: 10 rolls.', 'How many rolls or bags of insulation for an attic or wall.',
    'Check the coverage printed on your product.', f('a', 'Area (sq ft)', 400) + f('c', 'Coverage per roll (sq ft)', 40),
    M('r', 'Rolls') + R('x', 'With 10% extra'), `function go() { if (!v('c')) return; put('r', Math.ceil(v('a') / v('c'))); put('x', Math.ceil(v('a') * 1.1 / v('c'))); }`);
  K('trimcalc', 'Trim and Baseboard', 'ruler', Z.br, '12×14 room: 6 pieces of 8 ft.', 'How much baseboard, crown or trim to buy for a room.',
    '', f('l', 'Room length (ft)', 14) + f('w', 'Room width (ft)', 12) + f('d', 'Doorways (3 ft each)', 1) + f('p', 'Piece length (ft)', 8),
    M('n', 'Pieces') + R('t', 'Total length'), `function go() { const t = 2 * (v('l') + v('w')) - 3 * v('d'); put('t', num(t, 1) + ' ft'); put('n', v('p') ? Math.ceil(t * 1.1 / v('p')) : '–'); }`);
  K('deckstain', 'Deck Stain', 'palette', Z.br, '300 sq ft deck: 2 gallons.', 'How much stain or sealer for a deck or fence.',
    'Rough wood soaks up more; check the can.', f('a', 'Area (sq ft)', 300) + f('c', 'Coats', 2) + f('r', 'Coverage (sq ft per gallon)', 250, undefined, true),
    M('g', 'Gallons'), `function go() { if (!v('r')) return; put('g', num(v('a') * v('c') / v('r'), 1) + ' (buy ' + Math.ceil(v('a') * v('c') / v('r')) + ')'); }`);
  K('dehumidifier', 'Dehumidifier Size', 'droplets', Z.t, 'Damp 1,000 sq ft: 35 pints.', 'Which dehumidifier capacity (pints per day) fits your space.',
    'Based on the old AHAM sizing guide; a rough estimate.', f('a', 'Area (sq ft)', 1000) + f('d', 'How damp', '1', o([['0', 'Musty smell'], ['1', 'Damp, feels clammy'], ['2', 'Wet, sweating walls'], ['3', 'Standing water']])),
    M('p', 'Capacity'), `function go() { const base = [[500, 10, 12, 14, 16], [1000, 14, 17, 20, 23], [1500, 18, 22, 26, 30], [2000, 22, 27, 32, 37], [2500, 26, 32, 38, 44]], d = +$('d').value; let row = base.find((r) => v('a') <= r[0]) || base[4]; const pints = row[d + 1] * (v('a') > 2500 ? v('a') / 2500 : 1); put('p', 'About ' + Math.round(pints * 1.5) + ' pints a day (new rating)'); }`);
  K('playsand', 'Play Sand', 'package', Z.y, '4×4 ft sandbox: 12 bags.', 'How many bags of sand for a sandbox.',
    'Based on 50 lb bags at about 0.5 cu ft each.', f('l', 'Length (ft)', 4) + f('w', 'Width (ft)', 4) + f('d', 'Depth (in)', 6) + f('b', 'Bag size (cu ft)', 0.5),
    M('n', 'Bags') + R('c', 'Volume'), `function go() { const c = v('l') * v('w') * v('d') / 12; put('c', num(c, 1) + ' cu ft'); put('n', v('b') ? Math.ceil(c / v('b')) : '–'); }`);
  K('studs', 'Studs for a Wall', 'hammer', Z.br, '12 ft wall at 16″: 10 studs.', 'How many studs and plates to frame a wall.',
    '', f('l', 'Wall length (ft)', 12) + f('s', 'Spacing', '16', o([['16', '16 in on centre'], ['24', '24 in on centre'], ['12', '12 in on centre']])) + f('c', 'Corners and openings', 0, undefined, true),
    M('n', 'Studs') + R('p', 'Plates (top ×2 + bottom)'), `function go() { const n = Math.ceil(v('l') * 12 / +$('s').value) + 1 + v('c') * 2; put('n', n); put('p', num(v('l') * 3, 0) + ' ft'); }`);
  K('circuitload', 'Circuit Load', 'zap', Z.r, '1,800 W on 15 A: 100%.', 'Is a circuit overloaded? Add up the watts of what’s plugged in.',
    'Keep continuous loads under 80% of the breaker.', f('w', 'Total watts', 1500) + f('a', 'Breaker', '15', o([['15', '15 amp'], ['20', '20 amp'], ['30', '30 amp']])) + f('v', 'Volts', '120', o([['120', '120 V'], ['230', '230 V'], ['240', '240 V']])),
    M('p', 'Load') + R('am', 'Amps drawn') + R('s', 'Safe continuous limit'), `function go() { const am = v('w') / +$('v').value, cap = +$('a').value; put('am', num(am, 1) + ' A'); put('p', num(am / cap * 100, 0) + '%' + (am > cap ? ' (too much)' : am > cap * 0.8 ? ' (over 80%)' : ' (OK)')); put('s', num(cap * 0.8 * +$('v').value, 0) + ' W'); }`);
  K('waterheater', 'Water Heater Size', 'droplets', Z.o, '4 people: 50 to 60 gallons.', 'What size hot water tank fits your household.',
    'Based on peak-hour demand; tankless is sized by flow instead.', f('p', 'People at home', 4) + f('s', 'Showers in the busiest hour', 2),
    M('t', 'Tank size') + R('fh', 'First-hour rating to look for'), `function go() { const fh = v('s') * 20 + 12 + Math.max(0, v('p') - v('s')) * 5; put('fh', num(fh, 0) + ' gallons'); put('t', v('p') <= 2 ? '30 to 40 gallons' : v('p') <= 3 ? '40 to 50 gallons' : v('p') <= 5 ? '50 to 60 gallons' : '65 to 80 gallons'); }`);
  K('roomlight', 'Lumens for a Room', 'lightbulb', Z.y, '150 sq ft kitchen: 7,500 lm.', 'How much light (lumens) a room needs.',
    '', f('a', 'Room size (sq ft)', 150) + f('r', 'Room', '50', o([['50', 'Kitchen'], ['80', 'Bathroom (vanity)'], ['20', 'Living room'], ['15', 'Bedroom'], ['40', 'Home office'], ['30', 'Dining room'], ['10', 'Hallway']])),
    M('l', 'Total lumens') + R('b', '800 lm bulbs'), `function go() { const l = v('a') * +$('r').value; put('l', num(l, 0) + ' lm'); put('b', Math.ceil(l / 800)); }`);
  K('tvmount', 'TV Mounting Height', 'tv', Z.k, '55″ TV: centre at 42″.', 'How high to mount a TV so the centre is at seated eye level.',
    'Eye level seated is about 40 to 42 inches.', f('s', 'TV size (inches)', 55) + f('e', 'Seated eye height (in)', 42),
    M('c', 'Centre of screen') + R('b', 'Bottom edge') + R('t', 'Top edge'), `function go() { const h = v('s') * 0.49; put('c', num(v('e'), 1) + ' in from floor'); put('b', num(v('e') - h / 2, 1) + ' in'); put('t', num(v('e') + h / 2, 1) + ' in'); }`);

  // Tech
  K('ppi', 'Screen Pixel Density', 'tv', Z.i, '27″ 4K: 163 PPI.', 'Pixels per inch for any screen, from its resolution and size.',
    '', f('w', 'Width (px)', 3840) + f('h', 'Height (px)', 2160) + f('d', 'Diagonal (inches)', 27, undefined, true),
    M('p', 'PPI') + R('mp', 'Megapixels') + R('dp', 'Dot pitch'), `function go() { if (!v('d')) return; const p = Math.hypot(v('w'), v('h')) / v('d'); put('p', num(p, 0)); put('mp', num(v('w') * v('h') / 1e6, 1)); put('dp', num(25.4 / p, 3) + ' mm'); }`);
  K('mahwh', 'Battery mAh to Wh', 'zap', Z.y, '20,000 mAh = 74 Wh. OK to fly.', 'Turn a power bank’s mAh into watt-hours, and check airline carry-on limits.',
    'Most airlines allow up to 100 Wh without approval, carry-on only.', f('m', 'Capacity (mAh)', 20000) + f('v', 'Voltage', 3.7),
    M('w', 'Watt-hours') + R('a', 'Airline'), `function go() { const w = v('m') * v('v') / 1000; put('w', num(w, 1) + ' Wh'); put('a', w <= 100 ? 'Usually fine in carry-on' : w <= 160 ? 'Needs airline approval' : 'Not allowed'); }`);
  K('chargetime', 'Charge Time', 'zap', Z.g, '5,000 mAh at 2 A: about 3 h.', 'Roughly how long a battery or power bank takes to charge.',
    'Real charging slows near full, so this adds 20%.', f('m', 'Battery (mAh)', 5000) + f('a', 'Charger output (amps)', 2) + f('s', 'Starting charge (%)', 0),
    M('t', 'About'), `function go() { if (!v('a')) return; const h = v('m') * (1 - v('s') / 100) / (v('a') * 1000) * 1.2; put('t', Math.floor(h) + ' h ' + Math.round(h % 1 * 60) + ' m'); }`);
  K('datausage', 'Phone Data Use', 'phone', Z.b, '1 h of HD video a day: 90 GB.', 'Estimate how much mobile data you use in a month.',
    'Rough averages; streaming quality matters most.', f('v', 'Video, hours a day', 1) + f('q', 'Video quality', '3', o([['0.7', 'Standard'], ['3', 'HD'], ['7', '4K']])) + f('m', 'Music, hours a day', 2) + f('s', 'Social and web, hours a day', 2) + f('c', 'Video calls, hours a week', 2, undefined, true),
    M('t', 'A month') + R('d', 'A day'), `function go() { const d = v('v') * +$('q').value + v('m') * 0.07 + v('s') * 0.3 + v('c') * 1 / 7; put('d', num(d, 2) + ' GB'); put('t', num(d * 30, 1) + ' GB'); }`);
  K('printcost', 'Printing Cost', 'file-text', Z.k, '$0.08 a page in colour.', 'What each printed page really costs in ink or toner and paper.',
    '', f('c', 'Cartridge price ($)', 35) + f('y', 'Page yield', 400) + f('p', 'Paper per ream ($)', 9) + f('n', 'Pages to print', 50),
    M('pp', 'Per page') + R('t', 'This job'), `function go() { if (!v('y')) return; const pp = v('c') / v('y') + v('p') / 500; put('pp', $$(pp)); put('t', $$(pp * v('n'))); }`);
  K('tirechange', 'Tire Size Change', 'car', Z.k, 'Bigger tires: 60 mph is really 61.', 'Compare two tire sizes and see how far off your speedometer will be after the change.',
    'From the sidewall: width/aspect R rim.', f('a', 'Current size', '225/45R17', TXT) + f('b', 'New size (optional)', '235/40R18', TXT),
    R('da', 'Current diameter') + R('db', 'New diameter') + M('e', 'At 60 mph you’d really go'), `function go() { const p = (s) => { const m = (s || '').match(/(\\d+)\\/(\\d+)\\D*(\\d+)/); return m ? (2 * m[1] * m[2] / 100) / 25.4 + +m[3] : 0; }, a = p($('a').value), b = p($('b').value); put('da', a ? num(a, 2) + ' in, ' + num(63360 / (a * Math.PI), 0) + ' rev/mile' : '–'); put('db', b ? num(b, 2) + ' in (' + num((b / a - 1) * 100, 1) + '%)' : '–'); put('e', a && b ? num(60 * b / a, 1) + ' mph' : '–'); }`);
  K('bikegears', 'Bike Gear Ratio', 'bike', Z.g, '50/17: 2.94 ratio.', 'Gear ratio, gear inches and speed at a cadence for any chainring and cog.',
    '', f('c', 'Chainring teeth', 50) + f('g', 'Cog teeth', 17) + f('w', 'Wheel', '27.0', o([['27.0', '700c road'], ['29.0', '29er MTB'], ['27.5', '27.5″ MTB'], ['26.0', '26″'], ['20.0', '20″']])) + f('r', 'Cadence (rpm)', 90),
    M('ra', 'Ratio') + R('gi', 'Gear inches') + R('sp', 'Speed'), `function go() { if (!v('g')) return; const ra = v('c') / v('g'), gi = ra * +$('w').value, mph = gi * Math.PI * v('r') * 60 / 63360; put('ra', num(ra, 2)); put('gi', num(gi, 1)); put('sp', num(mph, 1) + ' mph (' + num(mph * 1.609, 1) + ' km/h)'); }`);
  K('yeastconv', 'Yeast Converter', 'utensils', Z.y, '1 packet = 2¼ tsp = 7 g.', 'Swap between fresh, active dry and instant yeast.',
    '', f('x', 'Amount (g)', 7) + f('a', 'Type you have in the recipe', '', o([['ad', 'Active dry'], ['in', 'Instant'], ['fr', 'Fresh']])),
    R('ad', 'Active dry') + R('in', 'Instant') + R('fr', 'Fresh') + M('ts', 'Instant, in teaspoons'), `function go() { const k = { ad: 1, in: 0.75, fr: 2.5 }, base = v('x') / k[$('a').value]; put('ad', num(base, 1) + ' g'); put('in', num(base * 0.75, 1) + ' g'); put('fr', num(base * 2.5, 1) + ' g'); put('ts', num(base * 0.75 / 3.1, 2) + ' tsp'); }`);
  K('howmanyfit', 'How Many Fit in a Box', 'package', Z.br, '24 fit in a 12×12×12 box.', 'How many smaller boxes or items fit in a bigger box, trying every way round.',
    'Assumes items are box-shaped and packed neatly.', f('L', 'Box length', 12) + f('W', 'Box width', 12) + f('H', 'Box height', 12) + f('l', 'Item length', 6) + f('w', 'Item width', 4) + f('h', 'Item height', 3),
    M('n', 'Fit'), `function go() { const B = [v('L'), v('W'), v('H')], I = [v('l'), v('w'), v('h')]; if (I.some((x) => !x)) return; const P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; let best = 0; P.forEach((p) => { best = Math.max(best, Math.floor(B[0] / I[p[0]]) * Math.floor(B[1] / I[p[1]]) * Math.floor(B[2] / I[p[2]])); }); put('n', best); }`);
  K('tankvolume', 'Tank Volume', 'droplets', Z.t, '24″ × 48″ drum: 94 gallons.', 'How much a round or rectangular tank holds, and how much is in it now.',
    'Measurements in inches.', f('s', 'Shape', '', o([['c', 'Round, standing'], ['r', 'Rectangular'], ['h', 'Round, lying down']])) + f('d', 'Diameter or length', 24) + f('w', 'Width (rectangular)', 0) + f('h', 'Height or length', 48) + f('f', 'Fill depth (optional)', 0, undefined, true),
    M('g', 'Holds') + R('n', 'In it now'), `function go() { const s = $('s').value, d = v('d'), h = v('h'), gal = (ci) => ci / 231; let full, now; if (s === 'r') { full = d * v('w') * h; now = d * v('w') * (v('f') || h); } else if (s === 'c') { full = Math.PI * d * d / 4 * h; now = Math.PI * d * d / 4 * (v('f') || h); } else { const r = d / 2, f = Math.min(v('f') || d, d); full = Math.PI * r * r * h; now = (r * r * Math.acos((r - f) / r) - (r - f) * Math.sqrt(Math.max(0, 2 * r * f - f * f))) * h; } put('g', num(gal(full), 1) + ' gal (' + num(full * 0.016387, 0) + ' L)'); put('n', num(gal(now), 1) + ' gal'); }`);
  K('waterweight', 'Water Weight', 'weight', Z.b, '5 gallons = 41.7 lb.', 'How heavy a volume of water is, for tanks, pools and carrying.',
    '', f('x', 'Amount', 5) + f('u', 'Unit', '', o([['gal', 'US gallons'], ['l', 'Litres'], ['cuft', 'Cubic feet']])),
    M('lb', 'Pounds') + R('kg', 'Kilograms'), `function go() { const kg = v('x') * ({ gal: 3.785, l: 1, cuft: 28.317 })[$('u').value]; put('lb', num(kg * 2.2046, 1) + ' lb'); put('kg', num(kg, 1) + ' kg'); }`);
  K('propane', 'Propane Tank Left', 'flame', Z.o, '28 lb tank: half full.', 'How much propane is left in a 20 lb grill tank, by weight.',
    'Empty weight (TW) is stamped on the collar, usually about 17 lb.', f('g', 'Weight now (lb)', 28) + f('t', 'Empty weight TW (lb)', 17) + f('c', 'Full capacity (lb)', 20),
    M('p', 'Left') + R('lb', 'Propane') + R('h', 'Grilling time'), `function go() { const lb = Math.max(0, v('g') - v('t')); put('lb', num(lb, 1) + ' lb'); put('p', v('c') ? Math.min(100, Math.round(lb / v('c') * 100)) + '%' : '–'); put('h', 'About ' + num(lb * 1, 0) + ' hours on medium'); }`);
  K('shadowheight', 'Height From a Shadow', 'sun', Z.y, 'Tree shadow 30 ft: 40 ft tall.', 'Work out the height of a tree or building from shadows.',
    'Measure both shadows at the same time.', f('p', 'Your height', 6) + f('s', 'Your shadow', 4.5) + f('o', 'Object’s shadow', 30, undefined, true),
    M('h', 'Object height'), `function go() { if (!v('s')) return; put('h', num(v('p') * v('o') / v('s'), 1)); }`);
  K('horizon', 'Distance to the Horizon', 'globe', Z.te, 'Eyes at 6 ft: 3 miles.', 'How far you can see to the horizon from a given height.',
    'Ignores hills and weather.', f('h', 'Eye height (ft)', 6) + f('t', 'Target height (ft, optional)', 0),
    M('d', 'Horizon') + R('t2', 'Can see top of target from'), `function go() { const d = (x) => 1.22 * Math.sqrt(x); put('d', num(d(v('h')), 1) + ' mi (' + num(d(v('h')) * 1.609, 1) + ' km)'); put('t2', num(d(v('h')) + d(v('t')), 1) + ' mi'); }`);
  K('pageswords', 'Pages and Words', 'file-text', Z.v, '1,500 words: about 3 pages.', 'Turn a word count into pages, or pages into words.',
    'Single-spaced 12 pt is about 500 words a page.', f('w', 'Words', 1500) + f('s', 'Spacing', '500', o([['500', 'Single'], ['250', 'Double'], ['330', '1.5']])),
    M('p', 'Pages') + R('h', 'Handwritten pages'), `function go() { put('p', num(v('w') / +$('s').value, 1)); put('h', num(v('w') / 200, 1)); }`);
  K('hexrgb', 'Colour Code Converter', 'palette', Z.p, '#3f7d3a = rgb(63, 125, 58).', 'Convert colour codes between hex, RGB and HSL, with a swatch.',
    '', f('x', 'Hex or rgb', '#3f7d3a', TXT, true),
    '<div id="sw"></div>' + R('h', 'Hex') + R('r', 'RGB') + M('s', 'HSL'), `function go() { const t = $('x').value.trim(); let r, g, b; const m = t.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i), n = t.match(/(\\d+)\\D+(\\d+)\\D+(\\d+)/); if (m) { let h = m[1]; if (h.length === 3) h = h.split('').map((c) => c + c).join(''); r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4), 16); } else if (n) { [r, g, b] = [n[1], n[2], n[3]].map((x) => Math.min(255, +x)); } else return; const hex = '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join(''); $('sw').style.background = hex; put('h', hex); put('r', 'rgb(' + r + ', ' + g + ', ' + b + ')'); const R1 = r / 255, G1 = g / 255, B1 = b / 255, mx = Math.max(R1, G1, B1), mn = Math.min(R1, G1, B1), l = (mx + mn) / 2, d = mx - mn; let hu = 0, s = 0; if (d) { s = d / (1 - Math.abs(2 * l - 1)); hu = mx === R1 ? ((G1 - B1) / d) % 6 : mx === G1 ? (B1 - R1) / d + 2 : (R1 - G1) / d + 4; hu = Math.round(hu * 60); if (hu < 0) hu += 360; } put('s', 'hsl(' + hu + ', ' + Math.round(s * 100) + '%, ' + Math.round(l * 100) + '%)'); }`,
    '#sw{height:80px;border-radius:4px;margin-bottom:10px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}');
  K('contrastcheck', 'Colour Contrast Check', 'palette', Z.k, '4.5:1 or more for text.', 'Check whether text and background colours are easy enough to read (WCAG contrast).',
    '', f('a', 'Text colour', '#23201b', TXT) + f('b', 'Background', '#f6f1e7', TXT),
    '<div id="pv">Sample text Aa</div>' + M('r', 'Contrast ratio') + R('n', 'Normal text') + R('l', 'Large text'), `function go() { const p = (t) => { let h = (t.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i) || [])[1]; if (!h) return null; if (h.length === 3) h = h.split('').map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }, L = (c) => { const [r, g, b] = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }, a = p($('a').value), b = p($('b').value); if (!a || !b) return; const la = L(a), lb = L(b), r = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); $('pv').style.color = 'rgb(' + a + ')'; $('pv').style.background = 'rgb(' + b + ')'; put('r', num(r, 2) + ' : 1'); put('n', r >= 7 ? 'Excellent (AAA)' : r >= 4.5 ? 'Pass (AA)' : 'Too low'); put('l', r >= 4.5 ? 'Excellent (AAA)' : r >= 3 ? 'Pass (AA)' : 'Too low'); }`,
    '#pv{display:block!important;padding:18px;border-radius:4px;font:600 22px var(--serif);margin-bottom:10px;text-align:center;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}');

  // Small gadgets
  A('teleprompter', 'Teleprompter', 'file-text', Z.k, 'Your words scroll, big and slow.', 'Paste a speech or script and read it as it scrolls, at your own speed. Tap to pause.',
    {
      css: `textarea{width:100%;min-height:40vh;margin-top:14px;font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule)}.row{display:flex;gap:10px;align-items:center;margin-top:12px}.row label{flex:1;font-size:13px;color:var(--mute)}.row input{width:100%}#go{width:100%;margin-top:14px;min-height:52px}#pr{position:fixed;inset:0;background:#111;color:#fff;overflow:hidden;display:none;z-index:9}#pr div{padding:45vh 7vw 80vh;font:600 var(--fs,40px)/1.45 var(--serif);white-space:pre-wrap}#pr.flip div{transform:scaleX(-1)}#bar{position:fixed;left:0;right:0;top:40vh;height:2px;background:rgba(255,255,255,.25);z-index:10;display:none}#x{position:fixed;top:max(12px,env(safe-area-inset-top));right:12px;z-index:11;display:none}`,
      body: `<h1>Teleprompter</h1><div class="mute">Tap the scrolling text to pause or carry on.</div><textarea id="t" placeholder="Paste your script here"></textarea><div class="row"><label>Speed<input id="sp" type="range" min="10" max="200" value="60"></label><label>Size<input id="fs" type="range" min="24" max="80" value="40"></label></div><div class="row"><label><input id="fl" type="checkbox" style="width:auto"> Mirror (for a glass prompter)</label></div><button class="primary" id="go">Start</button><div id="pr"><div id="tx"></div></div><div id="bar"></div><button id="x">Done</button>`,
      js: `const S = load('teleprompter', { t: 'Good evening, everyone.\\n\\nThank you all for coming tonight. Paste your own words here, then press Start.', sp: 60, fs: 40 });
$('t').value = S.t; $('sp').value = S.sp; $('fs').value = S.fs;
const save = () => { S.t = $('t').value; S.sp = +$('sp').value; S.fs = +$('fs').value; keep('teleprompter', S); };
['t', 'sp', 'fs'].forEach((id) => $(id).addEventListener('input', save));
let y = 0, run = false, last = 0;
function step(ts) { if (!$('pr').style.display || $('pr').style.display === 'none') return; if (run) { y += (ts - last) / 1000 * S.sp; $('tx').style.transform = 'translateY(' + -y + 'px)' + ($('fl').checked ? ' scaleX(-1)' : ''); } last = ts; requestAnimationFrame(step); }
$('go').onclick = () => { $('tx').textContent = S.t; $('pr').style.setProperty('--fs', S.fs + 'px'); y = 0; run = true; ['pr', 'bar', 'x'].forEach((i) => ($(i).style.display = 'block')); last = performance.now(); requestAnimationFrame(step); };
$('pr').onclick = () => { run = !run; };
$('x').onclick = () => { ['pr', 'bar', 'x'].forEach((i) => ($(i).style.display = 'none')); };`,
    });
  A('multicounter', 'Several Counters', 'hash', Z.b, 'Laps: 12. Cups: 3. Stitches: 40.', 'Keep several named tallies at once, each with its own plus and minus.',
    {
      css: `.c{display:flex;align-items:center;gap:10px;padding:12px;margin-top:10px}.c input{flex:1;min-width:0;font:inherit;font-size:16px;border:0;background:transparent;color:var(--fg)}.c b{font:600 30px var(--serif);min-width:56px;text-align:center}.c button{min-width:48px;min-height:48px;padding:0;font-size:22px}#add{width:100%;margin-top:14px}#rs{width:100%;margin-top:8px}`,
      body: `<h1>Several Counters</h1><div class="mute">Name each one. Long-press the number to reset it.</div><div id="l"></div><button class="primary" id="add">Add a counter</button><button id="rs">Reset all to zero</button>`,
      js: `let C = load('multicounter', [{ n: 'Laps', v: 0 }, { n: 'Cups of water', v: 0 }]);
const save = () => keep('multicounter', C);
function draw() { $('l').innerHTML = C.map((c, i) => '<div class="card c"><input data-i="' + i + '" value="' + esc(c.n) + '" aria-label="Name"><button data-m="' + i + '" aria-label="Minus">−</button><b data-r="' + i + '">' + c.v + '</b><button data-p="' + i + '" aria-label="Plus">+</button></div>').join(''); }
$('l').addEventListener('click', (e) => { const t = e.target; if (t.dataset.p != null) C[t.dataset.p].v++; else if (t.dataset.m != null) C[t.dataset.m].v = Math.max(0, C[t.dataset.m].v - 1); else return; save(); draw(); });
$('l').addEventListener('input', (e) => { const i = e.target.dataset.i; if (i == null) return; C[i].n = e.target.value; save(); });
$('l').addEventListener('change', (e) => { const i = e.target.dataset.i; if (i != null && !e.target.value.trim()) { C.splice(i, 1); save(); draw(); } });
let lp; $('l').addEventListener('pointerdown', (e) => { const r = e.target.dataset.r; if (r == null) return; lp = setTimeout(() => { C[r].v = 0; save(); draw(); }, 700); });
['pointerup', 'pointerleave'].forEach((ev) => $('l').addEventListener(ev, () => clearTimeout(lp)));
$('add').onclick = () => { C.push({ n: 'Counter ' + (C.length + 1), v: 0 }); save(); draw(); };
$('rs').onclick = () => { C.forEach((c) => (c.v = 0)); save(); draw(); };
draw();`,
    });
  A('screenruler', 'On-Screen Ruler', 'ruler', Z.br, 'Measure small things on your screen.', 'A ruler in inches and centimetres. Set it once against a bank card for accuracy.',
    {
      css: `#ru{position:relative;height:120px;margin-top:16px;background:var(--card);overflow:hidden;box-shadow:inset 0 -1px 0 var(--rule)}#ru i{position:absolute;top:0;width:1px;background:var(--fg)}#ru span{position:absolute;top:44px;font-size:12px;transform:translateX(-50%)}#ru.in span{top:auto;bottom:4px}#cal{margin-top:16px}#cal input{width:100%}#card{height:54px;margin-top:8px;border-radius:4px;background:var(--accent);opacity:.25}.seg{display:flex;gap:6px;margin-top:14px}.seg button{flex:1}.seg button.on{background:var(--accent);color:#fff}`,
      body: `<h1>On-Screen Ruler</h1><div class="seg"><button id="bcm" class="on">Centimetres</button><button id="bin">Inches</button></div><div id="ru"></div><div id="cal" class="card" style="padding:14px"><b>Set it up once</b><div class="mute">Hold a bank card against the shaded bar and slide until they match in width.</div><div id="card"></div><input id="k" type="range" min="200" max="600" step="1"></div>`,
      js: `const S = load('screenruler', { card: 323, u: 'cm' });
$('k').value = S.card;
function draw() { const pxmm = S.card / 85.6; $('card').style.width = S.card + 'px'; const w = $('ru').clientWidth; let h = ''; if (S.u === 'cm') { for (let mm = 0; mm * pxmm < w; mm++) { const big = mm % 10 === 0, mid = mm % 5 === 0; h += '<i style="left:' + mm * pxmm + 'px;height:' + (big ? 40 : mid ? 28 : 16) + 'px"></i>' + (big && mm ? '<span style="left:' + mm * pxmm + 'px">' + mm / 10 + '</span>' : ''); } } else { const pxin = pxmm * 25.4; for (let s = 0; s * pxin / 16 < w; s++) { const x = s * pxin / 16, L = s % 16 === 0 ? 40 : s % 8 === 0 ? 30 : s % 4 === 0 ? 22 : s % 2 === 0 ? 15 : 9; h += '<i style="left:' + x + 'px;height:' + L + 'px"></i>' + (s % 16 === 0 && s ? '<span style="left:' + x + 'px">' + s / 16 + '</span>' : ''); } } $('ru').innerHTML = h; $('bcm').classList.toggle('on', S.u === 'cm'); $('bin').classList.toggle('on', S.u === 'in'); }
$('k').addEventListener('input', () => { S.card = +$('k').value; keep('screenruler', S); draw(); });
$('bcm').onclick = () => { S.u = 'cm'; keep('screenruler', S); draw(); };
$('bin').onclick = () => { S.u = 'in'; keep('screenruler', S); draw(); };
addEventListener('resize', draw); draw();`,
    });
  A('randomcolour', 'Random Colour', 'palette', Z.v, 'Today’s colour: #5b8def.', 'A random colour with its codes, for paint ideas, games and design. Tap for another.',
    {
      css: `#sw{height:46vh;border-radius:4px;margin-top:16px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);display:flex;align-items:flex-end;padding:16px;font:600 28px var(--serif)}#go{width:100%;margin-top:14px;min-height:52px}#info{margin-top:12px}#info div{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--rule)}#h{margin-top:14px;display:flex;gap:6px;flex-wrap:wrap}#h button{width:40px;height:40px;min-height:0;padding:0;border-radius:4px}`,
      body: `<h1>Random Colour</h1><div id="sw"></div><button class="primary" id="go">Another colour</button><div id="info"></div><div class="mute" style="margin-top:14px">Recent</div><div id="h"></div>`,
      js: `let H = load('randomcolour', []);
const hex = () => '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
function show(c) { const r = parseInt(c.slice(1, 3), 16), g = parseInt(c.slice(3, 5), 16), b = parseInt(c.slice(5), 16), dark = (r * 299 + g * 587 + b * 114) / 1000 < 140; $('sw').style.background = c; $('sw').style.color = dark ? '#fff' : '#23201b'; $('sw').textContent = c; $('info').innerHTML = '<div><span>Hex</span><b>' + c + '</b></div><div><span>RGB</span><b>' + r + ', ' + g + ', ' + b + '</b></div>'; $('h').innerHTML = H.map((x) => '<button style="background:' + x + '" data-c="' + x + '" aria-label="' + x + '"></button>').join(''); }
$('go').onclick = () => { const c = hex(); H = [c, ...H.filter((x) => x !== c)].slice(0, 12); keep('randomcolour', H); show(c); };
$('h').onclick = (e) => { if (e.target.dataset.c) show(e.target.dataset.c); };
show(H[0] || hex());`,
    });

  // Lists
  L('inkcartridges', 'Printer Ink and Toner', 'file-text', Z.k, 'HP 67XL black, last bought March.', 'The exact ink or toner each printer takes, so you buy the right one.',
    [['p', 'Printer', 'text'], ['c', 'Cartridge number', 'text'], ['w', 'Where to buy', 'text'], ['d', 'Last bought', 'date']], { sub: 'One line per cartridge.', sort: { k: 'p' } });
  L('chargers', 'Which Charger Fits', 'zap', Z.y, 'Drill: 18V pack, grey charger.', 'Which charger and cable goes with which gadget, for the drawer of mystery cables.',
    [['g', 'Gadget', 'text'], ['c', 'Charger or cable', 'text'], ['w', 'Watts or volts', 'text'], ['l', 'Kept where', 'text']], { sort: { k: 'g' } });
  L('softwarelicences', 'Software Licences', 'key', Z.i, 'Photo editor: renews June 3.', 'Keep track of software you’ve bought, renewal dates and which account it’s on.',
    [['n', 'Software', 'text'], ['a', 'Account email', 'text'], ['r', 'Renews', 'date'], ['c', 'Cost', 'money']], { sort: { k: 'r' }, dueIn: 'r', total: { k: 'c', label: '$ a year in all' } });
  L('remotecodes', 'TV Remote Codes', 'tv', Z.b, 'Soundbar: code 1203.', 'Universal remote and setup codes for the TVs and boxes in the house.',
    [['d', 'Device', 'text'], ['b', 'Brand and model', 'text'], ['c', 'Code', 'text'], ['n', 'Notes', 'text']], { sort: { k: 'd' } });
  L('partnumbers', 'Part Numbers', 'wrench', Z.br, 'Fridge water filter: EDR1RXD1.', 'Model and part numbers for things you replace: filters, bulbs, belts, blades.',
    [['i', 'Item', 'text'], ['p', 'Part number', 'text'], ['f', 'Fits', 'text'], ['d', 'Last replaced', 'date']], { sort: { k: 'i' } });
  L('serials', 'Serial Numbers', 'hash', Z.k, 'Bike: WTU123456.', 'Serial numbers of bikes, laptops and gear, for insurance, theft reports and repairs.',
    [['i', 'Item', 'text'], ['s', 'Serial number', 'text'], ['b', 'Bought', 'date'], ['c', 'Price', 'money']], { sort: { k: 'i' }, total: { k: 'c', label: '$ in all' } });

  // Pickers
  P('randomletter', 'Random Letter', 'languages', Z.r, 'Your letter: M.', 'Pick a random letter for word games, name games and categories.',
    'Tap for a letter. Q, X and Z are left out by default.', 'Pick a letter', 'A B C D E F G H I J K L M N O P R S T U V W Y'.split(' '), 'Add a letter');
  P('randomcountry', 'Random Country', 'globe', Z.t, 'Today: Portugal.', 'Pick a random country, for dinner themes, quizzes, school projects or travel dreams.',
    '', 'Pick a country', ['Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Chile', 'China', 'Colombia', 'Croatia', 'Cuba', 'Denmark', 'Egypt', 'Ethiopia', 'Finland', 'France', 'Germany', 'Ghana', 'Greece', 'Iceland', 'India', 'Indonesia', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Kenya', 'Lebanon', 'Malaysia', 'Mexico', 'Morocco', 'Nepal', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Peru', 'Philippines', 'Poland', 'Portugal', 'South Africa', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Thailand', 'Turkey', 'United Kingdom', 'Vietnam'], 'Add a country');
  P('randomword', 'Random Word', 'book-open', Z.v, 'Your word: lighthouse.', 'A random everyday word, for drawing, writing, guessing and party games.',
    '', 'Pick a word', ['lighthouse', 'pancake', 'umbrella', 'giraffe', 'backpack', 'volcano', 'guitar', 'snowman', 'bicycle', 'rainbow', 'pineapple', 'rocket', 'castle', 'octopus', 'campfire', 'kite', 'dragon', 'sandwich', 'island', 'robot', 'tornado', 'penguin', 'treasure', 'garden', 'train', 'mirror', 'balloon', 'library', 'cactus', 'whistle', 'pirate', 'ladder', 'jellyfish', 'compass', 'blanket', 'teapot', 'fireworks', 'skateboard', 'waterfall', 'telescope'], 'Add a word');

  // How-tos
  G('drillbits', 'Drill Bit Types', 'hammer', Z.k, 'Masonry bit for brick and plaster.', 'Which drill bit to use for wood, metal, tile and walls.',
    'Turn hammer mode off for tile and glass.', [['Bits', [['Twist (HSS)', 'Wood, plastic, thin metal'], ['Brad point', 'Clean holes in wood'], ['Masonry', 'Brick, concrete, plaster (hammer mode)'], ['Spade', 'Big holes in wood'], ['Hole saw', 'Very big holes, door locks'], ['Tile / glass', 'Spear tip, slow speed, water'], ['Cobalt', 'Hard metal'], ['Countersink', 'Screw heads sit flush']]]]);
  G('sawtypes', 'Saw Types', 'hammer', Z.br, 'Jigsaw for curves.', 'Which saw is right for the job.',
    'Wear eye protection with power saws.', [['Hand', [['Handsaw', 'Straight cuts in wood'], ['Hacksaw', 'Metal and plastic pipe'], ['Coping saw', 'Fine curves'], ['Pruning saw', 'Branches']]], ['Power', [['Circular saw', 'Long straight cuts, sheets'], ['Jigsaw', 'Curves and shapes'], ['Mitre saw', 'Accurate angled cuts, trim'], ['Reciprocating saw', 'Demolition, rough cuts'], ['Table saw', 'Rip cuts, repeat cuts']]]]);
  G('paintbrushes', 'Brushes and Rollers', 'palette', Z.p, 'Smooth walls: 3/8″ nap.', 'Which brush and roller to use for walls, trim and outdoor jobs.',
    '', [['Roller nap', [['3/16″ to 1/4″', 'Very smooth: doors, cabinets'], ['3/8″', 'Smooth walls and ceilings'], ['1/2″', 'Light texture, most walls'], ['3/4″ to 1″', 'Rough: brick, stucco, decks']]], ['Brushes', [['Angled sash 2″', 'Cutting in, trim'], ['Flat 3″ to 4″', 'Big flat areas'], ['Synthetic', 'Water-based (latex) paint'], ['Natural bristle', 'Oil-based paint and stain'], ['Foam', 'Small touch-ups, crafts']]]]);
  G('wallanchors', 'Wall Anchors', 'hammer', Z.b, 'No stud? Use a toggle bolt.', 'Which anchor to use to hang things on drywall, plaster or brick.',
    'A stud is always strongest. Check the weight rating on the pack.', [['Drywall', [['Plastic expansion', 'Light: up to 10 lb'], ['Self-drilling (threaded)', 'Medium: 25 to 50 lb'], ['Molly bolt', 'Medium-heavy: 25 to 50 lb'], ['Toggle bolt', 'Heavy: 50 to 100 lb+'], ['Adhesive strips', 'Very light, renters']]], ['Masonry', [['Plastic plug + screw', 'Light to medium'], ['Sleeve anchor', 'Heavy']]]]);
  G('outlettypes', 'Outlet Types', 'zap', Z.r, 'GFCI near water.', 'The kinds of electrical outlets and where each is used.',
    'Hire an electrician if you’re not sure.', [['Types', [['Standard 15 A', 'Most rooms'], ['20 A (T-slot)', 'Kitchens, garages'], ['GFCI (test/reset buttons)', 'Bathrooms, kitchens, outdoors, garages'], ['AFCI', 'Prevents fires from bad wiring; bedrooms'], ['USB outlet', 'Built-in charging'], ['Tamper-resistant', 'Required in new homes; child safety'], ['240 V', 'Dryers, ovens, EV chargers']]], ['If it stops working', [['Press reset', 'On the nearest GFCI'], ['Check the breaker', '']]]]);
  G('bulbshapes', 'Bulb Shapes and Bases', 'lightbulb', Z.y, 'E26: the normal US screw base.', 'Light bulb shape codes and base sizes, so you buy the right one.',
    '', [['Bases', [['E26 / E27', 'Standard screw (US / Europe)'], ['E12 / E14', 'Candelabra, small screw'], ['GU10', 'Twist-and-lock spotlight'], ['GU5.3 / MR16', 'Two pins, low voltage spotlight'], ['B22', 'Bayonet (UK)'], ['G9', 'Small loop pins']]], ['Shapes', [['A19', 'Classic bulb'], ['BR30', 'Recessed cans'], ['PAR38', 'Outdoor floodlight'], ['G25', 'Globe, bathroom vanity'], ['B11 / C7', 'Candle, chandelier']]]]);
  G('lightkelvin', 'Light Colour Temperature', 'sun', Z.o, '2700K: warm, cosy.', 'What the K number on a bulb means and which to use where.',
    '', [['Kelvin', [['2200 to 2700K', 'Warm white; living rooms, bedrooms'], ['3000K', 'Soft white; kitchens, bathrooms'], ['3500 to 4000K', 'Neutral; offices, garages'], ['5000K', 'Daylight; workshops, reading'], ['6500K', 'Cool blue; tasks, display']]], ['Tip', [['Same K in one room', 'Mixed colours look odd'], ['CRI 90+', 'Colours look truer']]]]);
  G('mervratings', 'Air Filter Ratings', 'leaf', Z.g, 'MERV 8 to 11 for most homes.', 'What MERV, MPR and FPR numbers on furnace filters mean.',
    'Higher isn’t always better; very dense filters can strain older systems.', [['MERV', [['1 to 4', 'Basic, dust and lint'], ['5 to 8', 'Good: pollen, mould, pet hair'], ['9 to 12', 'Better: fine dust, some smoke'], ['13 to 16', 'Best for home: allergies, smoke, bacteria']]], ['Roughly the same', [['MERV 8', 'MPR 600, FPR 5'], ['MERV 11', 'MPR 1000, FPR 7'], ['MERV 13', 'MPR 1500 to 1900, FPR 10']]], ['Change', [['Every 1 to 3 months', 'Monthly with pets']]]]);
  G('tyresidewall', 'Reading a Tire Sidewall', 'car', Z.k, '225/45R17 94V explained.', 'What the numbers and letters on a tire mean, including its age.',
    'Replace tires older than about 6 to 10 years even with tread left.', [['225/45R17 94V', [['225', 'Width in mm'], ['45', 'Sidewall height, % of width'], ['R', 'Radial'], ['17', 'Wheel size in inches'], ['94', 'Load index (1,477 lb per tyre)'], ['V', 'Speed rating (149 mph)']]], ['Other marks', [['DOT …2324', 'Made week 23 of 2024'], ['M+S', 'Mud and snow'], ['Mountain snowflake', 'Proper winter tyre'], ['Treadwear 500', 'Higher lasts longer']]]]);
  G('oilgrades', 'Motor Oil Grades', 'car', Z.am, '5W-30: thin when cold.', 'What oil numbers like 0W-20 and 5W-30 mean.',
    'Use what your owner’s manual says.', [['5W-30', [['5W', 'How it flows when cold (lower = thinner, W = winter)'], ['30', 'Thickness at engine temperature']]], ['Types', [['Conventional', 'Cheapest, shorter intervals'], ['Synthetic blend', 'Middle ground'], ['Full synthetic', 'Lasts longer, better in extremes'], ['High mileage', 'For engines over 75,000 miles']]], ['Change', [['Most modern cars', 'Every 5,000 to 10,000 miles or as the car says']]]]);
  G('wifiversions', 'Wi-Fi Versions', 'zap', Z.v, 'Wi-Fi 6 = 802.11ax.', 'What the Wi-Fi numbers mean and which is faster.',
    'Your speed is limited by the slowest of router, device and internet plan.', [['Versions', [['Wi-Fi 4 (802.11n)', '2009; up to 600 Mbps'], ['Wi-Fi 5 (802.11ac)', '2014; up to 3.5 Gbps'], ['Wi-Fi 6 (802.11ax)', '2019; better in busy homes'], ['Wi-Fi 6E', 'Adds the 6 GHz band'], ['Wi-Fi 7 (802.11be)', '2024; fastest, lowest lag']]], ['Bands', [['2.4 GHz', 'Longer range, slower'], ['5 GHz', 'Faster, shorter range'], ['6 GHz', 'Fastest, shortest range']]]]);

  C('bluetoothfix', 'Bluetooth Won’t Connect', 'headphones', Z.b, 'Forget it and pair again.', 'Steps when headphones, speakers or the car won’t connect.',
    '', [['Try', ['Toggle Bluetooth off and on', 'Make sure the device is charged', 'Put it in pairing mode', 'Move closer, away from other devices', 'Disconnect it from other phones or laptops', 'Forget the device and pair again', 'Restart the phone', 'Reset the headphones or speaker (check the manual)', 'Update the phone software']]]);
  C('newtvsetup', 'New TV Setup', 'tv', Z.k, 'Turn off motion smoothing.', 'Steps to set up a new TV and make the picture look right.',
    '', [['Set up', ['Mount or place at eye level', 'Connect to Wi-Fi', 'Install software updates', 'Sign in to streaming apps', 'Connect soundbar (HDMI ARC/eARC)']], ['Picture', ['Choose Movie, Cinema or Filmmaker mode', 'Turn off motion smoothing', 'Turn off energy saving if too dim', 'Set game mode on the console input']], ['Tidy', ['Label HDMI inputs', 'Hide cables', 'Register the warranty', 'Save the receipt']]]);

  return list;
});

/* ---------- Crafts and yard maths ---------- */

add(46, (doc) => {
  const t = kit(doc, 'tools');
  const dd = `const day = (id) => { const x = $(id).value; return x ? new Date(x + 'T00:00') : null; };`;

  t.K('ageondate', 'Age on a Date', 'cake', Z.p, 'On Sep 1 she’ll be 6 years, 2 months.', 'How old someone will be (or was) on a particular date, for school cut-offs, sports leagues and forms.',
    '', f('b', 'Birthday', '2019-07-04', DATE) + f('d', 'On this date', D(0), DATE),
    M('a', 'Age then') + R('dy', 'Days old'), dd + `
function go() { const b = day('b'), d = day('d'); if (!b || !d) return; let m = (d.getFullYear() - b.getFullYear()) * 12 + d.getMonth() - b.getMonth(); if (d.getDate() < b.getDate()) m--; if (m < 0) return put('a', 'Not born yet'); put('a', Math.floor(m / 12) + ' years, ' + (m % 12) + ' months'); put('dy', Math.round((d - b) / 864e5).toLocaleString()); }`);
  t.K('sod', 'Sod Calculator', 'leaf', Z.g, '500 sq ft: 56 rolls.', 'How many rolls or pallets of sod (turf) to cover a lawn.',
    'A standard roll covers about 10 sq ft. Add 5% for cuts.', f('l', 'Length (ft)', 25) + f('w', 'Width (ft)', 20) + f('r', 'Sq ft per roll', 10) + f('p', 'Sq ft per pallet', 450),
    M('n', 'Rolls') + R('a', 'Area') + R('pl', 'Pallets'), `function go() { const a = v('l') * v('w') * 1.05; put('a', num(v('l') * v('w'), 0) + ' sq ft'); put('n', v('r') ? Math.ceil(a / v('r')) : '–'); put('pl', v('p') ? num(a / v('p'), 1) : '–'); }`);
  t.K('epoxyresin', 'Epoxy Resin Amount', 'droplet', Z.t, '24×36″ at ⅛″: 54 oz.', 'How much epoxy resin to pour for a tabletop, tray or river table.',
    'Add 10% for drips and edges.', f('l', 'Length (in)', 36) + f('w', 'Width (in)', 24) + f('d', 'Depth (in)', 0.125) + f('r', 'Ratio (resin:hardener)', '1', o([['1', '1:1'], ['2', '2:1'], ['3', '3:1']])),
    M('t', 'Total mixed') + R('rs', 'Resin') + R('hd', 'Hardener'), `function go() { const oz = v('l') * v('w') * v('d') * 0.554 * 1.1, k = +$('r').value; put('t', num(oz, 1) + ' fl oz (' + num(oz * 29.57, 0) + ' ml)'); put('rs', num(oz * k / (k + 1), 1) + ' fl oz'); put('hd', num(oz / (k + 1), 1) + ' fl oz'); }`);
  t.K('candlewax', 'Candle Wax Amount', 'flame', Z.am, '8 oz jar: 6.4 oz wax.', 'How much wax and fragrance oil for homemade candles.',
    'Wax weighs about 0.8 of the jar’s water volume.', f('j', 'Jar size (fl oz of water)', 8) + f('n', 'Number of candles', 4) + f('p', 'Fragrance (%)', 8, undefined, true),
    M('w', 'Wax') + R('fo', 'Fragrance oil'), `function go() { const w = v('j') * 0.8 * v('n'), fo = w * v('p') / 100; put('w', num(w - fo, 1) + ' oz (' + num((w - fo) * 28.35, 0) + ' g)'); put('fo', num(fo, 1) + ' oz'); }`);
  t.K('fabricyardage', 'Fabric Yardage', 'scissors', Z.p, '6 pieces of 18×24″: 1.5 yd.', 'How much fabric to buy for a number of same-sized pieces.',
    'Assumes pieces line up across the width with no pattern matching.', f('pw', 'Piece width (in)', 18) + f('pl', 'Piece length (in)', 24) + f('n', 'Pieces', 6) + f('fw', 'Fabric width', '44', o([['44', '44/45″'], ['54', '54″'], ['60', '58/60″'], ['108', '108″ (wide back)']])),
    M('y', 'Yards') + R('m', 'Metres'), `function go() { const across = Math.floor(+$('fw').value / v('pw')); if (!across) return put('y', 'Piece too wide'); const rows = Math.ceil(v('n') / across), inch = rows * v('pl') * 1.1; put('y', num(Math.ceil(inch / 36 * 8) / 8, 3) + ' yd'); put('m', num(inch * 0.0254, 2) + ' m'); }`);
  t.G('quiltsizes', 'Quilt Sizes', 'layout-grid', Z.v, 'Queen quilt: about 90 × 95″.', 'Standard quilt and blanket sizes for each bed, plus throws and baby quilts.',
    'Add more drop if your mattress is deep.', [['Quilts', [['Baby / crib', '36 × 52 in'], ['Throw', '50 × 65 in'], ['Twin', '70 × 90 in'], ['Full / double', '85 × 108 in'], ['Queen', '90 × 108 in'], ['King', '108 × 108 in'], ['California king', '104 × 112 in']]], ['Blocks', [['Common block sizes', '6, 8, 10, 12 in'], ['Seam allowance', '¼ in']]]]);
  t.K('crossstitch', 'Cross-Stitch Size', 'scissors', Z.r, '100 stitches on 14-count: 7.1″.', 'How big a cross-stitch pattern will be on your fabric count, and how much fabric to cut.',
    'Adds 3″ on every side for framing.', f('w', 'Stitches wide', 100) + f('h', 'Stitches high', 80) + f('c', 'Fabric count', '14', o([['11', '11-count'], ['14', '14-count'], ['16', '16-count'], ['18', '18-count'], ['28', '28 over 2']])),
    M('s', 'Finished size') + R('cut', 'Cut fabric'), `function go() { let c = +$('c').value; if (c === 28) c = 14; const w = v('w') / c, h = v('h') / c; put('s', num(w, 1) + ' × ' + num(h, 1) + ' in'); put('cut', num(w + 6, 1) + ' × ' + num(h + 6, 1) + ' in'); }`);
  t.K('cordcalc', 'Firewood Cord Calculator', 'flame', Z.br, '8×4×4 ft stack: 1 full cord.', 'Measure a firewood stack and see how much of a cord it is, and what it should cost.',
    'A full cord is 128 cu ft (4 × 4 × 8 ft).', f('l', 'Length (ft)', 8) + f('h', 'Height (ft)', 4) + f('d', 'Depth (ft)', 4) + f('p', 'Price per cord ($)', 300),
    M('c', 'Cords') + R('cf', 'Cubic feet') + R('pr', 'Fair price'), `function go() { const cf = v('l') * v('h') * v('d'); put('cf', num(cf, 0)); put('c', num(cf / 128, 2) + ' (' + num(cf / 128 * 3, 1) + ' face cords of 16″)'); put('pr', $$(cf / 128 * v('p'))); }`);
  t.K('poolfill', 'Pool Fill Time', 'waves', Z.b, '15,000 gal at 9 GPM: 28 hours.', 'How long to fill a pool or tub with a garden hose.',
    'A typical garden hose runs 6 to 12 gallons a minute.', f('g', 'Gallons', 15000) + f('r', 'Hose flow (GPM)', 9) + f('n', 'Hoses', 1),
    M('t', 'Time') + R('w', 'Water used'), `function go() { if (!v('r') || !v('n')) return; const m = v('g') / (v('r') * v('n')); put('t', Math.floor(m / 60) + ' h ' + Math.round(m % 60) + ' m'); put('w', num(v('g') * 3.785, 0) + ' litres'); }`);
  t.G('beltsize', 'Belt Sizes', 'shirt', Z.br, '34″ waist: size 36 belt.', 'Find the right belt size from your trouser waist.',
    'Usually go 2 inches up from your trouser size.', [['Men', [['Waist 28 to 30', 'Belt 30 to 32 (S)'], ['Waist 32 to 34', 'Belt 34 to 36 (M)'], ['Waist 36 to 38', 'Belt 38 to 40 (L)'], ['Waist 40 to 42', 'Belt 42 to 44 (XL)'], ['Waist 44 to 46', 'Belt 46 to 48 (XXL)']]], ['Women', [['Size 2 to 4', 'S, 28 to 30 in'], ['Size 6 to 8', 'M, 30 to 32 in'], ['Size 10 to 12', 'L, 32 to 34 in'], ['Size 14 to 16', 'XL, 36 to 38 in']]], ['Measure', [['Best way', 'Measure a belt you own from buckle prong to the hole you use']]]]);
  t.K('postertiles', 'Poster Print Tiles', 'image', Z.i, '24×36″ poster: 12 letter pages.', 'How many printer pages it takes to print a big poster in tiles.',
    'Allows ½″ margins and ¼″ overlap.', f('w', 'Poster width (in)', 24) + f('h', 'Poster height (in)', 36) + f('p', 'Paper', 'l', o([['l', 'Letter (8.5 × 11)'], ['a', 'A4 (8.3 × 11.7)'], ['t', 'Tabloid (11 × 17)']])),
    M('n', 'Pages') + R('g', 'Grid'), `function go() { const P = { l: [8.5, 11], a: [8.27, 11.69], t: [11, 17] }[$('p').value], iw = P[0] - 1.25, ih = P[1] - 1.25; const a = Math.ceil(v('w') / iw) * Math.ceil(v('h') / ih), b = Math.ceil(v('w') / ih) * Math.ceil(v('h') / iw); if (a <= b) { put('n', a); put('g', Math.ceil(v('w') / iw) + ' across × ' + Math.ceil(v('h') / ih) + ' down, portrait'); } else { put('n', b); put('g', Math.ceil(v('w') / ih) + ' across × ' + Math.ceil(v('h') / iw) + ' down, landscape'); } }`);
  t.G('blindsmeasure', 'Measuring for Blinds', 'ruler', Z.te, 'Inside mount: narrowest width.', 'How to measure windows for blinds and shades, inside or outside the frame.',
    'Measure to the nearest ⅛ inch. Don’t deduct; the store does that.', [['Inside mount', [['Width', 'Measure top, middle and bottom; use the narrowest'], ['Height', 'Left, middle and right; use the longest'], ['Depth', 'Check there’s enough for the bracket']]], ['Outside mount', [['Width', 'Window plus 1.5 to 3 in each side'], ['Height', 'Window plus 2 to 3 in above for brackets'], ['Good for', 'Shallow frames, blocking more light']]]]);

  return t.list;
});
