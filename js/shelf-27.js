// Shelf, part twenty-seven: fun and games (games to play).
import { ref, picker, timing } from './engines.js';
import { shelfOf, f, o, R, M, calc } from './kit.js';

const BTN = '.row{display:flex;gap:8px;margin-top:12px}.row button{flex:1;min-height:48px}';
const BIG = '.big{text-align:center;padding:28px 16px;margin-top:16px}.big b{display:block;font:600 44px/1.15 var(--serif);margin:8px 0;word-break:normal;overflow-wrap:anywhere}';

// Multiple-choice quiz from [question, answer] pairs.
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

export function shelf27(doc) {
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
}
