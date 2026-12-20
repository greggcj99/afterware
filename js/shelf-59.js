// Shelf, part fifty-nine: handy tools (dates, times and text tools).
import { kit, Z } from './kit2.js';
import { f, o, R, M, D, DATE, TXT } from './kit.js';

export function shelf59(doc) {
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
}
