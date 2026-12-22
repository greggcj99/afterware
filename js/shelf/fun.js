// The shelf: fun and games. Each section returns its apps, as { key, cat, name, …, code }.
// Copy inside app code uses ’ so the template strings stay simple.
import { big, checklist, fieldCss, picker, records, ref, seg, timing } from '../engines.js';
import { D, DATE, M, R, TXT, calc, f, o, shelfOf, H } from '../kit.js';
import { Z, kit } from '../kit2.js';

export const sections = [];
// Adds a section, with the Afterware version it arrived in.
const add = (since, apps) => sections.push({ since, apps });

/* ---------- Small, personal, oddly specific ---------- */

add(38, (doc) => {
  const app = (meta, css, body, js) => doc(meta, meta.color, css, body, H + js);
  const list = [];
  const add = (o) => list.push(o);

  add({ key: 'movies', cat: 'fun', name: 'Watchlist', icon: 'film', color: '#4338ca',
    blurb: 'Pick from the list, no more scrolling.',
    about: 'Everyone adds films they want to watch, with their name on it. When it is time, pick one at random from what nobody has seen, or choose, and tick it off.',
    tags: 'movie movies film films watch watchlist tv shows random pick decide night group couple',
    code: app({ name: 'Watchlist', icon: 'film', color: '#4338ca' }, `
.big{text-align:center;padding:22px 16px;margin-top:18px}.big b{display:block;font:600 28px/1.15 var(--serif);margin:6px 0 12px}.seen{opacity:.45}`,
    `<h1>Watchlist</h1><div class="card big"><span class="mute">Tonight</span><b id="pick">–</b><button class="primary" id="roll">Pick one</button></div><div class="list" id="list"></div>
<form class="add" id="f" style="flex-wrap:wrap"><input id="n" placeholder="Film"><input id="w" placeholder="Whose idea" style="width:130px;flex:none"><button class="primary">Add</button></form>`,
    `let s = load('movies', [{ n: 'Paddington 2', w: 'Jo' }, { n: 'Arrival', w: 'Sam' }, { n: 'Spirited Away', w: 'Jo' }, { n: 'Knives Out', w: 'Alex', seen: true }]);
function render() { $('list').innerHTML = s.map((x, i) => '<div class="card item' + (x.seen ? ' seen' : '') + '"><div class="t"><b>' + esc(x.n) + '</b><small>' + esc(x.w) + "'s idea" + (x.seen ? ' · seen' : '') + '</small></div><button data-s="' + i + '">' + (x.seen ? 'Unsee' : 'Seen') + '</button></div>').join(''); }
$('roll').onclick = () => { const left = s.filter((x) => !x.seen); $('pick').textContent = left.length ? left[Math.floor(Math.random() * left.length)].n : 'You have seen them all'; };
$('list').onclick = (e) => { const i = e.target.dataset.s; if (i) { s[i].seen = !s[i].seen; keep('movies', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); if (!$('n').value.trim()) return; s.unshift({ n: $('n').value.trim(), w: $('w').value.trim() || 'Someone' }); $('n').value = ''; keep('movies', s); render(); };
render();`) });

  return list;
});

/* ---------- More everyday apps ---------- */

add(42, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  A('booklog', 'fun', 'Book Log', 'notebook', '#6550e8', '14 books this year.',
    'Every book you finish, with the date and a star rating. See how many you’ve read this year and which ones you loved.',
    'books book log reading read list rating reviews library year goodreads',
    records({ key: 'booklog', title: 'Book Log', fields: [['n', 'Title'], ['a', 'Author'], ['d', 'Finished', 'date'], ['r', 'Stars, 1–5', 'stars']], sort: { k: 'd', desc: true }, count: '# books logged', empty: 'Add the last book you finished.',
      seed: [{ n: 'Lessons in Chemistry', a: 'Bonnie Garmus', d: D(-9), r: 5 }, { n: 'Atomic Habits', a: 'James Clear', d: D(-30), r: 4 }, { n: 'The Midnight Library', a: 'Matt Haig', d: D(-52), r: 4 }, { n: 'Project Hail Mary', a: 'Andy Weir', d: D(-80), r: 5 }] }));

  return list;
});

/* ---------- More everyday apps ---------- */

add(42, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  A('golf', 'fun', 'Golf Scorecard', 'flag', '#178a4e', '+6 through 9 holes.',
    'Keep score for your round, hole by hole. Tap plus or minus for each hole and see your total and how you stand against par.',
    'golf scorecard score card round holes par strokes course',
    {
      css: `${big}.h{display:grid;grid-template-columns:48px 1fr 44px 44px 44px;align-items:center;gap:6px;padding:6px 10px;border-top:1px solid var(--rule)}.h b{font:600 20px var(--serif);text-align:center}.h small{color:var(--mute)}.h button{min-height:40px;padding:0}.card.sc{padding:6px 0;margin-top:14px}.u{color:#178a4e}.o{color:#b8441f}`,
      body: `<h1>Golf Scorecard</h1><div class="card big"><span class="mute" id="thru"></span><b id="tot"></b><span class="mute" id="par"></span></div><div class="card sc" id="list"></div><button id="new" style="width:100%;margin-top:14px">New round</button>`,
      js: `const PAR = [4, 4, 3, 5, 4, 4, 3, 4, 5, 4, 3, 4, 5, 4, 4, 3, 4, 5];
let s = load('golf', [5, 4, 4, 6, 5, 4, 3, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
function render() {
  const played = s.map((x, i) => [x, i]).filter(([x]) => x > 0), tot = played.reduce((a, [x]) => a + x, 0), par = played.reduce((a, [, i]) => a + PAR[i], 0), d = tot - par;
  $('thru').textContent = played.length ? 'Through ' + played.length + ' holes' : 'Ready to tee off'; $('tot').textContent = played.length ? (d > 0 ? '+' + d : d === 0 ? 'Even' : d) : '–'; $('par').textContent = tot + ' strokes';
  $('list').innerHTML = s.map((x, i) => { const r = x ? x - PAR[i] : null; return '<div class="h"><small>Hole ' + (i + 1) + '</small><small>Par ' + PAR[i] + '</small><button data-m="' + i + '">–</button><b class="' + (r < 0 ? 'u' : r > 0 ? 'o' : '') + '">' + (x || '·') + '</b><button data-p="' + i + '">+</button></div>'; }).join('');
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.p) s[d.p] = s[d.p] ? s[d.p] + 1 : PAR[d.p]; if (d.m) s[d.m] = Math.max(0, s[d.m] - 1); keep('golf', s); render(); };
$('new').onclick = () => { if (confirm('Start a new round?')) { s = s.map(() => 0); keep('golf', s); render(); } };
render();`,
    });

  A('coin', 'fun', 'Coin Flip', 'coins', '#ca8a04', 'Heads or tails?',
    'Flip a coin when you need to decide. It keeps count of heads and tails, if anyone asks for best of three.',
    'coin flip toss heads tails decide random decision 50 50',
    {
      css: `.coin{width:170px;height:170px;border-radius:50%;margin:30px auto 20px;display:grid;place-items:center;background:var(--accent);color:#fff;font:600 30px var(--serif);box-shadow:inset 0 0 0 8px rgba(255,255,255,.25),0 6px 14px -6px rgba(60,40,20,.5);transition:transform .6s}.coin.spin{transform:rotateY(1080deg)}.ct{text-align:center}`,
      body: `<h1>Coin Flip</h1><div class="coin" id="c">?</div><button class="primary" id="go" style="width:100%">Flip</button><p class="ct mute" id="ct"></p><button id="reset" style="width:100%">Reset count</button>`,
      js: `let s = load('coin', { h: 0, t: 0 });
function show() { $('ct').textContent = 'Heads ' + s.h + ' · Tails ' + s.t; }
$('go').onclick = () => { const h = crypto.getRandomValues(new Uint8Array(1))[0] < 128; $('c').classList.remove('spin'); void $('c').offsetWidth; $('c').classList.add('spin'); $('c').textContent = '…'; setTimeout(() => { $('c').textContent = h ? 'Heads' : 'Tails'; h ? s.h++ : s.t++; keep('coin', s); show(); }, 600); };
$('reset').onclick = () => { s = { h: 0, t: 0 }; keep('coin', s); show(); };
show();`,
    });

  A('dice', 'fun', 'Dice Roller', 'dice-5', '#d93f4c', 'Lost the dice? Roll here.',
    'Roll one to six dice for board games, with the total. Switch to 4, 8, 10, 12 or 20-sided dice for other games.',
    'dice roll roller board games d6 d20 random die game night',
    {
      css: `${seg}.dice{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:26px 0 12px}.dice span{width:72px;height:72px;border-radius:12px;background:var(--card);display:grid;place-items:center;font:600 32px var(--serif);box-shadow:0 0 0 .5px rgba(35,32,27,.16),0 3px 6px -3px rgba(60,40,20,.3)}.tot{text-align:center;font:600 22px var(--serif);margin-bottom:12px}`,
      body: `<h1>Dice Roller</h1><div class="mute">How many dice?</div><div class="seg" id="n"></div><div class="mute" style="margin-top:12px">Sides</div><div class="seg" id="sd"></div><div class="dice" id="d"></div><div class="tot" id="t"></div><button class="primary" id="go" style="width:100%">Roll</button>`,
      js: `let s = load('dice', { n: 2, sides: 6, last: [3, 5] });
const roll = (m) => 1 + Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) * m);
function render() {
  $('n').innerHTML = [1, 2, 3, 4, 5, 6].map((x) => '<button data-n="' + x + '" class="' + (x === s.n ? 'on' : '') + '">' + x + '</button>').join('');
  $('sd').innerHTML = [4, 6, 8, 10, 12, 20].map((x) => '<button data-s="' + x + '" class="' + (x === s.sides ? 'on' : '') + '">d' + x + '</button>').join('');
  $('d').innerHTML = s.last.map((x) => '<span>' + x + '</span>').join(''); $('t').textContent = s.last.length > 1 ? 'Total ' + s.last.reduce((a, b) => a + b, 0) : '';
}
$('n').onclick = (e) => { const n = +e.target.dataset.n; if (n) { s.n = n; s.last = Array.from({ length: n }, () => roll(s.sides)); keep('dice', s); render(); } };
$('sd').onclick = (e) => { const v = +e.target.dataset.s; if (v) { s.sides = v; s.last = Array.from({ length: s.n }, () => roll(v)); keep('dice', s); render(); } };
$('go').onclick = () => { s.last = Array.from({ length: s.n }, () => roll(s.sides)); keep('dice', s); render(); };
render();`,
    });

  A('teams', 'fun', 'Team Picker', 'users', '#2f6fe4', 'Split the group into fair, random teams.',
    'Type everyone’s name and pick how many teams. It shuffles them into teams of even size, and you can shuffle again until everyone’s happy.',
    'team picker teams random split groups shuffle names game sports class',
    {
      css: `${seg}textarea{font:inherit;width:100%;min-height:120px;padding:12px 14px;border:0;border-radius:4px;background:var(--card);color:var(--fg);outline:none;box-shadow:inset 0 -1px 0 var(--rule);margin-top:12px}.tm{padding:14px 16px;margin-top:10px}.tm h2{font:600 19px var(--serif);margin:0 0 4px;color:var(--accent)}`,
      body: `<h1>Team Picker</h1><div class="mute">One name per line.</div><textarea id="names"></textarea><div class="mute" style="margin-top:10px">Teams</div><div class="seg" id="n"></div><button class="primary" id="go" style="width:100%;margin-top:12px">Make teams</button><div id="out"></div>`,
      js: `let s = load('teams', { names: 'Maya\\nTheo\\nPriya\\nJon\\nRosa\\nDev\\nKim\\nSam', n: 2, out: [] });
function render() {
  if (document.activeElement !== $('names')) $('names').value = s.names;
  $('n').innerHTML = [2, 3, 4, 5].map((x) => '<button data-n="' + x + '" class="' + (x === s.n ? 'on' : '') + '">' + x + '</button>').join('');
  $('out').innerHTML = s.out.map((t, i) => '<div class="card tm"><h2>Team ' + (i + 1) + '</h2>' + t.map(esc).join(', ') + '</div>').join('');
}
$('names').oninput = () => { s.names = $('names').value; keep('teams', s); };
$('n').onclick = (e) => { const n = +e.target.dataset.n; if (n) { s.n = n; keep('teams', s); render(); } };
$('go').onclick = () => { const ns = s.names.split('\\n').map((x) => x.trim()).filter(Boolean); for (let i = ns.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ns[i], ns[j]] = [ns[j], ns[i]]; } s.out = Array.from({ length: s.n }, () => []); ns.forEach((x, i) => s.out[i % s.n].push(x)); keep('teams', s); render(); };
render();`,
    });

  return list;
});

/* ---------- More everyday apps ---------- */

add(43, (doc) => {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Fun and games ---------------- */

  A('boardgames', 'fun', 'Board Game Shelf', 'dice-5', '#6550e8', 'What to play with four people.',
    'The board games you own, how many can play and how long each takes, so picking one for game night is easy.',
    'board games collection game night players shelf tabletop card games family',
    records({ key: 'boardgames', title: 'Board Game Shelf', fields: [['n', 'Game'], ['p', 'Players, e.g. 2-4'], ['m', 'Minutes', 'number', ' min'], ['r', 'Rating', 'stars']], sort: { k: 'n' }, count: '# games', empty: 'Add a game you own.',
      seed: [{ n: 'Catan', p: '3-4', m: 90, r: 5 }, { n: 'Ticket to Ride', p: '2-5', m: 60, r: 4 }, { n: 'Uno', p: '2-10', m: 20, r: 3 }, { n: 'Codenames', p: '4-8', m: 15, r: 5 }] }));

  A('charades', 'fun', 'Charades', 'smile', '#ea7a24', 'Act it out, no talking.',
    'A word for charades, from movies, animals, jobs and everyday things. Add your own to the list.',
    'charades party game act out words guessing family game night random',
    picker({ key: 'charades', title: 'Charades', sub: 'Hide the screen, then act it out.', button: 'Next word', kicker: 'Tap for a word', result: 'Act out', items: ['Brushing teeth', 'Elephant', 'Firefighter', 'Riding a bike', 'Penguin', 'Making pancakes', 'Superhero', 'Fishing', 'Chef', 'Kangaroo', 'Playing guitar', 'Surfing', 'Doctor', 'Building a snowman', 'Monkey'] }));

  A('dinnerq', 'fun', 'Table Talk', 'message-circle', '#c2417a', 'Better than “how was your day?”',
    'Conversation starters for dinner, road trips and get-togethers. Tap for a question.',
    'conversation starters questions dinner table talk family kids road trip ice breaker',
    picker({ key: 'dinnerq', title: 'Table Talk', sub: 'A question for everyone to answer.', button: 'Ask me something', kicker: 'Tap for a question', result: 'Everyone answers', items: ['What made you laugh today?', 'If you could have any superpower, what would it be?', 'What’s the best thing you ate this week?', 'Where would you go if you could go anywhere?', 'What’s something you’re looking forward to?', 'If you were an animal, which one?', 'What’s one thing you learned today?', 'Who was kind to you this week?', 'What would you do with a free day?', 'What’s your favourite memory from this year?'] }));

  A('plategame', 'fun', 'License Plate Game', 'car', '#2f6fe4', '31 states spotted so far.',
    'The road trip game: tap each US state as you spot its license plate. Keeps going across trips until you reset.',
    'license plate game road trip states spotting car game kids travel',
    {
      css: `.st{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px;margin-top:14px}.st button{min-height:42px;font-size:15px;text-align:left;padding:8px 10px}.st button.on{background:var(--accent);color:#fff}`,
      body: `<h1>License Plate Game</h1><div class="mute" id="k"></div><input id="q" placeholder="Find a state" style="margin-top:12px"><div class="st" id="list"></div><button id="reset" style="width:100%;margin-top:14px">Start a new game</button>`,
      js: `const S = 'Alabama,Alaska,Arizona,Arkansas,California,Colorado,Connecticut,Delaware,Florida,Georgia,Hawaii,Idaho,Illinois,Indiana,Iowa,Kansas,Kentucky,Louisiana,Maine,Maryland,Massachusetts,Michigan,Minnesota,Mississippi,Missouri,Montana,Nebraska,Nevada,New Hampshire,New Jersey,New Mexico,New York,North Carolina,North Dakota,Ohio,Oklahoma,Oregon,Pennsylvania,Rhode Island,South Carolina,South Dakota,Tennessee,Texas,Utah,Vermont,Virginia,Washington,West Virginia,Wisconsin,Wyoming,Washington DC'.split(',');
let s = load('plategame', ['Ohio', 'Texas', 'Florida']);
function render() { const q = $('q').value.trim().toLowerCase(); $('k').textContent = s.length + ' of ' + S.length + ' spotted';
  $('list').innerHTML = S.filter((x) => !q || x.toLowerCase().includes(q)).map((x) => '<button data-s="' + x + '" class="' + (s.includes(x) ? 'on' : '') + '">' + x + '</button>').join(''); }
$('list').onclick = (e) => { const x = e.target.dataset.s; if (!x) return; s = s.includes(x) ? s.filter((y) => y !== x) : s.concat(x); keep('plategame', s); render(); };
$('q').oninput = render;
$('reset').onclick = () => { if (confirm('Clear every state?')) { s = []; keep('plategame', s); render(); } };
render();`,
    });

  A('deck', 'fun', 'Deck of Cards', 'layout-grid', '#d93f4c', 'Draw a card, no deck needed.',
    'A shuffled deck of 52 cards. Draw one at a time, see how many are left, and reshuffle when you’re done.',
    'deck of cards draw card shuffle playing cards random game',
    {
      css: `.pc{width:170px;height:240px;margin:18px auto 0;display:flex;flex-direction:column;justify-content:space-between;padding:14px 16px;font:600 30px var(--serif)}.pc .m{font-size:72px;text-align:center}.pc .b{transform:rotate(180deg)}.red{color:#c0262d}.two{display:flex;gap:10px;margin-top:16px}.two button{flex:1}`,
      body: `<h1>Deck of Cards</h1><div class="mute" id="k"></div><div class="card pc" id="card"></div><div class="two"><button id="shuf">Shuffle</button><button class="primary" id="draw">Draw</button></div><div class="mute" id="hist" style="margin-top:14px;font-size:15px"></div>`,
      js: `const R = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], U = ['♠', '♥', '♦', '♣'];
const fresh = () => { const d = U.flatMap((u) => R.map((r) => r + u)); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
let s = load('deck', { left: fresh(), drawn: [] });
function render() { const c = s.drawn[s.drawn.length - 1]; const red = c && /[♥♦]/.test(c);
  $('card').className = 'card pc' + (red ? ' red' : ''); $('card').innerHTML = c ? '<span>' + c + '</span><span class="m">' + c.slice(-1) + '</span><span class="b">' + c + '</span>' : '<span class="m" style="margin:auto;color:var(--mute)">?</span>';
  $('k').textContent = s.left.length + ' cards left'; $('hist').textContent = s.drawn.length > 1 ? 'Drawn: ' + s.drawn.slice(0, -1).slice(-12).join('  ') : ''; }
$('draw').onclick = () => { if (!s.left.length) { $('k').textContent = 'The deck is empty. Shuffle to start again.'; return; } s.drawn.push(s.left.pop()); keep('deck', s); render(); };
$('shuf').onclick = () => { s = { left: fresh(), drawn: [] }; keep('deck', s); render(); };
render();`,
    });

  A('bingo', 'fun', 'Bingo Caller', 'hash', '#ca8a04', 'B-7! Calls the numbers for you.',
    'Calls bingo numbers 1 to 75 at random, says them out loud if you like, and shows a board of everything called so far.',
    'bingo caller numbers game night party call 75 ball random',
    {
      css: `${big}.big b{font-size:64px}.bd{display:grid;grid-template-columns:repeat(15,1fr);gap:3px;margin-top:14px}.bd span{font-size:11px;text-align:center;padding:5px 0;border-radius:3px;background:rgba(35,32,27,.05);color:var(--mute)}.bd span.on{background:var(--accent);color:#fff;font-weight:700}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}label.v{display:flex;gap:8px;align-items:center;margin-top:12px}`,
      body: `<h1>Bingo Caller</h1><div class="card big"><span class="mute" id="k">Ready</span><b id="out">–</b></div><div class="two"><button id="new">New game</button><button class="primary" id="call">Call a number</button></div><label class="v"><input type="checkbox" id="voice"> Say numbers out loud</label><div class="bd" id="bd"></div>`,
      js: `let s = load('bingo', { called: [], voice: false });
const L = (n) => 'BINGO'[Math.floor((n - 1) / 15)];
function render() { const n = s.called[s.called.length - 1]; $('out').textContent = n ? L(n) + '-' + n : '–'; $('k').textContent = s.called.length + ' of 75 called'; $('voice').checked = s.voice;
  $('bd').innerHTML = Array.from({ length: 75 }, (_, i) => i + 1).map((x) => '<span class="' + (s.called.includes(x) ? 'on' : '') + '">' + x + '</span>').join(''); }
$('call').onclick = () => { const left = Array.from({ length: 75 }, (_, i) => i + 1).filter((x) => !s.called.includes(x)); if (!left.length) return; const n = left[Math.floor(Math.random() * left.length)]; s.called.push(n); keep('bingo', s); render();
  if (s.voice) try { speechSynthesis.speak(new SpeechSynthesisUtterance(L(n) + ' ' + n)); } catch {} };
$('new').onclick = () => { if (!s.called.length || confirm('Start a new game?')) { s.called = []; keep('bingo', s); render(); } };
$('voice').onchange = (e) => { s.voice = e.target.checked; keep('bingo', s); };
render();`,
    });

  A('tvshows', 'fun', 'TV Show Tracker', 'tv', '#4338ca', 'Up to season 2, episode 6.',
    'Where you are in each show you’re watching. Tap +1 after an episode, and start the next season when you finish one.',
    'tv show tracker episode season watching series streaming binge progress',
    {
      css: `.ep{font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}.btns{display:flex;gap:6px}.btns button{min-width:44px}`,
      body: `<h1>TV Show Tracker</h1><div class="mute">Where you’re up to.</div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Show"><button class="primary">Add</button></form>`,
      js: `let s = load('tvshows', [{ n: 'The Bear', se: 2, ep: 6, at: Date.now() - 864e5 }, { n: 'Severance', se: 1, ep: 3, at: Date.now() - 5 * 864e5 }]);
function render() { s.sort((a, b) => b.at - a.at);
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small><span class="ep">S' + x.se + ' E' + x.ep + '</span> · ' + short(x.at) + '</small></div><div class="btns"><button data-s="' + i + '">Next season</button><button class="primary" data-e="' + i + '">+1</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">Add a show you’re watching.</p>'; }
$('list').onclick = (e) => { const d = e.target.dataset; if (d.e) { s[d.e].ep++; s[d.e].at = Date.now(); } if (d.s) { s[d.s].se++; s[d.s].ep = 0; s[d.s].at = Date.now(); } if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('tvshows', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, se: 1, ep: 0, at: Date.now() }); $('n').value = ''; keep('tvshows', s); render(); };
render();`,
    });

  A('readlater', 'fun', 'To Read', 'bookmark', '#3f7d3a', 'Books people told you to read.',
    'Books, articles and podcasts people recommended, and who told you about them. Tick them off when you’re done.',
    'to read list books recommendations reading list podcasts articles want to read',
    records({ key: 'readlater', title: 'To Read', fields: [['n', 'Title'], ['a', 'By'], ['w', 'Who recommended it']], toggle: { k: 'done', on: 'Read', note: 'Read' }, count: '# on the list, % read', empty: 'Add something to read.',
      seed: [{ n: 'Project Hail Mary', a: 'Andy Weir', w: 'Sam' }, { n: 'Atomic Habits', a: 'James Clear', w: 'Mum' }, { n: 'The Midnight Library', a: 'Matt Haig', w: 'Book club' }] }));

  A('matchscore', 'fun', 'Match Scoreboard', 'trophy', '#d93f4c', 'Big score for two sides.',
    'A big two-sided scoreboard for ping-pong, pickleball, volleyball or any game. Tap a side to add a point, and keep a tally of games won.',
    'scoreboard score two teams ping pong pickleball volleyball table tennis points match',
    {
      css: `.sb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.sb button{min-height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:600 96px/1 var(--serif);font-variant-numeric:tabular-nums}.sb button small{font:600 15px -apple-system,system-ui,sans-serif;margin-top:8px}.sb button.b{background:var(--accent);color:#fff}.sb input{text-align:center}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}`,
      body: `<h1>Match Scoreboard</h1><div class="sb"><input id="na" aria-label="Left side name"><input id="nb" aria-label="Right side name"><button id="a"></button><button class="b" id="b"></button></div><div class="two"><button id="undo">Undo</button><button id="win">End game</button><button id="reset">Reset all</button></div>`,
      js: `let s = load('matchscore', { n: ['Home', 'Away'], p: [0, 0], g: [0, 0], log: [] });
function render() { ['a', 'b'].forEach((k, i) => { $(k).innerHTML = s.p[i] + '<small>Games ' + s.g[i] + '</small>'; $('n' + k).value = s.n[i]; }); }
const pt = (i) => { s.p[i]++; s.log.push(i); keep('matchscore', s); render(); };
$('a').onclick = () => pt(0); $('b').onclick = () => pt(1);
$('undo').onclick = () => { const i = s.log.pop(); if (i != null && s.p[i] > 0) s.p[i]--; keep('matchscore', s); render(); };
$('win').onclick = () => { if (s.p[0] === s.p[1]) return; s.g[s.p[0] > s.p[1] ? 0 : 1]++; s.p = [0, 0]; s.log = []; keep('matchscore', s); render(); };
$('reset').onclick = () => { if (confirm('Reset scores and games?')) { s.p = [0, 0]; s.g = [0, 0]; s.log = []; keep('matchscore', s); render(); } };
$('na').onchange = (e) => { s.n[0] = e.target.value; keep('matchscore', s); }; $('nb').onchange = (e) => { s.n[1] = e.target.value; keep('matchscore', s); };
render();`,
    });

  A('sandtimer', 'fun', 'Game Timer', 'hourglass', '#ca8a04', 'One minute per turn.',
    'A sand-timer for board games and word games: pick 30 seconds to 3 minutes and tap to start. It beeps when time’s up.',
    'game timer sand timer turn timer board games pictionary word games one minute hourglass',
    {
      css: `${big}${seg}.big b{font-size:80px;font-variant-numeric:tabular-nums}.bar{height:12px;border-radius:6px;background:rgba(35,32,27,.08);overflow:hidden;margin-top:12px}.bar i{display:block;height:100%;background:var(--accent)}`,
      body: `<h1>Game Timer</h1><div class="seg" id="seg"></div><div class="card big"><b id="t"></b><div class="bar"><i id="bar"></i></div></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>`,
      js: timing + `const O = [30, 60, 90, 120, 180];
let s = load('sandtimer', 60), left = s, timer = null;
function show() { $('t').textContent = left === 0 ? 'Time!' : mmss(left); $('bar').style.width = (left / s) * 100 + '%'; $('seg').innerHTML = O.map((o) => '<button data-o="' + o + '" class="' + (o === s ? 'on' : '') + '">' + (o < 60 ? o + 's' : o / 60 + 'm') + '</button>').join(''); }
$('seg').onclick = (e) => { const o = +e.target.dataset.o; if (!o || timer) return; s = left = o; keep('sandtimer', s); show(); };
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; left = s; $('go').textContent = 'Start'; return show(); } left = s; $('go').textContent = 'Stop';
  timer = setInterval(() => { left--; if (left <= 0) { left = 0; clearInterval(timer); timer = null; beep(); setTimeout(beep, 600); $('go').textContent = 'Again'; } show(); }, 1000); show(); };
show();`,
    });

  A('chessclock', 'fun', 'Chess Clock', 'clock', '#23201b', 'Tap your side when you’ve moved.',
    'A two-player game clock for chess, Scrabble or any turn-based game. Each player has their own time; tap your side to pass the turn.',
    'chess clock game clock two player timer scrabble turns blitz',
    {
      css: `${seg}.cc{display:grid;gap:10px;margin-top:14px}.cc button{min-height:180px;font:600 64px/1 var(--serif);font-variant-numeric:tabular-nums}.cc button.on{background:var(--accent);color:#fff}.cc button.out{background:#b8441f;color:#fff}#top{transform:rotate(180deg)}`,
      body: `<h1>Chess Clock</h1><div class="seg" id="seg"></div><div class="cc"><button id="top"></button><button id="bot"></button></div><button id="reset" style="width:100%;margin-top:10px">Reset</button>`,
      js: `const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const O = [1, 3, 5, 10, 15];
let mins = load('chessclock', 5), t = [mins * 60, mins * 60], turn = -1, timer = null;
function show() { ['top', 'bot'].forEach((k, i) => { $(k).textContent = mmss(Math.max(0, t[i])); $(k).className = t[i] <= 0 ? 'out' : turn === i ? 'on' : ''; });
  $('seg').innerHTML = O.map((o) => '<button data-o="' + o + '" class="' + (o === mins ? 'on' : '') + '">' + o + ' min</button>').join(''); }
function run() { clearInterval(timer); timer = setInterval(() => { t[turn] -= 0.1; if (t[turn] <= 0) { t[turn] = 0; clearInterval(timer); timer = null; } show(); }, 100); }
const tap = (i) => { if (t[0] <= 0 || t[1] <= 0) return; if (turn === -1 || turn === i) { turn = 1 - i; run(); show(); } };
$('top').onclick = () => tap(0); $('bot').onclick = () => tap(1);
$('reset').onclick = () => { clearInterval(timer); timer = null; turn = -1; t = [mins * 60, mins * 60]; show(); };
$('seg').onclick = (e) => { const o = +e.target.dataset.o; if (!o || timer) return; mins = o; keep('chessclock', mins); t = [o * 60, o * 60]; turn = -1; show(); };
show();`,
    });

  return list;
});

/* ---------- Everyday apps, more of them ---------- */

add(44, (doc) => {
  const { list, A } = shelfOf(doc);

  // Question and hidden answer cards: tap to show the answer, then the next one.
  const reveal = (key, title, sub, items) => ({
    css: `.qa{min-height:170px;display:flex;flex-direction:column;justify-content:center;text-align:center;padding:24px 18px;margin-top:16px}.qa b{font:600 24px/1.3 var(--serif)}.qa p{margin:14px 0 0;font-size:19px;color:var(--accent);font-weight:600}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}`,
    body: `<h1>${title}</h1><div class="mute" id="k">${sub}</div><div class="card qa"><b id="q"></b><p id="a" hidden></p></div><div class="two"><button id="show">Show answer</button><button class="primary" id="next">Next</button></div>`,
    js: `const Q = ${JSON.stringify(items).replace(/</g, '\\u003c')};
let s = load('${key}', { i: 0, order: [] });
if (s.order.length !== Q.length) { s.order = Q.map((_, i) => i).sort(() => Math.random() - 0.5); s.i = 0; }
function show() { const [q, a] = Q[s.order[s.i % Q.length]]; $('q').textContent = q; $('a').textContent = a; $('a').hidden = true; $('k').textContent = (s.i % Q.length + 1) + ' of ' + Q.length; }
$('show').onclick = () => ($('a').hidden = false);
$('next').onclick = () => { s.i = (s.i + 1) % Q.length; keep('${key}', s); show(); };
show();`,
  });

  A('wouldyourather', 'fun', 'Would You Rather', 'scale', '#6550e8', 'Fly, or be invisible?',
    'Silly and thoughtful “would you rather” questions for car rides, dinners and parties.',
    'would you rather questions game kids family party car ride fun',
    picker({ key: 'wouldyourather', title: 'Would You Rather', sub: 'Everyone picks, then says why.', button: 'Next question', kicker: 'Tap for a question', result: 'Would you rather', items: ['Be able to fly or be invisible?', 'Live by the beach or in the mountains?', 'Never eat pizza again or never eat ice cream again?', 'Talk to animals or speak every language?', 'Always be 10 minutes late or 20 minutes early?', 'Have a pet dragon or a pet unicorn?', 'Be the funniest or the smartest person in the room?', 'Explore space or the deep ocean?', 'Only whisper or only shout?', 'Have summer all year or winter all year?'] }));

  A('jokes', 'fun', 'Joke Box', 'smile', '#ca8a04', 'Why did the scarecrow win an award?',
    'Clean, groan-worthy jokes for kids and grown-ups. Tap to see the punchline.',
    'jokes kids clean funny puns dad jokes punchline laugh',
    reveal('jokes', 'Joke Box', 'Tap Show answer for the punchline.', [['Why did the scarecrow win an award?', 'Because he was outstanding in his field.'], ['What do you call a fake noodle?', 'An impasta.'], ['Why don’t eggs tell jokes?', 'They’d crack each other up.'], ['What do you call a sleeping bull?', 'A bulldozer.'], ['Why can’t a bicycle stand up by itself?', 'It’s two tired.'], ['What has ears but can’t hear?', 'A cornfield.'], ['Why did the math book look sad?', 'It had too many problems.'], ['What do you call cheese that isn’t yours?', 'Nacho cheese.'], ['How do you make a tissue dance?', 'Put a little boogie in it.'], ['Why did the cookie go to the doctor?', 'It felt crummy.']]));

  A('trivia', 'fun', 'Trivia Night', 'lightbulb', '#2f6fe4', 'How many hearts does an octopus have?',
    'General knowledge questions for a quick quiz with family or friends. Tap to reveal each answer.',
    'trivia quiz questions general knowledge game night pub quiz answers',
    reveal('trivia', 'Trivia Night', 'Answers hidden until you tap.', [['How many hearts does an octopus have?', 'Three'], ['What’s the largest ocean on Earth?', 'The Pacific'], ['Which planet is known as the Red Planet?', 'Mars'], ['How many bones are in the adult human body?', '206'], ['What’s the hardest natural substance?', 'Diamond'], ['In which country are the pyramids of Giza?', 'Egypt'], ['What’s the smallest prime number?', '2'], ['Which animal is the tallest in the world?', 'The giraffe'], ['How many continents are there?', 'Seven'], ['What gas do plants take in from the air?', 'Carbon dioxide'], ['Who painted the Mona Lisa?', 'Leonardo da Vinci'], ['What’s the capital of Canada?', 'Ottawa']]));

  A('riddles', 'fun', 'Riddles', 'brain', '#4338ca', 'What has keys but can’t open locks?',
    'Brain teasers and riddles. Have a think, then tap for the answer.',
    'riddles brain teasers puzzles kids think answer lateral thinking',
    reveal('riddles', 'Riddles', 'Think first, then tap.', [['What has keys but can’t open locks?', 'A piano'], ['What gets wetter the more it dries?', 'A towel'], ['What has hands but can’t clap?', 'A clock'], ['What can you catch but not throw?', 'A cold'], ['What has a neck but no head?', 'A bottle'], ['The more you take, the more you leave behind. What are they?', 'Footsteps'], ['What goes up but never comes down?', 'Your age'], ['What has many teeth but can’t bite?', 'A comb'], ['What has one eye but can’t see?', 'A needle'], ['What belongs to you, but others use it more than you?', 'Your name']]));

  A('roadgames', 'fun', 'Road Trip Games', 'car', '#ea7a24', 'I spy, 20 questions, the alphabet game.',
    'Car games that need nothing but voices. Tap for a game and how to play it.',
    'road trip games car games kids travel i spy alphabet game no screens',
    picker({ key: 'roadgames', title: 'Road Trip Games', sub: 'No screens needed.', button: 'Pick a game', items: ['I spy: “I spy with my little eye, something that is…”', 'Alphabet game: find A to Z on signs, in order', '20 questions: guess the thing in 20 yes/no questions', 'Would you rather', 'Story chain: everyone adds one sentence', 'Car colours: pick a colour, count those cars', 'Name game: say a name starting with the last letter of the one before', 'Counting cows: whoever sees them first'] }));

  A('drawingprompts', 'fun', 'Drawing Prompts', 'palette', '#c2417a', 'Draw a cat in a spacesuit.',
    'Something to draw when you can’t think what. Also good for drawing games.',
    'drawing prompts ideas what to draw sketch art kids pictionary doodle',
    picker({ key: 'drawingprompts', title: 'Drawing Prompts', sub: 'Tap for something to draw.', button: 'What should I draw?', result: 'Draw', items: ['A cat in a spacesuit', 'Your dream house', 'A dragon eating breakfast', 'A robot gardener', 'The view from your window', 'A monster under the bed who’s scared of kids', 'A treehouse city', 'Your favourite food with a face', 'A fish riding a bike', 'Yourself as a superhero'] }));

  A('storystarters', 'fun', 'Story Starters', 'book-open', '#7c5a3a', '“The door had never been there before…”',
    'Opening lines to start a story for school, bedtime or just for fun.',
    'story starters writing prompts creative writing kids opening lines ideas',
    picker({ key: 'storystarters', title: 'Story Starters', sub: 'Tap for an opening line.', button: 'Give me a start', result: 'Begin with', items: ['The door had never been there before.', 'Nobody believed me when I said the dog could talk.', 'It was the last day of summer when the letter arrived.', 'The map was drawn on the back of a cereal box.', 'Every night at midnight, the toys…', 'I woke up and everyone in town was gone.', 'The new kid at school had a secret.', 'The storm blew something strange into our garden.'] }));

  A('tonguetwisters', 'fun', 'Tongue Twisters', 'message-circle', '#0e7490', 'Red lorry, yellow lorry.',
    'Tongue twisters to say three times fast.',
    'tongue twisters say fast kids speech game funny phrases',
    picker({ key: 'tonguetwisters', title: 'Tongue Twisters', sub: 'Say it three times fast.', button: 'Next twister', result: 'Say it fast', items: ['Red lorry, yellow lorry.', 'She sells seashells by the seashore.', 'Peter Piper picked a peck of pickled peppers.', 'Unique New York.', 'Six slippery snails slid slowly seaward.', 'Toy boat.', 'Fresh fried fish.', 'A proper copper coffee pot.'] }));

  A('scavenger', 'fun', 'Scavenger Hunt', 'compass', '#3f7d3a', 'Find a pine cone and a red leaf.',
    'A ready-made outdoor scavenger hunt for kids. Check off each thing as you find it, and add your own.',
    'scavenger hunt kids outdoor nature walk find list game park backyard',
    checklist({ key: 'scavenger', title: 'Scavenger Hunt', sub: 'How many can you find?', sections: [
      ['Nature', ['Pine cone', 'Red leaf', 'Smooth stone', 'Feather', 'Something fuzzy', 'Y-shaped stick', 'Flower']],
      ['Spot it', ['A bird', 'A bug with six legs', 'A cloud shaped like an animal', 'Something yellow', 'A dog on a walk']]] }));

  A('hangman', 'fun', 'Hangman', 'pencil', '#23201b', 'Guess the word, letter by letter.',
    'Classic word-guessing game. Six wrong guesses and you’re out. Words are everyday and kid-friendly.',
    'hangman word game guess letters spelling kids puzzle classic',
    {
      css: `.w{font:600 34px/1.2 var(--mono, monospace);letter-spacing:.3em;text-align:center;margin-top:18px;word-break:break-all}.kb{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:16px}.kb button{min-height:42px;padding:0}.kb button:disabled{opacity:.3}.lv{text-align:center;margin-top:10px}.lv i{display:inline-block;width:14px;height:14px;border-radius:50%;margin:0 3px;background:var(--accent)}.lv i.gone{background:rgba(35,32,27,.12)}`,
      body: `<h1>Hangman</h1><div class="mute" id="k"></div><div class="card" style="padding:18px"><div class="w" id="w"></div><div class="lv" id="lv"></div></div><div class="kb" id="kb"></div><button class="primary" id="new" style="width:100%;margin-top:12px">New word</button>`,
      js: `const WORDS = 'BANANA GARDEN PENCIL ROCKET KITCHEN PLANET WINDOW PUZZLE BICYCLE DRAGON MONKEY PIRATE CASTLE BUTTER JUNGLE PICNIC TURTLE SUMMER RAINBOW VOLCANO'.split(' ');
let s = load('hangman', { w: '', g: [], wins: 0 });
const newWord = () => { s.w = WORDS[Math.floor(Math.random() * WORDS.length)]; s.g = []; keep('hangman', s); render(); };
function render() { const miss = s.g.filter((c) => !s.w.includes(c)).length, won = [...s.w].every((c) => s.g.includes(c)), lost = miss >= 6;
  $('w').textContent = [...s.w].map((c) => (s.g.includes(c) || lost ? c : '_')).join('');
  $('lv').innerHTML = Array.from({ length: 6 }, (_, i) => '<i class="' + (i < miss ? 'gone' : '') + '"></i>').join('');
  $('k').textContent = won ? 'You got it!' : lost ? 'Out of guesses. The word was ' + s.w + '.' : (6 - miss) + ' wrong guesses left · ' + s.wins + ' wins';
  $('kb').innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((c) => '<button data-c="' + c + '"' + (s.g.includes(c) || won || lost ? ' disabled' : '') + '>' + c + '</button>').join(''); }
$('kb').onclick = (e) => { const c = e.target.dataset.c; if (!c || s.g.includes(c)) return; s.g.push(c); if ([...s.w].every((x) => s.g.includes(x))) s.wins++; keep('hangman', s); render(); };
$('new').onclick = newWord;
if (!s.w) newWord(); else render();`,
    });

  A('tictactoe', 'fun', 'Tic-Tac-Toe', 'hash', '#d93f4c', 'X goes first.',
    'Tic-tac-toe for two on one phone, or play against the phone. Keeps score.',
    'tic tac toe noughts and crosses game two player x o kids classic',
    {
      css: `${seg}.bd{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:min(320px,90vw);margin:16px auto 0}.bd button{aspect-ratio:1;font:600 52px/1 var(--serif);padding:0}.bd button.w{background:var(--accent);color:#fff}.sc{text-align:center;margin-top:12px}`,
      body: `<h1>Tic-Tac-Toe</h1><div class="seg" id="mode"><button data-m="2">Two players</button><button data-m="1">Against the phone</button></div><div class="mute sc" id="k"></div><div class="bd" id="bd"></div><button class="primary" id="new" style="width:100%;margin-top:14px">New game</button>`,
      js: `const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
let s = load('tictactoe', { m: '2', sc: { X: 0, O: 0, draw: 0 } }), b = Array(9).fill(''), turn = 'X', over = false;
const win = (bd) => L.find(([a, c, d]) => bd[a] && bd[a] === bd[c] && bd[a] === bd[d]);
function ai() { const empty = b.map((x, i) => (x ? -1 : i)).filter((i) => i >= 0);
  for (const p of ['O', 'X']) for (const i of empty) { const t = b.slice(); t[i] = p; if (win(t)) return i; }
  if (!b[4]) return 4; return empty[Math.floor(Math.random() * empty.length)]; }
function play(i) { if (over || b[i]) return; b[i] = turn; const w = win(b);
  if (w) { over = true; s.sc[turn]++; } else if (b.every(Boolean)) { over = true; s.sc.draw++; } else turn = turn === 'X' ? 'O' : 'X';
  keep('tictactoe', s); render(); if (!over && s.m === '1' && turn === 'O') setTimeout(() => play(ai()), 300); }
function render() { const w = win(b);
  $('bd').innerHTML = b.map((x, i) => '<button data-i="' + i + '" class="' + (w && w.includes(i) ? 'w' : '') + '">' + x + '</button>').join('');
  $('k').textContent = (w ? turn + ' wins! ' : over ? 'A draw. ' : turn + '’s turn. ') + 'X ' + s.sc.X + ' · O ' + s.sc.O + ' · draws ' + s.sc.draw;
  [...$('mode').children].forEach((x) => (x.className = x.dataset.m === s.m ? 'on' : '')); }
$('bd').onclick = (e) => { const i = e.target.dataset.i; if (i == null || (s.m === '1' && turn === 'O')) return; play(+i); };
$('new').onclick = () => { b = Array(9).fill(''); turn = 'X'; over = false; render(); };
$('mode').onclick = (e) => { const m = e.target.dataset.m; if (m) { s.m = m; s.sc = { X: 0, O: 0, draw: 0 }; keep('tictactoe', s); $('new').onclick(); } };
render();`,
    });

  A('rps', 'fun', 'Rock Paper Scissors', 'scissors', '#0e7490', 'Best of three against the phone.',
    'Play rock, paper, scissors against the phone, with a running score.',
    'rock paper scissors game play against phone score kids decide',
    {
      css: `${big}.big b{font-size:30px}.three{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}.three button{min-height:70px;font-size:17px;font-weight:600}`,
      body: `<h1>Rock Paper Scissors</h1><div class="three" id="pick"><button data-p="0">Rock</button><button data-p="1">Paper</button><button data-p="2">Scissors</button></div><div class="card big"><span class="mute" id="k">Pick one</span><b id="out"></b><span class="mute" id="sc"></span></div><button id="reset" style="width:100%;margin-top:12px">Reset score</button>`,
      js: `const N = ['Rock', 'Paper', 'Scissors'];
let s = load('rps', { you: 0, me: 0, tie: 0 });
const sc = () => ($('sc').textContent = 'You ' + s.you + ' · Phone ' + s.me + ' · Ties ' + s.tie);
$('pick').onclick = (e) => { const p = e.target.dataset.p; if (p == null) return; const a = +p, b = Math.floor(Math.random() * 3), r = (a - b + 3) % 3;
  $('k').textContent = 'You: ' + N[a] + ' · Phone: ' + N[b]; $('out').textContent = r === 0 ? 'A tie' : r === 1 ? 'You win!' : 'Phone wins';
  if (r === 0) s.tie++; else if (r === 1) s.you++; else s.me++; keep('rps', s); sc(); };
$('reset').onclick = () => { s = { you: 0, me: 0, tie: 0 }; keep('rps', s); sc(); };
sc();`,
    });

  A('magicball', 'fun', 'Magic Answer Ball', 'sparkles', '#23201b', 'Ask a yes-or-no question.',
    'Ask it a yes-or-no question and tap for an answer. Purely for fun.',
    'magic answer ball fortune yes no question game random fun eight ball',
    picker({ key: 'magicball', title: 'Magic Answer Ball', sub: 'Ask a yes-or-no question out loud.', button: 'Ask', kicker: 'Think of your question', result: 'The answer is', items: ['Yes, definitely', 'It is certain', 'Most likely', 'Ask again later', 'Better not tell you now', 'Don’t count on it', 'My sources say no', 'Very doubtful', 'Signs point to yes', 'Cannot predict now'] }));

  A('hotpotato', 'fun', 'Hot Potato', 'flame', '#ea7a24', 'Pass the phone before it buzzes!',
    'Start it and pass the phone around. It goes off at a random moment; whoever is holding it is out.',
    'hot potato game pass the phone party kids random timer',
    {
      css: `${big}.big b{font-size:44px}.hot{animation:sh .2s infinite}@keyframes sh{50%{transform:translateX(3px)}}`,
      body: `<h1>Hot Potato</h1><div class="mute">Pass the phone quickly!</div><div class="card big" id="c"><span class="mute" id="k">Ready</span><b id="out">Tap Start</b></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>`,
      js: timing + `let timer = null, tick = null, ctx = null;
$('go').onclick = () => { if (timer) return; const ms = 8000 + Math.random() * 22000; $('out').textContent = 'Pass it!'; $('k').textContent = 'Going…'; $('c').classList.add('hot'); $('go').disabled = true;
  tick = setInterval(() => { try { const a = (ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 600; g.gain.value = 0.05; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.05); } catch {} }, 500);
  timer = setTimeout(() => { clearInterval(tick); timer = null; beep(); setTimeout(beep, 300); setTimeout(beep, 600); $('c').classList.remove('hot'); $('out').textContent = 'Boom! You’re out'; $('k').textContent = 'Whoever’s holding it'; $('go').disabled = false; $('go').textContent = 'Play again'; }, ms); };`,
    });

  A('cardrules', 'fun', 'Card Game Rules', 'layout-grid', '#d93f4c', 'How do you play Crazy Eights?',
    'Quick rules for classic card games for families: Go Fish, Crazy Eights, War, Old Maid and more.',
    'card game rules how to play go fish crazy eights war old maid rummy kids',
    ref({ title: 'Card Game Rules', sub: 'The short versions.', sections: [
      ['Go Fish (2–6)', [['Deal', '7 cards each (5 if 4 or more play), rest is the pond'], ['Play', 'Ask a player for a rank you hold. If they have none, “Go fish”: draw one'], ['Win', 'Collect sets of four; most sets wins']]],
      ['Crazy Eights (2–5)', [['Deal', '7 cards each, turn one face up'], ['Play', 'Match the top card’s suit or rank, or play an 8 and pick the suit'], ['Win', 'First to get rid of all their cards']]],
      ['War (2)', [['Deal', 'Split the deck evenly, face down'], ['Play', 'Both flip a card; higher takes both'], ['Tie', 'War: three down, one up; higher takes all'], ['Win', 'Whoever gets all the cards']]],
      ['Old Maid (2–8)', [['Setup', 'Remove one queen; deal all cards'], ['Play', 'Discard pairs, then take a card from the player to your left'], ['Lose', 'Whoever is left with the last queen']]]] }));

  A('pokerhands', 'fun', 'Poker Hands', 'trophy', '#3f7d3a', 'Does a flush beat a straight?',
    'Poker hand rankings from best to worst, with an example of each.',
    'poker hands rankings order flush straight full house texas holdem',
    ref({ title: 'Poker Hands', sub: 'Best at the top.', sections: [
      ['Rankings', [['Royal flush', 'A K Q J 10, same suit'], ['Straight flush', 'Five in a row, same suit'], ['Four of a kind', 'Four cards of one rank'], ['Full house', 'Three of a kind plus a pair'], ['Flush', 'Five of the same suit'], ['Straight', 'Five in a row, any suits'], ['Three of a kind', 'Three cards of one rank'], ['Two pair', 'Two different pairs'], ['One pair', 'Two cards of one rank'], ['High card', 'None of the above; highest card plays']]]] }));

  A('darts', 'fun', 'Darts Scorer', 'target', '#23201b', '501, counting down.',
    'Score a game of 501 (or 301) for two players. Type each turn’s total; going below zero is a bust.',
    'darts scorer 501 301 score counter pub game two players checkout',
    {
      css: `.pl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.pl div{padding:14px;text-align:center;border-radius:6px;background:var(--card);box-shadow:inset 0 0 0 1px var(--rule)}.pl div.on{box-shadow:inset 0 0 0 2px var(--accent)}.pl b{display:block;font:600 52px/1.1 var(--serif);font-variant-numeric:tabular-nums}.pl input{text-align:center}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}`,
      body: `<h1>Darts Scorer</h1><div class="mute" id="k"></div><div class="pl" id="pl"></div><form class="add" id="f"><input id="v" type="number" min="0" max="180" placeholder="Turn total (0–180)"><button class="primary">Score</button></form><div class="two"><button id="undo">Undo</button><button id="n501">New 501</button><button id="n301">New 301</button></div>`,
      js: `let s = load('darts', { start: 501, sc: [501, 501], n: ['Player 1', 'Player 2'], t: 0, log: [] });
function render() { const w = s.sc.findIndex((x) => x === 0);
  $('pl').innerHTML = s.sc.map((x, i) => '<div class="' + (i === s.t && w < 0 ? 'on' : '') + '"><input data-n="' + i + '" value="' + esc(s.n[i]) + '" aria-label="Name"><b>' + x + '</b></div>').join('');
  $('k').textContent = w >= 0 ? s.n[w] + ' wins!' : s.n[s.t] + ' to throw'; }
$('f').onsubmit = (e) => { e.preventDefault(); const v = parseInt($('v').value, 10); if (isNaN(v) || v < 0 || v > 180 || s.sc.includes(0)) return; const left = s.sc[s.t] - v;
  s.log.push([s.t, s.sc[s.t]]); if (left >= 0) s.sc[s.t] = left; s.t = 1 - s.t; $('v').value = ''; keep('darts', s); render(); };
$('undo').onclick = () => { const l = s.log.pop(); if (!l) return; s.sc[l[0]] = l[1]; s.t = l[0]; keep('darts', s); render(); };
const fresh = (n) => { s.start = n; s.sc = [n, n]; s.t = 0; s.log = []; keep('darts', s); render(); };
$('n501').onclick = () => fresh(501); $('n301').onclick = () => fresh(301);
$('pl').onchange = (e) => { const i = e.target.dataset.n; if (i != null) { s.n[i] = e.target.value || 'Player ' + (+i + 1); keep('darts', s); render(); } };
render();`,
    });

  A('bowling', 'fun', 'Bowling Scores', 'trophy', '#2f6fe4', 'New high: 168.',
    'Log your bowling games and see your average and best score.',
    'bowling scores average high score league log games alley',
    records({ key: 'bowling', title: 'Bowling Scores', fields: [['s', 'Score', 'number'], ['d', 'Date', 'date'], ['w', 'Where or who with']], sort: { k: 'd', desc: true }, count: '# games', empty: 'Log a game.',
      seed: [{ s: 142, d: D(-14), w: 'Strike Lanes' }, { s: 168, d: D(-7), w: 'Strike Lanes' }, { s: 121, d: D(-7), w: 'Strike Lanes' }] }));

  A('puzzles', 'fun', 'Jigsaw Log', 'layout-grid', '#c2417a', '1000 pieces in 9 hours.',
    'The jigsaw puzzles you’ve done: pieces, time taken and how much you liked it.',
    'jigsaw puzzle log pieces time completed collection hobby',
    records({ key: 'puzzles', title: 'Jigsaw Log', fields: [['n', 'Puzzle'], ['p', 'Pieces', 'number'], ['h', 'Hours', 'number', ' h'], ['r', 'Rating', 'stars']], count: '# puzzles done', empty: 'Add a puzzle.',
      seed: [{ n: 'Lighthouse at dusk', p: 1000, h: 9, r: 5 }, { n: 'Cats in the garden', p: 500, h: 4, r: 3 }] }));

  A('gamebacklog', 'fun', 'Video Game Backlog', 'gamepad-2', '#6550e8', 'Three to finish, one on the go.',
    'Video games you want to play, are playing and have finished.',
    'video game backlog games to play finished playing list console pc switch',
    records({ key: 'gamebacklog', title: 'Video Game Backlog', fields: [['n', 'Game'], ['pl', 'Platform'], ['st', 'Status, e.g. Playing']], group: 'pl', toggle: { k: 'done', on: 'Finished', note: 'Finished' }, count: '# games, % finished', empty: 'Add a game.',
      seed: [{ n: 'Zelda: Tears of the Kingdom', pl: 'Switch', st: 'Playing' }, { n: 'Hades II', pl: 'PC', st: 'Up next' }, { n: 'Stardew Valley', pl: 'PC', st: '', done: 1 }] }));

  A('albums', 'fun', 'Album Ratings', 'headphones', '#0e7490', 'Albums you’ve loved this year.',
    'Rate the albums you listen to, and keep a list of ones to try.',
    'album ratings music reviews list listen favourite records',
    records({ key: 'albums', title: 'Album Ratings', fields: [['n', 'Album'], ['a', 'Artist'], ['r', 'Rating', 'stars']], sort: { k: 'r', desc: true }, count: '# albums', empty: 'Add an album.',
      seed: [{ n: 'Rumours', a: 'Fleetwood Mac', r: 5 }, { n: 'Blue', a: 'Joni Mitchell', r: 5 }, { n: 'A new one to try', a: '', r: '' }] }));

  A('podcasts', 'fun', 'Podcast Queue', 'mic', '#ea7a24', 'Episodes people told you about.',
    'Podcast episodes to listen to, who recommended them, and which you’ve heard.',
    'podcast queue episodes listen later recommendations list',
    records({ key: 'podcasts', title: 'Podcast Queue', fields: [['n', 'Episode'], ['s', 'Show'], ['w', 'Who recommended it']], toggle: { k: 'done', on: 'Listened', note: 'Listened' }, count: '# episodes, % heard', empty: 'Add an episode.',
      seed: [{ n: 'The one about sleep', s: 'Hidden Brain', w: 'Sam' }, { n: 'Episode 212', s: 'Radiolab', w: '' }] }));

  A('practicelog', 'fun', 'Music Practice Log', 'music', '#4338ca', '25 minutes of scales today.',
    'Log instrument practice: how long and what you worked on. Great for lessons.',
    'music practice log instrument piano guitar violin minutes lessons record',
    records({ key: 'practicelog', title: 'Music Practice Log', fields: [['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min'], ['n', 'Worked on']], sort: { k: 'd', desc: true }, right: 'm', count: '# sessions', empty: 'Log a session.',
      seed: [{ d: D(0), m: 25, n: 'Scales, first page of the sonata' }, { d: D(-1), m: 20, n: 'Sight reading' }] }));

  A('guitarchords', 'fun', 'Guitar Chords', 'music', '#7c5a3a', 'G is 320003.',
    'Finger positions for common open guitar chords, low E string to high E. x means don’t play that string; 0 means open.',
    'guitar chords chart beginner open chords fingering tabs strings',
    ref({ title: 'Guitar Chords', sub: 'Strings low E to high E. x = don’t play, 0 = open.', sections: [
      ['Major', [['C', 'x32010'], ['D', 'xx0232'], ['E', '022100'], ['F', '133211 (barre)'], ['G', '320003'], ['A', 'x02220']]],
      ['Minor', [['Am', 'x02210'], ['Dm', 'xx0231'], ['Em', '022000'], ['Bm', 'x24432 (barre)']]],
      ['Seventh', [['A7', 'x02020'], ['D7', 'xx0212'], ['E7', '020100'], ['G7', '320001']]]] }));

  A('crafts', 'fun', 'Craft Projects', 'scissors', '#c2417a', 'The quilt, the scarf, the birdhouse.',
    'Your craft and DIY projects, the supplies you need, and where each is up to.',
    'craft projects knitting sewing quilting diy hobby supplies list progress',
    records({ key: 'crafts', title: 'Craft Projects', fields: [['n', 'Project'], ['st', 'Where it’s up to'], ['s', 'Supplies needed']], toggle: { k: 'done', on: 'Finished', note: 'Finished' }, count: '# projects, % finished', empty: 'Add a project.',
      seed: [{ n: 'Baby blanket', st: 'Row 40 of 120', s: 'One more skein, soft blue' }, { n: 'Birdhouse', st: 'Cut, needs painting', s: 'Outdoor paint' }] }));

  A('rowcounter', 'fun', 'Row Counter', 'hash', '#0f8a7e', 'Row 37, repeat every 6.',
    'A big row counter for knitting and crochet, with a pattern repeat reminder.',
    'row counter knitting crochet rows count pattern repeat stitch',
    {
      css: `${big}.big b{font-size:96px;font-variant-numeric:tabular-nums}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}#plus{min-height:120px;font-size:40px;width:100%;margin-top:12px}`,
      body: `<h1>Row Counter</h1><div class="card big"><span class="mute">Row</span><b id="n"></b><span class="mute" id="rep"></span></div><button class="primary" id="plus">+1</button><div class="two"><button id="minus">−1</button><button id="reset">Reset</button></div><label class="mute" style="display:flex;gap:10px;align-items:center;margin-top:12px">Pattern repeats every<input id="r" type="number" min="0" style="flex:1"> rows</label>`,
      js: `let s = load('rowcounter', { n: 0, r: 6 });
function render() { $('n').textContent = s.n; $('r').value = s.r || ''; $('rep').textContent = s.r ? 'Row ' + (((s.n - 1 + s.r) % s.r) + 1) + ' of the ' + s.r + '-row repeat' : ''; }
$('plus').onclick = () => { s.n++; keep('rowcounter', s); render(); }; $('minus').onclick = () => { s.n = Math.max(0, s.n - 1); keep('rowcounter', s); render(); };
$('reset').onclick = () => { if (confirm('Back to row 0?')) { s.n = 0; keep('rowcounter', s); render(); } };
$('r').oninput = () => { s.r = Math.max(0, parseInt($('r').value, 10) || 0); keep('rowcounter', s); render(); };
render();`,
    });

  A('collection', 'fun', 'Collection Tracker', 'package', '#ca8a04', 'Cards, coins, LEGO sets.',
    'Keep track of a collection: what you have, what it’s worth and what’s on the wish list.',
    'collection tracker collectibles coins cards stamps lego vinyl value catalog',
    records({ key: 'collection', title: 'Collection Tracker', fields: [['n', 'Item'], ['k', 'Set or type'], ['v', 'Value', 'money']], group: 'k', right: 'v', total: { k: 'v', label: '# items, $ in value' }, empty: 'Add an item.',
      seed: [{ n: '1964 quarter', k: 'Coins', v: 6 }, { n: 'Millennium Falcon', k: 'LEGO', v: 120 }, { n: 'Rookie card', k: 'Cards', v: 25 }] }));

  A('photochallenge', 'fun', 'Photo Challenge', 'camera', '#2f6fe4', 'Day 9: something blue.',
    'A 30-day photo challenge, one theme a day. Check off each as you take it.',
    'photo challenge 30 day photography prompts themes daily camera',
    checklist({ key: 'photochallenge', title: 'Photo Challenge', sub: 'One photo a day.', sections: [
      ['Week 1', ['Morning light', 'Something blue', 'Your shoes', 'A reflection', 'Breakfast', 'Up high', 'Shadows']],
      ['Week 2', ['Something old', 'Texture', 'A door', 'Your favourite mug', 'From below', 'Something round', 'Hands']],
      ['Week 3', ['Patterns', 'Green', 'Your street', 'Something small', 'Black and white', 'Sky', 'Lines']],
      ['Week 4+', ['Food', 'A sign', 'Motion blur', 'Pet or animal', 'Symmetry', 'Night', 'Something red', 'Where you work', 'Self-portrait']]] }));

  A('memory', 'fun', 'Memory Match', 'layout-grid', '#6550e8', 'Find the pairs in the fewest moves.',
    'Flip two cards at a time and find all eight pairs. It remembers your best score.',
    'memory match game pairs concentration cards flip kids brain',
    {
      css: `.bd{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:16px}.bd button{aspect-ratio:1;font-size:34px;padding:0;color:transparent}.bd button.up,.bd button.ok{color:var(--fg)}.bd button.ok{background:var(--accent);color:#fff}`,
      body: `<h1>Memory Match</h1><div class="mute" id="k"></div><div class="bd" id="bd"></div><button class="primary" id="new" style="width:100%;margin-top:14px">New game</button>`,
      js: `const S = ['★', '●', '▲', '■', '♥', '♦', '♣', '♠'];
let best = load('memory', 0), cards = [], up = [], moves = 0, lock = false;
function deal() { cards = S.concat(S).sort(() => Math.random() - 0.5).map((c) => ({ c, ok: false })); up = []; moves = 0; render(); }
function render() { const done = cards.every((x) => x.ok); if (done && (!best || moves < best)) { best = moves; keep('memory', best); }
  $('k').textContent = (done ? 'All pairs found in ' + moves + ' moves! ' : moves + ' moves. ') + (best ? 'Best: ' + best : '');
  $('bd').innerHTML = cards.map((x, i) => '<button data-i="' + i + '" class="' + (x.ok ? 'ok' : up.includes(i) ? 'up' : '') + '">' + x.c + '</button>').join(''); }
$('bd').onclick = (e) => { const i = +e.target.dataset.i; if (isNaN(i) || lock || cards[i].ok || up.includes(i)) return; up.push(i); render();
  if (up.length === 2) { moves++; const [a, b] = up; if (cards[a].c === cards[b].c) { cards[a].ok = cards[b].ok = true; up = []; render(); } else { lock = true; setTimeout(() => { up = []; lock = false; render(); }, 800); } } };
$('new').onclick = deal; deal();`,
    });

  A('reaction', 'fun', 'Reaction Test', 'zap', '#d93f4c', 'Tap when it turns green.',
    'Test your reaction time: wait for the screen to change, then tap as fast as you can.',
    'reaction time test reflexes speed game tap fast milliseconds',
    {
      css: `#pad{min-height:320px;margin-top:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-radius:8px;background:var(--card);box-shadow:inset 0 0 0 1px var(--rule);cursor:pointer;user-select:none}#pad b{font:600 40px var(--serif)}#pad.wait{background:#b8441f;color:#fff}#pad.go{background:#3f7d3a;color:#fff}`,
      body: `<h1>Reaction Test</h1><div class="mute" id="k"></div><div id="pad"><b id="msg">Tap to start</b><span id="sub"></span></div>`,
      js: `let s = load('reaction', { best: 0, last: [] }), state = 'idle', t0 = 0, timer = null;
const info = () => ($('k').textContent = s.best ? 'Best ' + s.best + ' ms' + (s.last.length ? ' · average ' + Math.round(s.last.reduce((a, x) => a + x, 0) / s.last.length) + ' ms' : '') : 'How fast are you?');
function set(st, m, sub) { state = st; $('pad').className = st === 'wait' ? 'wait' : st === 'go' ? 'go' : ''; $('msg').textContent = m; $('sub').textContent = sub || ''; }
$('pad').onclick = () => {
  if (state === 'idle' || state === 'done') { set('wait', 'Wait for green…'); timer = setTimeout(() => { t0 = performance.now(); set('go', 'Tap!'); }, 1500 + Math.random() * 3000); }
  else if (state === 'wait') { clearTimeout(timer); set('done', 'Too soon!', 'Tap to try again'); }
  else if (state === 'go') { const ms = Math.round(performance.now() - t0); s.last = s.last.concat(ms).slice(-5); if (!s.best || ms < s.best) s.best = ms; keep('reaction', s); info(); set('done', ms + ' ms', 'Tap to go again'); } };
info();`,
    });

  A('advent', 'fun', 'Advent Calendar', 'gift', '#3f7d3a', 'Open today’s door.',
    'A 24-door advent calendar with a small festive activity behind each door. Doors open from December 1st.',
    'advent calendar december christmas countdown doors activities kids festive',
    {
      css: `.gr{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px}.gr button{aspect-ratio:1;font:600 24px var(--serif);padding:0}.gr button.open{background:var(--accent);color:#fff;font-size:12px;font-family:inherit;line-height:1.2;padding:4px}.gr button:disabled{opacity:.4}.today{padding:16px;margin-top:14px;font:500 18px/1.4 var(--serif)}`,
      body: `<h1>Advent Calendar</h1><div class="mute" id="k"></div><div class="card today" id="today"></div><div class="gr" id="gr"></div>`,
      js: `const T = ['Write a letter to Santa', 'Make paper snowflakes', 'Drink hot chocolate', 'Watch a holiday movie', 'Bake cookies', 'Donate a toy', 'Go see the lights', 'Make a card for a neighbour', 'Read a holiday story', 'Build a blanket fort', 'Sing carols', 'Make a paper chain', 'Have a pajama day', 'Decorate the tree', 'Make a gingerbread house', 'Call a grandparent', 'Play a board game', 'Make popcorn garland', 'Go sledding or for a winter walk', 'Wrap a present', 'Make a bird feeder', 'Leave a treat for the mail carrier', 'Put out cookies for Santa', 'Open one present early'];
let s = load('advent', []);
const now = new Date(), day = now.getMonth() === 11 ? now.getDate() : 0;
function render() { $('k').textContent = day ? 'December ' + day + '. ' + s.length + ' doors opened.' : 'The doors open from December 1st.';
  const last = s[s.length - 1]; $('today').textContent = last ? 'Door ' + last + ': ' + T[last - 1] : day ? 'Tap today’s door.' : 'Come back in December.';
  $('gr').innerHTML = T.map((t, i) => { const n = i + 1, o = s.includes(n); return '<button data-n="' + n + '" class="' + (o ? 'open' : '') + '"' + (!o && n > day ? ' disabled' : '') + '>' + (o ? esc(t) : n) + '</button>'; }).join(''); }
$('gr').onclick = (e) => { const n = +e.target.closest('button')?.dataset.n; if (!n || n > day || s.includes(n)) return; s.push(n); keep('advent', s); render(); };
render();`,
    });

  A('holidaymovies', 'fun', 'Holiday Movie List', 'film', '#d93f4c', 'Watched Elf, Home Alone next.',
    'Classic holiday movies to work through this season. Check them off as you watch.',
    'holiday movies christmas films list watch december family classics',
    checklist({ key: 'holidaymovies', title: 'Holiday Movie List', sub: 'One a weekend, or a marathon.', sections: [
      ['Family', ['Elf', 'Home Alone', 'The Polar Express', 'The Muppet Christmas Carol', 'Arthur Christmas', 'Klaus']],
      ['Classics', ['It’s a Wonderful Life', 'Miracle on 34th Street', 'White Christmas', 'A Charlie Brown Christmas']],
      ['Grown-ups', ['Love Actually', 'The Holiday', 'Die Hard']]] }));

  A('karaoke', 'fun', 'Karaoke Songs', 'mic', '#c2417a', 'Your go-to songs, ready to go.',
    'Your karaoke songs, sorted by how confident you are, so you’re never stuck flipping through the book.',
    'karaoke songs list go to songs singing party favourites',
    records({ key: 'karaoke', title: 'Karaoke Songs', fields: [['n', 'Song'], ['a', 'Artist'], ['r', 'How confident', 'stars']], sort: { k: 'r', desc: true }, count: '# songs', empty: 'Add a song.',
      seed: [{ n: 'Don’t Stop Believin’', a: 'Journey', r: 5 }, { n: 'Dancing Queen', a: 'ABBA', r: 4 }, { n: 'Valerie', a: 'Amy Winehouse', r: 3 }] }));

  A('icebreakers', 'fun', 'Icebreakers', 'users', '#0f8a7e', 'Two truths and a lie?',
    'Easy icebreaker questions for meetings, classes and parties where people don’t know each other.',
    'icebreakers questions meeting team building party get to know introductions',
    picker({ key: 'icebreakers', title: 'Icebreakers', sub: 'Go round the room.', button: 'Next icebreaker', kicker: 'Tap for a question', result: 'Everyone answers', items: ['What’s the best thing you’ve eaten this month?', 'What did you want to be as a kid?', 'Two truths and a lie: go!', 'What’s a hobby you’d pick up with more time?', 'What’s the last thing that made you laugh?', 'Where’s somewhere you’d love to visit?', 'What’s your go-to comfort food?', 'What’s a small thing that makes your day better?'] }));

  A('sillystories', 'fun', 'Silly Stories', 'notebook-pen', '#ea7a24', 'Fill in the words, read it out.',
    'Ask someone for words without telling them the story, then read the silly result out loud.',
    'silly stories fill in the blanks word game nouns verbs kids funny',
    {
      css: `${fieldCss}.st{padding:18px;margin-top:14px;font:500 19px/1.6 var(--serif)}.st b{color:var(--accent)}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}`,
      body: `<h1>Silly Stories</h1><div class="mute">Ask for each word without reading the story.</div><div class="fl" id="fl"></div><div class="two"><button id="other">Another story</button><button class="primary" id="go">Read the story</button></div><div class="card st" id="st" hidden></div>`,
      js: `const S = [{ w: ['an animal', 'a food', 'a place', 'a verb ending in -ing', 'an adjective', 'a number'], t: 'One day a {0} walked into {2} looking for {1}. Everyone started {3}. It was the most {4} day in {5} years.' },
  { w: ['a name', 'a vehicle', 'a colour', 'a sound', 'a body part', 'a silly word'], t: '{0} drove a {2} {1} to school. Halfway there it went “{3}!” and a wheel hit {0}’s {4}. “{5}!” shouted {0}.' },
  { w: ['a famous person', 'a plural noun', 'a verb', 'an adjective', 'a room in a house', 'a snack'], t: 'Last night {0} came to dinner with fifty {1}. They wanted to {2} in the {4}. It was very {3}, so we gave everyone {5}.' }];
let s = load('sillystories', 0);
function form() { $('fl').innerHTML = S[s].w.map((w, i) => '<label class="w">' + w.charAt(0).toUpperCase() + w.slice(1) + '<input id="w' + i + '"></label>').join(''); $('st').hidden = true; }
$('go').onclick = () => { const v = S[s].w.map((_, i) => esc($('w' + i).value.trim() || '___')); $('st').innerHTML = S[s].t.replace(/\\{(\\d)\\}/g, (m, i) => '<b>' + v[i] + '</b>'); $('st').hidden = false; };
$('other').onclick = () => { s = (s + 1) % S.length; keep('sillystories', s); form(); };
form();`,
    });

  A('fourinarow', 'fun', 'Four in a Row', 'layout-grid', '#ca8a04', 'Drop discs, line up four.',
    'Two players take turns dropping discs into a 7×6 grid. First to get four in a row, in any direction, wins.',
    'four in a row connect game two player discs grid strategy kids',
    {
      css: `.bd{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:14px;padding:8px;border-radius:8px;background:#2f6fe4}.bd span{aspect-ratio:1;border-radius:50%;background:#fbf8f1;cursor:pointer}.bd span.r{background:#d93f4c}.bd span.y{background:#e8b923}.bd span.w{box-shadow:0 0 0 3px #fff inset}`,
      body: `<h1>Four in a Row</h1><div class="mute" id="k"></div><div class="bd" id="bd"></div><button class="primary" id="new" style="width:100%;margin-top:14px">New game</button>`,
      js: `let g, turn, win;
const at = (c, r) => (c >= 0 && c < 7 && r >= 0 && r < 6 ? g[r * 7 + c] : null);
function check(c, r) { const p = at(c, r); for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { let cells = [[c, r]];
  for (const k of [1, -1]) { let x = c + dc * k, y = r + dr * k; while (at(x, y) === p) { cells.push([x, y]); x += dc * k; y += dr * k; } } if (cells.length >= 4) return cells.map(([x, y]) => y * 7 + x); } return null; }
function render() { $('bd').innerHTML = g.map((x, i) => '<span data-c="' + (i % 7) + '" class="' + (x || '') + (win && win.includes(i) ? ' w' : '') + '"></span>').join('');
  $('k').textContent = win ? (turn === 'r' ? 'Red' : 'Yellow') + ' wins!' : g.every(Boolean) ? 'A draw' : (turn === 'r' ? 'Red' : 'Yellow') + '’s turn'; }
$('bd').onclick = (e) => { const c = e.target.dataset.c; if (c == null || win) return; for (let r = 5; r >= 0; r--) if (!g[r * 7 + +c]) { g[r * 7 + +c] = turn; win = check(+c, r); if (!win) turn = turn === 'r' ? 'y' : 'r'; break; } render(); };
$('new').onclick = () => { g = Array(42).fill(''); turn = 'r'; win = null; render(); };
$('new').onclick();`,
    });

  return list;
});

/* ---------- Games to play ---------- */

add(45, (doc) => {
  const BTN = '.row{display:flex;gap:8px;margin-top:12px}.row button{flex:1;min-height:48px}';
  const BIG = '.big{text-align:center;padding:28px 16px;margin-top:16px}.big b{display:block;font:600 44px/1.15 var(--serif);margin:8px 0;word-break:normal;overflow-wrap:anywhere}';
  const quiz = (key, title, sub, pairs) => ({
  css: BIG + '.ch{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.ch button{min-height:56px;font-size:16px}.ch .ok{background:#3f7d3a;color:#fff}.ch .no{background:#b8441f;color:#fff}.big b{font-size:32px}',
  body: '<h1>' + title + '</h1><div class="mute">' + sub + '</div><div class="card big"><span class="mute" id="sc"></span><b id="q"></b></div><div class="ch" id="ch"></div><button id="nx" style="width:100%;margin-top:12px">Next</button>',
  js: `const P = ${JSON.stringify(pairs)};
let s = load('${key}', { right: 0, asked: 0 }), cur, done = false;
function next() { done = false; cur = P[Math.floor(Math.random() * P.length)]; const opts = [cur[1]]; while (opts.length < 4) { const x = P[Math.floor(Math.random() * P.length)][1]; if (!opts.includes(x)) opts.push(x); } opts.sort(() => Math.random() - 0.5);
  $('q').textContent = cur[0]; $('ch').innerHTML = opts.map((x) => '<button data-a="' + esc(x) + '">' + esc(x) + '</button>').join(''); $('sc').textContent = s.right + ' right of ' + s.asked; }
$('ch').onclick = (e) => { const a = e.target.dataset.a; if (a == null || done) return; done = true; s.asked++; if (a === cur[1]) s.right++; keep('${key}', s);
  document.querySelectorAll('#ch button').forEach((b) => { if (b.dataset.a === cur[1]) b.className = 'ok'; else if (b === e.target) b.className = 'no'; }); $('sc').textContent = s.right + ' right of ' + s.asked; };
$('nx').onclick = next; next();`,
});
  const { list, A } = shelfOf(doc);
  const P = (key, name, icon, color, blurb, about, tags, sub, button, items) =>
    A(key, 'fun', name, icon, color, blurb, about, tags, picker({ key, title: name, sub, button, placeholder: 'Add your own', items }));

  P('truthordare', 'Truth or Dare', 'message-circle', '#c2417a', 'Dare: talk like a pirate for 2 minutes.',
    'Family-friendly truths and dares for parties and sleepovers. Tap for one.',
    'truth or dare family friendly party game sleepover kids questions dares',
    'Family-friendly. Tap for one.', 'Truth or dare?',
    ['Truth: What’s your most embarrassing moment?', 'Dare: Talk like a pirate for 2 minutes', 'Truth: Who was your first crush?', 'Dare: Do your best dance move', 'Truth: What’s the weirdest food you like?', 'Dare: Sing the chorus of any song', 'Truth: What’s a secret talent you have?', 'Dare: Hop on one foot for 30 seconds', 'Truth: What would you do with a million dollars?', 'Dare: Do an impression of someone here']);

  P('neverhave', 'Never Have I Ever', 'users', '#6550e8', 'Never have I ever been on a boat.',
    'Never Have I Ever prompts, kept family-friendly. Everyone who has, puts a finger down.',
    'never have i ever party game prompts family friendly icebreaker',
    'Put a finger down if you have.', 'Next one',
    ['Never have I ever been on a boat', 'Never have I ever broken a bone', 'Never have I ever eaten sushi', 'Never have I ever met someone famous', 'Never have I ever fallen asleep in class', 'Never have I ever been on TV', 'Never have I ever ridden a horse', 'Never have I ever lost a phone', 'Never have I ever stayed up all night', 'Never have I ever sung karaoke']);

  P('drawingwords', 'Drawing Game Words', 'pencil', '#2f6fe4', 'Draw: a snowman.',
    'Words to draw for a guess-the-drawing game. Only the drawer looks.',
    'drawing game words pictionary guess the drawing party words',
    'Only the drawer looks.', 'Give me a word',
    ['Snowman', 'Bicycle', 'Pizza', 'Rainbow', 'Spider', 'Castle', 'Rocket', 'Umbrella', 'Birthday cake', 'Volcano', 'Lighthouse', 'Toothbrush', 'Dragon', 'Ice cream', 'Scarecrow', 'Treehouse']);

  A('guessword', 'fun', 'Guess the Word', 'zap', '#ea7a24', '60 seconds. How many can they guess?',
    'Hold the phone up so others can see the word and give clues. Tap Got it or Pass. One minute a round.',
    'guess the word heads up forehead game clues party timer team',
    {
      css: BIG + BTN + '.big b{font-size:40px}',
      body: '<h1>Guess the Word</h1><div class="mute">Others give clues. You guess.</div><div class="card big"><span class="mute" id="t">Ready?</span><b id="w">Tap Start</b><span class="mute" id="sc"></span></div><div class="row"><button id="pass">Pass</button><button class="primary" id="got">Got it</button></div><button id="go" style="width:100%;margin-top:10px">Start a round</button>',
      js: timing + `const W = ['Elephant', 'Pizza', 'Snowball', 'Teacher', 'Roller coaster', 'Penguin', 'Birthday', 'Doctor', 'Volcano', 'Sandwich', 'Guitar', 'Superhero', 'Beach', 'Firefighter', 'Kangaroo', 'Popcorn', 'Ghost', 'Astronaut', 'Rainbow', 'Toothpaste', 'Basketball', 'Mermaid', 'Library', 'Tornado', 'Dinosaur', 'Pancake', 'Robot', 'Camping', 'Detective', 'Waterfall'];
let left = 0, sc = 0, t = null, pool = [];
const nw = () => { if (!pool.length) pool = W.slice().sort(() => Math.random() - 0.5); $('w').textContent = pool.pop(); };
$('go').onclick = () => { sc = 0; left = 60; $('sc').textContent = '0 right'; nw(); clearInterval(t); t = setInterval(() => { left--; $('t').textContent = left + ' s'; if (left <= 0) { clearInterval(t); t = null; beep(); $('w').textContent = sc + ' right!'; $('t').textContent = 'Time’s up'; } }, 1000); $('t').textContent = '60 s'; };
$('got').onclick = () => { if (!t) return; sc++; $('sc').textContent = sc + ' right'; nw(); };
$('pass').onclick = () => { if (t) nw(); };`,
    });

  A('categories', 'fun', 'Categories', 'list-todo', '#0e7490', 'Letter B: things in a kitchen.',
    'A random letter and category. Everyone writes as many answers as they can before time runs out.',
    'categories game letter list party word game timer scattergories style',
    {
      css: BIG + BTN,
      body: '<h1>Categories</h1><div class="mute">Write answers starting with the letter.</div><div class="card big"><span class="mute" id="c">Tap New round</span><b id="l">?</b><span class="mute" id="t"></span></div><button class="primary" id="go" style="width:100%;margin-top:12px">New round (2 minutes)</button>',
      js: timing + `const C = ['Animals', 'Foods', 'Things in a kitchen', 'Boys’ names', 'Girls’ names', 'Cities', 'Countries', 'Sports', 'Things that are cold', 'Things in a school', 'Jobs', 'TV shows', 'Things with wheels', 'Fruits and vegetables', 'Things you wear', 'Things at the beach', 'Movies', 'Things in the sky', 'Hobbies', 'Things that are red'];
const L = 'ABCDEFGHIJKLMNOPRSTW'; let t = null;
$('go').onclick = () => { $('l').textContent = L[Math.floor(Math.random() * L.length)]; $('c').textContent = C[Math.floor(Math.random() * C.length)]; let left = 120; clearInterval(t);
  const show = () => ($('t').textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0')); show();
  t = setInterval(() => { left--; show(); if (left <= 0) { clearInterval(t); beep(); setTimeout(beep, 600); $('t').textContent = 'Pens down!'; } }, 1000); };`,
    });

  A('wordscramble', 'fun', 'Word Scramble', 'repeat', '#4338ca', 'NALPET is PLANET.',
    'Unscramble the letters to find the word. Your score is kept.',
    'word scramble unscramble anagram puzzle letters game',
    {
      css: BIG + BTN + '.big b{letter-spacing:6px}',
      body: '<h1>Word Scramble</h1><div class="mute" id="sc"></div><div class="card big"><span class="mute" id="h">Unscramble</span><b id="w"></b></div><form class="add" id="f"><input id="g" placeholder="Your answer" autocomplete="off" autocapitalize="off"><button class="primary">Check</button></form><button id="skip" style="width:100%;margin-top:10px">Show answer</button>',
      js: `const W = ['planet', 'garden', 'pencil', 'rabbit', 'winter', 'castle', 'pocket', 'bridge', 'candle', 'jungle', 'orange', 'turtle', 'basket', 'cookie', 'window', 'dragon', 'school', 'summer', 'puzzle', 'friend', 'island', 'kitten', 'mirror', 'yellow'];
let s = load('wordscramble', { right: 0, n: 0 }), cur = '';
const mix = (w) => { let m = w; while (m === w) m = w.split('').sort(() => Math.random() - 0.5).join(''); return m; };
function next() { cur = W[Math.floor(Math.random() * W.length)]; $('w').textContent = mix(cur).toUpperCase(); $('h').textContent = 'Unscramble'; $('g').value = ''; $('sc').textContent = s.right + ' solved of ' + s.n; }
$('f').onsubmit = (e) => { e.preventDefault(); const g = $('g').value.trim().toLowerCase(); if (!g) return; if (g === cur) { s.right++; s.n++; keep('wordscramble', s); $('h').textContent = 'Yes! Next one…'; setTimeout(next, 900); } else { $('h').textContent = 'Not quite. Try again.'; } };
$('skip').onclick = () => { s.n++; keep('wordscramble', s); $('w').textContent = cur.toUpperCase(); $('h').textContent = 'It was…'; setTimeout(next, 1500); };
next();`,
    });

  A('numberguess', 'fun', 'Guess the Number', 'hash', '#d93f4c', 'Higher… lower… 47!',
    'The phone picks a number from 1 to 100. Guess it in as few tries as you can.',
    'guess the number game higher lower 1 to 100 kids maths',
    {
      css: BIG,
      body: '<h1>Guess the Number</h1><div class="mute" id="best"></div><div class="card big"><span class="mute" id="tr">1 to 100</span><b id="h">?</b></div><form class="add" id="f"><input id="g" type="number" inputmode="numeric" placeholder="Your guess"><button class="primary">Guess</button></form><button id="nw" style="width:100%;margin-top:10px">New game</button>',
      js: `let s = load('numberguess', { best: 0 }), n, tries;
function start() { n = 1 + Math.floor(Math.random() * 100); tries = 0; $('h').textContent = '?'; $('tr').textContent = '1 to 100'; $('best').textContent = s.best ? 'Best: ' + s.best + ' tries' : ''; }
$('f').onsubmit = (e) => { e.preventDefault(); const g = parseInt($('g').value, 10); if (isNaN(g)) return; tries++; $('g').value = '';
  if (g === n) { $('h').textContent = n + '!'; $('tr').textContent = 'Got it in ' + tries + (tries === 1 ? ' try' : ' tries'); if (!s.best || tries < s.best) { s.best = tries; keep('numberguess', s); } $('best').textContent = 'Best: ' + s.best + ' tries'; }
  else { $('h').textContent = g < n ? 'Higher' : 'Lower'; $('tr').textContent = 'Guess ' + tries + ': ' + g; } };
$('nw').onclick = start; start();`,
    });

  P('simonsays', 'Simon Says', 'smile', '#ca8a04', 'Simon says touch your nose.',
    'Simon Says commands for little kids. Tap for the next one, and sometimes leave off “Simon says”.',
    'simon says commands kids game movement toddlers party',
    'Leave off “Simon says” sometimes!', 'Next command',
    ['Touch your nose', 'Jump three times', 'Spin around', 'Pat your head', 'Hop on one foot', 'Touch your toes', 'Wave your arms', 'Make a silly face', 'Stand like a flamingo', 'Clap five times', 'Freeze like a statue', 'Roar like a lion']);

  A('dicegames', 'fun', 'Dice Game Rules', 'dice-5', '#ea7a24', 'Pig: roll, but don’t hit a 1.',
    'Rules for easy dice games you can play anywhere.',
    'dice game rules pig farkle ship captain crew how to play',
    ref({ title: 'Dice Game Rules', sub: 'Use the Dice Roller app if you have no dice.', sections: [
      ['Pig (1 die)', [['Turn', 'Roll as often as you like, adding it up'], ['Roll a 1', 'You lose that turn’s points'], ['Hold', 'Bank your points and pass'], ['Win', 'First to 100']]],
      ['Ship, Captain, Crew (5 dice)', [['Goal', 'Get a 6 (ship), 5 (captain), 4 (crew), in that order'], ['Rolls', 'Three rolls a turn'], ['Score', 'The other two dice, once you have 6-5-4']]],
      ['Farkle (6 dice)', [['Scores', '1 = 100, 5 = 50, three of a kind = 100 × number (three 1s = 1,000)'], ['Turn', 'Set aside scorers, reroll the rest or bank'], ['Farkle', 'A roll with no scorers loses the turn’s points'], ['Win', 'First to 10,000']]]] }));

  A('cribbage', 'fun', 'Cribbage Scoring', 'layout-grid', '#7c5a3a', 'Fifteen two, fifteen four…',
    'How to count a cribbage hand.',
    'cribbage scoring how to count hand fifteens pairs runs flush nobs',
    ref({ title: 'Cribbage Scoring', sub: 'Count your hand plus the starter card.', sections: [
      ['Hand', [['Fifteen', '2 points for each set adding to 15'], ['Pair', '2 points'], ['Three of a kind', '6 points'], ['Four of a kind', '12 points'], ['Run of 3+', '1 point per card'], ['Flush', '4 (5 with the starter)'], ['Nobs', 'Jack of the starter’s suit: 1']]],
      ['Pegging', [['15 or 31', '2 points'], ['Go', '1 point'], ['Pairs and runs', 'Same as the hand']]]] }));

  A('wordofday', 'fun', 'Word of the Day', 'book', '#4338ca', 'Serendipity: a happy accident.',
    'A new interesting word each day, with what it means and how to use it.',
    'word of the day vocabulary new words meaning daily learn english',
    {
      css: '.big{padding:26px 20px;margin-top:16px}.big b{display:block;font:600 36px/1.15 var(--serif);margin:6px 0 10px}.big p{margin:8px 0 0}',
      body: '<h1>Word of the Day</h1><div class="mute" id="d"></div><div class="card big"><b id="w"></b><div id="m"></div><p class="mute" id="e"></p></div><button id="an" style="width:100%;margin-top:12px">Another word</button>',
      js: `const W = [['Serendipity', 'Finding something good by chance.', 'Meeting my best friend on a delayed train was pure serendipity.'], ['Ephemeral', 'Lasting a very short time.', 'The ephemeral beauty of cherry blossoms.'], ['Ubiquitous', 'Found everywhere.', 'Phones are ubiquitous now.'], ['Resilient', 'Able to recover quickly.', 'Kids are remarkably resilient.'], ['Mellifluous', 'Sweet and smooth to hear.', 'She had a mellifluous voice.'], ['Gregarious', 'Fond of company; sociable.', 'Our gregarious neighbour knows everyone.'], ['Petrichor', 'The smell of rain on dry ground.', 'I love the petrichor after a summer storm.'], ['Candid', 'Honest and direct.', 'Thanks for your candid feedback.'], ['Meticulous', 'Very careful about details.', 'He keeps meticulous notes.'], ['Wanderlust', 'A strong wish to travel.', 'Wanderlust hits every January.'], ['Tenacious', 'Not giving up easily.', 'A tenacious puppy with a sock.'], ['Quixotic', 'Idealistic but impractical.', 'A quixotic plan to read every book.'], ['Halcyon', 'Calm and happy, often of the past.', 'The halcyon days of summer break.'], ['Pragmatic', 'Practical, sensible.', 'Let’s take a pragmatic approach.'], ['Eloquent', 'Fluent and persuasive in speaking.', 'An eloquent speech.'], ['Benevolent', 'Kind and generous.', 'A benevolent stranger paid for lunch.'], ['Nostalgia', 'Fond longing for the past.', 'Old songs fill me with nostalgia.'], ['Ambivalent', 'Having mixed feelings.', 'I’m ambivalent about the move.'], ['Zealous', 'Full of energy for a cause.', 'A zealous gardener.'], ['Lucid', 'Clear and easy to understand.', 'A lucid explanation.'], ['Frugal', 'Careful with money.', 'Frugal habits add up.'], ['Jovial', 'Cheerful and friendly.', 'A jovial host.'], ['Sonder', 'Realising every passer-by has a life as full as yours.', 'Crowded trains give me sonder.'], ['Cacophony', 'A harsh mix of sounds.', 'A cacophony of car horns.'], ['Ineffable', 'Too great to describe in words.', 'The ineffable view from the summit.'], ['Hiraeth', 'Homesickness for a home you can’t return to (Welsh).', 'Old photos bring hiraeth.'], ['Vivacious', 'Lively and spirited.', 'A vivacious toddler.'], ['Diligent', 'Hard-working and careful.', 'A diligent student.'], ['Effervescent', 'Bubbly; full of life.', 'Her effervescent laugh.'], ['Solace', 'Comfort in sadness.', 'She found solace in music.']];
const today = dayKey(new Date()); let i = Math.abs(today.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7)) % W.length;
function show() { const [w, m, e] = W[i]; $('w').textContent = w; $('m').textContent = m; $('e').textContent = '“' + e + '”'; }
$('d').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
$('an').onclick = () => { i = (i + 1) % W.length; show(); }; show();`,
    });

  A('sayings', 'fun', 'Saying of the Day', 'sparkles', '#ca8a04', 'Many hands make light work.',
    'An old saying or proverb each day, and what it means.',
    'saying of the day proverb quote daily meaning wisdom',
    {
      css: '.big{padding:26px 20px;margin-top:16px}.big b{display:block;font:600 28px/1.25 var(--serif);margin:6px 0 12px}',
      body: '<h1>Saying of the Day</h1><div class="mute" id="d"></div><div class="card big"><b id="w"></b><div class="mute" id="m"></div></div><button id="an" style="width:100%;margin-top:12px">Another one</button>',
      js: `const W = [['Many hands make light work.', 'Jobs are easier when everyone helps.'], ['Don’t count your chickens before they hatch.', 'Don’t rely on something before it happens.'], ['The early bird catches the worm.', 'Starting early pays off.'], ['Actions speak louder than words.', 'What you do matters more than what you say.'], ['Better late than never.', 'Doing it late beats not doing it.'], ['A stitch in time saves nine.', 'Fix small problems before they grow.'], ['Rome wasn’t built in a day.', 'Big things take time.'], ['When in Rome, do as the Romans do.', 'Follow local customs.'], ['Don’t put all your eggs in one basket.', 'Spread your risk.'], ['Every cloud has a silver lining.', 'Something good comes from most bad things.'], ['Practice makes perfect.', 'Keep at it and you’ll improve.'], ['Two heads are better than one.', 'Working together helps.'], ['Where there’s a will, there’s a way.', 'Determination finds a path.'], ['Don’t judge a book by its cover.', 'Look past first impressions.'], ['Slow and steady wins the race.', 'Patience beats rushing.'], ['The grass is always greener on the other side.', 'Other lives often look better than they are.'], ['You can’t have your cake and eat it too.', 'You can’t have it both ways.'], ['Necessity is the mother of invention.', 'Need drives new ideas.']];
const today = dayKey(new Date()); let i = Math.abs(today.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 3)) % W.length;
function show() { $('w').textContent = W[i][0]; $('m').textContent = W[i][1]; }
$('d').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
$('an').onclick = () => { i = (i + 1) % W.length; show(); }; show();`,
    });

  P('funfacts', 'Fun Facts', 'lightbulb', '#0f8a7e', 'Octopuses have three hearts.',
    'Surprising true facts to share at dinner. Tap for one.',
    'fun facts trivia surprising true facts kids dinner random',
    'All true. Tap for one.', 'Tell me a fact',
    ['Octopuses have three hearts.', 'Honey never spoils.', 'A group of flamingos is called a flamboyance.', 'Bananas are berries, but strawberries aren’t.', 'Sloths can hold their breath longer than dolphins.', 'Wombat poop is cube-shaped.', 'There are more trees on Earth than stars in the Milky Way.', 'A day on Venus is longer than its year.', 'Sharks existed before trees.', 'Cows have best friends.', 'The Eiffel Tower grows taller in summer heat.', 'Sea otters hold hands while they sleep.']);

  P('thisorthat', 'This or That', 'scale', '#c2417a', 'Beach or mountains?',
    'Quick two-way questions for car rides and dinner. Tap for one.',
    'this or that questions would you rather quick choices kids conversation',
    'Pick one, and say why.', 'Next question',
    ['Beach or mountains?', 'Cats or dogs?', 'Pizza or tacos?', 'Summer or winter?', 'Books or movies?', 'Sunrise or sunset?', 'Sweet or salty?', 'Fly or be invisible?', 'Morning or night?', 'City or countryside?', 'Pancakes or waffles?', 'Rollercoaster or ferris wheel?']);

  A('colormemory', 'fun', 'Colour Memory', 'brain', '#6550e8', 'Round 9. Can you beat it?',
    'Watch the colours light up in order, then tap them back. Each round adds one more.',
    'colour memory game sequence repeat pattern simon style brain kids',
    {
      css: '.pad{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.pad button{height:120px;border-radius:8px;opacity:.55;transition:opacity .1s}.pad button.on{opacity:1}.pad [data-i="0"]{background:#3f7d3a}.pad [data-i="1"]{background:#d93f4c}.pad [data-i="2"]{background:#ca8a04}.pad [data-i="3"]{background:#2f6fe4}',
      body: '<h1>Colour Memory</h1><div class="mute" id="st">Tap Start.</div><div class="pad" id="pad"><button data-i="0" aria-label="Green"></button><button data-i="1" aria-label="Red"></button><button data-i="2" aria-label="Yellow"></button><button data-i="3" aria-label="Blue"></button></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>',
      js: `let s = load('colormemory', { best: 0 }), seq = [], pos = 0, busy = false, ac;
const tone = (i) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.connect(g); g.connect(ac.destination); o.frequency.value = [330, 262, 392, 494][i]; g.gain.value = 0.15; o.start(); o.stop(ac.currentTime + 0.25); } catch {} };
const flash = (i) => { const b = document.querySelector('[data-i="' + i + '"]'); b.classList.add('on'); tone(i); setTimeout(() => b.classList.remove('on'), 350); };
const st = (t) => ($('st').textContent = t + (s.best ? ' · Best: ' + s.best : ''));
function play() { busy = true; pos = 0; seq.forEach((x, k) => setTimeout(() => flash(x), 600 * k + 400)); setTimeout(() => { busy = false; st('Your turn. Round ' + seq.length); }, 600 * seq.length + 400); }
function add() { seq.push(Math.floor(Math.random() * 4)); st('Watch…'); play(); }
$('go').onclick = () => { seq = []; add(); };
$('pad').onclick = (e) => { const i = e.target.dataset.i; if (i == null || busy || !seq.length) return; flash(+i);
  if (+i !== seq[pos]) { const r = seq.length - 1; if (r > s.best) { s.best = r; keep('colormemory', s); } seq = []; st('Oops! You reached ' + r + '.'); return; }
  pos++; if (pos === seq.length) { busy = true; setTimeout(add, 700); } };
st('Tap Start.');`,
    });

  A('tapdot', 'fun', 'Tap the Dot', 'target', '#d93f4c', '34 taps in 30 seconds.',
    'Tap the dot as fast as you can before it moves. 30 seconds a round.',
    'tap the dot game reflex speed fast fingers kids 30 seconds',
    {
      css: '#area{position:relative;height:360px;margin-top:14px;overflow:hidden;touch-action:manipulation}#dot{position:absolute;width:56px;height:56px;border-radius:50%;background:var(--accent);border:0;display:none}.top{display:flex;justify-content:space-between;margin-top:10px;font-weight:600}',
      body: '<h1>Tap the Dot</h1><div class="top"><span id="sc">0 taps</span><span id="t">30 s</span></div><div class="card" id="area"><button id="dot" aria-label="Dot"></button></div><div class="mute" id="best" style="margin-top:8px"></div><button class="primary" id="go" style="width:100%;margin-top:10px">Start</button>',
      js: `let s = load('tapdot', { best: 0 }), sc = 0, t = null, left = 30;
const move = () => { const a = $('area'), d = $('dot'); d.style.left = Math.random() * (a.clientWidth - 56) + 'px'; d.style.top = Math.random() * (a.clientHeight - 56) + 'px'; };
const best = () => ($('best').textContent = s.best ? 'Best: ' + s.best + ' taps' : '');
$('go').onclick = () => { sc = 0; left = 30; $('sc').textContent = '0 taps'; $('dot').style.display = 'block'; move(); clearInterval(t);
  t = setInterval(() => { left--; $('t').textContent = left + ' s'; if (left <= 0) { clearInterval(t); t = null; $('dot').style.display = 'none'; if (sc > s.best) { s.best = sc; keep('tapdot', s); } best(); } }, 1000); };
$('dot').onclick = () => { if (!t) return; sc++; $('sc').textContent = sc + ' taps'; move(); };
best();`,
    });

  A('lawngames', 'fun', 'Lawn Game Rules', 'trophy', '#3f7d3a', 'Cornhole: 3 in the hole, 1 on the board.',
    'Rules for backyard games: cornhole, horseshoes, bocce and ladder toss.',
    'lawn game rules cornhole horseshoes bocce ladder toss backyard scoring',
    ref({ title: 'Lawn Game Rules', sub: 'Scoring at a glance.', sections: [
      ['Cornhole', [['Distance', '27 ft between boards'], ['Scores', 'In the hole 3, on the board 1'], ['Cancel', 'Only the difference counts each round'], ['Win', 'Exactly 21']]],
      ['Horseshoes', [['Distance', '40 ft'], ['Ringer', '3 points'], ['Closest within a shoe’s width', '1 point'], ['Win', '21 or 40']]],
      ['Bocce', [['Start', 'Throw the small ball (pallino)'], ['Score', '1 point for each ball closer than the other team’s best'], ['Win', '12']]],
      ['Ladder toss', [['Rungs', 'Top 3, middle 2, bottom 1'], ['Win', 'Exactly 21']]]] }));

  A('poolrules', 'fun', 'Pool Rules', 'target', '#0e7490', 'Sink the 8 last.',
    'The basics of 8-ball and 9-ball pool, and common fouls.',
    'pool billiards rules 8 ball 9 ball fouls scratch how to play',
    ref({ title: 'Pool Rules', sub: 'House rules vary.', sections: [
      ['8-ball', [['Groups', 'Solids (1–7) or stripes (9–15)'], ['Win', 'Sink your group, then call and sink the 8'], ['Lose', 'Sinking the 8 early or scratching on it']]],
      ['9-ball', [['Order', 'Always hit the lowest ball first'], ['Win', 'Sink the 9, at any time, legally']]],
      ['Fouls', [['Scratch', 'Cue ball in a pocket'], ['Wrong ball first', 'Hitting the other group first'], ['No rail', 'Nothing hits a cushion after contact'], ['Penalty', 'Other player gets ball in hand']]]] }));

  A('cardtricks', 'fun', 'Easy Card Tricks', 'sparkles', '#6550e8', 'The 21-card trick never fails.',
    'Simple card tricks anyone can learn in five minutes.',
    'easy card tricks magic beginner kids 21 card trick learn',
    ref({ title: 'Easy Card Tricks', sub: 'Practise before you perform.', sections: [
      ['21-card trick', [['Deal', '21 cards in 3 columns of 7, face up'], ['Pick', 'They pick a card in their head and say which column'], ['Gather', 'Put their column in the middle, deal again'], ['Repeat', 'Three times in all'], ['Reveal', 'Their card is the 11th']]],
      ['Key card', [['Peek', 'Secretly see the bottom card'], ['Place', 'They put their card on top, cut the deck'], ['Find', 'Their card is right after your key card']]]] }));

  A('magictricks', 'fun', 'Easy Magic Tricks', 'sparkles', '#c2417a', 'Make a coin vanish.',
    'Simple magic tricks with things around the house.',
    'easy magic tricks kids coin vanish pencil rubber band beginner',
    ref({ title: 'Easy Magic Tricks', sub: 'Never tell how it’s done!', sections: [
      ['Tricks', [['Rubbery pencil', 'Hold a pencil loosely near the end and wiggle it'], ['Coin vanish', 'Pretend to take it in your other hand, keep it in the first'], ['Floating cup', 'Thumb through a hole in the back of a paper cup'], ['Jumping band', 'Rubber band jumps between fingers'], ['Mind reading', 'Pick a number, double it, add 10, halve it, take away the first number: it’s 5']]]] }));

  A('paperplanes', 'fun', 'Paper Airplanes', 'plane', '#2f6fe4', 'The dart goes fastest.',
    'How to fold three good paper airplanes.',
    'paper airplanes folding instructions dart glider kids how to make',
    ref({ title: 'Paper Airplanes', sub: 'Start with a sheet of printer paper.', sections: [
      ['Dart (fast)', [['1', 'Fold in half long-ways, unfold'], ['2', 'Fold top corners to the centre'], ['3', 'Fold the new edges to the centre again'], ['4', 'Fold in half, fold each wing down']]],
      ['Glider (floats)', [['1', 'Fold the top 3 inches down, twice'], ['2', 'Fold in half'], ['3', 'Fold wide wings down level with the bottom']]],
      ['Tips', [['Throw', 'Gently, slightly upward'], ['Dives?', 'Bend the back edges up a little']]]] }));

  A('juggling', 'fun', 'Learn to Juggle', 'activity', '#ea7a24', 'Start with one ball.',
    'Learn to juggle three balls in small steps.',
    'learn to juggle three balls steps beginner cascade',
    ref({ title: 'Learn to Juggle', sub: 'Use soft balls or rolled socks.', sections: [
      ['Steps', [['1 ball', 'Toss from hand to hand, eye height, in an arc'], ['2 balls', 'Toss one; when it peaks, toss the other under it'], ['3 balls', 'Two in one hand: toss, toss, toss, each at the peak'], ['Practise', 'Over a bed, 5 minutes a day']]]] }));

  A('chessrules', 'fun', 'Chess Basics', 'trophy', '#23201b', 'Knights move in an L.',
    'How each chess piece moves, and the special moves.',
    'chess rules how pieces move basics castling en passant beginners',
    ref({ title: 'Chess Basics', sub: 'White moves first.', sections: [
      ['Pieces', [['King', 'One square any way'], ['Queen', 'Any distance, any straight line'], ['Rook', 'Any distance, straight'], ['Bishop', 'Any distance, diagonal'], ['Knight', 'L shape, can jump'], ['Pawn', 'Forward 1 (2 on its first move), captures diagonally']]],
      ['Special', [['Castling', 'King moves 2 toward a rook, rook hops over'], ['Promotion', 'Pawn reaching the end becomes any piece'], ['En passant', 'Capture a pawn that just moved 2 past yours']]],
      ['Ending', [['Checkmate', 'King attacked and can’t escape: you win'], ['Stalemate', 'No legal moves but not in check: draw']]]] }));

  A('chessopenings', 'fun', 'Chess Openings', 'flag', '#7c5a3a', 'Italian: e4, e5, Nf3, Nc6, Bc4.',
    'A few classic chess openings with their first moves.',
    'chess openings italian ruy lopez sicilian queens gambit moves beginners',
    ref({ title: 'Chess Openings', sub: 'First moves.', sections: [
      ['For white', [['Italian Game', '1.e4 e5 2.Nf3 Nc6 3.Bc4'], ['Ruy Lopez', '1.e4 e5 2.Nf3 Nc6 3.Bb5'], ['Queen’s Gambit', '1.d4 d5 2.c4'], ['London System', '1.d4, 2.Bf4, 3.e3']]],
      ['For black', [['Sicilian', '1.e4 c5'], ['French', '1.e4 e6'], ['Caro-Kann', '1.e4 c6']]],
      ['Tips', [['Centre', 'Control the middle'], ['Develop', 'Knights and bishops out early'], ['Castle', 'Keep your king safe']]]] }));

  A('checkers', 'fun', 'Checkers Rules', 'layout-grid', '#d93f4c', 'Jump if you can.',
    'How to play checkers (draughts).',
    'checkers draughts rules how to play king jump',
    ref({ title: 'Checkers Rules', sub: 'Dark squares only.', sections: [
      ['Rules', [['Move', 'Diagonally forward one square'], ['Jump', 'Over an opponent’s piece into an empty square; it’s captured'], ['Must jump', 'If you can jump, you must'], ['Multi-jump', 'Keep jumping if you can'], ['King', 'Reach the far row: stack a piece, it moves both ways'], ['Win', 'Capture or block all their pieces']]]] }));

  A('pokerchips', 'fun', 'Poker Chip Split', 'coins', '#3f7d3a', '$20 buy-in: 40 chips each.',
    'How to split poker chips for a home game: how many of each colour per player.',
    'poker chips split home game buy in colours values players',
    calc('pokerchips', 'Poker Chip Split', 'A common home-game split.',
      f('p', 'Players', 6) + f('b', 'Buy-in ($)', 20),
      R('w', 'White ($0.25)') + R('r', 'Red ($0.50)') + R('g', 'Green ($1)') + R('k', 'Black ($5)') + M('t', 'Each player'),
      `function go() { const b = v('b'); const k = Math.floor(b * 0.25 / 5), g = Math.floor((b * 0.4) / 1), rest = b - k * 5 - g, r = Math.floor(rest * 0.5 / 0.5), w = Math.round((rest - r * 0.5) / 0.25);
  put('w', w + ' chips'); put('r', r + ' chips'); put('g', g + ' chips'); put('k', k + ' chips'); put('t', (w + r + g + k) + ' chips, ' + $$(b)); }`));

  A('luckynumbers', 'fun', 'Lucky Numbers', 'sparkles', '#ca8a04', '7, 13, 22, 31, 44.',
    'Pick random numbers: say 5 numbers from 1 to 50, with no repeats.',
    'lucky numbers random picker lottery numbers unique range',
    {
      css: '.big{text-align:center;padding:26px 12px;margin-top:16px}.big b{display:block;font:600 30px/1.3 var(--serif)}',
      body: '<h1>Lucky Numbers</h1><div class="fl" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px"><label class="mute">How many<input id="n" type="number" min="1" value="5" style="width:100%;margin-top:4px"></label><label class="mute">From 1 to<input id="mx" type="number" min="2" value="50" style="width:100%;margin-top:4px"></label></div><div class="card big"><b id="out">–</b></div><button class="primary" id="go" style="width:100%;margin-top:12px">Pick</button>',
      js: `$('go').onclick = () => { const mx = Math.max(2, parseInt($('mx').value, 10) || 50), n = Math.min(mx, Math.max(1, parseInt($('n').value, 10) || 5)); const set = new Set(); while (set.size < n) set.add(1 + Math.floor(Math.random() * mx)); $('out').textContent = [...set].sort((a, b) => a - b).join(', '); };`,
    });

  P('fortune', 'Fortune Cookie', 'sparkles', '#b45309', 'A pleasant surprise is coming your way.',
    'A cheerful fortune-cookie message. Just for fun.',
    'fortune cookie message random fun prediction cheerful',
    'Just for fun.', 'Crack it open',
    ['A pleasant surprise is coming your way.', 'Your hard work will soon pay off.', 'Someone is thinking of you right now.', 'A new friendship will bring you joy.', 'Today is a good day to try something new.', 'Good news will come from far away.', 'Your kindness will return to you.', 'An adventure awaits this weekend.', 'You will find what you lost.', 'Laughter is in your near future.']);

  A('capitals', 'fun', 'World Capitals Quiz', 'globe', '#0e7490', 'Capital of Canada? Ottawa.',
    'A multiple-choice quiz on capital cities around the world.',
    'world capitals quiz geography countries capital cities multiple choice',
    quiz('capitals', 'World Capitals Quiz', 'Pick the capital.', [['Canada', 'Ottawa'], ['Australia', 'Canberra'], ['Japan', 'Tokyo'], ['Brazil', 'Brasília'], ['Egypt', 'Cairo'], ['France', 'Paris'], ['Germany', 'Berlin'], ['Italy', 'Rome'], ['Spain', 'Madrid'], ['Mexico', 'Mexico City'], ['India', 'New Delhi'], ['China', 'Beijing'], ['Kenya', 'Nairobi'], ['Argentina', 'Buenos Aires'], ['Turkey', 'Ankara'], ['Norway', 'Oslo'], ['Ireland', 'Dublin'], ['South Korea', 'Seoul'], ['Peru', 'Lima'], ['Greece', 'Athens'], ['Portugal', 'Lisbon'], ['Thailand', 'Bangkok'], ['New Zealand', 'Wellington'], ['Switzerland', 'Bern']]));

  A('statecapitals', 'fun', 'State Capitals Quiz', 'map', '#3f7d3a', 'Capital of Texas? Austin.',
    'A multiple-choice quiz on US state capitals.',
    'us state capitals quiz geography states multiple choice kids school',
    quiz('statecapitals', 'State Capitals Quiz', 'Pick the capital.', [['Alabama', 'Montgomery'], ['Alaska', 'Juneau'], ['Arizona', 'Phoenix'], ['California', 'Sacramento'], ['Colorado', 'Denver'], ['Florida', 'Tallahassee'], ['Georgia', 'Atlanta'], ['Illinois', 'Springfield'], ['Kentucky', 'Frankfort'], ['Massachusetts', 'Boston'], ['Michigan', 'Lansing'], ['Nevada', 'Carson City'], ['New York', 'Albany'], ['Ohio', 'Columbus'], ['Oregon', 'Salem'], ['Pennsylvania', 'Harrisburg'], ['Texas', 'Austin'], ['Utah', 'Salt Lake City'], ['Vermont', 'Montpelier'], ['Washington', 'Olympia'], ['Wisconsin', 'Madison'], ['Tennessee', 'Nashville'], ['Virginia', 'Richmond'], ['North Carolina', 'Raleigh']]));

  A('mentalmath', 'fun', 'Mental Math', 'calculator', '#4338ca', '7 × 8? Quick!',
    'Quick mental arithmetic questions: easy, medium or hard. Keeps your score.',
    'mental math practice arithmetic quiz addition subtraction multiplication kids brain',
    {
      css: BIG + '.seg{display:flex;gap:6px;margin-top:12px}.seg button{flex:1;min-height:42px}.seg button.on{background:var(--accent);color:#fff}',
      body: '<h1>Mental Math</h1><div class="seg" id="seg"><button data-l="0">Easy</button><button data-l="1">Medium</button><button data-l="2">Hard</button></div><div class="card big"><span class="mute" id="sc"></span><b id="q"></b><span class="mute" id="fb"></span></div><form class="add" id="f"><input id="a" type="number" inputmode="numeric" placeholder="Answer" autocomplete="off"><button class="primary">Check</button></form>',
      js: `let s = load('mentalmath', { l: 0, right: 0, n: 0 }), ans;
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function next() { const L = [[1, 10], [5, 50], [12, 99]][s.l], op = r(0, 2); let a = r(L[0], L[1]), b = r(L[0], L[1]), q;
  if (op === 0) { q = a + ' + ' + b; ans = a + b; } else if (op === 1) { if (b > a) [a, b] = [b, a]; q = a + ' − ' + b; ans = a - b; } else { a = r(2, [10, 12, 25][s.l]); b = r(2, [10, 12, 15][s.l]); q = a + ' × ' + b; ans = a * b; }
  $('q').textContent = q; $('a').value = ''; $('sc').textContent = s.right + ' right of ' + s.n; document.querySelectorAll('#seg button').forEach((x) => x.classList.toggle('on', +x.dataset.l === s.l)); }
$('seg').onclick = (e) => { const l = e.target.dataset.l; if (l != null) { s.l = +l; keep('mentalmath', s); $('fb').textContent = ''; next(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const v = parseInt($('a').value, 10); if (isNaN(v)) return; s.n++; if (v === ans) { s.right++; $('fb').textContent = 'Right!'; } else $('fb').textContent = 'It was ' + ans; keep('mentalmath', s); next(); };
next();`,
    });

  A('partygames', 'fun', 'Party Games for Grown-Ups', 'party-popper', '#d93f4c', 'Fishbowl: three rounds, same names.',
    'Easy party games for adults that need little more than paper and pens.',
    'party games adults fishbowl celebrity werewolf mafia two truths and a lie',
    ref({ title: 'Party Games for Grown-Ups', sub: 'Paper, pens, a bowl.', sections: [
      ['Games', [['Two truths and a lie', 'Others guess the lie'], ['Fishbowl', 'Names in a bowl. Round 1: describe. Round 2: one word. Round 3: act it out.'], ['Mafia / Werewolf', 'Secret roles; the village votes out who they suspect'], ['Who am I?', 'Name stuck on your back, ask yes-or-no questions'], ['Contact', 'Guess a word letter by letter with clue duels'], ['Telephone pictures', 'Alternate writing and drawing down the line']]]] }));

  A('campsongs', 'fun', 'Campfire Songs', 'music', '#ea7a24', 'Row, row, row your boat, in rounds.',
    'Classic sing-along songs for campfires and car rides.',
    'campfire songs sing along kids camp car ride rounds classic',
    ref({ title: 'Campfire Songs', sub: 'Everyone knows these.', sections: [
      ['Rounds', [['Row, Row, Row Your Boat', 'Start each group a line apart'], ['Frère Jacques', 'Also a round'], ['Kookaburra', 'Sits in the old gum tree']]],
      ['Sing-alongs', [['Old MacDonald', 'Take turns picking animals'], ['The Wheels on the Bus', 'With actions'], ['She’ll Be Coming Round the Mountain', 'Add a verse each'], ['This Land Is Your Land', ''], ['Home on the Range', ''], ['Down by the Bay', 'Make up silly rhymes']]]] }));

  A('dotsboxes', 'fun', 'Dots and Boxes', 'layout-grid', '#2f6fe4', 'Close a box, go again.',
    'The classic pen-and-paper game for two players. Take turns drawing lines; close a box to claim it and go again.',
    'dots and boxes game two players pen paper lines squares',
    {
      css: '#g{display:grid;grid-template-columns:repeat(4,10px 1fr) 10px;grid-template-rows:repeat(4,10px 1fr) 10px;aspect-ratio:1;margin-top:14px;padding:10px}#g i{background:var(--fg);border-radius:50%}#g .h,#g .v{background:rgba(35,32,27,.08);border:0;padding:0;min-height:0;border-radius:3px}#g .h{margin:0 2px}#g .v{margin:2px 0}#g .p1{background:#d93f4c}#g .p2{background:#2f6fe4}#g .b{border-radius:2px;margin:3px}#g .b1{background:rgba(217,63,76,.25)}#g .b2{background:rgba(47,111,228,.25)}.top{display:flex;justify-content:space-between;margin-top:12px;font-weight:600}.top .on{text-decoration:underline}',
      body: '<h1>Dots and Boxes</h1><div class="top"><span id="s1" style="color:#d93f4c"></span><span id="s2" style="color:#2f6fe4"></span></div><div class="card" id="g"></div><div class="mute" id="msg" style="margin-top:8px"></div><button id="nw" style="width:100%;margin-top:10px">New game</button>',
      js: `const N = 4; let H, V, B, turn, sc;
function start() { H = Array.from({ length: N + 1 }, () => Array(N).fill(0)); V = Array.from({ length: N }, () => Array(N + 1).fill(0)); B = Array.from({ length: N }, () => Array(N).fill(0)); turn = 1; sc = [0, 0, 0]; render(); }
function render() { let h = ''; for (let r = 0; r <= 2 * N; r++) for (let c = 0; c <= 2 * N; c++) {
    if (r % 2 === 0 && c % 2 === 0) h += '<i></i>';
    else if (r % 2 === 0) h += '<button class="h' + (H[r / 2][(c - 1) / 2] ? ' p' + H[r / 2][(c - 1) / 2] : '') + '" data-t="h" data-r="' + r / 2 + '" data-c="' + (c - 1) / 2 + '" aria-label="Line"></button>';
    else if (c % 2 === 0) h += '<button class="v' + (V[(r - 1) / 2][c / 2] ? ' p' + V[(r - 1) / 2][c / 2] : '') + '" data-t="v" data-r="' + (r - 1) / 2 + '" data-c="' + c / 2 + '" aria-label="Line"></button>';
    else { const o = B[(r - 1) / 2][(c - 1) / 2]; h += '<span class="b' + (o ? ' b' + o : '') + '"></span>'; } }
  $('g').innerHTML = h; $('s1').textContent = 'Red: ' + sc[1]; $('s2').textContent = 'Blue: ' + sc[2]; $('s1').className = turn === 1 ? 'on' : ''; $('s2').className = turn === 2 ? 'on' : '';
  $('msg').textContent = sc[1] + sc[2] === N * N ? (sc[1] === sc[2] ? 'A tie!' : (sc[1] > sc[2] ? 'Red' : 'Blue') + ' wins!') : (turn === 1 ? 'Red' : 'Blue') + '’s turn'; }
const full = (r, c) => H[r][c] && H[r + 1][c] && V[r][c] && V[r][c + 1];
$('g').onclick = (e) => { const d = e.target.dataset; if (!d.t) return; const r = +d.r, c = +d.c, L = d.t === 'h' ? H : V; if (L[r][c]) return; L[r][c] = turn; let got = 0;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (!B[i][j] && full(i, j)) { B[i][j] = turn; sc[turn]++; got = 1; }
  if (!got) turn = 3 - turn; render(); };
$('nw').onclick = start; start();`,
    });

  A('take21', 'fun', 'Don’t Take the Last', 'hash', '#ca8a04', '21 sticks. Take 1, 2 or 3.',
    'A simple strategy game against the phone. 21 sticks, take 1 to 3 at a time. Whoever takes the last one loses.',
    'take away 21 nim strategy game sticks last one loses maths kids',
    {
      css: '.sticks{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:20px 12px;margin-top:14px;min-height:90px}.sticks i{width:8px;height:56px;border-radius:3px;background:#b45309}.row{display:flex;gap:8px;margin-top:12px}.row button{flex:1;min-height:52px;font-size:18px}',
      body: '<h1>Don’t Take the Last</h1><div class="mute">Take 1, 2 or 3. Whoever takes the last stick loses.</div><div class="card sticks" id="st"></div><div class="mute" id="msg" style="text-align:center;margin-top:8px"></div><div class="row" id="row"><button data-n="1">Take 1</button><button data-n="2">Take 2</button><button data-n="3">Take 3</button></div><button id="nw" style="width:100%;margin-top:10px">New game</button>',
      js: `let n, over, s = load('take21', { w: 0, l: 0 });
const draw = () => ($('st').innerHTML = '<i></i>'.repeat(n));
function start() { n = 21; over = false; draw(); $('msg').textContent = 'You go first. Won ' + s.w + ', lost ' + s.l; }
function end(youWin) { over = true; if (youWin) s.w++; else s.l++; keep('take21', s); $('msg').textContent = (youWin ? 'You win! ' : 'You took the last one. ') + 'Won ' + s.w + ', lost ' + s.l; }
$('row').onclick = (e) => { const k = +e.target.dataset.n; if (!k || over || k > n) return; n -= k; draw(); if (n === 0) return end(false);
  let p = (n - 1) % 4; if (p === 0 || Math.random() < 0.3) p = 1 + Math.floor(Math.random() * Math.min(3, n)); p = Math.min(p, n);
  setTimeout(() => { n -= p; draw(); if (n === 0) return end(true); $('msg').textContent = 'Phone took ' + p + '. ' + n + ' left.'; }, 500); };
$('nw').onclick = start; start();`,
    });

  A('codebreaker', 'fun', 'Code Breaker', 'lock', '#23201b', '4 digits, 10 tries.',
    'Crack the secret 4-digit code (digits 1 to 6). After each guess you learn how many are right and in place, and how many are right but misplaced.',
    'code breaker logic game guess secret code digits clues mastermind style',
    {
      css: '.g{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;font:600 20px var(--serif);letter-spacing:4px}.g small{font:500 14px -apple-system,system-ui,sans-serif;letter-spacing:0;color:var(--mute)}',
      body: '<h1>Code Breaker</h1><div class="mute">Digits 1–6, repeats allowed. ● right place, ○ right digit wrong place.</div><form class="add" id="f" style="margin-top:12px"><input id="g" inputmode="numeric" maxlength="4" placeholder="e.g. 1234" autocomplete="off"><button class="primary">Guess</button></form><div class="mute" id="msg" style="margin-top:8px"></div><div class="list" id="list"></div><button id="nw" style="width:100%;margin-top:10px">New code</button>',
      js: `let code, gs;
function start() { code = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 6)).join(''); gs = []; render(); $('msg').textContent = '10 tries.'; }
function score(g) { let a = 0, b = 0; const cr = [], gr = []; for (let i = 0; i < 4; i++) { if (g[i] === code[i]) a++; else { cr.push(code[i]); gr.push(g[i]); } } gr.forEach((x) => { const k = cr.indexOf(x); if (k >= 0) { b++; cr.splice(k, 1); } }); return [a, b]; }
function render() { $('list').innerHTML = gs.map(([g, a, b], i) => '<div class="card g">' + g + '<small>' + ('●'.repeat(a) + '○'.repeat(b) || 'nothing') + ' · ' + (i + 1) + '</small></div>').reverse().join(''); }
$('f').onsubmit = (e) => { e.preventDefault(); const g = $('g').value.trim(); if (!/^[1-6]{4}$/.test(g) || gs.length >= 10 || (gs.length && gs[gs.length - 1][1] === 4)) { if (!/^[1-6]{4}$/.test(g)) $('msg').textContent = 'Four digits, each 1 to 6.'; return; }
  const [a, b] = score(g); gs.push([g, a, b]); $('g').value = ''; render();
  $('msg').textContent = a === 4 ? 'Cracked it in ' + gs.length + '!' : gs.length >= 10 ? 'Out of tries. The code was ' + code + '.' : (10 - gs.length) + ' tries left.'; };
$('nw').onclick = start; start();`,
    });

  A('slidepuzzle', 'fun', 'Sliding Puzzle', 'layout-grid', '#0f8a7e', 'Put 1 to 8 back in order.',
    'Slide the tiles into order, 1 to 8, with the gap at the end.',
    'sliding puzzle 8 puzzle 15 tiles order brain game',
    {
      css: '#b{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:14px;aspect-ratio:1;padding:8px}#b button{font:600 34px var(--serif);min-height:0;height:100%}#b .e{visibility:hidden}',
      body: '<h1>Sliding Puzzle</h1><div class="mute" id="msg"></div><div class="card" id="b"></div><button id="nw" style="width:100%;margin-top:12px">Shuffle</button>',
      js: `let t, mv, s = load('slidepuzzle', { best: 0 });
const adj = (i, j) => Math.abs((i % 3) - (j % 3)) + Math.abs(Math.floor(i / 3) - Math.floor(j / 3)) === 1;
function start() { t = [1, 2, 3, 4, 5, 6, 7, 8, 0]; for (let k = 0; k < 200; k++) { const z = t.indexOf(0), opts = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((j) => adj(z, j)); const j = opts[Math.floor(Math.random() * opts.length)]; t[z] = t[j]; t[j] = 0; } mv = 0; render(); }
const solved = () => t.join() === '1,2,3,4,5,6,7,8,0';
function render() { $('b').innerHTML = t.map((x, i) => '<button data-i="' + i + '"' + (x ? '' : ' class="e"') + '>' + (x || '') + '</button>').join(''); $('msg').textContent = solved() && mv ? 'Solved in ' + mv + ' moves!' : mv + ' moves' + (s.best ? ' · Best: ' + s.best : ''); }
$('b').onclick = (e) => { const i = e.target.dataset.i; if (i == null || solved()) return; const z = t.indexOf(0); if (!adj(+i, z)) return; t[z] = t[+i]; t[+i] = 0; mv++; if (solved() && (!s.best || mv < s.best)) { s.best = mv; keep('slidepuzzle', s); } render(); };
$('nw').onclick = start; start();`,
    });

  A('lightpuzzle', 'fun', 'Lights Off', 'lightbulb', '#ca8a04', 'Turn every light off.',
    'Tapping a light flips it and its neighbours. Turn them all off.',
    'lights off puzzle toggle grid brain game logic',
    {
      css: '#b{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:14px;aspect-ratio:1;padding:8px}#b button{min-height:0;height:100%;background:rgba(35,32,27,.08)}#b .on{background:#ca8a04;box-shadow:0 0 12px rgba(202,138,4,.6)}',
      body: '<h1>Lights Off</h1><div class="mute" id="msg"></div><div class="card" id="b"></div><button id="nw" style="width:100%;margin-top:12px">New puzzle</button>',
      js: `let g, mv;
const flip = (i) => { const r = Math.floor(i / 5), c = i % 5; [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const R = r + a, C = c + b; if (R >= 0 && R < 5 && C >= 0 && C < 5) g[R * 5 + C] ^= 1; }); };
function start() { g = Array(25).fill(0); while (!g.some(Boolean)) for (let k = 0; k < 8; k++) flip(Math.floor(Math.random() * 25)); mv = 0; render(); }
function render() { $('b').innerHTML = g.map((x, i) => '<button data-i="' + i + '"' + (x ? ' class="on"' : '') + ' aria-label="Light ' + (i + 1) + (x ? ' on' : ' off') + '"></button>').join(''); $('msg').textContent = g.some(Boolean) ? mv + ' moves' : 'All off in ' + mv + ' moves!'; }
$('b').onclick = (e) => { const i = e.target.dataset.i; if (i == null || !g.some(Boolean)) return; flip(+i); mv++; render(); };
$('nw').onclick = start; start();`,
    });

  A('pig', 'fun', 'Pig Dice Game', 'dice-5', '#c2417a', 'Roll again, or hold?',
    'The dice game Pig for two players: roll to build up points, but a 1 loses them. First to 100 wins.',
    'pig dice game two players roll hold 100 push your luck',
    {
      css: BIG + BTN + '.top{display:flex;justify-content:space-between;margin-top:12px;font-weight:600}.top .on{text-decoration:underline}',
      body: '<h1>Pig</h1><div class="top"><span id="p1"></span><span id="p2"></span></div><div class="card big"><span class="mute" id="msg"></span><b id="d">–</b><span class="mute" id="tt"></span></div><div class="row"><button class="primary" id="roll">Roll</button><button id="hold">Hold</button></div><button id="nw" style="width:100%;margin-top:10px">New game</button>',
      js: `let sc, turn, tt, over;
function start() { sc = [0, 0]; turn = 0; tt = 0; over = false; $('d').textContent = '–'; render('Player 1, roll!'); }
function render(m) { $('p1').textContent = 'Player 1: ' + sc[0]; $('p2').textContent = 'Player 2: ' + sc[1]; $('p1').className = turn === 0 ? 'on' : ''; $('p2').className = turn === 1 ? 'on' : ''; $('tt').textContent = 'This turn: ' + tt; if (m) $('msg').textContent = m; }
$('roll').onclick = () => { if (over) return; const r = 1 + Math.floor(Math.random() * 6); $('d').textContent = r; if (r === 1) { tt = 0; turn = 1 - turn; render('Rolled a 1! Player ' + (turn + 1) + '’s turn'); } else { tt += r; render('Roll again or hold'); } };
$('hold').onclick = () => { if (over || !tt) return; sc[turn] += tt; tt = 0; if (sc[turn] >= 100) { over = true; render('Player ' + (turn + 1) + ' wins!'); return; } turn = 1 - turn; render('Player ' + (turn + 1) + ', roll!'); };
$('nw').onclick = start; start();`,
    });

  A('higherlower', 'fun', 'Higher or Lower', 'chart-bar', '#d93f4c', 'A 7. Higher or lower?',
    'Guess whether the next card is higher or lower. How long a streak can you get?',
    'higher or lower card game guess streak cards',
    {
      css: BIG + BTN + '.big b{font-size:64px}',
      body: '<h1>Higher or Lower</h1><div class="mute" id="best"></div><div class="card big"><span class="mute" id="msg">Next card higher or lower?</span><b id="c"></b><span class="mute" id="st"></span></div><div class="row"><button id="lo">Lower</button><button class="primary" id="hi">Higher</button></div>',
      js: `const F = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], S = ['♠', '♥', '♦', '♣'];
let s = load('higherlower', { best: 0 }), cur, streak = 0;
const deal = () => ({ v: Math.floor(Math.random() * 13), s: S[Math.floor(Math.random() * 4)] });
const show = () => { $('c').textContent = F[cur.v] + cur.s; $('c').style.color = cur.s === '♥' || cur.s === '♦' ? '#d93f4c' : ''; $('st').textContent = 'Streak: ' + streak; $('best').textContent = 'Best streak: ' + s.best; };
const guess = (up) => { const n = deal(); const ok = n.v === cur.v || (up ? n.v > cur.v : n.v < cur.v); cur = n; if (ok) { streak++; $('msg').textContent = 'Yes! Higher or lower?'; if (streak > s.best) { s.best = streak; keep('higherlower', s); } } else { $('msg').textContent = 'Nope. Streak over at ' + streak + '.'; streak = 0; } show(); };
$('hi').onclick = () => guess(true); $('lo').onclick = () => guess(false);
cur = deal(); show();`,
    });

  return list;
});

/* ---------- Hobbies, music and making things ---------- */

add(45, (doc) => {
  const { list, A } = shelfOf(doc);
  const P = (key, name, icon, color, blurb, about, tags, sub, button, items) =>
    A(key, 'fun', name, icon, color, blurb, about, tags, picker({ key, title: name, sub, button, placeholder: 'Add your own', items }));

  A('moviediary', 'fun', 'Movie Diary', 'film', '#d93f4c', 'Saw it Friday: 4 stars.',
    'Every movie you watch, when, and how you rated it.',
    'movie diary films watched ratings log letterboxd style reviews',
    records({ key: 'moviediary', title: 'Movie Diary', fields: [['n', 'Movie'], ['d', 'Watched', 'date'], ['r', 'Stars (1-5)', 'stars'], ['note', 'Thoughts']], sort: { k: 'd', desc: true }, right: 'r', count: '# movies', empty: 'Log a movie.',
      seed: [{ n: 'The Wild Robot', d: D(-2), r: 5, note: 'Cried twice' }, { n: 'Dune: Part Two', d: D(-15), r: 4, note: '' }] }));

  A('vinyl', 'fun', 'Record Collection', 'music', '#23201b', '142 records, mostly jazz.',
    'Your vinyl records by artist, with the ones still on your wish list.',
    'vinyl record collection albums lp artist wish list music',
    records({ key: 'vinyl', title: 'Record Collection', fields: [['n', 'Album'], ['a', 'Artist'], ['g', 'Genre']], group: 'g', sort: { k: 'a' }, count: '# records', empty: 'Add a record.',
      seed: [{ n: 'Kind of Blue', a: 'Miles Davis', g: 'Jazz' }, { n: 'Rumours', a: 'Fleetwood Mac', g: 'Rock' }, { n: 'Blue', a: 'Joni Mitchell', g: 'Folk' }] }));

  A('beers', 'fun', 'Beer Ratings', 'star', '#ca8a04', 'The hazy IPA: 4 stars.',
    'Beers you’ve tried, with style and rating, so you remember the good ones.',
    'beer ratings tasting log craft beer ipa stout styles favourites',
    records({ key: 'beers', title: 'Beer Ratings', fields: [['n', 'Beer'], ['s', 'Style'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'r', count: '# beers', empty: 'Add a beer.',
      seed: [{ n: 'River Haze', s: 'Hazy IPA', r: 4 }, { n: 'Oatmeal stout', s: 'Stout', r: 5 }, { n: 'Light lager', s: 'Lager', r: 2 }] }));

  A('buildingsets', 'fun', 'Building Sets', 'package', '#d93f4c', '12 sets, 3 still to build.',
    'Your brick building sets: built, still in the box, or on the wish list.',
    'building sets bricks collection built wish list kits toys',
    records({ key: 'buildingsets', title: 'Building Sets', fields: [['n', 'Set'], ['p', 'Pieces', 'number', ' pcs']], toggle: { k: 'done', on: 'Built', note: 'Built' }, count: '# sets, % built', empty: 'Add a set.',
      seed: [{ n: 'Space shuttle', p: 2354 }, { n: 'Flower bouquet', p: 756 }, { n: 'Treehouse', p: 3036 }] }));

  A('tradingcards', 'fun', 'Trading Cards', 'layout-grid', '#6550e8', 'Need 14 more for the set.',
    'Cards you have and still need for a set, with doubles to trade.',
    'trading cards collection set needed doubles swap sports cards',
    records({ key: 'tradingcards', title: 'Trading Cards', fields: [['n', 'Card'], ['s', 'Set'], ['q', 'How many', 'number']], group: 's', count: '# cards', empty: 'Add a card.',
      seed: [{ n: '#12', s: 'Base set', q: 2 }, { n: '#45', s: 'Base set', q: 1 }, { n: '#3', s: 'Rookies', q: 1 }] }));

  A('yarnstash', 'fun', 'Yarn Stash', 'scissors', '#c2417a', '6 skeins of the blue merino.',
    'Your yarn: colour, weight and how much, so you know what you can make.',
    'yarn stash knitting crochet skeins colour weight inventory',
    records({ key: 'yarnstash', title: 'Yarn Stash', fields: [['n', 'Yarn and colour'], ['w', 'Weight, e.g. DK'], ['q', 'Skeins', 'number']], group: 'w', count: '# yarns', empty: 'Add a yarn.',
      seed: [{ n: 'Merino, ocean blue', w: 'DK', q: 6 }, { n: 'Cotton, cream', w: 'Worsted', q: 4 }, { n: 'Sock yarn, stripes', w: 'Fingering', q: 2 }] }));

  A('sewingpatterns', 'fun', 'Sewing Patterns', 'scissors', '#0f8a7e', 'Tote bag next, then the skirt.',
    'Sewing patterns you own or want to try, with fabric needed.',
    'sewing patterns projects fabric needed list to try made',
    records({ key: 'sewingpatterns', title: 'Sewing Patterns', fields: [['n', 'Pattern'], ['f', 'Fabric needed']], toggle: { k: 'done', on: 'Sewn', note: 'Sewn' }, count: '# patterns, % sewn', empty: 'Add a pattern.',
      seed: [{ n: 'Tote bag', f: '1 yd canvas' }, { n: 'A-line skirt', f: '2 yd cotton' }] }));

  A('camerasettings', 'fun', 'Camera Settings', 'camera', '#2f6fe4', 'Sports: 1/1000 s or faster.',
    'Starting camera settings for common shots, for anyone moving off auto.',
    'camera settings cheat sheet aperture shutter speed iso photography beginner',
    ref({ title: 'Camera Settings', sub: 'Starting points. Shutter · aperture · ISO.', sections: [
      ['Shots', [['Portrait', '1/200 · f/2.8 · ISO 100–400'], ['Landscape', '1/125 · f/8–11 · ISO 100, tripod'], ['Sports and kids', '1/1000 · f/4 · auto ISO'], ['Indoors', '1/60 · f/2 · ISO 1600'], ['Night sky', '20 s · f/2.8 · ISO 3200, tripod'], ['Fireworks', '2–4 s · f/8 · ISO 100, tripod']]],
      ['Basics', [['Shutter', 'Faster freezes motion'], ['Aperture', 'Lower f-number blurs the background'], ['ISO', 'Higher is brighter but grainier']]]] }));

  A('songstolearn', 'fun', 'Songs to Learn', 'music', '#ea7a24', '3 learned, 5 to go.',
    'Songs you want to learn on your instrument, ticked off as you master them.',
    'songs to learn guitar piano instrument practice list learned',
    records({ key: 'songstolearn', title: 'Songs to Learn', fields: [['n', 'Song'], ['a', 'Artist'], ['i', 'Instrument']], toggle: { k: 'done', on: 'Learned', note: 'Learned' }, count: '# songs, % learned', empty: 'Add a song.',
      seed: [{ n: 'Wonderwall', a: 'Oasis', i: 'Guitar' }, { n: 'Let It Be', a: 'The Beatles', i: 'Piano' }] }));

  A('ukulele', 'fun', 'Ukulele Chords', 'music', '#b45309', 'C: just the ring finger.',
    'Finger positions for the most common ukulele chords. Strings G C E A, numbers are frets.',
    'ukulele chords chart beginner c g am f finger positions',
    ref({ title: 'Ukulele Chords', sub: 'Frets on G-C-E-A. 0 means open.', sections: [
      ['First chords', [['C', '0 0 0 3'], ['Am', '2 0 0 0'], ['F', '2 0 1 0'], ['G', '0 2 3 2']]],
      ['Next', [['D', '2 2 2 0'], ['Em', '0 4 3 2'], ['A', '2 1 0 0'], ['G7', '0 2 1 2'], ['Dm', '2 2 1 0'], ['E7', '1 2 0 2']]]] }));

  P('journalprompts', 'Journal Prompts', 'notebook-pen', '#6550e8', 'What surprised you this week?',
    'Prompts for a journal or diary when you don’t know what to write. Tap for one.',
    'journal prompts writing ideas diary reflection questions daily',
    'Write for five minutes.', 'Give me a prompt',
    ['What surprised you this week?', 'Describe a perfect ordinary day.', 'What are you looking forward to?', 'Write a letter to yourself five years ago.', 'What did you learn recently?', 'Who made you smile today, and why?', 'What would you do with a free afternoon?', 'Describe a place you felt at peace.', 'What’s a habit you want to start?', 'What are three things you’re proud of?']);

  A('poemforms', 'fun', 'Poem Forms', 'pencil', '#4338ca', 'Haiku: 5, 7, 5.',
    'The rules for common poem forms, to try your hand.',
    'poem forms haiku limerick sonnet acrostic cinquain poetry rules',
    ref({ title: 'Poem Forms', sub: 'Pick one and try it.', sections: [
      ['Short', [['Haiku', '3 lines: 5, 7, 5 syllables, often nature'], ['Cinquain', '5 lines: 2, 4, 6, 8, 2 syllables'], ['Couplet', '2 rhyming lines'], ['Acrostic', 'First letters spell a word']]],
      ['Longer', [['Limerick', '5 lines, AABBA, bouncy and funny'], ['Sonnet', '14 lines, often ABAB CDCD EFEF GG'], ['Free verse', 'No set rhyme or rhythm']]]] }));

  A('writinglog', 'fun', 'Writing Log', 'file-text', '#0e7490', '12,400 words this month.',
    'Log how much you write each day, with your running total.',
    'writing log word count daily novel writing goal progress',
    records({ key: 'writinglog', title: 'Writing Log', fields: [['d', 'Date', 'date'], ['w', 'Words', 'number', ' words'], ['note', 'Project']], sort: { k: 'd', desc: true }, right: 'w', total: { k: 'w', label: '# sessions, $ words' }, empty: 'Log a session.',
      seed: [{ d: D(-1), w: 850, note: 'Novel' }, { d: D(-2), w: 1200, note: 'Novel' }, { d: D(-4), w: 400, note: 'Blog' }] }));

  A('readingchallenge', 'fun', 'Reading Challenge', 'book-open', '#3f7d3a', '9 of 20 prompts done.',
    'A year of reading prompts to try books you’d never have picked. Tick them off.',
    'reading challenge prompts year books genres list try new',
    checklist({ key: 'readingchallenge', title: 'Reading Challenge', sub: 'One book for each.', sections: [
      ['Prompts', ['A book from another country', 'A classic you never read', 'A book a friend loves', 'A memoir', 'A book over 500 pages', 'A book of poems', 'A mystery', 'A book set where you live', 'A book published this year', 'A children’s book', 'A book about science', 'A book with a one-word title']]] }));

  A('quotes', 'fun', 'Quotes I Like', 'bookmark', '#c2417a', 'Lines worth keeping.',
    'Quotes and lines you want to remember, from books, films and people.',
    'quotes i like favourite lines sayings book quotes collection',
    records({ key: 'quotes', title: 'Quotes I Like', fields: [['n', 'Quote'], ['w', 'Who or where from']], count: '# quotes', empty: 'Add a quote.',
      seed: [{ n: 'Not all those who wander are lost.', w: 'J.R.R. Tolkien' }, { n: 'Be kind, for everyone is fighting a hard battle.', w: 'Often attributed to Ian Maclaren' }] }));

  A('gamewinners', 'fun', 'Game Night Winners', 'trophy', '#ca8a04', 'Mum leads with 7 wins.',
    'Who won each game on game night. Bragging rights, recorded.',
    'game night winners log board games who won history family',
    records({ key: 'gamewinners', title: 'Game Night Winners', fields: [['n', 'Game'], ['w', 'Winner'], ['d', 'Date', 'date']], group: 'w', sort: { k: 'd', desc: true }, count: '# games played', empty: 'Log a game.',
      seed: [{ n: 'Ticket to Ride', w: 'Mum', d: D(-3) }, { n: 'Uno', w: 'Leo', d: D(-3) }, { n: 'Catan', w: 'Mum', d: D(-10) }] }));

  A('friendlybets', 'fun', 'Friendly Bets', 'scale', '#d93f4c', 'Loser buys pizza.',
    'Bets with friends and family: what was bet, the stakes, and who won.',
    'friendly bets wagers friends family who won stakes loser buys',
    records({ key: 'friendlybets', title: 'Friendly Bets', fields: [['n', 'The bet'], ['s', 'Stakes'], ['w', 'Winner']], toggle: { k: 'done', on: 'Settled', note: 'Settled' }, count: '# bets', empty: 'Add a bet.',
      seed: [{ n: 'It snows before Christmas', s: 'Loser buys pizza', w: '' }, { n: 'Who finishes the puzzle first', s: 'Dishes for a week', w: 'Sam' }] }));

  A('escaperooms', 'fun', 'Escape Rooms', 'key', '#23201b', 'Out with 4 minutes to spare.',
    'Escape rooms you’ve done, your time, and whether you got out.',
    'escape rooms done time escaped rating team puzzle',
    records({ key: 'escaperooms', title: 'Escape Rooms', fields: [['n', 'Room'], ['t', 'Time'], ['r', 'Stars (1-5)', 'stars']], right: 'r', toggle: { k: 'out', on: 'Escaped', note: 'Escaped' }, count: '# rooms, % escaped', empty: 'Add a room.',
      seed: [{ n: 'The Lab', t: '56:10', r: 5 }, { n: 'Pirate Ship', t: 'Ran out', r: 4 }] }));

  A('zoohunt', 'fun', 'Zoo Animal Hunt', 'paw-print', '#3f7d3a', 'Spotted the giraffe!',
    'A spotting list for kids at the zoo. Tick each animal when you see it.',
    'zoo animal hunt kids checklist spotting game day out',
    checklist({ key: 'zoohunt', title: 'Zoo Animal Hunt', sub: 'Tick them off!', sections: [
      ['Big animals', ['Elephant', 'Giraffe', 'Lion', 'Tiger', 'Zebra', 'Rhino', 'Hippo', 'Gorilla']],
      ['Smaller', ['Penguin', 'Flamingo', 'Meerkat', 'Red panda', 'Otter', 'Snake', 'Tortoise', 'Parrot']]] }));

  A('dailypuzzles', 'fun', 'Daily Puzzle Times', 'timer', '#0e7490', 'Crossword in 11 minutes.',
    'Your times for the daily crossword, sudoku or other puzzles.',
    'daily puzzle times crossword sudoku solve time log record',
    records({ key: 'dailypuzzles', title: 'Daily Puzzle Times', fields: [['n', 'Puzzle'], ['d', 'Date', 'date'], ['t', 'Time, e.g. 11:42']], group: 'n', sort: { k: 'd', desc: true }, count: '# solves', empty: 'Log a solve.',
      seed: [{ n: 'Crossword', d: D(0), t: '11:42' }, { n: 'Sudoku', d: D(0), t: '6:15' }, { n: 'Crossword', d: D(-1), t: '14:05' }] }));

  A('partyplaylist', 'fun', 'Party Playlist', 'headphones', '#c2417a', '24 songs, everyone dances.',
    'Songs for a party playlist, sorted into warm-up, dance and wind-down.',
    'party playlist songs music dance list warm up wind down',
    records({ key: 'partyplaylist', title: 'Party Playlist', fields: [['n', 'Song'], ['a', 'Artist'], ['p', 'Part, e.g. Dance']], group: 'p', count: '# songs', empty: 'Add a song.',
      seed: [{ n: 'September', a: 'Earth, Wind & Fire', p: 'Dance' }, { n: 'Dancing Queen', a: 'ABBA', p: 'Dance' }, { n: 'Golden Hour', a: 'JVKE', p: 'Wind-down' }] }));

  P('hobbiestry', 'Hobbies to Try', 'sparkles', '#ea7a24', 'Try pottery?',
    'Ideas for a new hobby. Tap for one.',
    'hobbies to try new hobby ideas random pastime adults',
    'Tap for an idea.', 'Suggest a hobby',
    ['Pottery', 'Birdwatching', 'Rock climbing', 'Baking bread', 'Learning a language', 'Watercolour painting', 'Chess', 'Gardening', 'Knitting', 'Photography', 'Running', 'Woodworking', 'Calligraphy', 'Dancing']);

  A('comics', 'fun', 'Comics and Graphic Novels', 'book', '#6550e8', 'Up to issue 23.',
    'Comics, manga and graphic novels you’re reading, and where you’re up to.',
    'comics graphic novels manga reading list series issue volume',
    records({ key: 'comics', title: 'Comics and Graphic Novels', fields: [['n', 'Series'], ['u', 'Up to']], toggle: { k: 'done', on: 'Finished', note: 'Finished' }, count: '# series', empty: 'Add a series.',
      seed: [{ n: 'Saga', u: 'Volume 6' }, { n: 'Bone', u: 'Book 3' }] }));

  A('audiobooks', 'fun', 'Audiobooks', 'headphones', '#0f8a7e', '6 hours left.',
    'Audiobooks you’re listening to and want to hear, with how long they run.',
    'audiobooks listening list hours narrator queue',
    records({ key: 'audiobooks', title: 'Audiobooks', fields: [['n', 'Book'], ['h', 'Hours', 'number', ' h'], ['by', 'Narrator']], toggle: { k: 'done', on: 'Finished', note: 'Finished' }, count: '# audiobooks, % finished', empty: 'Add an audiobook.',
      seed: [{ n: 'Project Hail Mary', h: 16, by: 'Ray Porter' }, { n: 'Born a Crime', h: 9, by: 'Trevor Noah' }] }));

  A('bandstosee', 'fun', 'Bands to See Live', 'mic', '#d93f4c', 'On tour in spring.',
    'Bands and artists you want to see live, with any tour dates you’ve spotted.',
    'bands to see live concerts wish list tour dates artists',
    records({ key: 'bandstosee', title: 'Bands to See Live', fields: [['n', 'Artist'], ['note', 'Tour dates or notes']], toggle: { k: 'done', on: 'Seen', note: 'Seen' }, count: '# artists, % seen', empty: 'Add an artist.',
      seed: [{ n: 'The National', note: 'Spring tour' }, { n: 'Khruangbin', note: '' }] }));

  A('sketchlog', 'fun', 'Sketchbook Log', 'pencil', '#7c5a3a', '21 days drawing in a row.',
    'Log what you drew each day, to keep a drawing habit going.',
    'sketchbook log drawing daily habit practice art',
    records({ key: 'sketchlog', title: 'Sketchbook Log', fields: [['n', 'What I drew'], ['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min']], sort: { k: 'd', desc: true }, total: { k: 'm', label: '# sketches, $ minutes' }, empty: 'Log a sketch.',
      seed: [{ n: 'Hands', d: D(0), m: 20 }, { n: 'Coffee cup', d: D(-1), m: 15 }, { n: 'The cat asleep', d: D(-2), m: 30 }] }));

  A('moviemarathon', 'fun', 'Movie Marathon', 'film', '#4338ca', '3 films, 7 hours 12 minutes.',
    'Plan a movie marathon in order, with the total running time.',
    'movie marathon plan running time order series binge watch',
    records({ key: 'moviemarathon', title: 'Movie Marathon', fields: [['n', 'Movie'], ['m', 'Minutes', 'number', ' min']], total: { k: 'm', label: '# films, $ minutes in all' }, toggle: { k: 'done', on: 'Watched', note: 'Watched' }, empty: 'Add a movie.',
      seed: [{ n: 'Part one', m: 155 }, { n: 'Part two', m: 166 }, { n: 'Part three', m: 151 }] }));

  A('wheretowatch', 'fun', 'Where to Watch', 'tv', '#2f6fe4', 'It’s on the free one.',
    'Which streaming service has which show, so you stop searching all of them.',
    'where to watch streaming service which app shows movies netflix',
    records({ key: 'wheretowatch', title: 'Where to Watch', fields: [['n', 'Show or movie'], ['s', 'Service']], group: 's', count: '# titles', empty: 'Add a title.',
      seed: [{ n: 'Baking show', s: 'Service A' }, { n: 'Nature documentary', s: 'Service B' }, { n: 'Old sitcom', s: 'Service A' }] }));

  A('gamenightsnacks', 'fun', 'Game Night Snacks', 'shopping-bag', '#ca8a04', 'Nothing greasy near the cards.',
    'Snacks and drinks for game night: easy to eat with one hand, no sticky fingers.',
    'game night snacks food drinks party shopping list',
    checklist({ key: 'gamenightsnacks', title: 'Game Night Snacks', sub: 'One-handed, not sticky.', sections: [
      ['Snacks', ['Popcorn', 'Pretzels', 'Veggies and dip', 'Mini sandwiches', 'Grapes', 'Cookies']],
      ['Drinks and more', ['Drinks', 'Ice', 'Napkins', 'Small bowls']]] }));

  P('holidaycrafts', 'Holiday Crafts', 'scissors', '#d93f4c', 'Paper snowflakes.',
    'Easy holiday crafts to make with kids. Tap for one.',
    'holiday crafts kids christmas easter halloween diy ideas',
    'Tap for an idea.', 'Pick a craft',
    ['Paper snowflakes', 'Pinecone bird feeders', 'Salt dough ornaments', 'Paper chain countdown', 'Handprint cards', 'Painted rocks', 'Paper plate wreath', 'Decorated eggs', 'Popsicle-stick frames', 'Tissue paper lanterns']);

  P('kidcrafts', 'Easy Crafts for Kids', 'palette', '#3f7d3a', 'Toilet roll binoculars.',
    'Crafts made from things around the house. Tap for one.',
    'easy crafts kids recycled materials toilet roll paper plate rainy day',
    'From things around the house.', 'Pick a craft',
    ['Toilet-roll binoculars', 'Paper-plate masks', 'Sock puppets', 'Cardboard box car', 'Leaf rubbings', 'Egg-carton caterpillar', 'Paper bag puppets', 'Bead bracelets', 'Collage from magazines', 'Homemade play dough']);

  A('drawingpad', 'fun', 'Drawing Pad', 'pencil', '#c2417a', 'Doodle with your finger.',
    'A blank page to draw on with your finger, with colours and an eraser. Your drawing is kept.',
    'drawing pad doodle sketch finger paint canvas kids colours',
    {
      css: '#cv{width:100%;height:420px;margin-top:12px;touch-action:none;background:#fff;border-radius:6px;box-shadow:0 0 0 .5px rgba(35,32,27,.2)}.pal{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.pal button{width:40px;height:40px;min-height:0;border-radius:50%;padding:0}.pal .on{outline:3px solid var(--fg);outline-offset:2px}',
      body: '<h1>Drawing Pad</h1><div class="pal" id="pal"></div><canvas id="cv"></canvas><button id="clr" style="width:100%;margin-top:10px">Clear</button>',
      js: `const C = ['#23201b', '#d93f4c', '#ea7a24', '#ca8a04', '#3f7d3a', '#2f6fe4', '#6550e8', '#c2417a', '#ffffff'];
let col = C[0], down = false; const cv = $('cv'), x = cv.getContext('2d');
function size() { const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; x.scale(d, d); x.lineCap = 'round'; x.lineJoin = 'round'; const img = load('drawingpad', ''); if (img) { const i = new Image(); i.onload = () => x.drawImage(i, 0, 0, r.width, r.height); i.src = img; } }
$('pal').innerHTML = C.map((c) => '<button data-c="' + c + '" style="background:' + c + (c === '#ffffff' ? ';box-shadow:inset 0 0 0 1px #ccc' : '') + '" aria-label="' + (c === '#ffffff' ? 'Eraser' : 'Colour') + '"></button>').join('');
const mark = () => document.querySelectorAll('#pal button').forEach((b) => b.classList.toggle('on', b.dataset.c === col)); mark();
$('pal').onclick = (e) => { if (e.target.dataset.c) { col = e.target.dataset.c; mark(); } };
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.onpointerdown = (e) => { down = true; cv.setPointerCapture(e.pointerId); const [a, b] = pt(e); x.beginPath(); x.moveTo(a, b); x.strokeStyle = col; x.lineWidth = col === '#ffffff' ? 24 : 5; x.lineTo(a + 0.1, b); x.stroke(); };
cv.onpointermove = (e) => { if (!down) return; const [a, b] = pt(e); x.lineTo(a, b); x.stroke(); };
cv.onpointerup = () => { down = false; keep('drawingpad', cv.toDataURL('image/png')); };
$('clr').onclick = () => { if (!confirm('Clear the drawing?')) return; x.clearRect(0, 0, cv.width, cv.height); keep('drawingpad', ''); };
size();`,
    });

  A('pixelart', 'fun', 'Pixel Art', 'layout-grid', '#6550e8', 'A 16 × 16 heart.',
    'Colour in squares on a 16 × 16 grid to make pixel art. Saved as you go.',
    'pixel art grid colour squares drawing 16x16 kids design',
    {
      css: '#g{display:grid;grid-template-columns:repeat(16,1fr);gap:1px;margin-top:12px;background:rgba(35,32,27,.12);padding:1px;aspect-ratio:1;touch-action:none}#g i{background:#fff}.pal{display:flex;gap:6px;margin-top:12px;flex-wrap:wrap}.pal button{width:36px;height:36px;min-height:0;border-radius:6px;padding:0}.pal .on{outline:3px solid var(--fg);outline-offset:2px}',
      body: '<h1>Pixel Art</h1><div class="pal" id="pal"></div><div id="g"></div><button id="clr" style="width:100%;margin-top:10px">Clear</button>',
      js: `const C = ['#23201b', '#ffffff', '#d93f4c', '#ea7a24', '#ca8a04', '#3f7d3a', '#0e7490', '#2f6fe4', '#6550e8', '#c2417a', '#7c5a3a', '#f5d0a9'];
let s = load('pixelart', Array(256).fill('#ffffff')), col = C[2], down = false;
$('pal').innerHTML = C.map((c) => '<button data-c="' + c + '" style="background:' + c + ';box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)" aria-label="Colour"></button>').join('');
const mark = () => document.querySelectorAll('#pal button').forEach((b) => b.classList.toggle('on', b.dataset.c === col)); mark();
$('pal').onclick = (e) => { if (e.target.dataset.c) { col = e.target.dataset.c; mark(); } };
$('g').innerHTML = s.map((c, i) => '<i data-i="' + i + '" style="background:' + c + '"></i>').join('');
const paint = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); if (!el || el.dataset.i == null) return; s[el.dataset.i] = col; el.style.background = col; };
$('g').onpointerdown = (e) => { down = true; $('g').setPointerCapture(e.pointerId); paint(e); };
$('g').onpointermove = (e) => { if (down) paint(e); };
$('g').onpointerup = () => { down = false; keep('pixelart', s); };
$('clr').onclick = () => { if (!confirm('Clear the picture?')) return; s = Array(256).fill('#ffffff'); keep('pixelart', s); document.querySelectorAll('#g i').forEach((el) => (el.style.background = '#ffffff')); };`,
    });

  A('minipiano', 'fun', 'Mini Piano', 'music', '#23201b', 'Play “Twinkle Twinkle”.',
    'A one-octave piano keyboard to tap out tunes, with a couple of easy songs to follow.',
    'mini piano keyboard play notes tune kids music keys',
    {
      css: '.kb{position:relative;height:220px;margin-top:16px;display:flex}.kb .w{flex:1;height:100%;background:#fff;border:1px solid rgba(35,32,27,.25);border-radius:0 0 6px 6px;min-height:0;padding:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:10px;font-weight:600;color:var(--mute)}.kb .b{position:absolute;top:0;width:9%;height:58%;background:var(--fg);border-radius:0 0 4px 4px;min-height:0;padding:0;z-index:2;border:0}.kb .on{filter:brightness(.85)}.song{font-size:15px;margin-top:14px;line-height:1.6}',
      body: '<h1>Mini Piano</h1><div class="kb" id="kb"></div><div class="card song" style="padding:12px 14px"><b>Twinkle Twinkle</b><br>C C G G A A G · F F E E D D C<br><b>Mary Had a Little Lamb</b><br>E D C D E E E · D D D · E G G</div>',
      js: `const W = [['C', 261.6], ['D', 293.7], ['E', 329.6], ['F', 349.2], ['G', 392], ['A', 440], ['B', 493.9], ['C', 523.3]], B = [[0, 277.2], [1, 311.1], [3, 370], [4, 415.3], [5, 466.2]];
let ac; const play = (f) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0.3, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 1); o.start(); o.stop(ac.currentTime + 1); } catch {} };
$('kb').innerHTML = W.map(([n, f]) => '<button class="w" data-f="' + f + '">' + n + '</button>').join('') + B.map(([i, f]) => '<button class="b" data-f="' + f + '" style="left:' + ((i + 1) * 12.5 - 4.5) + '%" aria-label="Black key"></button>').join('');
$('kb').onpointerdown = (e) => { const f = e.target.dataset.f; if (!f) return; play(+f); e.target.classList.add('on'); setTimeout(() => e.target.classList.remove('on'), 150); };`,
    });

  A('drumpad', 'fun', 'Drum Pad', 'music', '#d93f4c', 'Boom, tss, clap.',
    'Tap pads for kick, snare, hi-hat and clap sounds, made right on the phone.',
    'drum pad beats kick snare hi hat clap music tap kids rhythm',
    {
      css: '.pads{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.pads button{height:130px;font:600 20px var(--serif);border-radius:8px}.pads button:active{filter:brightness(.85)}.pads [data-d="k"]{background:#23201b;color:#fff}.pads [data-d="s"]{background:#d93f4c;color:#fff}.pads [data-d="h"]{background:#ca8a04;color:#fff}.pads [data-d="c"]{background:#2f6fe4;color:#fff}',
      body: '<h1>Drum Pad</h1><div class="mute">Tap along to a song.</div><div class="pads" id="p"><button data-d="k">Kick</button><button data-d="s">Snare</button><button data-d="h">Hi-hat</button><button data-d="c">Clap</button></div>',
      js: `let ac; const A = () => (ac = ac || new (window.AudioContext || window.webkitAudioContext)());
const noise = (dur, hp, vol) => { const a = A(), n = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = n; f.type = 'highpass'; f.frequency.value = hp; g.gain.setValueAtTime(vol, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur); s.connect(f); f.connect(g); g.connect(a.destination); s.start(); };
const D = { k: () => { const a = A(), o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(150, a.currentTime); o.frequency.exponentialRampToValueAtTime(40, a.currentTime + 0.4); g.gain.setValueAtTime(1, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.4); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.4); },
  s: () => noise(0.2, 1200, 0.6), h: () => noise(0.06, 7000, 0.35), c: () => { noise(0.08, 1500, 0.5); setTimeout(() => noise(0.12, 1500, 0.5), 25); } };
$('p').onpointerdown = (e) => { const d = e.target.dataset.d; if (d) try { D[d](); } catch {} };`,
    });

  A('chordprogressions', 'fun', 'Chord Progressions', 'music', '#0e7490', 'I–V–vi–IV: a thousand pop songs.',
    'Common chord progressions in easy keys, for writing or jamming.',
    'chord progressions common pop songs keys guitar piano songwriting',
    ref({ title: 'Chord Progressions', sub: 'Shown in C and G.', sections: [
      ['Progressions', [['I–V–vi–IV (pop)', 'C G Am F · G D Em C'], ['I–IV–V (rock, blues)', 'C F G · G C D'], ['vi–IV–I–V', 'Am F C G · Em C G D'], ['I–vi–IV–V (50s)', 'C Am F G · G Em C D'], ['ii–V–I (jazz)', 'Dm G C · Am D G'], ['12-bar blues', 'I I I I · IV IV I I · V IV I V']]]] }));

  A('starsigns', 'fun', 'Star Signs', 'star', '#6550e8', 'Born Dec 19? Sagittarius.',
    'The dates of each star sign. Just for fun.',
    'star signs zodiac dates horoscope sign birthday astrology',
    ref({ title: 'Star Signs', sub: 'Just for fun.', sections: [
      ['Signs', [['Aries', 'Mar 21 – Apr 19'], ['Taurus', 'Apr 20 – May 20'], ['Gemini', 'May 21 – Jun 20'], ['Cancer', 'Jun 21 – Jul 22'], ['Leo', 'Jul 23 – Aug 22'], ['Virgo', 'Aug 23 – Sep 22'], ['Libra', 'Sep 23 – Oct 22'], ['Scorpio', 'Oct 23 – Nov 21'], ['Sagittarius', 'Nov 22 – Dec 21'], ['Capricorn', 'Dec 22 – Jan 19'], ['Aquarius', 'Jan 20 – Feb 18'], ['Pisces', 'Feb 19 – Mar 20']]]] }));

  A('birthstones', 'fun', 'Birthstones and Flowers', 'sparkles', '#c2417a', 'December: turquoise and holly.',
    'The birthstone and birth flower for each month, handy for gifts.',
    'birthstones birth flowers month gift jewelry list',
    ref({ title: 'Birthstones and Flowers', sub: 'Stone · flower.', sections: [
      ['Months', [['January', 'Garnet · carnation'], ['February', 'Amethyst · violet'], ['March', 'Aquamarine · daffodil'], ['April', 'Diamond · daisy'], ['May', 'Emerald · lily of the valley'], ['June', 'Pearl · rose'], ['July', 'Ruby · larkspur'], ['August', 'Peridot · gladiolus'], ['September', 'Sapphire · aster'], ['October', 'Opal · marigold'], ['November', 'Topaz · chrysanthemum'], ['December', 'Turquoise · narcissus or holly']]]] }));

  A('chinesezodiac', 'fun', 'Chinese Zodiac', 'calendar', '#d93f4c', '2027: Year of the Goat.',
    'The animal for each year of the Chinese zodiac. The year starts at Lunar New Year, in late January or February.',
    'chinese zodiac animal year lunar new year rat ox tiger dragon',
    ref({ title: 'Chinese Zodiac', sub: 'Years from Lunar New Year.', sections: [
      ['Animals', [['Rat', '1996, 2008, 2020, 2032'], ['Ox', '1997, 2009, 2021, 2033'], ['Tiger', '1998, 2010, 2022'], ['Rabbit', '1999, 2011, 2023'], ['Dragon', '2000, 2012, 2024'], ['Snake', '2001, 2013, 2025'], ['Horse', '2002, 2014, 2026'], ['Goat', '2003, 2015, 2027'], ['Monkey', '2004, 2016, 2028'], ['Rooster', '2005, 2017, 2029'], ['Dog', '2006, 2018, 2030'], ['Pig', '2007, 2019, 2031']]]] }));

  A('sportsrules', 'fun', 'Sports Basics', 'trophy', '#3f7d3a', 'Touchdown: 6 points.',
    'Scoring basics for popular sports, for anyone watching a game for the first time.',
    'sports rules basics scoring football basketball baseball soccer hockey how',
    ref({ title: 'Sports Basics', sub: 'The scoring, simply.', sections: [
      ['American football', [['Touchdown', '6, then a kick (1) or play (2)'], ['Field goal', '3'], ['Safety', '2'], ['Downs', '4 tries to go 10 yards']]],
      ['Basketball', [['Shot', '2, or 3 from behind the arc'], ['Free throw', '1']]],
      ['Baseball', [['Run', 'Round all bases: 1'], ['Outs', '3 per side per inning, 9 innings']]],
      ['Soccer and hockey', [['Goal', '1'], ['Offside', 'Can’t be past the last defender before the ball']]]] }));

  return list;
});

/* ---------- How to play: cards, dice, board, party and sports ---------- */

add(46, (doc) => {
  const { list, G } = kit(doc, 'fun');
  // A rules card: players, goal, setup, how to play, scoring.
  const rules = (k, n, i, c, b, a, players, goal, setup, play, score) =>
    G(k, n, i, c, b, a, players, [['Goal', [['Win by', goal]]], ['Set up', setup], ['How to play', play]].concat(score ? [['Scoring', score]] : []));

  rules('spades', 'Spades', 'layout-grid', Z.k, 'Spades are always trumps.', 'How to play Spades, the partnership trick-taking card game.', '4 players in 2 teams, standard deck.',
    'First team to 500 points.', [['Deal', '13 cards each'], ['Bid', 'Each player bids how many tricks they’ll win; partners add bids']],
    [['Lead', 'Left of dealer leads any card except spades (until spades are broken)'], ['Follow suit', 'If you can; otherwise play anything'], ['Win the trick', 'Highest spade, or highest card of the suit led'], ['Nil', 'Bid zero tricks for a bonus']],
    [['Make your bid', '10 points per trick bid, 1 per extra trick (bag)'], ['Miss your bid', 'Minus 10 per trick bid'], ['10 bags', 'Minus 100'], ['Nil', '+100 or −100']]);
  rules('hearts', 'Hearts', 'heart', Z.r, 'Avoid hearts and the queen of spades.', 'How to play Hearts, where the lowest score wins.', '4 players, standard deck.',
    'Lowest score when someone reaches 100.', [['Deal', '13 cards each'], ['Pass', '3 cards: left, right, across, then no pass']],
    [['Start', 'Holder of the 2 of clubs leads it'], ['Follow suit', 'If you can'], ['Hearts', 'Can’t lead hearts until one is played'], ['Trick', 'Highest card of the suit led takes it']],
    [['Each heart', '1 point'], ['Queen of spades', '13 points'], ['Shoot the moon', 'Take all 26: everyone else gets 26']]);
  rules('rummy', 'Rummy', 'layout-grid', Z.b, 'Make sets and runs.', 'How to play basic Rummy.', '2 to 6 players, standard deck.',
    'Get rid of all your cards in sets and runs.', [['Deal', '10 cards each for 2 players, 7 for 3 to 4, 6 for 5 to 6'], ['Pile', 'Rest face down; turn one up for the discard pile']],
    [['Draw', 'From the deck or the discard pile'], ['Meld', 'Lay down sets (3 of a kind) or runs (3+ in a row, same suit)'], ['Lay off', 'Add cards to any melds on the table'], ['Discard', 'End your turn with one discard']],
    [['Winner scores', 'Value of cards left in others’ hands: face cards 10, aces 1']]);
  rules('ginrummy', 'Gin Rummy', 'layout-grid', Z.g, 'Knock with 10 or less.', 'How to play Gin Rummy for two.', '2 players, standard deck.',
    'First to 100 points.', [['Deal', '10 cards each'], ['Start', 'Turn one card up to start the discard pile']],
    [['Draw and discard', 'Each turn, draw one, discard one'], ['Melds', 'Sets and runs in your hand'], ['Knock', 'End the hand when your unmatched cards total 10 or less'], ['Gin', 'All cards in melds']],
    [['Knock', 'Difference in unmatched points'], ['Gin', '25 bonus plus the difference'], ['Undercut', 'If the other player has less: they get 25 plus the difference']]);
  rules('euchre', 'Euchre', 'layout-grid', Z.i, 'Jack of trumps is the top card.', 'How to play Euchre.', '4 players in 2 teams, 24 cards (9 to ace).',
    'First team to 10 points.', [['Deal', '5 cards each, turn up one card'], ['Trumps', 'Players decide whether the turned-up suit is trumps']],
    [['Top cards', 'Jack of trumps (right bower), then the other jack of the same colour (left bower)'], ['Play', 'Follow suit; highest trump or highest of suit led wins'], ['Alone', 'The caller can play without their partner']],
    [['Makers take 3 or 4', '1 point'], ['Makers take all 5', '2 points'], ['Makers fail', 'Other team gets 2'], ['Alone, all 5', '4 points']]);
  rules('spoons', 'Spoons', 'utensils', Z.o, 'Four of a kind? Grab a spoon!', 'How to play Spoons, the fast grabbing card game.', '3 or more players, a deck and one fewer spoon than players.',
    'Don’t be left without a spoon.', [['Spoons', 'In the middle, one fewer than players'], ['Deal', '4 cards each']],
    [['Pass', 'Dealer draws, passes a card left; everyone passes at the same time'], ['Four of a kind', 'Quietly take a spoon'], ['Everyone', 'Grabs a spoon as soon as they see one go'], ['No spoon', 'Gets a letter: S, P, O, O, N']],
    [['Spell SPOON', 'You’re out']]);
  rules('solitaire', 'Solitaire', 'layout-grid', Z.te, 'Build up from ace to king.', 'How to play Klondike, the classic solitaire.', '1 player, standard deck.',
    'Move all cards to four piles, ace to king by suit.', [['Tableau', '7 piles: 1 to 7 cards, top card face up'], ['Stock', 'The rest face down']],
    [['Tableau', 'Build down, alternating colours'], ['Foundations', 'Build up by suit from ace'], ['Empty pile', 'Only a king can go there'], ['Stock', 'Turn 1 (or 3) at a time']]);
  rules('blackjack', 'Blackjack', 'dice-5', Z.k, 'Get to 21 without going over.', 'How to play Blackjack at home.', '1 dealer plus players, one or more decks.',
    'Beat the dealer without going over 21.', [['Values', 'Number cards face value, faces 10, ace 1 or 11'], ['Deal', '2 cards each, one dealer card face down']],
    [['Hit', 'Take another card'], ['Stand', 'Keep what you have'], ['Double', 'Double your bet, take one card'], ['Split', 'Two of a kind can be split into two hands'], ['Dealer', 'Hits until 17 or more']],
    [['Blackjack', 'Ace and a 10-value card pays 3 to 2'], ['Bust', 'Over 21 loses']]);
  rules('bridgebasics', 'Bridge Basics', 'layout-grid', Z.b, 'Bid, then make your contract.', 'The basics of contract bridge.', '4 players in 2 partnerships, standard deck.',
    'Win the tricks you bid (your contract).', [['Deal', '13 cards each'], ['Points', 'Ace 4, king 3, queen 2, jack 1; 12+ to open']],
    [['Auction', 'Bid a number of tricks over 6 and a suit or no trumps'], ['Declarer', 'Wins the auction; partner’s hand (dummy) is laid face up'], ['Play', 'Follow suit; highest card or trump wins']],
    [['Make the contract', 'Points by suit: minors 20, majors 30, no trumps 40 then 30'], ['Fail', 'Opponents score']]);
  rules('canasta', 'Canasta', 'layout-grid', Z.r, 'A canasta is 7 of a kind.', 'How to play basic Canasta.', '4 players in 2 teams, 2 decks plus 4 jokers.',
    'First team to 5,000 points.', [['Deal', '11 cards each'], ['Wild', 'Jokers and 2s'], ['Red 3s', 'Put down for bonus points']],
    [['Turn', 'Draw 2 from stock or take the whole discard pile (with a match)'], ['Meld', '3+ of the same rank'], ['Canasta', '7 of a kind; needed to go out'], ['Discard', 'One card to end your turn']],
    [['Natural canasta', '500'], ['Mixed canasta', '300'], ['Going out', '100']]);
  rules('president', 'President', 'trophy', Z.y, 'First out becomes President.', 'How to play President (also called Scum or Asshole).', '4 to 8 players, standard deck.',
    'Get rid of your cards first.', [['Deal', 'All cards out'], ['Order', '3 lowest, 2 highest']],
    [['Lead', 'Play a single, pair or triple'], ['Beat it', 'Play the same number of higher cards, or pass'], ['Clear', 'When everyone passes, last player leads again'], ['Next round', 'Lowest finisher gives best cards to the President']]);
  rules('slapjack', 'Slapjack', 'layout-grid', Z.o, 'Jack? Slap it!', 'How to play Slapjack, a fast game for kids.', '2 to 8 players, standard deck.',
    'Win all the cards.', [['Deal', 'All cards face down to players']],
    [['Turn', 'Flip your top card onto the middle pile'], ['Jack', 'First to slap the pile takes it'], ['Wrong slap', 'Give a card to the player who played'], ['Out', 'Run out of cards and you can slap back in once']]);
  rules('kingscorner', 'Kings in the Corner', 'layout-grid', Z.g, 'Kings go in the corners.', 'How to play Kings in the Corner.', '2 to 4 players, standard deck.',
    'Get rid of your cards first.', [['Deal', '7 cards each'], ['Layout', '4 cards face up around the deck']],
    [['Draw', 'One card at the start of your turn'], ['Build', 'Down in alternating colours'], ['Kings', 'Go in the corners'], ['Move piles', 'Whole piles can move onto others']]);
  rules('speed', 'Speed', 'zap', Z.r, 'No turns. Just go!', 'How to play Speed, the fast two-player card game.', '2 players, standard deck.',
    'Empty your cards first.', [['Deal', '5 cards in hand, 15 in a draw pile each, 2 face down in the middle, 2 side piles of 5']],
    [['Start', 'Flip the middle cards together'], ['Play', 'Put cards one higher or lower on either middle pile, as fast as you can'], ['Stuck', 'Both flip from the side piles'], ['Refill', 'Keep 5 in your hand']]);
  rules('cheat', 'Cheat', 'smile', Z.v, '“Three kings.” Liar?', 'How to play Cheat (also called I Doubt It).', '3 or more players, standard deck.',
    'Get rid of your cards first.', [['Deal', 'All cards out']],
    [['Play', 'Put 1 to 4 cards face down, saying the next rank: aces, then 2s…'], ['Bluff', 'You can lie about what you played'], ['Call', 'Anyone can say “Cheat!”'], ['If lying', 'Liar takes the pile; if not, the caller does']]);
  rules('snap', 'Snap', 'layout-grid', Z.y, 'Two the same? Snap!', 'How to play Snap with young kids.', '2 or more players, standard deck.',
    'Win all the cards.', [['Deal', 'All cards face down']],
    [['Turn', 'Turn your top card face up onto your own pile'], ['Match', 'Two top cards the same rank: shout “Snap!”'], ['Winner', 'Takes both piles'], ['Mistake', 'Wrong call gives your pile away']]);
  rules('yacht', 'Yacht', 'dice-5', Z.b, 'Five of a kind: 50 points.', 'How to play Yacht, the classic five-dice scoring game.', '1 or more players, 5 dice, paper.',
    'Highest total after filling every category.', [['Score sheet', 'Ones to sixes, full house, four of a kind, straights, yacht, choice']],
    [['Turn', 'Roll all 5, keep any, re-roll the rest, twice more'], ['Score', 'Put the result in an empty category'], ['Zero', 'If nothing fits, score 0 somewhere']],
    [['Ones to sixes', 'Sum of that number'], ['Full house', 'Sum of all dice'], ['Four of a kind', 'Sum of those 4'], ['Straights', 'Small 15, big 30'], ['Yacht', '50']]);
  rules('bunco', 'Bunco', 'dice-5', Z.p, 'Three of the round number: Bunco!', 'How to play Bunco, the social dice game.', '12 players at 3 tables, 3 dice per table.',
    'Most wins and buncos after 6 rounds.', [['Tables', 'Teams of 2 at each table'], ['Round', 'Round 1 is ones, round 2 twos…']],
    [['Roll', 'Roll 3 dice; keep rolling while you score'], ['Points', '1 per die matching the round number'], ['Bunco', 'All 3 match the round: 21 points'], ['End', 'Head table reaches 21; winners move up']]);
  rules('liarsdice', 'Liar’s Dice', 'dice-5', Z.k, '“Four fives.” Call or raise.', 'How to play Liar’s Dice.', '2 to 6 players, 5 dice and a cup each.',
    'Be the last with dice.', [['Start', 'Everyone shakes and peeks at their own dice']],
    [['Bid', 'Guess how many of a face are under all cups, e.g. “four fives”'], ['Next player', 'Raise the bid or call “liar”'], ['Reveal', 'If the bid was right, the caller loses a die; if not, the bidder does'], ['Ones', 'Often wild']]);
  rules('shutthebox', 'Shut the Box', 'dice-5', Z.br, 'Roll 8? Shut 5 and 3.', 'How to play Shut the Box (paper version works too).', '1 or more players, 2 dice, tiles 1 to 9.',
    'Shut every tile, or have the lowest leftover.', [['Board', 'Tiles 1 to 9 open (or write them down)']],
    [['Roll', 'Roll 2 dice'], ['Shut', 'Close tiles that add to the roll'], ['One die', 'When 7, 8 and 9 are shut'], ['Stuck', 'Can’t make the total: your turn ends']],
    [['Score', 'Add up open tiles; lowest wins']]);
  rules('mancala', 'Mancala', 'layout-grid', Z.am, 'Last seed in your store? Go again.', 'How to play Mancala (Kalah).', '2 players, board with 12 pits and 2 stores, 48 stones.',
    'Most stones in your store.', [['Board', '4 stones in each small pit']],
    [['Turn', 'Pick up all stones from one of your pits, drop one in each pit anticlockwise'], ['Store', 'Drop in your store, not the other player’s'], ['Free turn', 'Last stone in your store'], ['Capture', 'Last stone in your empty pit takes the stones opposite']]);
  rules('backgammon', 'Backgammon', 'dice-5', Z.r, 'Bring all 15 home, then bear off.', 'The basics of backgammon.', '2 players, board, 15 checkers each, 2 dice.',
    'Bear off all your checkers first.', [['Setup', 'Standard starting position (2, 5, 3, 5)']],
    [['Move', 'Move checkers by each die'], ['Doubles', 'Play the number 4 times'], ['Blots', 'A single checker can be hit and sent to the bar'], ['Bar', 'Must re-enter before other moves'], ['Bear off', 'Once all are in your home board']]);
  rules('dominoes', 'Dominoes', 'layout-grid', Z.k, 'Match the ends.', 'How to play basic block dominoes.', '2 to 4 players, double-six set.',
    'Play all your tiles first.', [['Draw', '7 tiles each for 2 players, 5 for 3 to 4']],
    [['Start', 'Highest double goes first'], ['Play', 'Match a number on either open end'], ['Can’t play', 'Pass (or draw in the draw game)'], ['Blocked', 'Lowest pip count wins']]);
  rules('gobasics', 'Go Basics', 'layout-grid', Z.k, 'Surround more space than your opponent.', 'The basic rules of Go.', '2 players, 9×9 board to start, black and white stones.',
    'Surround more territory.', [['Board', 'Start small: 9×9']],
    [['Place', 'Black first; one stone per turn on an intersection'], ['Liberties', 'Empty points next to a stone or group'], ['Capture', 'Remove groups with no liberties'], ['Ko', 'No move may repeat the last board position'], ['End', 'Both pass']],
    [['Score', 'Territory plus captures']]);
  rules('chinesecheckers', 'Chinese Checkers', 'layout-grid', Z.g, 'Hop all the way across.', 'How to play Chinese checkers.', '2, 3, 4 or 6 players, star board.',
    'Move all your marbles into the opposite point.', [['Start', '10 marbles in your point']],
    [['Step', 'Move one hole in any direction'], ['Hop', 'Jump over any marble into an empty hole'], ['Chain', 'Keep hopping in one turn'], ['No captures', 'Nothing is removed']]);
  rules('reversi', 'Reversi', 'layout-grid', Z.k, 'Flank to flip.', 'How to play Reversi.', '2 players, 8×8 board, two-colour discs.',
    'Most discs of your colour at the end.', [['Start', '4 discs in the centre, crossways']],
    [['Place', 'Put a disc so it flanks a line of the other colour'], ['Flip', 'All flanked discs turn to your colour'], ['Must flip', 'If you can’t, you pass'], ['End', 'Board full or no moves left']]);
  rules('mafia', 'Mafia', 'users', Z.r, 'Night falls. Mafia, open your eyes.', 'How to play Mafia (also called Werewolf), the party game of bluffing.', '7 or more players, a narrator.',
    'Town finds the Mafia, or Mafia outnumbers town.', [['Roles', 'Secretly: about 1 Mafia per 4 players, a doctor, a detective, townsfolk']],
    [['Night', 'Everyone closes eyes; Mafia pick someone; doctor saves one; detective checks one'], ['Day', 'Narrator says who was out; everyone argues'], ['Vote', 'Majority vote removes a suspect'], ['Repeat', 'Until one side wins']]);
  rules('fishbowl', 'Fishbowl', 'users', Z.o, 'Same words, three rounds.', 'How to play Fishbowl (also called Celebrity).', '6 or more players in 2 teams, paper, a bowl.',
    'Most words guessed over 3 rounds.', [['Words', 'Everyone writes 3 to 5 names or words on slips']],
    [['Round 1', 'Describe with any words but the word itself'], ['Round 2', 'One word only'], ['Round 3', 'Act it out, no words'], ['Turns', '1 minute each, teams alternate']]);
  rules('sardines', 'Sardines', 'house', Z.v, 'Hide and seek, backwards.', 'How to play Sardines.', '4 or more players.',
    'Don’t be the last seeker.', [['Start', 'One person hides; everyone else counts']],
    [['Seek', 'Everyone looks separately'], ['Found them?', 'Quietly squeeze into the hiding spot'], ['End', 'Last one to find them hides next']]);
  G('kidsgames', 'Outdoor Kids’ Games', 'sun', Z.g, 'Red light, green light!', 'Classic outdoor games with no equipment.',
    'All you need is space.', [['Games', [['Tag', 'One person is “it” and chases'], ['Freeze tag', 'Tagged players freeze until freed'], ['Red light, green light', 'Move on green, freeze on red'], ['Capture the flag', 'Steal the other team’s flag'], ['Hide and seek', 'Count, then seek'], ['What’s the time, Mr Wolf?', 'Step closer each time; run at “dinner time!”'], ['Simon says', 'Only do it if Simon says'], ['Duck, duck, goose', 'Circle chase game']]]]);
  rules('volleyball', 'Volleyball Rules', 'trophy', Z.y, 'Three touches to get it over.', 'The basic rules of volleyball.', '6 a side indoors, 2 to 4 on the beach.',
    'First to 25 points (win by 2); best of 5 sets.', [['Rotate', 'Clockwise each time you win back the serve']],
    [['Serve', 'From behind the end line'], ['Touches', 'Up to 3 per side, not twice in a row by one player'], ['Faults', 'Ball out, net touch, catching'], ['Rally scoring', 'A point every rally']]);
  rules('racketsports', 'Racket Sports Rules', 'trophy', Z.g, 'Pickleball: games to 11.', 'Quick scoring rules for tennis, pickleball, badminton and table tennis.', 'Singles or doubles.',
    'Win the points, games and sets.', [['Tennis', 'Points: 15, 30, 40, game; 6 games a set (win by 2)'], ['Pickleball', 'To 11, win by 2; only the serving side scores'], ['Badminton', 'To 21, win by 2, rally scoring'], ['Table tennis', 'To 11, win by 2; serve changes every 2 points']],
    [['Serve', 'Diagonal in tennis, pickleball and badminton'], ['Pickleball kitchen', 'No volleys in the zone by the net'], ['Lets', 'A serve that clips the net and lands in is replayed (tennis)']]);
  G('golfetiquette', 'Golf Etiquette', 'flag', Z.g, 'Furthest from the hole plays first.', 'Basic golf manners and pace of play.',
    'Keep up with the group in front.', [['On the course', [['Order', 'Furthest from the hole plays first'], ['Quiet', 'Stay still and silent when others swing'], ['Fore!', 'Shout it if your ball heads at someone'], ['Divots', 'Replace or fill them'], ['Bunkers', 'Rake after'], ['Greens', 'Repair ball marks; don’t step on others’ putting line']]],
      ['Pace', [['Be ready', 'When it’s your turn'], ['Lost ball', 'Look for 3 minutes max'], ['Let faster groups play through', '']]]]);
  rules('cricketbasics', 'Cricket Basics', 'trophy', Z.br, 'Six runs if it clears the boundary.', 'The basics of cricket for new fans.', '11 players a side.',
    'Score more runs than the other team.', [['Teams', 'One bats, one bowls and fields']],
    [['Over', '6 balls from one bowler'], ['Runs', 'Batters run between wickets'], ['Boundary', '4 if it bounces over, 6 if it clears it'], ['Out', 'Bowled, caught, run out, LBW, stumped'], ['Innings', 'Ends when 10 are out or overs run out']]);
  rules('twentyq', '20 Questions', 'message-circle', Z.te, 'Is it bigger than a breadbox?', 'How to play 20 Questions.', '2 or more players.',
    'Guess the thing in 20 yes-or-no questions.', [['Start', 'One person thinks of a person, place or thing']],
    [['Ask', 'Others ask yes-or-no questions'], ['Count', 'Up to 20'], ['Guess', 'A guess counts as a question'], ['Win', 'Guesser who gets it thinks next; if nobody does, the thinker wins']]);
  rules('sprouts', 'Sprouts', 'pencil', Z.p, 'A pencil game with dots and lines.', 'How to play Sprouts, a pencil-and-paper game.', '2 players, paper, pen.',
    'Make the last move.', [['Start', '3 dots on paper']],
    [['Move', 'Draw a line between two dots (or a loop to the same dot), then add a new dot on it'], ['Rules', 'Lines can’t cross; a dot can have at most 3 lines'], ['End', 'Player who can’t move loses']]);

  return list;
});

/* ---------- Hobby how-tos and idea pickers ---------- */

add(46, (doc) => {
  const { list, G, P } = kit(doc, 'fun');

  G('origami', 'Easy Origami', 'scissors', Z.p, 'Paper cup in 6 folds.', 'Step-by-step folds for simple origami with square paper.',
    'Start with a square sheet. Crease firmly.', [['Paper cup', [['1', 'Fold the square into a triangle'], ['2', 'Fold the right corner to the left edge'], ['3', 'Fold the left corner to the right edge'], ['4', 'Fold the top flaps down, one each side']]],
      ['Fortune teller', [['1', 'Fold corners to the centre'], ['2', 'Flip, fold corners to the centre again'], ['3', 'Fold in half both ways'], ['4', 'Push corners up with your fingers']]],
      ['Heart', [['1', 'Fold a triangle, then in half'], ['2', 'Fold the bottom point to the top'], ['3', 'Fold sides up to the middle'], ['4', 'Flip; fold top corners down']]]]);
  G('yoyo', 'Yo-Yo Tricks', 'repeat', Z.r, 'Master the sleeper first.', 'Beginner yo-yo tricks in order.',
    'Learn a strong throw first.', [['Tricks', [['Sleeper', 'Throw down hard; it spins at the bottom'], ['Walk the dog', 'Sleeper, then let it roll along the floor'], ['Forward pass', 'Throw forward from your side'], ['Around the world', 'Forward pass, swing a full circle'], ['Rock the baby', 'Make a triangle cradle with the string'], ['Breakaway', 'Throw sideways across your body']]]]);
  G('skateboard', 'Skateboard Tricks', 'zap', Z.k, 'Learn to stop before you ollie.', 'Beginner skateboard skills, in the order most people learn them.',
    'Wear a helmet and pads.', [['Basics', [['Stance', 'Regular (left foot forward) or goofy'], ['Push', 'Back foot pushes, front foot stays'], ['Stop', 'Foot brake or tail drag'], ['Turn', 'Lean heels or toes']]], ['First tricks', [['Kick turn', 'Lift the front, pivot'], ['Manual', 'Balance on the back wheels'], ['Ollie', 'Snap the tail, slide the front foot up'], ['Shuvit', 'Spin the board under you']]]]);
  G('jumprope', 'Jump Rope Games', 'activity', Z.o, 'Double Dutch: two ropes.', 'Skipping games and rhymes for kids.',
    'Long rope games need two turners.', [['Games', [['Basic bounce', 'Jump with both feet'], ['Criss-cross', 'Cross arms on the down swing'], ['Double under', 'Rope passes twice per jump'], ['Run in', 'Enter a long rope while it turns'], ['Double Dutch', 'Two ropes turning opposite ways'], ['Salt, vinegar, mustard, pepper', 'Rope speeds up until you miss']]]]);
  G('clapping', 'Clapping Games', 'smile', Z.p, 'Patty-cake, patty-cake…', 'Hand-clapping games for two or more kids.',
    'Start slow, then speed up.', [['Games', [['Patty-cake', 'Clap own, partner’s right, own, partner’s left'], ['Miss Mary Mack', 'Cross-chest claps and partner claps'], ['Rockin’ Robin', 'Fast patterns to the song'], ['Slide', 'Pass the clap around a circle, faster each time'], ['Stella Ella Ola', 'Circle game; the last number is out']]]]);
  G('stringfigures', 'String Figures', 'repeat', Z.br, 'Cat’s cradle for two.', 'Classic string games with a loop of string.',
    'A loop of string about 1 m long, tied.', [['Figures', [['Cat’s cradle', 'Loop around hands, pick up the palm strings with middle fingers'], ['Soldier’s bed', 'Partner pinches the X’s and lifts out and over'], ['Candles', 'Partner pinches and pulls up'], ['Manger', 'Pinch the X’s, lift over and under'], ['Eiffel Tower', 'Solo figure using thumbs and little fingers']]]]);
  G('chessnotation', 'Chess Notation', 'layout-grid', Z.k, 'Nf3: knight to f3.', 'How to read and write chess moves.',
    'Files a to h, ranks 1 to 8 from White’s side.', [['Pieces', [['K', 'King'], ['Q', 'Queen'], ['R', 'Rook'], ['B', 'Bishop'], ['N', 'Knight'], ['(none)', 'Pawn, e.g. e4']]], ['Symbols', [['x', 'Captures, e.g. Bxe5'], ['+', 'Check'], ['#', 'Checkmate'], ['O-O', 'Castle kingside'], ['O-O-O', 'Castle queenside'], ['=Q', 'Pawn promotes to queen'], ['!', 'Good move'], ['?', 'Mistake']]]]);
  G('chesstactics', 'Chess Tactics', 'layout-grid', Z.v, 'Fork: attack two pieces at once.', 'The common tactics that win material.',
    'Look for checks, captures and threats every move.', [['Tactics', [['Fork', 'One piece attacks two'], ['Pin', 'A piece can’t move without exposing a bigger one'], ['Skewer', 'Like a pin, but the bigger piece is in front'], ['Discovered attack', 'Moving one piece reveals another’s attack'], ['Double check', 'Two pieces give check at once'], ['Back-rank mate', 'King trapped behind its own pawns']]],
      ['Values', [['Pawn', '1'], ['Knight, bishop', '3'], ['Rook', '5'], ['Queen', '9']]]]);
  G('crosswordtips', 'Crossword Tips', 'pencil', Z.b, 'A ? in the clue means a pun.', 'How to get better at crossword puzzles.',
    'Mondays are easiest, Saturdays hardest (NYT style).', [['Clues', [['Question mark', 'Wordplay or a pun'], ['Abbreviation in clue', 'Answer is abbreviated'], ['Plural clue', 'Plural answer, often ending in S'], ['Past tense clue', 'Answer often ends in ED'], ['Fill in the blank', 'Start with these; easiest']]],
      ['Tips', [['Short words', 'Learn common fill: ERA, ALOE, OREO'], ['Skip around', 'Use crossing letters'], ['Pencil', 'Guess lightly']]]]);
  G('sudokutips', 'Sudoku Tips', 'hash', Z.i, 'Scan rows and boxes for a single spot.', 'Techniques to solve sudoku puzzles.',
    'Every row, column and box has 1 to 9 once.', [['Techniques', [['Scanning', 'Look for where a number must go in a box'], ['Single candidate', 'A square with only one possible number'], ['Pencil marks', 'Note possible numbers'], ['Pairs', 'Two squares with the same two options rule them out elsewhere'], ['X-wing', 'Advanced: a number in a rectangle pattern']]]]);
  G('phonephoto', 'Phone Photo Tips', 'camera', Z.te, 'Tap to focus, slide to darken.', 'Simple ways to take better photos with your phone.',
    'Light is everything.', [['Tips', [['Clean the lens', 'Instant improvement'], ['Light', 'Face the light; shoot near windows'], ['Rule of thirds', 'Turn on the grid; put subjects on the lines'], ['Get closer', 'Instead of zooming'], ['Tap to focus', 'Then slide to adjust brightness'], ['Level', 'Keep horizons straight'], ['Golden hour', 'The hour after sunrise and before sunset'], ['Portrait mode', 'For people and pets']]]]);
  G('strumming', 'Strumming Patterns', 'music', Z.br, 'D-DU-UDU fits most songs.', 'Common guitar and ukulele strumming patterns.',
    'D = down, U = up. Keep your hand moving.', [['Patterns', [['Beginner', 'D D D D'], ['Folk', 'D D U D U'], ['Pop (most common)', 'D DU UDU'], ['Waltz (3/4)', 'D D U D U'], ['Reggae', 'Rest U rest U (offbeats)'], ['Rock', 'D D D D, palm muted']]]]);
  G('readingmusic', 'Reading Music', 'music', Z.v, 'Every Good Boy Does Fine.', 'The basics of reading sheet music.',
    'Practise a little each day.', [['Treble clef', [['Lines', 'E G B D F: Every Good Boy Does Fine'], ['Spaces', 'F A C E']]], ['Bass clef', [['Lines', 'G B D F A: Good Boys Do Fine Always'], ['Spaces', 'A C E G: All Cows Eat Grass']]], ['Notes', [['Whole', '4 beats'], ['Half', '2 beats'], ['Quarter', '1 beat'], ['Eighth', '½ beat'], ['Dot', 'Adds half the value']]], ['Signs', [['Sharp ♯', 'Half step up'], ['Flat ♭', 'Half step down']]]]);
  G('musicterms', 'Music Terms', 'music', Z.i, 'Allegro: fast and bright.', 'Common Italian music words for speed and loudness.',
    'Mostly Italian.', [['Speed', [['Largo', 'Very slow'], ['Adagio', 'Slow'], ['Andante', 'Walking pace'], ['Moderato', 'Moderate'], ['Allegro', 'Fast'], ['Presto', 'Very fast'], ['Ritardando', 'Slowing down']]], ['Loudness', [['pp', 'Very soft'], ['p', 'Soft'], ['mf', 'Medium loud'], ['f', 'Loud'], ['ff', 'Very loud'], ['Crescendo', 'Getting louder']]]]);
  G('drawingbasics', 'Drawing Basics', 'pencil', Z.k, 'Draw shapes first, details last.', 'Simple tips to start drawing.',
    'Draw a little every day.', [['Tips', [['Shapes first', 'Build things from circles, boxes and cylinders'], ['Light lines', 'Sketch lightly, darken later'], ['Look more', 'Look at the subject more than the paper'], ['Shading', 'Pick one light direction'], ['Proportions', 'Measure with your pencil at arm’s length'], ['Perspective', 'Lines meet at a vanishing point']]]]);
  G('colourmixing', 'Colour Mixing', 'palette', Z.p, 'Blue + yellow = green.', 'How to mix paint colours.',
    'Add dark to light, a little at a time.', [['Mixes', [['Blue + yellow', 'Green'], ['Red + yellow', 'Orange'], ['Red + blue', 'Purple'], ['Red + green', 'Brown'], ['Add white', 'Tint (lighter)'], ['Add black', 'Shade (darker)'], ['Add the opposite colour', 'Duller, more natural']]], ['Opposites', [['Red', 'Green'], ['Blue', 'Orange'], ['Yellow', 'Purple']]]]);
  G('knittingbasics', 'Knitting Basics', 'scissors', Z.p, 'Knit, purl, repeat.', 'The basic knitting stitches and words.',
    'Start with a scarf in thick yarn.', [['Stitches', [['Cast on', 'Put the first loops on the needle'], ['Knit', 'Needle in front to back, wrap, pull through'], ['Purl', 'Needle in back to front'], ['Garter stitch', 'Knit every row'], ['Stockinette', 'Knit one row, purl one row'], ['Rib', 'Knit 1, purl 1'], ['Bind off', 'Finish the edge']]], ['Words', [['k2tog', 'Knit two together (decrease)'], ['yo', 'Yarn over (increase)'], ['Gauge', 'Stitches per inch']]]]);
  G('crochetbasics', 'Crochet Basics', 'scissors', Z.te, 'Chain, single, double.', 'The basic crochet stitches.',
    'US terms. A 5 mm hook and worsted yarn is easy to start with.', [['Stitches', [['Slip knot', 'To start'], ['Chain (ch)', 'Yarn over, pull through'], ['Slip stitch (sl st)', 'Insert, yarn over, pull through both'], ['Single crochet (sc)', 'Insert, pull up a loop, pull through both'], ['Half double (hdc)', 'Yarn over first, pull through all 3'], ['Double (dc)', 'Yarn over, pull through 2, then 2 again']]]]);
  G('beerstyles', 'Beer Styles', 'droplet', Z.am, 'IPA: hoppy and bitter.', 'Common beer styles and what they taste like.',
    'Try a flight to find what you like.', [['Lighter', [['Lager', 'Crisp, clean'], ['Pilsner', 'Crisp, a bit bitter'], ['Wheat beer', 'Soft, hazy, fruity'], ['Kölsch', 'Light, slightly fruity']]], ['Hoppy', [['Pale ale', 'Balanced, hoppy'], ['IPA', 'Bitter, citrus or pine'], ['Hazy IPA', 'Juicy, soft bitterness']]], ['Darker', [['Amber', 'Caramel'], ['Porter', 'Chocolate, coffee'], ['Stout', 'Roasty, creamy']]], ['Sour', [['Sour', 'Tart, often fruity']]]]);
  G('shuffling', 'Shuffling Cards', 'layout-grid', Z.k, '7 riffle shuffles mixes a deck.', 'Ways to shuffle cards, and how many times.',
    'About 7 riffles makes a deck random.', [['Shuffles', [['Overhand', 'Easy: slide small packets from one hand to the other'], ['Riffle', 'Split, bend corners, let them interleave'], ['Bridge', 'Finish a riffle by arching the cards back'], ['Wash', 'Spread face down on the table and swirl; good for kids'], ['Pile', 'Deal into piles, then stack']]]]);
  G('pokerterms', 'Poker Terms', 'dice-5', Z.r, 'The flop: the first 3 shared cards.', 'Words you’ll hear at a Texas Hold’em game.',
    'Know the hand rankings first.', [['Terms', [['Blinds', 'Forced bets to start the pot'], ['Flop', 'First 3 shared cards'], ['Turn', '4th shared card'], ['River', '5th shared card'], ['Check', 'Pass without betting'], ['Call', 'Match the bet'], ['Raise', 'Increase the bet'], ['Fold', 'Give up the hand'], ['All in', 'Bet all your chips'], ['Nuts', 'Best possible hand']]]]);
  G('dartsgames', 'Darts Games', 'target', Z.r, '501: finish on a double.', 'Rules for popular darts games.',
    'Throw 3 darts a turn.', [['501', [['Start', 'Each player starts at 501'], ['Score', 'Subtract each turn'], ['Finish', 'Exactly zero, last dart on a double']]], ['Cricket', [['Numbers', '15 to 20 and bull'], ['Close', 'Hit each 3 times'], ['Points', 'Score on numbers you’ve closed and they haven’t']]], ['Around the clock', [['Play', 'Hit 1 to 20 in order; first to finish wins']]]]);
  G('fantasybasics', 'Fantasy Football Basics', 'trophy', Z.g, 'Draft, set your lineup, win your week.', 'How fantasy football leagues work.',
    'Usually 8 to 12 teams.', [['Season', [['Draft', 'Take turns picking real players'], ['Lineup', 'Set starters each week: QB, RBs, WRs, TE, flex, K, defence'], ['Matchups', 'Your players’ real stats vs another team’s'], ['Waivers', 'Pick up free agents'], ['Trades', 'Swap players with others'], ['Playoffs', 'Top teams in the last weeks']]], ['Scoring (common)', [['Touchdown', '6 points (QB passing 4)'], ['Yards', '1 point per 10 rushing or receiving yards'], ['PPR', '1 point per catch in PPR leagues']]]]);

  P('skillstolearn', 'Skills to Learn', 'lightbulb', Z.y, 'Learn to juggle three balls.', 'Small skills you can learn in a week or two.',
    'Something new this week.', 'Pick a skill', ['Juggle three balls', 'Touch type', 'Whistle with your fingers', 'Tie a bow tie', 'Solve a Rubik’s cube', 'Basic sign language', 'Change a tyre', 'Make bread', 'Do a handstand', 'Draw a face'], 'Add a skill');
  P('moviegenre', 'What Kind of Movie?', 'film', Z.v, 'A heist movie tonight.', 'Can’t pick a film? Pick a genre first.',
    'Narrow it down.', 'Pick a genre', ['Heist', 'Rom-com', 'Animated', 'Thriller', 'Documentary', 'Sci-fi', 'Musical', 'Classic from before 1980', 'Sports', 'Feel-good comedy'], 'Add a genre');
  P('debatetopics', 'Debate Topics', 'message-circle', Z.o, 'Is a hot dog a sandwich?', 'Light-hearted things to argue about at dinner.',
    'Pick a side and defend it.', 'Give me one', ['Is a hot dog a sandwich?', 'Pineapple on pizza: yes or no?', 'Cats or dogs?', 'Is cereal soup?', 'Toilet paper: over or under?', 'Best decade for music?', 'Morning person or night owl?', 'Beach or mountains?', 'Is water wet?', 'Book or the film?'], 'Add a topic');
  P('animalfacts', 'Animal Facts', 'paw-print', Z.g, 'Octopuses have three hearts.', 'Surprising animal facts. Tap for one.',
    'Did you know?', 'Tell me one', ['Octopuses have three hearts.', 'Cows have best friends.', 'A group of flamingos is a flamboyance.', 'Sea otters hold hands while sleeping.', 'Elephants can’t jump.', 'Snails can sleep for three years.', 'A shrimp’s heart is in its head.', 'Koalas sleep up to 22 hours a day.', 'Owls can’t move their eyes.', 'Butterflies taste with their feet.'], 'Add a fact');
  P('spacefacts', 'Space Facts', 'rocket', Z.i, 'A day on Venus is longer than its year.', 'Mind-bending facts about space.',
    'Look up tonight.', 'Tell me one', ['A day on Venus is longer than its year.', 'There are more stars than grains of sand on Earth’s beaches.', 'Footprints on the Moon could last millions of years.', 'Neutron stars can spin 600 times a second.', 'Sunlight takes about 8 minutes to reach us.', 'Saturn would float in a giant bathtub.', 'One million Earths could fit inside the Sun.', 'Space is completely silent.', 'Mars has the tallest volcano we know.', 'The ISS circles Earth every 90 minutes.'], 'Add a fact');
  P('improv', 'Improv Prompts', 'mic', Z.p, 'Two astronauts arguing about snacks.', 'Scenes to act out at parties or drama class.',
    'Say “yes, and…”', 'Give me a scene', ['Two astronauts arguing about snacks', 'A job interview for a dragon', 'Returning a haunted toaster', 'The world’s worst tour guide', 'First day at superhero school', 'A cooking show where everything goes wrong', 'Pets explaining their day', 'Lost in a giant supermarket', 'A very slow car chase', 'Royal family on a camping trip'], 'Add a scene');
  P('buildchallenges', 'Building Challenges', 'layout-grid', Z.o, 'Build a bridge that holds a book.', 'Challenges for building bricks, blocks or cardboard.',
    'Set a timer for 20 minutes.', 'Give me one', ['A bridge that holds a book', 'The tallest tower you can', 'A house for a toy', 'A boat that floats', 'A vehicle with moving wheels', 'Your favourite animal', 'A maze for a marble', 'A spaceship', 'A rainbow', 'Something you’d find at the beach'], 'Add a challenge');
  P('chalkideas', 'Sidewalk Chalk Ideas', 'palette', Z.y, 'Draw a giant hopscotch.', 'Things to draw or play with sidewalk chalk.',
    'Rinse it away with the hose after.', 'Give me one', ['Giant hopscotch', 'Obstacle course with arrows', 'Wings to stand in front of for photos', 'A road for toy cars', 'Twister board', 'Self-portrait outlines', 'Stained-glass tape art', 'Kind messages for neighbours', 'Solar system', 'Maze to walk'], 'Add an idea');
  P('whattoread', 'What to Read Next', 'book-open', Z.br, 'A mystery set somewhere cold.', 'Stuck on what to read? Pick a kind of book.',
    'Your next book.', 'Pick a kind', ['A mystery', 'A memoir', 'A classic you skipped at school', 'A book set in another country', 'A fantasy series', 'A short story collection', 'A book from the year you were born', 'Popular science', 'A graphic novel', 'A friend’s favourite'], 'Add a kind');
  P('sillychallenges', 'Silly Challenges', 'smile', Z.r, 'Talk in rhymes for 5 minutes.', 'Goofy challenges for family or friends.',
    'Laugh until it hurts.', 'Give me one', ['Talk only in rhymes for 5 minutes', 'Walk like a penguin to the kitchen', 'Say the alphabet backwards', 'Eat a cracker and whistle', 'Do your best robot voice', 'Hold a plank while singing', 'Balance a spoon on your nose', 'Draw with your other hand', 'Speak like a pirate at dinner', 'Make up a dance in 30 seconds'], 'Add a challenge');

  return list;
});

/* ---------- Logs, lists and collections ---------- */

add(46, (doc) => {
  const { list, L } = kit(doc, 'fun');
  // Something you tried and rated.
  const tried = (k, n, i, c, b, a, what, seed) =>
    L(k, n, i, c, b, a, [['n', what], ['r', 'Rating', 'stars'], ['note', 'Notes']], { sort: { k: 'r', desc: true }, right: 'r', count: '# tried', seed: seed || [] });
  // A plain to-watch or ideas list with a done toggle.
  const todo = (k, n, i, c, b, a, what, on, seed) =>
    L(k, n, i, c, b, a, [['n', what], ['note', 'Notes']], { toggle: { k: 'done', on, note: on }, count: '# on the list, % ' + on.toLowerCase(), seed: seed || [] });

  tried('teas', 'Teas Tried', 'coffee', Z.g, 'Favourite: jasmine pearls.', 'Teas you’ve tried, rated, with notes on how to brew them.', 'Tea', [{ n: 'Jasmine pearls', r: 5, note: '80°C, 3 min' }]);
  tried('hotsauces', 'Hot Sauces Tried', 'flame', Z.r, '23 sauces, 4 too hot.', 'Hot sauces you’ve tasted, rated for flavour, with heat notes.', 'Sauce', [{ n: 'Green habanero', r: 4, note: 'Hot, citrusy' }]);
  tried('cheeses', 'Cheeses Tried', 'layout-grid', Z.y, 'Top: aged Comté.', 'Cheeses you’ve tasted and what you thought.', 'Cheese', [{ n: 'Aged Comté', r: 5, note: 'Nutty, crystals' }]);
  tried('whiskey', 'Whiskey Notes', 'droplet', Z.am, '14 tasted, best: a 12-year Speyside.', 'Whiskies and bourbons you’ve tried, with tasting notes.', 'Whiskey', [{ n: '12-year Speyside', r: 5, note: 'Honey, apple' }]);
  tried('cocktailsmade', 'Cocktails I’ve Made', 'droplet', Z.p, 'Nailed the whiskey sour.', 'Cocktails you’ve mixed at home, rated, with your tweaks.', 'Cocktail', [{ n: 'Whiskey sour', r: 4, note: 'Egg white, extra lemon' }]);
  tried('manga', 'Manga', 'book-open', Z.k, 'Reading volume 7.', 'Manga series you’re reading or have finished.', 'Series', []);
  tried('rollercoasters', 'Roller Coasters', 'zap', Z.r, '31 coasters ridden.', 'Every roller coaster you’ve ridden, where, and how good it was.', 'Coaster and park', [{ n: 'The big wooden one', r: 4, note: 'Rough but fun' }]);
  tried('ballparks', 'Ballparks Visited', 'trophy', Z.b, '9 of 30 MLB parks.', 'Stadiums and ballparks you’ve been to, and the best things about each.', 'Stadium', []);

  todo('videostowatch', 'Videos to Watch', 'tv', Z.r, '12 saved for the weekend.', 'Videos and talks people sent you, to watch later.', 'Video', 'Watched');
  todo('documentaries', 'Documentaries to Watch', 'film', Z.te, 'Nature series next.', 'Documentaries you want to see.', 'Documentary', 'Watched', [{ n: 'A big nature series', note: '' }]);
  todo('anime', 'Anime to Watch', 'tv', Z.v, '3 series on the list.', 'Anime series and films to watch, and ones you’ve finished.', 'Title', 'Watched');
  todo('postideas', 'Post Ideas', 'pencil', Z.o, '8 ideas for the blog.', 'Ideas for blog posts, videos or social posts.', 'Idea', 'Posted');
  todo('storyideas', 'Story Ideas', 'notebook-pen', Z.i, 'A lighthouse keeper who…', 'Ideas for stories, books or scripts, before they slip away.', 'Idea', 'Written');
  todo('inventions', 'Invention Ideas', 'lightbulb', Z.y, 'Self-folding laundry basket.', 'Things you wish existed. Who knows?', 'Invention', 'Made it');
  todo('songideas', 'Song Ideas', 'music', Z.p, 'A chorus about Sunday mornings.', 'Lyrics, titles and melodies to work on.', 'Idea', 'Finished');
  todo('beforeiturn', 'Before I Turn…', 'target', Z.g, '27 of 40 done.', 'A list of things to do before your next big birthday.', 'Thing to do', 'Done', [{ n: 'Run a half marathon', note: '' }, { n: 'Visit Japan', note: '' }]);

  L('showerthoughts', 'Shower Thoughts', 'lightbulb', Z.b, '“Who named the colour orange first?”', 'Odd little thoughts worth keeping.',
    [['n', 'Thought'], ['d', 'Date', 'date']], { sort: { k: 'd', desc: true }, count: '# thoughts', seed: [{ n: 'Is a fridge light ever really off?', d: D(-2) }] });
  L('movielines', 'Favourite Movie Lines', 'film', Z.k, '“Here’s looking at you, kid.”', 'Film and TV quotes you love.',
    [['n', 'Line'], ['w', 'From']], { count: '# lines', seed: [] });
  L('newwords', 'New Words', 'book-open', Z.br, 'Petrichor: the smell after rain.', 'Words you’ve learned and want to remember.',
    [['n', 'Word'], ['m', 'Meaning']], { sort: { k: 'n' }, count: '# words', seed: [{ n: 'Petrichor', m: 'The smell of rain on dry ground' }] });
  L('languagepractice', 'Language Practice', 'languages', Z.te, '18 minutes of Spanish today.', 'Minutes spent practising a language, and what you did.',
    [['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min'], ['w', 'What I did']], { sort: { k: 'd', desc: true }, right: 'm', total: { k: 'm', label: '# sessions' }, seed: [{ d: D(-1), m: 15, w: 'App lesson' }] });
  L('fantasyleague', 'Fantasy League', 'trophy', Z.g, '6–3, second place.', 'Your weekly fantasy matchups and results.',
    [['w', 'Week', 'number'], ['o', 'Opponent'], ['s', 'Score, e.g. 112–98'], ['r', 'Result']], { sort: { k: 'w', desc: true }, count: '# weeks', seed: [] });
  L('chessgames', 'Chess Games', 'layout-grid', Z.k, '14 wins, 9 losses.', 'Chess games you’ve played, the opening and the result.',
    [['o', 'Opponent'], ['d', 'Date', 'date'], ['op', 'Opening'], ['r', 'Result (win, loss, draw)']], { sort: { k: 'd', desc: true }, count: '# games', seed: [] });
  L('cubetimes', 'Cube Solve Times', 'layout-grid', Z.o, 'Best: 48 seconds.', 'Your puzzle cube solve times, to see yourself get faster.',
    [['d', 'Date', 'date'], ['s', 'Seconds', 'number', ' s']], { sort: { k: 's' }, right: 's', count: '# solves', seed: [] });
  L('minigolf', 'Mini Golf Scores', 'flag', Z.g, 'Best round: 38.', 'Mini golf rounds, courses and who won.',
    [['c', 'Course'], ['d', 'Date', 'date'], ['s', 'My score', 'number'], ['w', 'Winner']], { sort: { k: 'd', desc: true }, right: 's', count: '# rounds', seed: [] });
  L('pubquiz', 'Pub Quiz Scores', 'trophy', Z.y, '3 wins this season.', 'Trivia night results for your team.',
    [['d', 'Date', 'date'], ['s', 'Score'], ['p', 'Place', 'number']], { sort: { k: 'd', desc: true }, right: 'p', count: '# quizzes', seed: [] });
  L('highscores', 'High Scores', 'gamepad-2', Z.v, 'Pinball: 2.4 million.', 'Your best scores in arcade, video and board games.',
    [['n', 'Game'], ['s', 'Best score', 'number'], ['d', 'Date', 'date']], { sort: { k: 'n' }, right: 's', count: '# games', seed: [] });
  L('famouspeople', 'Famous People Met', 'star', Z.p, 'Met a chef at the airport.', 'Celebrities and well-known people you’ve met.',
    [['n', 'Who'], ['w', 'Where'], ['d', 'When', 'date']], { sort: { k: 'd', desc: true }, count: '# people', seed: [] });
  L('autographs', 'Autographs', 'pencil', Z.br, 'Signed baseball, 1998.', 'Autographs in your collection.',
    [['n', 'Who'], ['w', 'On what'], ['d', 'Got it', 'date']], { sort: { k: 'n' }, count: '# autographs', seed: [] });
  L('woodworking', 'Woodworking Projects', 'hammer', Z.am, 'Bookshelf: sanding stage.', 'Woodworking projects, materials and progress.',
    [['n', 'Project'], ['s', 'Stage'], ['a', 'Materials cost', 'money']], { right: 'a', toggle: { k: 'done', on: 'Finished', note: 'Finished' }, total: { k: 'a', label: '# projects, $ in wood' }, seed: [{ n: 'Bookshelf', s: 'Sanding', a: 85 }] });
  L('knittingprojects', 'Knitting Projects', 'scissors', Z.p, 'Scarf for Dad, 60% done.', 'Knitting and crochet projects, yarn used and progress.',
    [['n', 'Project'], ['y', 'Yarn'], ['s', 'Progress']], { toggle: { k: 'done', on: 'Finished', note: 'Finished' }, count: '# projects, % finished', seed: [{ n: 'Scarf for Dad', y: 'Grey merino', s: 'Halfway' }] });
  L('modelkits', 'Model Kits', 'wrench', Z.k, '3 built, 2 in boxes.', 'Model kits to build and ones you’ve finished.',
    [['n', 'Kit'], ['s', 'Scale'], ['note', 'Paints needed']], { toggle: { k: 'done', on: 'Built', note: 'Built' }, count: '# kits, % built', seed: [] });
  L('artmade', 'Art I’ve Made', 'palette', Z.v, '22 pieces this year.', 'Paintings, drawings and crafts you’ve made, with the medium and date.',
    [['n', 'Title'], ['m', 'Medium'], ['d', 'Finished', 'date']], { sort: { k: 'd', desc: true }, count: '# pieces', seed: [] });
  L('filmrolls', 'Film Rolls', 'camera', Z.am, 'Roll 12: at the lab.', 'Film rolls shot: stock, camera, where they are.',
    [['n', 'Roll'], ['f', 'Film stock'], ['s', 'Status, e.g. At the lab']], { toggle: { k: 'done', on: 'Scanned', note: 'Scanned' }, count: '# rolls', seed: [] });
  L('hobbytime', 'Hobby Time', 'clock', Z.te, '6 hours of guitar this month.', 'Time you spend on your hobbies, to make sure you make time for them.',
    [['h', 'Hobby'], ['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min']], { sort: { k: 'd', desc: true }, right: 'm', group: 'h', total: { k: 'm', label: '# sessions' }, seed: [] });

  return list;
});

/* ---------- Sports and game maths, music helpers, and small games ---------- */

add(46, (doc) => {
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
});
