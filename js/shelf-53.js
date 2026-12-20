// Shelf, part fifty-three: fun and games (sports and game maths, music helpers, and small games).
import { kit, Z } from './kit2.js';
import { f, o, R, M, DATE, TXT } from './kit.js';

export function shelf53(doc) {
  const { list, A, K } = kit(doc, 'fun');
  const C = `const comb = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };`;
  const KEYS = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];

  K('golfhandicap', 'Golf Handicap', 'flag', Z.g, 'Handicap index about 14.2.', 'A rough handicap index from your average score and the course rating and slope.',
    'For a proper index, use your best 8 of the last 20 rounds.', f('s', 'Average score', 92) + f('r', 'Course rating', 71.5) + f('sl', 'Slope', 128),
    R('d', 'Score differential') + M('h', 'Handicap index, roughly'), `function go() { const d = v('sl') ? (v('s') - v('r')) * 113 / v('sl') : 0; put('d', num(d, 1)); put('h', num(d * 0.96, 1)); }`);
  K('potodds', 'Poker Pot Odds', 'dice-5', Z.r, 'Need 25% to call. You have 35%.', 'Should you call? Compare pot odds with your chance of hitting your outs.',
    'Rule of 2 and 4: outs × 4 on the flop, × 2 on the turn.', f('p', 'Pot before the bet ($)', 60) + f('c', 'Bet to call ($)', 20) + f('ou', 'Outs', 9) + f('st', 'Street', '4', o([['4', 'Flop (two cards to come)'], ['2', 'Turn (one card to come)']])),
    R('need', 'Equity needed') + R('have', 'Your chance, roughly') + M('a', 'Call?'), `function go() { const need = v('c') / (v('p') + v('c') * 2) * 100, have = Math.min(100, v('ou') * +$('st').value); put('need', num(need, 0) + '%'); put('have', num(have, 0) + '%'); put('a', have >= need ? 'Call' : 'Fold'); }`);
  K('roundrobin', 'Round-Robin Schedule', 'repeat', Z.b, '6 teams: 5 rounds, 15 games.', 'Make a schedule where everyone plays everyone once.',
    'Type names separated by commas, or just a number.', f('t', 'Teams or players', 'Ann, Ben, Cal, Dee, Eli, Fay', TXT, true),
    M('s', 'Rounds'), `function go() { let n = $('t').value.split(',').map((x) => x.trim()).filter(Boolean); if (n.length === 1 && +n[0]) n = Array.from({ length: +n[0] }, (_, i) => 'Team ' + (i + 1)); if (n.length < 2) { put('s', '–'); return; } if (n.length % 2) n.push('(bye)'); const k = n.length, r = []; let a = n.slice(); for (let i = 0; i < k - 1; i++) { const g = []; for (let j = 0; j < k / 2; j++) g.push(esc(a[j]) + ' v ' + esc(a[k - 1 - j])); r.push('<p style="margin:8px 0 0;font:15px/1.4 inherit"><b>Round ' + (i + 1) + '</b><br>' + g.join('<br>') + '</p>'); a = [a[0], a[k - 1]].concat(a.slice(1, k - 1)); } $('s').innerHTML = (k - 1) + ' rounds' + r.join(''); }`, '.res .main{display:block}');
  K('bracketsize', 'Tournament Bracket', 'trophy', Z.y, '12 teams: 4 byes, 4 rounds.', 'How many byes, rounds and games a knockout tournament needs.',
    '', f('n', 'Teams', 12),
    R('b', 'Byes in round 1') + R('r', 'Rounds') + M('g', 'Games in all'), `function go() { const n = Math.max(2, Math.floor(v('n'))), p = Math.pow(2, Math.ceil(Math.log2(n))); put('b', p - n); put('r', Math.log2(p)); put('g', n - 1); }`);
  K('carddraw', 'Card Draw Odds', 'layout-grid', Z.i, '4 aces, draw 5: 34% to see one.', 'Chance of drawing at least one of the cards you want.',
    '', f('d', 'Cards in deck', 52) + f('k', 'Cards you want in it', 4) + f('n', 'Cards drawn', 5),
    R('none', 'Chance of none') + M('p', 'At least one'), C + `
function go() { const none = comb(v('d') - v('k'), v('n')) / (comb(v('d'), v('n')) || 1); put('none', num(none * 100, 1) + '%'); put('p', num((1 - none) * 100, 1) + '%'); }`);
  K('lotteryodds', 'Lottery Odds', 'star', Z.y, '5 of 69 plus 1 of 26: 1 in 292 million.', 'The odds of winning a lottery jackpot.',
    'For fun. The odds are rarely good.', f('N', 'Numbers to choose from', 69) + f('k', 'Numbers you pick', 5) + f('b', 'Bonus balls to choose from (0 if none)', 26, undefined, true),
    M('o', 'Jackpot odds'), C + `
function go() { const t = comb(v('N'), v('k')) * (v('b') || 1); put('o', t ? '1 in ' + Math.round(t).toLocaleString() : '–'); }`);
  K('winpct', 'Win Percentage', 'trophy', Z.g, '18–7–2: .704.', 'Win percentage from wins, losses and ties.',
    'Ties count as half a win.', f('w', 'Wins', 18) + f('l', 'Losses', 7) + f('t', 'Ties', 2),
    R('g', 'Games') + M('p', 'Win percentage'), `function go() { const g = v('w') + v('l') + v('t'); put('g', g); put('p', g ? ((v('w') + v('t') / 2) / g).toFixed(3).replace(/^0/, '') : '–'); }`);
  K('baseballstats', 'Baseball Stats', 'trophy', Z.r, 'Hitting .312, ERA 3.45.', 'Batting average, on-base percentage and ERA.',
    '', f('h', 'Hits', 39) + f('ab', 'At-bats', 125) + f('bb', 'Walks', 14) + f('hbp', 'Hit by pitch', 2) + f('er', 'Earned runs (pitching)', 23) + f('ip', 'Innings pitched', 60),
    R('avg', 'Batting average') + R('obp', 'On-base percentage') + M('era', 'ERA'), `function go() { const f3 = (x) => (isFinite(x) ? x.toFixed(3).replace(/^0/, '') : '–'); put('avg', f3(v('h') / v('ab'))); put('obp', f3((v('h') + v('bb') + v('hbp')) / (v('ab') + v('bb') + v('hbp')))); put('era', v('ip') ? num(v('er') * 9 / v('ip'), 2) : '–'); }`);
  K('shooting', 'Shooting Percentage', 'target', Z.o, '7 of 15: 46.7%.', 'Basketball field goal, three-point and free throw percentages.',
    '', f('fgm', 'Field goals made', 7) + f('fga', 'Field goals tried', 15) + f('tpm', '3-pointers made', 2) + f('tpa', '3-pointers tried', 6) + f('ftm', 'Free throws made', 4) + f('fta', 'Free throws tried', 5),
    R('tp', '3-point %') + R('ft', 'Free throw %') + R('pts', 'Points') + M('fg', 'Field goal %'), `function go() { const p = (a, b) => (v(b) ? num(v(a) / v(b) * 100, 1) + '%' : '–'); put('fg', p('fgm', 'fga')); put('tp', p('tpm', 'tpa')); put('ft', p('ftm', 'fta')); put('pts', (v('fgm') - v('tpm')) * 2 + v('tpm') * 3 + v('ftm')); }`);
  K('planetage', 'Your Age on Other Planets', 'rocket', Z.v, '40 on Earth, 21 on Mars.', 'How old you’d be on each planet, by its year.',
    '', f('a', 'Your age (Earth years)', 40, undefined, true),
    R('me', 'Mercury') + R('ve', 'Venus') + R('ma', 'Mars') + R('ju', 'Jupiter') + M('sa', 'Saturn'), `function go() { const a = v('a'); put('me', num(a / 0.2408)); put('ve', num(a / 0.6152)); put('ma', num(a / 1.8808)); put('ju', num(a / 11.862, 2)); put('sa', num(a / 29.457, 2)); }`);
  K('lifenumbers', 'Your Life in Numbers', 'heart-pulse', Z.p, '14,600 days, 1.6 billion heartbeats.', 'Fun numbers since your birthday: days, heartbeats, breaths and more.',
    'Rough averages.', f('b', 'Birthday', '1990-06-15', DATE, true),
    R('d', 'Days alive') + R('hb', 'Heartbeats') + R('br', 'Breaths') + R('fm', 'Full moons') + M('sl', 'Years asleep'), `function go() { const x = $('b').value; if (!x) return; const d = (Date.now() - new Date(x + 'T00:00')) / 864e5; put('d', num(d, 0)); put('hb', num(d * 1440 * 75 / 1e9, 2) + ' billion'); put('br', num(d * 1440 * 15 / 1e6, 0) + ' million'); put('fm', num(d / 29.53, 0)); put('sl', num(d / 365.25 / 3, 1)); }`);
  K('jigsaw', 'Jigsaw Size', 'layout-grid', Z.am, '1,000 pieces: about 27 × 20 in.', 'How big a finished jigsaw is, and roughly how long it takes.',
    '', f('n', 'Pieces', 1000) + f('s', 'Your speed', '80', o([['40', 'Beginner'], ['80', 'Regular'], ['150', 'Speedy']])),
    R('g', 'Grid, roughly') + R('t', 'Time, roughly') + M('sz', 'Finished size'), `function go() { const c = Math.round(Math.sqrt(v('n') * 4 / 3)), r = Math.round(v('n') / (c || 1)); put('g', c + ' × ' + r + ' pieces'); put('sz', num(c * 0.75, 0) + ' × ' + num(r * 0.75, 0) + ' in'); put('t', num(v('n') / +$('s').value, 1) + ' hours'); }`);
  K('knitgauge', 'Knitting Gauge', 'scissors', Z.p, '20 sts per 4 in: cast on 100.', 'How many stitches to cast on for a width, from your gauge swatch.',
    'Knit a swatch and measure over 4 inches.', f('s', 'Stitches per 4 in', 20) + f('r', 'Rows per 4 in', 28) + f('w', 'Width wanted (in)', 20) + f('l', 'Length wanted (in)', 60),
    R('rw', 'Rows for the length') + M('c', 'Cast on'), `function go() { put('c', Math.round(v('s') / 4 * v('w')) + ' stitches'); put('rw', Math.round(v('r') / 4 * v('l'))); }`);
  K('yarnblanket', 'Yarn for a Blanket', 'scissors', Z.te, 'Throw in worsted: about 1,300 yd.', 'Roughly how much yarn a blanket or scarf will take.',
    'An estimate; buy an extra skein.', f('w', 'Width (in)', 50) + f('l', 'Length (in)', 60) + f('y', 'Yarn weight', '0.45', o([['0.3', 'DK'], ['0.45', 'Worsted'], ['0.6', 'Bulky'], ['0.8', 'Super bulky']])) + f('sk', 'Yards per skein', 200),
    R('sk2', 'Skeins') + M('yd', 'Yards'), `function go() { const yd = v('w') * v('l') / (1 / +$('y').value) / 1.4; put('yd', num(yd, 0)); put('sk2', v('sk') ? Math.ceil(yd / v('sk')) : '–'); }`);
  K('capokey', 'Capo Key Changer', 'music', Z.br, 'G shapes, capo 2: sounds in A.', 'What key a song sounds in with a capo, or where to put the capo.',
    '', f('k', 'Chord shapes you play', '7', o(KEYS.map((k, i) => [i, k]))) + f('c', 'Capo fret', 2),
    M('s', 'Sounds in'), `const K = ${JSON.stringify(KEYS)}; function go() { put('s', K[((+$('k').value + Math.round(v('c'))) % 12 + 12) % 12]); }`);
  K('transpose', 'Chord Transposer', 'music', Z.v, 'G C D up 2: A D E.', 'Move a set of chords up or down to a new key.',
    'Type chords separated by spaces.', f('c', 'Chords', 'G Em C D7', TXT, true) + f('s', 'Semitones (+ up, − down)', 2, 'type="number" step="1"'),
    M('o', 'New chords'), `const S = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'], AL = { Db: 1, 'D#': 3, Gb: 6, 'G#': 8, 'A#': 10, Cb: 11, Fb: 4, 'E#': 5, 'B#': 0 };
function go() { const n = Math.round(parseFloat($('s').value) || 0); put('o', $('c').value.replace(/([A-G])([#b]?)/g, (m, a, b) => { const i = S.indexOf(a + b) >= 0 ? S.indexOf(a + b) : AL[a + b] != null ? AL[a + b] : S.indexOf(a); return S[((i + n) % 12 + 12) % 12]; })); }`);
  K('notefreq', 'Note Frequencies', 'music', Z.i, 'A4 = 440 Hz.', 'The frequency of any musical note, for tuning and sound projects.',
    'Standard tuning, A4 = 440 Hz.', f('n', 'Note', '9', o(KEYS.map((k, i) => [i, k]))) + f('oc', 'Octave', 4, 'type="number" step="1" min="0" max="8"') + f('a', 'A4 tuning (Hz)', 440, undefined, true),
    R('mid', 'MIDI number') + M('hz', 'Frequency'), `function go() { const m = (Math.round(v('oc')) + 1) * 12 + +$('n').value; put('mid', m); put('hz', num(v('a') * Math.pow(2, (m - 69) / 12), 2) + ' Hz'); }`);

  A('towerpuzzle', 'Tower Puzzle', 'layout-grid', Z.o, 'Move the tower in 15 moves.', 'Move the whole stack to the right peg. Only one disc at a time, never a big one on a small one.',
    {
      css: `.pegs{display:flex;gap:8px;margin-top:16px}.peg{flex:1;height:220px;display:flex;flex-direction:column-reverse;align-items:center;position:relative;padding-bottom:6px;border-bottom:4px solid var(--fg);border-radius:4px}.peg i{position:absolute;bottom:0;width:6px;height:88%;background:var(--rule);left:calc(50% - 3px)}.peg b{display:block;height:22px;background:var(--accent);border-radius:3px;margin-top:3px;position:relative;z-index:1;pointer-events:none}.peg.on{background:rgba(35,32,27,.06)}.row{display:flex;gap:10px;align-items:center;margin-top:14px}.row select{flex:1}#m{margin-top:12px;font:600 18px var(--serif)}`,
      body: `<h1>Tower Puzzle</h1><div class="mute">Tap a peg to lift its top disc, then tap where it goes.</div><div class="pegs" id="pegs"></div><div id="m"></div><div class="row"><select id="n"><option value="3">3 discs</option><option value="4" selected>4 discs</option><option value="5">5 discs</option><option value="6">6 discs</option></select><button id="rs">Start again</button></div>`,
      js: `let n = 4, pegs, sel = null, moves = 0;
function reset() { pegs = [[], [], []]; for (let i = n; i >= 1; i--) pegs[0].push(i); sel = null; moves = 0; draw(); }
function draw() { $('pegs').innerHTML = pegs.map((p, i) => '<div class="peg' + (sel === i ? ' on' : '') + '" data-i="' + i + '"><i></i>' + p.map((d) => '<b style="width:' + (22 + d * 12) + '%"></b>').join('') + '</div>').join('');
  $('m').textContent = pegs[2].length === n ? 'Solved in ' + moves + ' moves! (Best possible: ' + (Math.pow(2, n) - 1) + ')' : moves + ' moves · best possible ' + (Math.pow(2, n) - 1); }
$('pegs').onclick = (e) => { const p = e.target.closest('.peg'); if (!p) return; const i = +p.dataset.i; if (sel === null) { if (pegs[i].length) sel = i; } else { const d = pegs[sel][pegs[sel].length - 1], t = pegs[i][pegs[i].length - 1]; if (i !== sel && (!t || t > d)) { pegs[i].push(pegs[sel].pop()); moves++; } sel = null; } draw(); };
$('n').onchange = () => { n = +$('n').value; reset(); }; $('rs').onclick = reset; reset();`,
    });
  A('maze', 'Maze', 'map', Z.g, 'A new maze every time.', 'Find your way from the top corner to the green square. Swipe, use the arrows or your keyboard.',
    {
      css: `canvas{width:100%;aspect-ratio:1;margin-top:14px;background:var(--card);border-radius:4px;box-shadow:inset 0 0 0 1px var(--rule);touch-action:none}.pad{display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin-top:12px}.pad button{min-height:52px;font-size:20px}#st{margin-top:10px;font:600 18px var(--serif);text-align:center}`,
      body: `<h1>Maze</h1><div class="mute">Get the dot to the green square.</div><canvas id="cv" width="600" height="600"></canvas><div id="st"></div><div class="pad"><span></span><button data-d="0" aria-label="Up">↑</button><span></span><button data-d="3" aria-label="Left">←</button><button id="new">New</button><button data-d="1" aria-label="Right">→</button><span></span><button data-d="2" aria-label="Down">↓</button><span></span></div>`,
      js: `const N = 10; let cells, px, py, steps;
function gen() { cells = []; for (let y = 0; y < N; y++) { cells.push([]); for (let x = 0; x < N; x++) cells[y].push({ w: [1, 1, 1, 1], v: 0 }); }
  const D = [[0, -1, 0, 2], [1, 0, 1, 3], [0, 1, 2, 0], [-1, 0, 3, 1]], st = [[0, 0]]; cells[0][0].v = 1;
  while (st.length) { const [x, y] = st[st.length - 1]; const nb = D.filter(([dx, dy]) => { const a = x + dx, b = y + dy; return a >= 0 && b >= 0 && a < N && b < N && !cells[b][a].v; }); if (!nb.length) { st.pop(); continue; } const [dx, dy, w, o] = nb[Math.floor(Math.random() * nb.length)]; cells[y][x].w[w] = 0; cells[y + dy][x + dx].w[o] = 0; cells[y + dy][x + dx].v = 1; st.push([x + dx, y + dy]); }
  px = 0; py = 0; steps = 0; draw(); }
function draw() { const c = $('cv'), g = c.getContext('2d'), s = c.width / N; g.clearRect(0, 0, c.width, c.height); g.strokeStyle = '#23201b'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath();
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const w = cells[y][x].w, X = x * s, Y = y * s; if (w[0]) { g.moveTo(X, Y); g.lineTo(X + s, Y); } if (w[1]) { g.moveTo(X + s, Y); g.lineTo(X + s, Y + s); } if (w[2]) { g.moveTo(X, Y + s); g.lineTo(X + s, Y + s); } if (w[3]) { g.moveTo(X, Y); g.lineTo(X, Y + s); } }
  g.stroke(); g.fillStyle = '#3f7d3a'; g.fillRect((N - 1) * s + s * 0.22, (N - 1) * s + s * 0.22, s * 0.56, s * 0.56);
  g.fillStyle = (getComputedStyle(document.documentElement).getPropertyValue('--accent') || '#d93f4c').trim() || '#d93f4c'; g.beginPath(); g.arc(px * s + s / 2, py * s + s / 2, s * 0.3, 0, 7); g.fill();
  $('st').textContent = px === N - 1 && py === N - 1 ? 'You made it in ' + steps + ' moves!' : steps + ' moves'; }
function mv(d) { if (cells[py][px].w[d]) return; px += [0, 1, 0, -1][d]; py += [-1, 0, 1, 0][d]; steps++; draw(); }
document.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => mv(+b.dataset.d)));
document.onkeydown = (e) => { const k = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[e.key]; if (k != null) { e.preventDefault(); mv(k); } };
let t0 = null; $('cv').addEventListener('touchstart', (e) => { t0 = e.touches[0]; }, { passive: true });
$('cv').addEventListener('touchend', (e) => { if (!t0) return; const t = e.changedTouches[0], dx = t.clientX - t0.clientX, dy = t.clientY - t0.clientY; t0 = null; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; mv(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy > 0 ? 2 : 0); });
$('new').onclick = gen; gen();`,
    });
  A('wordsearch', 'Word Search', 'scan-barcode', Z.b, 'Find 6 hidden words.', 'A fresh word search each time. Tap the first and last letter of a word.',
    {
      css: `#g{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;margin-top:14px;user-select:none}#g span{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font:600 18px var(--mono, monospace);background:var(--card);border-radius:3px;cursor:pointer}#g span.f{background:var(--accent);color:#fff}#g span.s{outline:3px solid var(--accent)}#w{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}#w span{font-weight:600}#w span.f{text-decoration:line-through;color:var(--mute)}.row{display:flex;gap:10px;margin-top:12px}.row select{flex:1}#st{margin-top:8px}`,
      body: `<h1>Word Search</h1><div class="mute" id="st"></div><div id="g"></div><div id="w"></div><div class="row"><select id="set"><option>Animals</option><option>Food</option><option>Nature</option><option>Home</option></select><button id="new">New puzzle</button></div>`,
      js: `const SETS = { Animals: ['TIGER', 'HORSE', 'ZEBRA', 'OTTER', 'PANDA', 'EAGLE', 'SHEEP', 'MOUSE', 'RABBIT'], Food: ['APPLE', 'BREAD', 'PASTA', 'LEMON', 'HONEY', 'PIZZA', 'SALAD', 'BACON', 'CHEESE'], Nature: ['RIVER', 'CLOUD', 'STONE', 'OCEAN', 'FOREST', 'FLOWER', 'MOSS', 'LEAF', 'STORM'], Home: ['CHAIR', 'TABLE', 'LAMP', 'SOFA', 'DOOR', 'CLOCK', 'SHELF', 'RUG', 'OVEN'] };
const N = 10; let G, words, found, first;
function make() { const set = SETS[$('set').value];
  for (let tries = 0; tries < 60; tries++) { G = Array.from({ length: N }, () => Array(N).fill('')); words = []; let ok = true; const ds = [[1, 0], [0, 1], [1, 1], [1, -1]];
    for (const w of set.slice().sort(() => Math.random() - 0.5).slice(0, 6)) { let placed = false;
      for (let a = 0; a < 150 && !placed; a++) { const [dx, dy] = ds[Math.floor(Math.random() * 4)], x = Math.floor(Math.random() * N), y = Math.floor(Math.random() * N), ex = x + dx * (w.length - 1), ey = y + dy * (w.length - 1); if (ex < 0 || ex >= N || ey < 0 || ey >= N) continue; let fit = true; for (let i = 0; i < w.length; i++) { const c = G[y + dy * i][x + dx * i]; if (c && c !== w[i]) { fit = false; break; } } if (!fit) continue; for (let i = 0; i < w.length; i++) G[y + dy * i][x + dx * i] = w[i]; words.push({ w, x, y, dx, dy }); placed = true; }
      if (!placed) { ok = false; break; } }
    if (ok) break; }
  const L = 'ABCDEFGHIKLMNOPRSTUW'; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!G[y][x]) G[y][x] = L[Math.floor(Math.random() * L.length)]; found = new Set(); first = null; draw(); }
const cellsOf = (o) => Array.from({ length: o.w.length }, (_, i) => (o.y + o.dy * i) * N + (o.x + o.dx * i));
function draw() { const hit = new Set(); words.filter((o) => found.has(o.w)).forEach((o) => cellsOf(o).forEach((c) => hit.add(c)));
  $('g').innerHTML = G.flat().map((ch, i) => '<span data-i="' + i + '" class="' + (hit.has(i) ? 'f' : '') + (first === i ? ' s' : '') + '">' + ch + '</span>').join('');
  $('w').innerHTML = words.map((o) => '<span class="' + (found.has(o.w) ? 'f' : '') + '">' + o.w + '</span>').join('');
  $('st').textContent = found.size === words.length ? 'All found! Nice work.' : found.size + ' of ' + words.length + ' found. Tap the first and last letter.'; }
$('g').onclick = (e) => { const i = e.target.dataset.i; if (i == null) return; const n = +i; if (first === null) { first = n; draw(); return; } const a = first; first = null; for (const o of words) { const c = cellsOf(o); if ((c[0] === a && c[c.length - 1] === n) || (c[0] === n && c[c.length - 1] === a)) found.add(o.w); } draw(); };
$('set').onchange = make; $('new').onclick = make; make();`,
    });
  A('numbermemory', 'Number Memory', 'brain', Z.v, 'Remembered 9 digits!', 'See a number, then type it from memory. It gets one digit longer each time.',
    {
      css: `.big{text-align:center;padding:30px 12px;margin-top:16px}.big b{display:block;font:600 40px/1.2 var(--mono, monospace);letter-spacing:4px;word-break:break-all}#in{margin-top:12px;font-size:22px;text-align:center;letter-spacing:3px}.row{display:flex;gap:10px;margin-top:10px}.row button{flex:1}#msg,#b{margin-top:10px;text-align:center}`,
      body: `<h1>Number Memory</h1><div class="mute" id="b"></div><div class="card big"><b id="d">Ready?</b></div><input id="in" inputmode="numeric" autocomplete="off" disabled placeholder="Type the number"><div class="row"><button class="primary" id="go">Start</button><button id="ok" disabled>Check</button></div><div id="msg" class="mute"></div>`,
      js: `let lv = 3, numb = '';
const best = () => load('numbermemory', 0); const showBest = () => ($('b').textContent = 'Best: ' + best() + ' digits');
function show() { numb = Array.from({ length: lv }, () => Math.floor(Math.random() * 10)).join(''); $('d').textContent = numb; $('in').value = ''; $('in').disabled = true; $('ok').disabled = true; $('msg').textContent = 'Remember it…';
  setTimeout(() => { $('d').textContent = '?'.repeat(lv); $('in').disabled = false; $('ok').disabled = false; $('in').focus(); $('msg').textContent = 'Type it in'; }, 1000 + lv * 500); }
$('ok').onclick = () => { if ($('ok').disabled) return; if ($('in').value.trim() === numb) { if (lv > best()) keep('numbermemory', lv); lv++; $('msg').textContent = 'Right! Next: ' + lv + ' digits'; $('ok').disabled = true; setTimeout(show, 800); } else { $('msg').textContent = 'It was ' + numb + '. You reached ' + (lv - 1) + ' digits.'; lv = 3; $('go').hidden = false; $('ok').disabled = true; } showBest(); };
$('in').onkeydown = (e) => { if (e.key === 'Enter') $('ok').onclick(); };
$('go').onclick = () => { $('go').hidden = true; show(); }; showBest();`,
    });
  A('taptempo', 'Tap Tempo', 'music', Z.k, '120 BPM.', 'Tap along to a song to find its beats per minute.',
    {
      css: `.big{text-align:center;padding:26px 12px;margin-top:16px}.big b{display:block;font:600 64px/1 var(--serif)}#tap{width:100%;min-height:150px;margin-top:14px;font:600 26px var(--serif)}#rs{width:100%;margin-top:10px}`,
      body: `<h1>Tap Tempo</h1><div class="card big"><b id="bpm">–</b><span class="mute">BPM</span><div class="mute" id="hint" style="margin-top:8px">Tap along to the beat</div></div><button class="primary" id="tap">Tap</button><button id="rs">Reset</button>`,
      js: `let taps = [];
$('tap').onclick = () => { const t = Date.now(); if (taps.length && t - taps[taps.length - 1] > 2000) taps = []; taps.push(t); taps = taps.slice(-8);
  if (taps.length > 1) { const bpm = 60000 / ((taps[taps.length - 1] - taps[0]) / (taps.length - 1)); $('bpm').textContent = Math.round(bpm); $('hint').textContent = bpm < 76 ? 'Slow (adagio)' : bpm < 108 ? 'Walking pace (andante)' : bpm < 168 ? 'Fast (allegro)' : 'Very fast (presto)'; } else { $('bpm').textContent = '…'; $('hint').textContent = 'Keep tapping'; } };
$('rs').onclick = () => { taps = []; $('bpm').textContent = '–'; $('hint').textContent = 'Tap along to the beat'; };`,
    });
  A('oddcolour', 'Spot the Colour', 'palette', Z.te, 'Level 14: tiny differences.', 'One square is a slightly different shade. Find it. It gets harder each level.',
    {
      css: `#g{display:grid;gap:6px;margin-top:16px;aspect-ratio:1}#g button{min-height:0;padding:0;border-radius:4px;box-shadow:none}#s,#m{margin-top:10px;text-align:center}`,
      body: `<h1>Spot the Colour</h1><div class="mute" id="s"></div><div id="g"></div><div id="m" class="mute">Tap the odd one out.</div>`,
      js: `let lv = 1;
function round() { const k = Math.min(2 + Math.floor(lv / 2), 8), h = Math.floor(Math.random() * 360), d = Math.max(4, 30 - lv * 2), odd = Math.floor(Math.random() * k * k);
  $('g').style.gridTemplateColumns = 'repeat(' + k + ',1fr)';
  $('g').innerHTML = Array.from({ length: k * k }, (_, i) => '<button data-i="' + i + '"' + (i === odd ? ' data-o="1"' : '') + ' style="background:hsl(' + h + ',60%,' + (i === odd ? 52 + d / 2 : 52) + '%)" aria-label="Square"></button>').join('');
  $('s').textContent = 'Level ' + lv + ' · best ' + load('oddcolour', 0); }
$('g').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.o) { if (lv > load('oddcolour', 0)) keep('oddcolour', lv); lv++; $('m').textContent = 'Yes!'; } else { $('m').textContent = 'Missed! You reached level ' + lv + '.'; lv = 1; } round(); };
round();`,
    });
  A('fastestfinger', 'Fastest Finger', 'zap', Z.r, 'Player 1 leads 4–2.', 'A two-player reaction game. Wait for green, then tap your side first.',
    {
      css: `.pads{display:flex;gap:10px;margin-top:16px}.pads button{flex:1;min-height:220px;font:600 20px var(--serif)}body.go .pads button{background:#3f7d3a;color:#fff}.big{text-align:center;margin-top:14px}.big b{display:block;font:600 34px var(--serif)}#msg{text-align:center;margin-top:10px;font-weight:600}#go{width:100%;margin-top:12px}`,
      body: `<h1>Fastest Finger</h1><div class="mute">Tap too early and you lose the point.</div><div class="big"><b id="sc">0 – 0</b></div><div class="pads"><button id="p1">Player 1</button><button id="p2">Player 2</button></div><div id="msg">Press Start when you’re both ready.</div><button class="primary" id="go">Start</button>`,
      js: `let st = 'idle', tm; const sc = () => load('fastfinger', { a: 0, b: 0 }); const showSc = () => { const s = sc(); $('sc').textContent = s.a + ' – ' + s.b; };
function start() { if (st !== 'idle') return; st = 'wait'; document.body.classList.remove('go'); $('msg').textContent = 'Wait for green…'; tm = setTimeout(() => { st = 'go'; document.body.classList.add('go'); $('msg').textContent = 'TAP!'; }, 1500 + Math.random() * 3000); }
function win(p, t) { const s = sc(); s[p === 1 ? 'a' : 'b']++; keep('fastfinger', s); $('msg').textContent = t; document.body.classList.remove('go'); showSc(); }
function hit(p) { if (st === 'wait') { clearTimeout(tm); st = 'idle'; win(p === 1 ? 2 : 1, 'Player ' + p + ' tapped too early!'); } else if (st === 'go') { st = 'idle'; win(p, 'Player ' + p + ' was fastest!'); } }
$('p1').onclick = () => hit(1); $('p2').onclick = () => hit(2); $('go').onclick = start; showSc();`,
    });

  return list;
}
