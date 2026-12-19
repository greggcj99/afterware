// Shelf, part twenty-nine: health and habits (logs, trackers and calculators).
import { records, numlog, ref } from './engines.js';
import { D, shelfOf, f, o, R, M, calc } from './kit.js';

export function shelf29(doc) {
  const { list, A } = shelfOf(doc);
  const log = (key, name, icon, color, blurb, about, tags, fields, extra = {}) =>
    A(key, 'health', name, icon, color, blurb, about, tags, records({ key, title: name, sort: { k: 'd', desc: true }, empty: 'Add an entry.', fields, ...extra }));

  log('inhaler', 'Inhaler Use', 'activity', '#0e7490', 'Rescue inhaler twice this week.',
    'Each time you use a rescue inhaler and why, to share with your doctor.',
    'inhaler use asthma rescue puffs log triggers doctor',
    [['d', 'Date', 'date'], ['p', 'Puffs', 'number', ' puffs'], ['w', 'Why, e.g. Running']],
    { count: '# uses', seed: [{ d: D(-1), p: 2, w: 'Cold air' }, { d: D(-4), p: 2, w: 'Running' }] });

  A('peakflow', 'health', 'Peak Flow', 'gauge', '#2f6fe4', '480 this morning.',
    'Log peak flow readings, morning and evening, and see the trend.',
    'peak flow meter readings asthma lung log trend',
    numlog({ key: 'peakflow', title: 'Peak Flow', placeholder: 'L/min', unit: 'L/min', latest: 'Latest', note: 'Morning or evening', seed: [[6, 470, 'AM'], [4, 455, 'AM'], [2, 490, 'PM'], [0, 480, 'AM']] }));

  A('triggerfoods', 'health', 'Trigger Foods', 'apple', '#d93f4c', 'Dairy: bloating, every time.',
    'Foods that seem to upset your stomach or cause symptoms, and how sure you are.',
    'trigger foods ibs intolerance bloating symptoms food sensitivity',
    records({ key: 'triggerfoods', title: 'Trigger Foods', fields: [['n', 'Food'], ['s', 'Symptom'], ['c', 'Sure? (1-5)', 'stars']], sort: { k: 'c', desc: true }, right: 'c', count: '# foods', empty: 'Add a food.',
      seed: [{ n: 'Milk', s: 'Bloating', c: 4 }, { n: 'Onions', s: 'Stomach ache', c: 3 }] }));

  A('fiber', 'health', 'Fibre Tracker', 'leaf', '#3f7d3a', '22 g of 30 today.',
    'Add up your fibre for the day. Most adults should aim for 25 to 35 g.',
    'fiber fibre tracker grams daily goal diet digestion',
    numlog({ key: 'fiber', title: 'Fibre Tracker', placeholder: 'Grams today', unit: 'g', goal: 30, latest: 'Latest day', note: 'Main sources', seed: [[3, 18, ''], [2, 24, 'Oats, beans'], [1, 27, ''], [0, 22, '']] }));

  A('sugar', 'health', 'Added Sugar', 'cake', '#c2417a', '32 g today.',
    'Log added sugar each day. Guidelines suggest under about 25 g (women) or 36 g (men).',
    'added sugar tracker grams daily limit diet',
    numlog({ key: 'sugar', title: 'Added Sugar', placeholder: 'Grams today', unit: 'g', goal: 25, latest: 'Latest day', note: 'Where from', seed: [[3, 40, 'Soda'], [2, 28, ''], [1, 22, ''], [0, 32, 'Dessert']] }));

  A('sodium', 'health', 'Sodium', 'scale', '#7c5a3a', '1,900 mg today.',
    'Daily sodium (salt) intake. The usual limit is 2,300 mg a day.',
    'sodium salt tracker mg daily limit blood pressure diet',
    numlog({ key: 'sodium', title: 'Sodium', placeholder: 'mg today', unit: 'mg', goal: 2300, latest: 'Latest day', note: '', seed: [[3, 2600], [2, 2100], [1, 1800], [0, 1900]] }));

  A('fruitveg', 'health', 'Fruit and Veg', 'carrot', '#ea7a24', '4 of 5 a day.',
    'How many servings of fruit and vegetables you ate each day.',
    'fruit and vegetables servings five a day tracker healthy eating',
    numlog({ key: 'fruitveg', title: 'Fruit and Veg', placeholder: 'Servings', unit: '', goal: 5, latest: 'Latest day', note: '', seed: [[3, 3], [2, 5], [1, 4], [0, 4]] }));

  log('walkinglog', 'Walking Log', 'footprints', '#0f8a7e', '14 miles this week.',
    'Walks you took, how far and how long.',
    'walking log walks miles minutes distance exercise',
    [['d', 'Date', 'date'], ['mi', 'Miles', 'number', ' mi'], ['m', 'Minutes', 'number', ' min']],
    { right: 'mi', total: { k: 'mi', label: '# walks, $ miles' }, seed: [{ d: D(0), mi: 2.1, m: 40 }, { d: D(-1), mi: 3, m: 55 }] });

  log('yogalog', 'Yoga Sessions', 'heart', '#6550e8', '3 sessions this week.',
    'Yoga sessions: what kind, how long and how it felt.',
    'yoga sessions log practice minutes class style',
    [['d', 'Date', 'date'], ['k', 'Kind, e.g. Flow'], ['m', 'Minutes', 'number', ' min']],
    { total: { k: 'm', label: '# sessions, $ minutes' }, seed: [{ d: D(-1), k: 'Gentle flow', m: 30 }, { d: D(-3), k: 'Yin', m: 45 }] });

  log('classlog', 'Gym Classes', 'dumbbell', '#d93f4c', 'Spin on Tuesday, Pilates Thursday.',
    'Fitness classes you went to: spin, Pilates, boxing, dance.',
    'gym classes log fitness spin pilates boxing attendance',
    [['d', 'Date', 'date'], ['n', 'Class'], ['r', 'How hard (1-5)', 'stars']],
    { right: 'r', count: '# classes', seed: [{ d: D(-2), n: 'Spin', r: 4 }, { d: D(-4), n: 'Pilates', r: 3 }] });

  log('climbing', 'Climbing Log', 'mountain', '#b45309', 'Sent a V4!',
    'Climbing sessions and routes or problems you sent, with grades.',
    'climbing log bouldering routes grades sent gym v grade',
    [['d', 'Date', 'date'], ['n', 'Route or problem'], ['g', 'Grade']],
    { toggle: { k: 'sent', on: 'Sent', note: 'Sent' }, count: '# climbs, % sent', seed: [{ d: D(-1), n: 'Blue overhang', g: 'V4' }, { d: D(-1), n: 'Slab corner', g: 'V3' }] });

  log('racketmatches', 'Tennis and Pickleball', 'trophy', '#3f7d3a', 'Won 11–7, 11–9.',
    'Matches you played, who against and the score.',
    'tennis pickleball badminton matches log scores wins losses',
    [['d', 'Date', 'date'], ['n', 'Against'], ['s', 'Score']],
    { toggle: { k: 'won', on: 'Won', note: 'Won' }, count: '# matches, % won', seed: [{ d: D(-2), n: 'Sam', s: '11–7, 11–9' }, { d: D(-6), n: 'Jo and Lee', s: '8–11, 11–6, 9–11' }] });

  log('skidays', 'Ski Days', 'mountain', '#2f6fe4', '9 days on the mountain.',
    'Days skiing or snowboarding: where, the snow, and best run.',
    'ski days snowboard log mountain season snow conditions',
    [['d', 'Date', 'date'], ['n', 'Mountain'], ['s', 'Snow']],
    { count: '# days this season', seed: [{ d: D(-5), n: 'Big Peak', s: 'Fresh powder' }, { d: D(-12), n: 'Local hill', s: 'Icy' }] });

  A('ptexercises', 'health', 'Physio Exercises', 'activity', '#0e7490', '3 sets of 10, twice a day.',
    'Exercises from your physical therapist, with sets and reps, ticked off each day.',
    'physical therapy physio exercises home program sets reps rehab',
    records({ key: 'ptexercises', title: 'Physio Exercises', sub: 'Untick them all each morning.', fields: [['n', 'Exercise'], ['r', 'Sets and reps']], toggle: { k: 'done', on: 'Done', note: 'Done today' }, count: '# exercises, % done', empty: 'Add an exercise.',
      seed: [{ n: 'Heel slides', r: '3 × 10' }, { n: 'Straight leg raise', r: '3 × 10' }, { n: 'Clamshells', r: '2 × 15' }] }));

  log('injuries', 'Injury Log', 'heart-pulse', '#d93f4c', 'Rolled ankle, 3 weeks ago.',
    'Injuries, how they happened, and how recovery is going.',
    'injury log sprain strain recovery sports history',
    [['d', 'Date', 'date'], ['n', 'Injury'], ['h', 'How it happened']],
    { toggle: { k: 'ok', on: 'Healed', note: 'Healed' }, count: '# injuries', seed: [{ d: D(-21), n: 'Rolled ankle', h: 'Trail run' }] });

  A('medcabinet', 'health', 'Medicine Cabinet', 'pill', '#c2417a', 'Cough syrup expired.',
    'What’s in the medicine cabinet and when it expires. Expired ones show in red.',
    'medicine cabinet expiry dates expired pills first aid stock',
    records({ key: 'medcabinet', title: 'Medicine Cabinet', fields: [['n', 'Medicine'], ['d', 'Expires', 'date']], sort: { k: 'd' }, dueIn: 'd', count: '# medicines', empty: 'Add a medicine.',
      seed: [{ n: 'Cough syrup', d: D(-10) }, { n: 'Pain relief', d: D(200) }, { n: 'Allergy tablets', d: D(400) }] }));

  A('refills', 'health', 'Prescription Refills', 'pill', '#2f6fe4', 'Refill due in 5 days.',
    'When each prescription needs refilling, and refills left.',
    'prescription refills due pharmacy medication reminder renew',
    records({ key: 'refills', title: 'Prescription Refills', fields: [['n', 'Medicine'], ['d', 'Refill by', 'date'], ['l', 'Refills left', 'number', ' left']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Refilled', note: 'Refilled' }, count: '# prescriptions', empty: 'Add a prescription.',
      seed: [{ n: 'Blood pressure pill', d: D(5), l: 3 }, { n: 'Inhaler', d: D(30), l: 1 }] }));

  A('mydoctors', 'health', 'My Doctors', 'stethoscope', '#0f8a7e', 'Dentist: Dr Kim, 555-0190.',
    'Your doctors, dentist and specialists, with phone numbers.',
    'my doctors list dentist specialist phone numbers contacts healthcare',
    records({ key: 'mydoctors', title: 'My Doctors', fields: [['n', 'Doctor'], ['k', 'For, e.g. Dentist'], ['p', 'Phone', 'tel']], sort: { k: 'k' }, count: '# doctors', empty: 'Add a doctor.',
      seed: [{ n: 'Dr Patel', k: 'Family doctor', p: '555-0101' }, { n: 'Dr Kim', k: 'Dentist', p: '555-0190' }] }));

  A('skincheck', 'health', 'Skin Check', 'sun', '#ca8a04', 'Mole on left arm: 4 mm, no change.',
    'Moles and spots to keep an eye on, with size and any change. Show your doctor anything that changes.',
    'skin check moles spots size change dermatologist monthly',
    records({ key: 'skincheck', title: 'Skin Check', sub: 'See a doctor about spots that change, bleed or look different.', fields: [['n', 'Spot and where'], ['s', 'Size, e.g. 4 mm'], ['d', 'Checked', 'date']], sort: { k: 'd', desc: true }, count: '# spots', empty: 'Add a spot.',
      seed: [{ n: 'Mole, left forearm', s: '4 mm', d: D(-30) }] }));

  log('menopause', 'Menopause Symptoms', 'thermometer', '#c2417a', '3 hot flashes today.',
    'Hot flashes, sleep and mood, to spot patterns and share with your doctor.',
    'menopause perimenopause symptoms hot flashes night sweats log',
    [['d', 'Date', 'date'], ['n', 'Symptom'], ['r', 'How bad (1-5)', 'stars']],
    { right: 'r', count: '# entries', seed: [{ d: D(0), n: 'Hot flashes ×3', r: 3 }, { d: D(-1), n: 'Night sweats', r: 4 }] });

  A('kickcounter', 'health', 'Kick Counter', 'baby', '#c2417a', '10 kicks in 24 minutes.',
    'Count baby’s movements in late pregnancy. Most count how long 10 movements take. Call your midwife if things change.',
    'kick counter baby movements pregnancy count kicks third trimester',
    {
      css: '.big{text-align:center;padding:26px 16px;margin-top:16px}.big b{display:block;font:600 60px/1 var(--serif);margin:8px 0}.tap{width:100%;min-height:110px;font:600 26px var(--serif);margin-top:12px}',
      body: '<h1>Kick Counter</h1><div class="mute">If movements slow down or change, call your midwife or doctor.</div><div class="card big"><span class="mute" id="t">Tap below at each movement</span><b id="n">0</b><span class="mute">of 10</span></div><button class="primary tap" id="k">Kick!</button><button id="rs" style="width:100%;margin-top:10px">Start again</button><div class="list" id="list"></div>',
      js: `let s = load('kickcounter', { start: 0, n: 0, past: [] }), t;
const mm = (ms) => Math.round(ms / 60000) + ' min';
function show() { $('n').textContent = s.n; $('t').textContent = s.start ? (s.n >= 10 ? '10 movements in ' + mm(s.end - s.start) : 'Counting for ' + mm(Date.now() - s.start)) : 'Tap below at each movement';
  $('list').innerHTML = s.past.slice(0, 10).map((p) => '<div class="card item"><div class="t"><b>' + mm(p.ms) + '</b><small>' + short(p.at) + '</small></div></div>').join(''); }
$('k').onclick = () => { if (s.n >= 10) return; if (!s.start) s.start = Date.now(); s.n++; if (s.n === 10) { s.end = Date.now(); s.past.unshift({ at: s.start, ms: s.end - s.start }); } keep('kickcounter', s); show(); };
$('rs').onclick = () => { s.start = 0; s.n = 0; keep('kickcounter', s); show(); };
setInterval(show, 30000); show();`,
    });

  A('worryjournal', 'health', 'Worry Journal', 'notebook-pen', '#4338ca', 'Did it happen? Mostly no.',
    'Write down a worry, then later mark whether it came true. Seeing how few do can ease anxiety.',
    'worry journal anxiety worries came true cbt write down',
    records({ key: 'worryjournal', title: 'Worry Journal', sub: 'Later, mark the ones that actually happened.', fields: [['n', 'The worry'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, toggle: { k: 'came', on: 'It happened', note: 'It happened' }, count: '# worries, % happened', empty: 'Write a worry down.',
      seed: [{ n: 'The presentation will go badly', d: D(-10) }, { n: 'We’ll miss the flight', d: D(-30) }] }));

  A('thoughtrecord', 'health', 'Thought Record', 'brain', '#6550e8', 'A kinder way to see it.',
    'Write down a hard thought, the evidence for and against it, and a more balanced thought. A common CBT tool.',
    'thought record cbt cognitive behavioral negative thoughts balanced reframe anxiety',
    records({ key: 'thoughtrecord', title: 'Thought Record', fields: [['n', 'The thought'], ['ev', 'Evidence against it'], ['b', 'A more balanced thought']], count: '# thoughts', empty: 'Add a thought.',
      seed: [{ n: 'I always mess things up', ev: 'The project last month went well', b: 'I made one mistake, and I can fix it' }] }));

  log('smallwins', 'Small Wins', 'star', '#ca8a04', 'Called the dentist. Win!',
    'Write down small wins each day. Good for hard weeks.',
    'small wins journal daily achievements positive progress mood',
    [['n', 'The win'], ['d', 'Date', 'date']],
    { count: '# wins', seed: [{ n: 'Called the dentist', d: D(0) }, { n: 'Walked at lunch', d: D(-1) }, { n: 'Cleared my inbox', d: D(-2) }] });

  log('dreams', 'Dream Journal', 'moon', '#4338ca', 'Flying over the old school.',
    'Write down dreams as soon as you wake, before they fade.',
    'dream journal dreams log sleep remember write morning',
    [['n', 'The dream'], ['d', 'Date', 'date']],
    { count: '# dreams', seed: [{ n: 'Flying over my old school', d: D(-1) }, { n: 'Late for an exam I didn’t study for', d: D(-6) }] });

  A('activeminutes', 'health', 'Active Minutes', 'activity', '#3f7d3a', '120 of 150 this week.',
    'Minutes of exercise each day. Guidelines suggest 150 minutes a week of moderate activity.',
    'active minutes exercise weekly 150 minutes moderate activity goal',
    records({ key: 'activeminutes', title: 'Active Minutes', sub: 'Goal: 150 a week.', fields: [['n', 'Activity'], ['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min']], sort: { k: 'd', desc: true }, right: 'm', total: { k: 'm', label: '# sessions, $ minutes' }, empty: 'Log some activity.',
      seed: [{ n: 'Brisk walk', d: D(0), m: 30 }, { n: 'Bike ride', d: D(-2), m: 45 }, { n: 'Yoga', d: D(-4), m: 45 }] }));

  A('supportcontacts', 'health', 'Support Contacts', 'phone', '#0e7490', 'People to call on a hard day.',
    'People and lines you can call when things are hard. In the US you can call or text 988 any time.',
    'support contacts mental health crisis call text 988 friends helpline',
    records({ key: 'supportcontacts', title: 'Support Contacts', sub: 'US: call or text 988 any time. In danger: call 911.', fields: [['n', 'Who'], ['p', 'Phone', 'tel']], count: '# contacts', empty: 'Add someone.',
      seed: [{ n: '988 Suicide and Crisis Lifeline', p: '988' }, { n: 'Best friend', p: '' }] }));

  A('platecalc', 'health', 'Barbell Plates', 'dumbbell', '#23201b', '225 lb: a 45 and 45 each side.',
    'Which plates to put on each side of the bar for a target weight.',
    'barbell plate calculator plates each side weight lifting 45 lb bar',
    calc('platecalc', 'Barbell Plates', '',
      f('w', 'Target weight', 225) + f('u', 'Units', '', o([['lb', 'lb (45 bar)'], ['kg', 'kg (20 bar)']])),
      M('p', 'Each side'),
      `function go() { const kg = $('u').value === 'kg', bar = kg ? 20 : 45, P = kg ? [25, 20, 15, 10, 5, 2.5, 1.25] : [45, 35, 25, 10, 5, 2.5]; let side = (v('w') - bar) / 2; if (side < 0) { put('p', 'Less than the bar'); return; } const out = [];
  P.forEach((p) => { while (side >= p - 1e-9) { out.push(p); side -= p; } }); put('p', (out.length ? out.join(' + ') : 'Just the bar') + (side > 0.01 ? ' (' + num(side * 2, 2) + ' short)' : '')); }`));

  A('warmupsets', 'health', 'Warm-Up Sets', 'flame', '#ea7a24', 'Bar ×10, 95 ×5, 135 ×3…',
    'Warm-up sets building up to your working weight.',
    'warm up sets lifting progression working weight squat bench',
    calc('warmupsets', 'Warm-Up Sets', '',
      f('w', 'Working weight', 225) + f('b', 'Bar weight', 45),
      R('s1', 'Set 1') + R('s2', 'Set 2 (40%)') + R('s3', 'Set 3 (60%)') + R('s4', 'Set 4 (80%)') + M('s5', 'Work sets'),
      `function go() { const w = v('w'), r = (p) => Math.max(v('b'), Math.round((w * p) / 5) * 5); put('s1', 'Bar × 10'); put('s2', r(0.4) + ' × 5'); put('s3', r(0.6) + ' × 3'); put('s4', r(0.8) + ' × 2'); put('s5', w); }`));

  A('racepredict', 'health', 'Race Time Predictor', 'timer', '#d93f4c', '5K in 25:00 → 10K in about 52:08.',
    'Predict a race time from a recent one, using a well-known running formula.',
    'race time predictor running 5k 10k half marathon riegel formula',
    calc('racepredict', 'Race Time Predictor', 'A guide. Training and course matter.',
      f('d1', 'Recent race', '', o([['5', '5K'], ['10', '10K'], ['21.0975', 'Half marathon'], ['42.195', 'Marathon']])) + f('m', 'Minutes', 25) + f('s', 'Seconds', 0) + f('d2', 'Predict for', '', o([['10', '10K'], ['5', '5K'], ['21.0975', 'Half marathon'], ['42.195', 'Marathon']])),
      R('pace', 'Pace per mile') + M('t', 'Predicted time'),
      `function go() { const t1 = v('m') * 60 + v('s'), t2 = t1 * Math.pow(+$('d2').value / +$('d1').value, 1.06); const f = (x) => { x = Math.round(x); const h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60), s = x % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); };
  put('t', f(t2)); put('pace', f(t2 / (+$('d2').value / 1.60934))); }`));

  A('swimpace', 'health', 'Swim Pace', 'waves', '#0e7490', '2:05 per 100.',
    'Your swim pace per 100 yards or metres from a distance and time.',
    'swim pace per 100 calculator yards metres time distance',
    calc('swimpace', 'Swim Pace', '',
      f('d', 'Distance', 1000) + f('m', 'Minutes', 21) + f('s', 'Seconds', 0) + f('u', 'Units', '', o([['m', 'metres'], ['yd', 'yards']])),
      M('p', 'Pace per 100'),
      `function go() { const t = (v('m') * 60 + v('s')) / Math.max(1, v('d')) * 100; put('p', Math.floor(t / 60) + ':' + String(Math.round(t % 60)).padStart(2, '0') + ' per 100 ' + $('u').value); }`));

  A('weightgoal', 'health', 'Weight Goal Timeline', 'calendar', '#3f7d3a', 'About 20 weeks at 1 lb a week.',
    'Roughly how long to reach a weight goal at a steady, healthy rate of about 0.5 to 1 lb a week.',
    'weight goal timeline weeks lose gain healthy rate per week',
    calc('weightgoal', 'Weight Goal Timeline', 'Slow and steady lasts.',
      f('n', 'Weight now', 190) + f('g', 'Goal weight', 170) + f('r', 'Change a week', '', o([['1', '1 lb'], ['0.5', '½ lb'], ['1.5', '1½ lb']])),
      R('d', 'Around') + M('w', 'Time'),
      `function go() { const w = Math.abs(v('n') - v('g')) / +$('r').value, d = new Date(); d.setDate(d.getDate() + Math.round(w * 7)); put('w', num(w, 0) + ' weeks'); put('d', d.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })); }`));

  A('caffeinecutoff', 'health', 'Caffeine Cut-Off', 'coffee', '#7c5a3a', 'Last coffee by 2 pm.',
    'When to have your last coffee so it doesn’t keep you up. Caffeine takes hours to wear off.',
    'caffeine cutoff last coffee time sleep bedtime hours before',
    calc('caffeinecutoff', 'Caffeine Cut-Off', 'About 8 hours before bed is a common rule.',
      f('b', 'Bedtime (hour, 24 h)', 22) + f('h', 'Hours before bed', 8),
      M('t', 'Last caffeine by'),
      `function go() { let x = v('b') - v('h'); if (x < 0) x += 24; const d = new Date(); d.setHours(Math.floor(x), Math.round((x % 1) * 60), 0); put('t', d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })); }`));

  A('iceheat', 'health', 'Ice or Heat?', 'thermometer', '#2f6fe4', 'New injury: ice. Stiff muscles: heat.',
    'When to use ice and when to use heat for aches and injuries.',
    'ice or heat injury sprain sore muscles stiffness swelling when to use',
    ref({ title: 'Ice or Heat?', sub: '15–20 minutes at a time, with a cloth between.', note: 'See a doctor for severe pain, numbness or a possible break.', sections: [
      ['Ice', [['New injury (first 2 days)', 'Sprains, bumps, swelling'], ['After exercise', 'Sore joint flaring up']]],
      ['Heat', [['Stiff muscles', 'Tight back or neck'], ['Old aches', 'Ongoing soreness, no swelling'], ['Before stretching', 'Loosens up']]],
      ['Never', [['Heat on swelling', 'Makes it worse'], ['Ice straight on skin', 'Can burn']]]] }));

  return list;
}
