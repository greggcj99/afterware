// Shelf, part eighteen: more handy tools.
import { ref, big, seg, result, fieldCss } from './engines.js';
import { shelfOf, f, o, R, M, calc, DATE, TXT } from './kit.js';

export function shelf18(doc) {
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
}
