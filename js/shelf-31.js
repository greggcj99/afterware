// Shelf, part thirty-one: handy tools (calculators and converters).
import { shelfOf, f, o, R, M, calc, TXT } from './kit.js';

export function shelf31(doc) {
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
}
