// Shelf, part ten: family, out and about, and a new "Fun and games" shelf.
import { H } from './more-apps.js';
import { records, checklist, numlog, ref, picker, timing, big, seg } from './engines.js';

const D = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

export function shelf10(doc) {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Family and friends ---------------- */

  A('babyproof', 'people', 'Babyproofing Checklist', 'baby', '#c2417a', 'Outlet covers, gates, cabinet locks.',
    'Room-by-room babyproofing jobs for when your little one starts rolling, crawling and pulling up.',
    'babyproofing baby proof childproof safety gates outlets cabinets crawling toddler home',
    checklist({ key: 'babyproof', title: 'Babyproofing Checklist', sub: 'Get down at crawling height and look around.', sections: [
      ['Everywhere', ['Outlet covers', 'Anchor dressers and bookcases to the wall', 'Cord shorteners for blinds', 'Smoke and CO alarms tested']],
      ['Kitchen', ['Cabinet locks under the sink', 'Stove knob covers', 'Knives and cleaners up high']],
      ['Stairs and doors', ['Gate at the top of the stairs', 'Gate at the bottom', 'Door pinch guards']],
      ['Bathroom', ['Toilet lock', 'Water heater at 120°F / 49°C or below', 'Medicines locked away']]] }));

  A('hospitalbag', 'people', 'Hospital Bag', 'briefcase', '#6550e8', 'Ready to go when the baby is.',
    'What to pack for the hospital when the baby’s coming: for you, for the baby and for your partner.',
    'hospital bag packing labor birth baby pregnancy delivery checklist go bag',
    checklist({ key: 'hospitalbag', title: 'Hospital Bag', sub: 'Pack it by week 36.', sections: [
      ['For you', ['ID and insurance card', 'Birth plan', 'Phone charger, long cable', 'Comfy robe and slippers', 'Nursing bra', 'Toiletries and lip balm', 'Going-home outfit']],
      ['For the baby', ['Car seat, installed', 'Two going-home outfits', 'Swaddle blanket', 'Hat and socks']],
      ['For your partner', ['Snacks', 'Change of clothes', 'Pillow']]] }));

  A('babynames', 'people', 'Baby Names', 'heart', '#d93f4c', 'The shortlist, with stars.',
    'Keep the names you both like, with a star rating each, so the favourites rise to the top.',
    'baby names name ideas shortlist pregnancy boy girl favourites rating',
    records({ key: 'babynames', title: 'Baby Names', sub: 'Best rated first.', fields: [['n', 'Name'], ['r', 'Stars 1-5', 'stars'], ['m', 'Middle name idea']], sort: { k: 'r', desc: true }, count: '# names on the list', empty: 'Add a name you like.',
      seed: [{ n: 'Olivia', r: 5, m: 'Rose' }, { n: 'Theo', r: 4, m: 'James' }, { n: 'Maya', r: 3, m: '' }] }));

  A('datenight', 'people', 'Date Night Ideas', 'sparkles', '#c2417a', 'Can’t decide? Let it pick.',
    'A list of date night ideas, at home and out. Tap the button for one you haven’t done lately, and add your own.',
    'date night ideas couple partner romance random picker evening out at home',
    picker({ key: 'datenight', title: 'Date Night Ideas', sub: 'Tap for an idea.', button: 'Pick tonight’s date', items: ['Cook a new recipe together', 'Picnic in the park', 'Movie night with homemade popcorn', 'Try a new restaurant', 'Board games and takeout', 'Walk somewhere new at sunset', 'Live music', 'Bowling or mini golf', 'Stargazing', 'Breakfast for dinner'] }));

  A('activities', 'people', 'Kids’ Activities', 'calendar', '#2f6fe4', 'Soccer Tuesday, piano Thursday.',
    'Each child’s weekly activities, with the day, time and place, grouped by day of the week.',
    'kids activities schedule sports lessons soccer piano swimming week calendar after school',
    records({ key: 'activities', title: 'Kids’ Activities', fields: [['n', 'Activity, e.g. Soccer (Leo)'], ['d', 'Day, e.g. Tuesday'], ['t', 'Time', 'time'], ['w', 'Where']], group: 'd', sort: { k: 't' }, count: '# activities a week', empty: 'Add the first activity.',
      seed: [{ n: 'Soccer (Leo)', d: 'Tuesday', t: '16:30', w: 'Riverside field' }, { n: 'Piano (Ava)', d: 'Thursday', t: '17:00', w: 'Ms. Kim’s' }, { n: 'Swimming (both)', d: 'Saturday', t: '09:00', w: 'Community pool' }] }));

  A('wedding', 'people', 'Wedding Checklist', 'party-popper', '#ca8a04', 'From the venue to thank-you cards.',
    'The big wedding planning jobs, in rough order, from a year out to after the day.',
    'wedding planning checklist venue caterer dress invitations bride groom engagement marriage',
    checklist({ key: 'wedding', title: 'Wedding Checklist', sub: 'Work through it in order.', sections: [
      ['12 months out', ['Set a budget', 'Draft the guest list', 'Book the venue', 'Pick a date']],
      ['6 to 9 months', ['Book photographer', 'Book caterer', 'Book music', 'Send save-the-dates', 'Find the outfit']],
      ['2 to 4 months', ['Send invitations', 'Order the cake', 'Plan the ceremony', 'Book hair and makeup']],
      ['Last month', ['Final headcount', 'Seating chart', 'Confirm vendors', 'Get the marriage license']],
      ['After', ['Send thank-you cards', 'Change your name, if you want to']]] }));

  A('schoolsupplies', 'people', 'School Supplies', 'pencil', '#ea7a24', 'Back-to-school shopping list.',
    'The usual back-to-school supplies, ready to check off as you shop. Add anything from the teacher’s list.',
    'school supplies back to school shopping list pencils notebooks backpack kids',
    checklist({ key: 'schoolsupplies', title: 'School Supplies', sub: 'Check the teacher’s list too.', sections: [
      ['Writing', ['Pencils', 'Erasers', 'Pens', 'Highlighters', 'Crayons or markers']],
      ['Paper', ['Notebooks', 'Folders', 'Binder', 'Loose-leaf paper']],
      ['Other', ['Backpack', 'Lunch box', 'Water bottle', 'Scissors', 'Glue sticks', 'Tissues']]] }));

  A('firstfoods', 'people', 'Baby’s First Foods', 'carrot', '#3f7d3a', 'Tried avocado, loved it.',
    'Log each new food your baby tries, the date, and how it went, so you can spot reactions and favourites.',
    'baby first foods solids weaning allergies introduce new food reaction log infant',
    records({ key: 'firstfoods', title: 'Baby’s First Foods', fields: [['n', 'Food'], ['d', 'First tried', 'date'], ['r', 'How it went, e.g. Loved it']], sort: { k: 'd', desc: true }, count: '# foods tried', empty: 'Add the first food.',
      seed: [{ n: 'Avocado', d: D(-10), r: 'Loved it' }, { n: 'Sweet potato', d: D(-7), r: 'Spat it out, try again' }, { n: 'Peanut (thinned butter)', d: D(-3), r: 'No reaction' }] }));

  A('readingmins', 'people', 'Reading Minutes', 'book-open', '#4338ca', '20 minutes a night.',
    'Log how many minutes your child read each day, for school reading logs. Shows the weekly average against a 20-minute goal.',
    'reading minutes log kids school reading log homework books daily goal',
    numlog({ key: 'readingmins', title: 'Reading Minutes', placeholder: 'Minutes', unit: 'min', goal: 20, latest: 'Last time', note: 'Book', seed: [[4, 15, 'Dog Man'], [3, 25, 'Dog Man'], [2, 20, 'Magic Tree House'], [1, 30, 'Magic Tree House']] }));

  A('spelling', 'people', 'Spelling Practice', 'languages', '#0e7490', 'It says the word, you spell it.',
    'Type in this week’s spelling words. The app reads each one out loud and your child types it. It shows which ones need more practice.',
    'spelling practice words test kids school weekly list say aloud speech',
    {
      css: `${big}.big b{font-size:34px}.words{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.words span{padding:5px 10px;border-radius:6px;background:var(--card);box-shadow:inset 0 0 0 1px var(--rule);font-size:15px}.words span.ok{color:#3f7d3a}.words span.bad{color:#b8441f}`,
      body: `<h1>Spelling Practice</h1><div class="mute">Tap Say it, then type the word.</div><div class="card big"><span class="mute" id="k">Word 1</span><b id="out">Ready?</b><button id="say">Say it</button></div>
<form class="add" id="ans"><input id="a" autocomplete="off" autocapitalize="none" placeholder="Type the word"><button class="primary">Check</button></form>
<div class="words" id="list"></div><form class="add" id="f"><input id="n" placeholder="Add a spelling word"><button>Add</button></form>`,
      js: `let s = load('spelling', { words: ['because', 'friend', 'school', 'people', 'answer'], score: {} });
let i = 0;
const say = (w) => { try { const u = new SpeechSynthesisUtterance(w); u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch {} };
function render() { $('k').textContent = s.words.length ? 'Word ' + (i + 1) + ' of ' + s.words.length : 'Add some words';
  $('list').innerHTML = s.words.map((w, j) => '<span class="' + (s.score[w] === 1 ? 'ok' : s.score[w] === 0 ? 'bad' : '') + '">' + esc(w) + ' <button class="x" data-x="' + j + '" aria-label="Remove">✕</button></span>').join(''); }
$('say').onclick = () => { if (s.words[i]) say(s.words[i]); };
$('ans').onsubmit = (e) => { e.preventDefault(); const w = s.words[i]; if (!w) return; const ok = $('a').value.trim().toLowerCase() === w.toLowerCase();
  s.score[w] = ok ? 1 : 0; $('out').textContent = ok ? 'Right!' : 'It’s ' + w; $('a').value = ''; i = (i + 1) % s.words.length; keep('spelling', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { delete s.score[s.words[x]]; s.words.splice(x, 1); i = 0; keep('spelling', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.words.push(n); $('n').value = ''; keep('spelling', s); render(); };
render();`,
    });

  A('timestables', 'people', 'Times Tables', 'calculator', '#ea7a24', '7 × 8? Quick!',
    'Times tables practice. Pick which tables to practise, answer as many as you can, and see your best score.',
    'times tables multiplication practice kids math quiz school arithmetic',
    {
      css: `${big}.big b{font-size:56px}.pick{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}.pick button{min-width:44px;min-height:40px}.pick button.on{background:var(--accent);color:#fff}`,
      body: `<h1>Times Tables</h1><div class="mute">Pick tables, then answer.</div><div class="pick" id="pick"></div><div class="card big"><span class="mute" id="k">Score 0</span><b id="q"></b><span class="mute" id="msg"></span></div>
<form class="add" id="f"><input id="a" type="number" inputmode="numeric" placeholder="Answer"><button class="primary">Go</button></form>`,
      js: `let s = load('timestables', { on: [2, 5, 10], best: 0 });
let a = 0, b = 0, score = 0;
function next() { const t = s.on.length ? s.on : [2]; a = t[Math.floor(Math.random() * t.length)]; b = 1 + Math.floor(Math.random() * 12); $('q').textContent = a + ' × ' + b; }
function render() { $('pick').innerHTML = Array.from({ length: 11 }, (_, i) => i + 2).map((n) => '<button data-n="' + n + '" class="' + (s.on.includes(n) ? 'on' : '') + '">' + n + '</button>').join(''); $('k').textContent = 'Score ' + score + ' · best ' + s.best; }
$('pick').onclick = (e) => { const n = +e.target.dataset.n; if (!n) return; s.on = s.on.includes(n) ? s.on.filter((x) => x !== n) : s.on.concat(n); keep('timestables', s); render(); next(); };
$('f').onsubmit = (e) => { e.preventDefault(); const v = parseInt($('a').value, 10); if (isNaN(v)) return;
  if (v === a * b) { score++; if (score > s.best) s.best = score; $('msg').textContent = 'Yes!'; } else { $('msg').textContent = a + ' × ' + b + ' = ' + a * b; score = 0; }
  $('a').value = ''; keep('timestables', s); render(); next(); };
render(); next();`,
    });

  A('flashcards', 'people', 'Flashcards', 'notebook', '#6550e8', 'Question on the front, answer on the back.',
    'Make your own flashcards for any subject. Tap a card to flip it, then say whether you knew it. Cards you miss come back sooner.',
    'flashcards flash cards study revise quiz memorize vocabulary school test learn',
    {
      css: `.fc{min-height:180px;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;margin-top:16px;font:600 26px/1.3 var(--serif);cursor:pointer}.fc.back{color:var(--accent)}.two{display:flex;gap:10px;margin-top:12px}.two button{flex:1}`,
      body: `<h1>Flashcards</h1><div class="mute" id="k"></div><div class="card fc" id="card"></div><div class="two"><button id="no">Didn’t know</button><button class="primary" id="yes">Knew it</button></div>
<form class="add" id="f"><input id="q" placeholder="Front"><input id="b" placeholder="Back"><button>Add</button></form><div class="list" id="list"></div>`,
      js: `let s = load('flashcards', [{ q: 'Capital of Australia', a: 'Canberra', w: 1 }, { q: 'H2O is…', a: 'Water', w: 1 }, { q: 'Largest planet', a: 'Jupiter', w: 1 }, { q: '¿Cómo estás?', a: 'How are you?', w: 1 }]);
let cur = -1, flipped = false;
function pick() { if (!s.length) { cur = -1; return; } const tot = s.reduce((t, c) => t + c.w, 0); let r = Math.random() * tot; for (let i = 0; i < s.length; i++) { r -= s[i].w; if (r <= 0) { cur = i; return; } } cur = s.length - 1; }
function render() { const c = s[cur]; $('card').textContent = c ? (flipped ? c.a : c.q) : 'Add a card below'; $('card').className = 'card fc' + (flipped ? ' back' : ''); $('k').textContent = s.length + ' cards · tap to flip';
  $('list').innerHTML = s.map((c, i) => '<div class="card item"><div class="t"><b>' + esc(c.q) + '</b><small>' + esc(c.a) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join(''); }
$('card').onclick = () => { flipped = !flipped; render(); };
const mark = (k) => { if (s[cur]) s[cur].w = k ? Math.max(1, s[cur].w - 1) : Math.min(6, s[cur].w + 2); keep('flashcards', s); flipped = false; pick(); render(); };
$('yes').onclick = () => mark(1); $('no').onclick = () => mark(0);
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('flashcards', s); pick(); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const q = $('q').value.trim(), a = $('b').value.trim(); if (!q || !a) return; s.push({ q, a, w: 2 }); $('q').value = $('b').value = ''; keep('flashcards', s); if (cur < 0) pick(); render(); };
pick(); render();`,
    });

  A('potluck', 'people', 'Potluck Signup', 'utensils', '#7c5a3a', 'Who’s bringing what.',
    'Keep track of who’s bringing which dish to the potluck, so you don’t end up with five pasta salads.',
    'potluck signup dishes party bring food who is bringing what dinner gathering',
    records({ key: 'potluck', title: 'Potluck Signup', fields: [['n', 'Dish'], ['w', 'Who’s bringing it'], ['k', 'Type, e.g. Main, Side, Dessert']], group: 'k', toggle: { k: 'ok', on: 'Confirmed', note: 'Confirmed' }, count: '# dishes, % confirmed', empty: 'Add the first dish.',
      seed: [{ n: 'Lasagne', w: 'Sam', k: 'Main' }, { n: 'Green salad', w: 'Priya', k: 'Side' }, { n: 'Brownies', w: 'Jo', k: 'Dessert' }] }));

  A('boredom', 'people', 'I’m Bored', 'lightbulb', '#ca8a04', 'Something to do, right now.',
    'For when the kids (or you) say there’s nothing to do. Tap for an idea that doesn’t need a screen, and add your own.',
    'bored boredom kids activities ideas things to do rainy day no screens random',
    picker({ key: 'boredom', title: 'I’m Bored', sub: 'Tap for something to do.', button: 'Give me an idea', items: ['Build a blanket fort', 'Draw a comic', 'Have a dance party', 'Bake cookies', 'Do a puzzle', 'Write a letter to someone', 'Make a paper airplane contest', 'Go on a backyard bug hunt', 'Play cards', 'Read in a new spot', 'Make an obstacle course'] }));

  A('familyplan', 'people', 'Family Info', 'users', '#0e7490', 'Shoe sizes, allergies, school numbers.',
    'The family details you always have to look up: clothing and shoe sizes, allergies, teachers, the school’s number.',
    'family info sizes shoe size clothing allergies school teacher details kids reference',
    records({ key: 'familyplan', title: 'Family Info', sub: 'Grouped by person.', fields: [['n', 'What, e.g. Shoe size'], ['w', 'Who'], ['v', 'Detail']], group: 'w', right: 'v', count: '# details', empty: 'Add a detail.',
      seed: [{ n: 'Shoe size', w: 'Leo', v: 'Kids 13' }, { n: 'Shirt size', w: 'Leo', v: '6-7' }, { n: 'Allergy', w: 'Ava', v: 'Peanuts' }, { n: 'Teacher', w: 'Ava', v: 'Mr. Patel' }] }));

  /* ---------------- Out and about ---------------- */

  A('camping', 'out', 'Camping Checklist', 'tent', '#3f7d3a', 'Tent, stove, and the bug spray.',
    'Everything for a camping trip: shelter, kitchen, clothes and safety. Uncheck it all for the next trip.',
    'camping checklist tent gear packing outdoors hiking campsite stove sleeping bag',
    checklist({ key: 'camping', title: 'Camping Checklist', sub: 'Check it off as you pack the car.', sections: [
      ['Shelter', ['Tent and stakes', 'Sleeping bags', 'Sleeping pads', 'Pillows', 'Tarp']],
      ['Kitchen', ['Stove and fuel', 'Lighter', 'Pots and pan', 'Cooler and ice', 'Water jug', 'Plates, cups, cutlery', 'Trash bags']],
      ['Clothes', ['Rain jacket', 'Warm layer', 'Hat', 'Extra socks']],
      ['Safety', ['Headlamps', 'First aid kit', 'Bug spray', 'Sunscreen', 'Map']]] }));

  A('roadtrip', 'out', 'Road Trip Checklist', 'car', '#2f6fe4', 'Car ready, snacks packed.',
    'Get the car and the car-load ready for a long drive.',
    'road trip checklist drive car packing travel snacks tires long drive',
    checklist({ key: 'roadtrip', title: 'Road Trip Checklist', sub: 'The night before you leave.', sections: [
      ['The car', ['Check tire pressure', 'Top up washer fluid', 'Check the oil', 'Fill the tank', 'Spare tire and jack']],
      ['In the car', ['Phone mount and charger', 'Offline maps downloaded', 'Snacks and water', 'Sunglasses', 'Paper towels', 'Trash bag']],
      ['For the kids', ['Tablets charged', 'Headphones', 'Travel games', 'Pillow and blanket']]] }));

  A('daytrips', 'out', 'Day Trip Ideas', 'compass', '#ea7a24', 'Where to go this Saturday.',
    'Keep a list of places within a drive that you’d like to visit. Tap for one when the weekend comes.',
    'day trip ideas weekend outing places nearby drive random picker saturday',
    picker({ key: 'daytrips', title: 'Day Trip Ideas', sub: 'Your list of places worth a drive.', button: 'Where should we go?', placeholder: 'Add a place', items: ['The lake', 'State park trail', 'Farmers market in town', 'The aquarium', 'Apple picking', 'The beach', 'Art museum', 'Zoo'] }));

  A('traveldocs', 'out', 'Travel Documents', 'file-text', '#4338ca', 'Passport, visa, insurance.',
    'Make sure you have the paperwork for a trip abroad before you leave home.',
    'travel documents passport visa insurance international trip abroad checklist papers',
    checklist({ key: 'traveldocs', title: 'Travel Documents', sub: 'Check passports are valid 6 months past your return.', sections: [
      ['Before you book', ['Passport valid long enough', 'Check visa rules', 'Check vaccine rules']],
      ['Before you go', ['Travel insurance', 'Tell your bank', 'Copies of passports in the cloud', 'Driving permit, if renting a car', 'Hotel and flight confirmations saved offline']],
      ['In your bag', ['Passports', 'Some local cash', 'Credit card with no foreign fees', 'Plug adapter']]] }));

  A('vacationleave', 'out', 'Before You Leave Home', 'house', '#7c5a3a', 'Lights on a timer, fridge cleared.',
    'The house jobs to do before going away for a while, so you come home to no surprises.',
    'vacation leaving home checklist trip house before you go lock up mail away',
    checklist({ key: 'vacationleave', title: 'Before You Leave Home', sub: 'The day before you go.', sections: [
      ['A few days before', ['Hold the mail', 'Arrange pet care', 'Ask someone to water plants', 'Pay bills due while away']],
      ['The day you leave', ['Empty the fridge of things that spoil', 'Take out the trash', 'Turn down the thermostat', 'Unplug electronics', 'Lights on a timer', 'Lock every door and window']]] }));

  A('tippingguide', 'out', 'Tipping Guide', 'coins', '#ca8a04', 'How much for the movers?',
    'Typical tips in the United States for restaurants, deliveries, services and travel. Local customs vary.',
    'tipping guide tip how much restaurant delivery hotel movers hairdresser etiquette',
    ref({ title: 'Tipping Guide', sub: 'Typical tips in the US.', note: 'These are common guidelines, not rules. Tip more for great service.', sections: [
      ['Eating out', [['Sit-down restaurant', '18–20%'], ['Buffet', '10%'], ['Bartender', '$1–2 a drink, or 18–20%'], ['Takeout', 'Optional, up to 10%'], ['Food delivery', '15–20%, at least $3–5']]],
      ['Services', [['Hair stylist or barber', '15–20%'], ['Massage', '15–20%'], ['Movers', '$20–40 per mover for a half day'], ['House cleaner', 'One visit’s pay as a holiday tip']]],
      ['Travel', [['Hotel housekeeping', '$3–5 a night'], ['Bellhop', '$1–2 a bag'], ['Taxi or rideshare', '15–20%'], ['Tour guide', '$5–10 a person for a day']]]] }));

  A('phrases', 'out', 'Travel Phrases', 'message-circle', '#0e7490', 'Hello, thank you, where is…',
    'The handful of phrases worth knowing in Spanish, French, Italian and German. Search for what you need.',
    'travel phrases language spanish french italian german hello thank you translate basics',
    ref({ title: 'Travel Phrases', sub: 'The few words that go a long way.', sections: [
      ['Spanish', [['Hello', 'Hola'], ['Please', 'Por favor'], ['Thank you', 'Gracias'], ['Excuse me', 'Perdón'], ['Where is…?', '¿Dónde está…?'], ['How much?', '¿Cuánto cuesta?'], ['The check, please', 'La cuenta, por favor']]],
      ['French', [['Hello', 'Bonjour'], ['Please', 'S’il vous plaît'], ['Thank you', 'Merci'], ['Excuse me', 'Excusez-moi'], ['Where is…?', 'Où est…?'], ['How much?', 'C’est combien?'], ['The check, please', 'L’addition, s’il vous plaît']]],
      ['Italian', [['Hello', 'Ciao / Buongiorno'], ['Please', 'Per favore'], ['Thank you', 'Grazie'], ['Excuse me', 'Mi scusi'], ['Where is…?', 'Dov’è…?'], ['How much?', 'Quanto costa?'], ['The check, please', 'Il conto, per favore']]],
      ['German', [['Hello', 'Hallo / Guten Tag'], ['Please', 'Bitte'], ['Thank you', 'Danke'], ['Excuse me', 'Entschuldigung'], ['Where is…?', 'Wo ist…?'], ['How much?', 'Wie viel kostet das?'], ['The check, please', 'Die Rechnung, bitte']]]] }));

  A('takeout', 'out', 'Takeout Orders', 'shopping-bag', '#d93f4c', 'Everyone’s usual order.',
    'Remember what everyone gets from each takeout place, so ordering doesn’t take twenty minutes.',
    'takeout orders usual order restaurant delivery food family favourites pizza chinese',
    records({ key: 'takeout', title: 'Takeout Orders', fields: [['n', 'Who, e.g. Sam'], ['p', 'Place'], ['o', 'Their usual']], group: 'p', count: '# usual orders', empty: 'Add someone’s usual.',
      seed: [{ n: 'Sam', p: 'Golden Dragon', o: 'Kung pao chicken, no peanuts' }, { n: 'Jo', p: 'Golden Dragon', o: 'Veg lo mein' }, { n: 'Sam', p: 'Tony’s Pizza', o: 'Large pepperoni' }, { n: 'Jo', p: 'Tony’s Pizza', o: 'Margherita, extra basil' }] }));

  A('traintimes', 'out', 'My Commute Times', 'train-front', '#4338ca', 'The 7:42 from Main Street.',
    'The departures you actually use, for the train, bus or ferry, in time order. A quick look before you leave.',
    'commute times train bus ferry schedule departures timetable transit',
    records({ key: 'traintimes', title: 'My Commute Times', sub: 'Your regular departures.', fields: [['t', 'Departs', 'time'], ['r', 'Route or line'], ['f', 'From'], ['note', 'Note']], sort: { k: 't' }, count: '# departures', empty: 'Add a departure you take.',
      seed: [{ t: '07:12', r: 'Red Line', f: 'Main St', note: 'Usually crowded' }, { t: '07:42', r: 'Red Line', f: 'Main St', note: '' }, { t: '17:35', r: 'Red Line', f: 'Downtown', note: 'Home' }] }));

  A('beach', 'out', 'Beach Day', 'waves', '#0e7490', 'Sunscreen, towels, snacks.',
    'Pack for a day at the beach or the pool.',
    'beach day packing list pool sunscreen towels summer swimming checklist',
    checklist({ key: 'beach', title: 'Beach Day', sub: 'Pack the bag.', sections: [
      ['Sun', ['Sunscreen', 'Hats', 'Sunglasses', 'Umbrella']],
      ['Swim', ['Swimsuits', 'Towels', 'Goggles', 'Water shoes', 'Dry clothes']],
      ['Food', ['Water', 'Snacks', 'Cooler', 'Trash bag']]] }));

  A('carinfo', 'out', 'Car Info', 'key', '#7c5a3a', 'Plate, VIN, tire size.',
    'The details you need about your car: plate, VIN, insurance policy, tire size and the right oil.',
    'car info vin license plate insurance policy tire size oil vehicle details registration',
    records({ key: 'carinfo', title: 'Car Info', fields: [['n', 'What, e.g. VIN'], ['v', 'Detail']], right: 'v', count: '# details', empty: 'Add a detail about your car.',
      seed: [{ n: 'License plate', v: 'ABC 1234' }, { n: 'Tire size', v: '225/65R17' }, { n: 'Oil', v: '0W-20 synthetic' }, { n: 'Insurance policy', v: 'Policy 88-2031' }] }));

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
}
