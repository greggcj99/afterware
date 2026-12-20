// Shelf, part fifty-eight: handy tools (unit converters and everyday maths).
import { kit, Z } from './kit2.js';
import { f, o, R, M } from './kit.js';

export function shelf58(doc) {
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
}
