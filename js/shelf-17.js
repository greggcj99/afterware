// Shelf, part seventeen: fun and games.
import { records, checklist, ref, picker, timing, big, seg, fieldCss } from './engines.js';
import { D, shelfOf } from './kit.js';

export function shelf17(doc) {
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
}
