// Shelf, part thirteen: health and habits.
import { records, checklist, numlog, ref, picker, timing, big, seg } from './engines.js';
import { D, shelfOf, f, o, R, M, calc } from './kit.js';

export function shelf13(doc) {
  const { list, A } = shelfOf(doc);

  A('allergydiary', 'health', 'Allergy Diary', 'leaf', '#3f7d3a', 'Sneezy on high-pollen days.',
    'Log allergy symptoms, how bad they were and what might have set them off, to spot patterns and show your doctor.',
    'allergy diary hay fever pollen symptoms sneezing log seasonal allergies triggers',
    records({ key: 'allergydiary', title: 'Allergy Diary', fields: [['d', 'Date', 'date'], ['n', 'Symptoms'], ['r', 'How bad 1-5', 'stars'], ['t', 'Possible trigger']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Log how you feel.',
      seed: [{ d: D(-2), n: 'Itchy eyes, sneezing', r: 3, t: 'High pollen' }, { d: D(-5), n: 'Stuffy nose', r: 2, t: 'Cut the grass' }] }));

  A('headache', 'health', 'Headache Log', 'brain', '#6550e8', 'Three this month, mostly Mondays.',
    'Log headaches and migraines: when, how bad, what you took and what might have caused it.',
    'headache migraine log diary pain triggers tracker doctor',
    records({ key: 'headache', title: 'Headache Log', fields: [['d', 'Date', 'date'], ['n', 'What happened, e.g. Migraine, 4 hours'], ['r', 'How bad 1-5', 'stars'], ['t', 'Took, or trigger']], sort: { k: 'd', desc: true }, count: '# headaches logged', empty: 'Log a headache.',
      seed: [{ d: D(-3), n: 'Tension headache, afternoon', r: 2, t: 'Skipped lunch' }, { d: D(-10), n: 'Migraine, 5 hours', r: 4, t: 'Took ibuprofen' }] }));

  A('painlog', 'health', 'Pain Scale', 'activity', '#d93f4c', 'Back pain down to a 3 this week.',
    'Rate your pain from 0 to 10 once or twice a day and see the trend. Useful for physio and doctor visits.',
    'pain scale log chronic pain back knee rating 0 10 trend physio doctor',
    numlog({ key: 'painlog', title: 'Pain Scale', placeholder: '0 to 10', unit: '/10', latest: 'Latest', note: 'Where, or what helped', seed: [[6, 6, 'Lower back'], [4, 5, ''], [2, 4, 'After stretching'], [0, 3, '']] }));

  A('coffeecups', 'health', 'Caffeine Log', 'coffee', '#7c5a3a', 'Coffee at 8, tea at 2.',
    'Log each coffee, tea or energy drink in milligrams, to see how much and how late you have caffeine. Most adults are advised to stay under about 400 mg a day.',
    'caffeine coffee tea energy drink intake mg daily limit tracker',
    numlog({ key: 'coffeecups', title: 'Caffeine Log', placeholder: 'mg (coffee ≈ 95)', unit: 'mg', days: 1, latest: 'Last drink', note: 'What', seed: [[0.3, 95, 'Coffee'], [0.15, 95, 'Coffee'], [0.05, 47, 'Black tea']] }));

  A('protein', 'health', 'Protein Tracker', 'salad', '#3f7d3a', '25 to 30 grams a meal.',
    'Log grams of protein at each meal and see how close you get to a 30-gram-a-meal goal.',
    'protein tracker grams daily goal diet fitness muscle nutrition log',
    numlog({ key: 'protein', title: 'Protein Tracker', placeholder: 'Grams', unit: 'g', goal: 30, days: 1, latest: 'Last meal', note: 'Food', seed: [[0.3, 25, 'Greek yogurt'], [0.12, 35, 'Chicken salad'], [0.02, 22, 'Eggs']] }));

  A('supplements', 'health', 'Vitamins and Supplements', 'pill', '#ca8a04', 'Vitamin D with breakfast.',
    'Your vitamins and supplements, the dose, and when you take them. Tick each off today.',
    'vitamins supplements daily dose vitamin d fish oil magnesium routine',
    records({ key: 'supplements', title: 'Vitamins and Supplements', fields: [['n', 'Name'], ['s', 'Dose'], ['w', 'When, e.g. Breakfast']], group: 'w', toggle: { k: 'took', on: 'Taken', note: 'Taken' }, count: '# supplements, % taken', empty: 'Add a supplement.',
      seed: [{ n: 'Vitamin D', s: '1000 IU', w: 'Breakfast' }, { n: 'Fish oil', s: '1 capsule', w: 'Breakfast' }, { n: 'Magnesium', s: '200 mg', w: 'Bedtime' }] }));

  A('oxygen', 'health', 'Oxygen Level', 'heart-pulse', '#2f6fe4', 'SpO2 97% this morning.',
    'Log readings from a pulse oximeter. Normal is usually 95% or higher; follow your doctor’s advice for your own range.',
    'oxygen level spo2 pulse oximeter saturation readings log breathing',
    numlog({ key: 'oxygen', title: 'Oxygen Level', placeholder: 'SpO2 %', unit: '%', latest: 'Latest reading', note: 'Pulse or note', seed: [[3, 97, ''], [2, 96, ''], [1, 98, ''], [0, 97, 'Pulse 68']] }));

  A('meditation', 'health', 'Meditation Timer', 'moon', '#4338ca', 'Ten quiet minutes.',
    'A simple meditation timer with a soft bell at the start and end, and a count of minutes this week.',
    'meditation timer mindfulness bell calm quiet minutes sit breathe practice',
    {
      css: `${big}${seg}.big b{font-size:72px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Meditation Timer</h1><div class="seg" id="seg"></div><div class="card big"><span class="mute" id="k"></span><b id="t"></b><span class="mute" id="wk"></span></div><button class="primary" id="go" style="width:100%;margin-top:14px">Begin</button>`,
      js: `const bell = () => { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = 528; g.gain.setValueAtTime(0.25, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 3); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 3); } catch {} };
const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const O = [3, 5, 10, 15, 20];
let s = load('meditation', { m: 10, log: [] }), left = s.m * 60, timer = null;
function show() { $('t').textContent = mmss(left); $('k').textContent = timer ? 'Breathe' : 'Sit comfortably';
  const wk = s.log.filter((x) => Date.now() - x.at < 7 * 864e5).reduce((a, x) => a + x.m, 0); $('wk').textContent = wk + ' minutes this week';
  $('seg').innerHTML = O.map((x) => '<button data-m="' + x + '" class="' + (x === s.m ? 'on' : '') + '">' + x + 'm</button>').join(''); }
$('seg').onclick = (e) => { const m = +e.target.dataset.m; if (!m || timer) return; s.m = m; left = m * 60; keep('meditation', s); show(); };
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; left = s.m * 60; $('go').textContent = 'Begin'; return show(); }
  bell(); left = s.m * 60; $('go').textContent = 'End early';
  timer = setInterval(() => { left--; if (left <= 0) { clearInterval(timer); timer = null; left = s.m * 60; bell(); s.log.push({ at: Date.now(), m: s.m }); s.log = s.log.slice(-200); keep('meditation', s); $('go').textContent = 'Begin'; } show(); }, 1000); show(); };
show();`,
    });

  A('yogaposes', 'health', 'Beginner Yoga Poses', 'heart', '#c2417a', 'Child’s pose, downward dog…',
    'A short list of beginner yoga poses with what each is good for. Go gently and skip anything that hurts.',
    'yoga poses beginner stretches flexibility downward dog child pose routine',
    ref({ title: 'Beginner Yoga Poses', sub: 'Hold each for 5 slow breaths.', note: 'Move gently, and stop if anything hurts.', sections: [
      ['Warm up', [['Cat-cow', 'Loosens the spine'], ['Child’s pose', 'Rest and stretch the back'], ['Downward dog', 'Hamstrings, calves and shoulders']]],
      ['Standing', [['Mountain', 'Posture and balance'], ['Warrior II', 'Legs and hips'], ['Tree', 'Balance'], ['Forward fold', 'Hamstrings and back']]],
      ['Floor', [['Bridge', 'Glutes and lower back'], ['Seated twist', 'Spine'], ['Legs up the wall', 'Calming, tired legs'], ['Corpse pose', 'Rest at the end']]]] }));

  A('planktimes', 'health', 'Plank Times', 'timer', '#ea7a24', 'Up to 1 minute 30.',
    'Log how long you held a plank, in seconds, and watch it climb.',
    'plank times core workout seconds hold challenge log progress',
    numlog({ key: 'planktimes', title: 'Plank Times', placeholder: 'Seconds', unit: 's', latest: 'Last plank', days: 14, seed: [[12, 45], [9, 55], [6, 60], [3, 75], [0, 90]] }));

  A('pushups', 'health', 'Push-Up Count', 'dumbbell', '#d93f4c', '25 in a row today.',
    'Log push-ups each day and see your weekly average and trend.',
    'push ups pushups count strength workout log daily challenge',
    numlog({ key: 'pushups', title: 'Push-Up Count', placeholder: 'How many', unit: '', latest: 'Last set', goal: 30, seed: [[6, 15], [5, 18], [3, 20], [1, 22], [0, 25]] }));

  A('sevenmin', 'health', '7-Minute Workout', 'zap', '#0e7490', '12 moves, 30 seconds each.',
    'The classic quick bodyweight circuit: twelve exercises, 30 seconds each with 10 seconds rest. It talks you through it with beeps.',
    'seven minute workout 7 min circuit hiit bodyweight quick exercise timer',
    {
      css: `${big}.big b{font-size:64px;font-variant-numeric:tabular-nums}.big h2{font:600 26px var(--serif);margin:4px 0 0}.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);overflow:hidden;margin-top:12px}.bar i{display:block;height:100%;background:var(--accent)}`,
      body: `<h1>7-Minute Workout</h1><div class="card big"><span class="mute" id="k">Ready?</span><h2 id="ex"></h2><b id="t"></b><div class="bar"><i id="bar"></i></div></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button><div class="mute" id="next" style="margin-top:12px;text-align:center"></div>`,
      js: timing + `const X = ['Jumping jacks', 'Wall sit', 'Push-ups', 'Crunches', 'Step-ups onto a chair', 'Squats', 'Triceps dips on a chair', 'Plank', 'High knees', 'Lunges', 'Push-up and rotate', 'Side plank'];
let i = 0, rest = false, left = 30, timer = null;
function show() { $('ex').textContent = rest ? 'Rest' : X[i]; $('t').textContent = mmss(left); $('k').textContent = timer ? (rest ? 'Next: ' + X[i] : (i + 1) + ' of 12') : 'Ready?';
  $('bar').style.width = ((i + (rest ? 0 : 1 - left / 30)) / 12) * 100 + '%'; $('next').textContent = !rest && X[i + 1] ? 'Then: ' + X[i + 1] : ''; }
function tick() { left--; if (left <= 3 && left > 0) beep(); if (left > 0) return show();
  if (!rest) { if (i === 11) { clearInterval(timer); timer = null; i = 0; left = 30; $('go').textContent = 'Start'; $('ex').textContent = 'Done. Well done!'; $('t').textContent = ''; return; } rest = true; i++; left = 10; }
  else { rest = false; left = 30; } beep(); show(); }
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; i = 0; rest = false; left = 30; $('go').textContent = 'Start'; return show(); } i = 0; rest = false; left = 30; timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; beep(); show(); };
show();`,
    });

  A('morningstretch', 'health', 'Morning Stretches', 'sun', '#ca8a04', 'Five minutes before coffee.',
    'A short stretch routine to wake up stiff muscles. Tick off each one, and it resets for tomorrow.',
    'morning stretches routine stretching flexibility wake up stiff back neck',
    checklist({ key: 'morningstretch', title: 'Morning Stretches', sub: 'About 30 seconds each.', sections: [
      ['Upper body', ['Neck rolls', 'Shoulder rolls', 'Reach for the ceiling', 'Chest opener, hands behind back']],
      ['Lower body', ['Forward fold', 'Hip circles', 'Quad stretch, each leg', 'Calf stretch against a wall']],
      ['Back', ['Cat-cow', 'Knee to chest, each side', 'Gentle twist']]] }));

  A('swimlog', 'health', 'Swim Log', 'waves', '#0e7490', '40 lengths this morning.',
    'Log swims: lengths or distance, time and how it felt.',
    'swim log swimming laps lengths pool distance time fitness',
    records({ key: 'swimlog', title: 'Swim Log', fields: [['d', 'Date', 'date'], ['n', 'Lengths or distance'], ['m', 'Minutes', 'number', ' min'], ['note', 'Note']], sort: { k: 'd', desc: true }, count: '# swims', empty: 'Log a swim.',
      seed: [{ d: D(-1), n: '40 lengths', m: 35, note: 'Freestyle' }, { d: D(-4), n: '1 km', m: 30, note: '' }] }));

  A('bikerides', 'health', 'Bike Rides', 'bike', '#3f7d3a', '62 miles this month.',
    'Log bike rides with distance and time, and see your total distance.',
    'bike rides cycling log miles distance ride bicycle fitness total',
    records({ key: 'bikerides', title: 'Bike Rides', fields: [['n', 'Route'], ['d', 'Date', 'date'], ['mi', 'Miles', 'number', ' mi'], ['m', 'Minutes', 'number', ' min']], sort: { k: 'd', desc: true }, right: 'mi', total: { k: 'mi', label: '# rides' }, empty: 'Log a ride.',
      seed: [{ n: 'River trail loop', d: D(-2), mi: 18, m: 75 }, { n: 'To work and back', d: D(-5), mi: 12, m: 50 }] }));

  A('hikes', 'health', 'Hikes', 'mountain', '#7c5a3a', 'Eagle Peak, 6.2 miles.',
    'Log hikes: the trail, distance, climb and how it went.',
    'hikes hiking log trails miles elevation outdoors walk nature',
    records({ key: 'hikes', title: 'Hikes', fields: [['n', 'Trail'], ['d', 'Date', 'date'], ['mi', 'Miles', 'number', ' mi'], ['r', 'Rating', 'stars']], sort: { k: 'd', desc: true }, count: '# hikes', empty: 'Log a hike.',
      seed: [{ n: 'Eagle Peak', d: D(-8), mi: 6.2, r: 5 }, { n: 'Lakeside loop', d: D(-20), mi: 3, r: 3 }] }));

  A('sleeptips', 'health', 'Better Sleep Checklist', 'bed', '#4338ca', 'Phone out of the bedroom.',
    'Simple sleep habits worth checking off each evening.',
    'better sleep checklist sleep hygiene habits insomnia bedtime routine tips',
    checklist({ key: 'sleeptips', title: 'Better Sleep Checklist', sub: 'Tonight’s wind-down.', sections: [
      ['Daytime', ['Daylight in the morning', 'No caffeine after 2 pm', 'Some exercise']],
      ['Evening', ['Lighter dinner', 'Dim the lights an hour before bed', 'Screens off 30 minutes before']],
      ['Bedroom', ['Cool, dark and quiet', 'Phone out of reach', 'Same bedtime as last night']]] }));

  A('screenings', 'health', 'Checkup Guide', 'stethoscope', '#0e7490', 'When to get what checked.',
    'Common checkups and screenings for adults and how often they’re usually suggested. Your doctor may advise differently.',
    'checkup screenings health guide adults physical dental eye blood pressure cholesterol',
    ref({ title: 'Checkup Guide', sub: 'Typical adult guidance in the US.', note: 'A general guide only. Ask your doctor what’s right for you.', sections: [
      ['Every year or two', [['Physical / wellness visit', 'Yearly'], ['Blood pressure', 'At least every 2 years, yearly from 40'], ['Flu shot', 'Every fall'], ['Skin check', 'Ask your doctor']]],
      ['Regularly', [['Dental cleaning', 'Every 6 months'], ['Eye exam', 'Every 1–2 years'], ['Cholesterol', 'Every 4–6 years, more often with risk']]],
      ['By age', [['Colorectal screening', 'From 45'], ['Mammogram', 'Every 2 years from 40'], ['Cervical screening', '21 to 65'], ['Bone density', 'Women from 65']]]] }));

  A('energy', 'health', 'Energy Level', 'zap', '#ca8a04', 'A 7 out of 10 today.',
    'Rate your energy from 1 to 10 each day to see what helps and what drains you.',
    'energy level tracker tired fatigue rating daily mood log',
    numlog({ key: 'energy', title: 'Energy Level', placeholder: '1 to 10', unit: '/10', latest: 'Today', note: 'What helped or hurt', seed: [[4, 5, 'Bad sleep'], [3, 6, ''], [2, 8, 'Went for a run'], [1, 7, ''], [0, 7, '']] }));

  A('stress', 'health', 'Stress Check', 'brain', '#6550e8', 'Down to a 4 after the weekend.',
    'Rate your stress from 1 to 10 and note what’s on your mind. Seeing the trend helps.',
    'stress check level tracker anxiety rating mental health log',
    numlog({ key: 'stress', title: 'Stress Check', placeholder: '1 to 10', unit: '/10', latest: 'Latest', note: 'What’s on your mind', seed: [[5, 7, 'Deadline'], [3, 6, ''], [1, 4, 'Weekend off'], [0, 4, '']] }));

  A('sobriety', 'health', 'Sober Days', 'sun', '#0f8a7e', '127 days and counting.',
    'Count the days since you stopped drinking (or anything else), with milestones and money saved.',
    'sober days sobriety counter alcohol free quit drinking recovery milestones',
    {
      css: `${big}.big b{font-size:72px}.fl2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.fl2 label{font-size:13px;color:var(--mute)}.fl2 input{margin-top:4px;width:100%}.ms{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}.ms span{padding:5px 10px;border-radius:6px;font-size:14px;background:var(--card);box-shadow:inset 0 0 0 1px var(--rule);color:var(--mute)}.ms span.on{background:var(--accent);color:#fff;box-shadow:none}`,
      body: `<h1>Sober Days</h1><div class="card big"><span class="mute" id="k">days</span><b id="n"></b><span class="mute" id="sv"></span></div><div class="ms" id="ms"></div>
<div class="fl2"><label>Since<input id="d" type="date"></label><label>Saved per week ($)<input id="w" type="number" min="0" step="any"></label></div><button id="reset" style="width:100%;margin-top:12px">Start again from today</button>`,
      js: `let s = load('sobriety', { d: dayKey(daysAgo(127)), w: 60 });
const MS = [1, 7, 30, 60, 90, 180, 365, 730];
function render() { const n = Math.max(0, daysBetween(s.d, new Date())); $('n').textContent = n.toLocaleString(); $('k').textContent = 'days since ' + short(toDate(s.d));
  $('sv').textContent = s.w ? '$' + Math.round((n / 7) * s.w).toLocaleString() + ' saved' : '';
  $('ms').innerHTML = MS.map((m) => '<span class="' + (n >= m ? 'on' : '') + '">' + (m < 30 ? dd(m) : m < 365 ? m / 30 + (m === 30 ? ' month' : ' months') : m / 365 + (m === 365 ? ' year' : ' years')) + '</span>').join('');
  $('d').value = s.d; $('w').value = s.w; }
$('d').onchange = () => { if ($('d').value) { s.d = $('d').value; keep('sobriety', s); render(); } };
$('w').oninput = () => { s.w = +$('w').value || 0; keep('sobriety', s); render(); };
$('reset').onclick = () => { if (confirm('Start counting again from today? That’s okay. Every day counts.')) { s.d = dayKey(); keep('sobriety', s); render(); } };
render();`,
    });

  A('fooddiary', 'health', 'Food Diary', 'apple', '#3f7d3a', 'What you ate and how you felt.',
    'Write down meals and how you felt afterwards, to find foods that don’t agree with you.',
    'food diary journal meals log symptoms bloating intolerance ibs what i ate',
    records({ key: 'fooddiary', title: 'Food Diary', fields: [['n', 'What you ate'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['f', 'How you felt after']], sort: { k: 'd', desc: true }, count: '# meals logged', empty: 'Log a meal.',
      seed: [{ n: 'Oatmeal with berries', d: D(0), t: '08:00', f: 'Fine' }, { n: 'Pizza', d: D(-1), t: '19:30', f: 'Bloated' }] }));

  A('handwash', 'health', 'Handwashing Timer', 'droplets', '#2f6fe4', '20 seconds, with bubbles.',
    'A 20-second handwashing timer for kids, with the steps on screen so they get every bit.',
    'handwashing timer kids 20 seconds wash hands soap hygiene germs',
    {
      css: `${big}.big b{font-size:90px;font-variant-numeric:tabular-nums}.st{font:600 22px var(--serif);margin-top:6px}`,
      body: `<h1>Handwashing Timer</h1><div class="card big"><span class="mute">Scrub for</span><b id="t">20</b><div class="st" id="st">Wet hands, add soap</div></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start scrubbing</button>`,
      js: timing + `const S = ['Palms', 'Backs of hands', 'Between fingers', 'Thumbs', 'Fingertips', 'Wrists'];
let left = 20, timer = null;
function show() { $('t').textContent = left; $('st').textContent = !timer ? (left === 0 ? 'Rinse and dry. Great job!' : 'Wet hands, add soap') : S[Math.min(5, Math.floor((20 - left) / 3.4))]; }
$('go').onclick = () => { if (timer) return; left = 20; timer = setInterval(() => { left--; if (left <= 0) { left = 0; clearInterval(timer); timer = null; beep(); $('go').textContent = 'Again'; } show(); }, 1000); show(); };
show();`,
    });

  A('calorieneeds', 'health', 'Daily Calorie Needs', 'flame', '#ea7a24', 'About 2,100 a day to stay level.',
    'Estimate the calories your body uses in a day from your age, size and activity, using the Mifflin-St Jeor formula.',
    'calorie needs tdee bmr calculator maintenance weight loss daily calories',
    calc('calorieneeds', 'Daily Calorie Needs', 'An estimate. Everyone is a bit different.',
      f('sex', 'Body', '', o([['m', 'Male'], ['f', 'Female']])) + f('age', 'Age', 40) + f('w', 'Weight (lb)', 170) + f('h', 'Height (in)', 68) + f('act', 'Activity', '', o([['1.2', 'Mostly sitting'], ['1.375', 'Light exercise'], ['1.55', 'Exercise 3–5 days'], ['1.725', 'Very active']]), true),
      R('bmr', 'At rest') + R('lose', 'To lose about 1 lb a week') + M('tdee', 'To stay the same'),
      `function go() { const kg = v('w') * 0.4536, cm = v('h') * 2.54, b = 10 * kg + 6.25 * cm - 5 * v('age') + ($('sex').value === 'm' ? 5 : -161), t = b * (+$('act').value);
  put('bmr', Math.round(b).toLocaleString() + ' cal'); put('tdee', Math.round(t).toLocaleString() + ' cal'); put('lose', Math.round(Math.max(1200, t - 500)).toLocaleString() + ' cal'); }`));

  A('watergoal', 'health', 'Water Goal', 'droplet', '#0e7490', 'About 85 oz for you.',
    'A rough daily water goal from your weight and how much you exercise. Food and other drinks count too.',
    'water goal how much water drink per day hydration ounces calculator',
    calc('watergoal', 'Water Goal', 'A common rule of thumb.',
      f('w', 'Weight (lb)', 170) + f('ex', 'Exercise (minutes a day)', 30),
      R('l', 'In litres') + R('g', 'Glasses (8 oz)') + M('oz', 'Each day'),
      `function go() { const oz = v('w') * 0.5 + (v('ex') / 30) * 12; put('oz', Math.round(oz) + ' oz'); put('l', num(oz * 0.0296) + ' L'); put('g', Math.round(oz / 8) + ''); }`));

  A('onerepmax', 'health', 'One-Rep Max', 'dumbbell', '#23201b', '185 × 5 means about 215.',
    'Estimate your one-rep max from a weight you lifted for several reps, with training weights by percentage.',
    'one rep max 1rm calculator lifting strength training bench squat deadlift',
    calc('onerepmax', 'One-Rep Max', 'Epley formula. Best with 2–10 reps.',
      f('w', 'Weight lifted', 185) + f('r', 'Reps', 5),
      R('p90', '90%') + R('p80', '80%') + R('p70', '70%') + M('m', 'Estimated max'),
      `function go() { const m = v('r') <= 1 ? v('w') : v('w') * (1 + v('r') / 30); put('m', Math.round(m) + ''); [90, 80, 70].forEach((p) => put('p' + p, Math.round((m * p) / 100) + '')); }`));

  A('macros', 'health', 'Macro Split', 'chart-bar', '#6550e8', 'Protein, carbs and fat in grams.',
    'Turn a daily calorie target into grams of protein, carbs and fat for a split you choose.',
    'macros macro calculator protein carbs fat grams split diet calories',
    calc('macros', 'Macro Split', 'Protein and carbs are 4 cal a gram, fat is 9.',
      f('cal', 'Calories a day', 2000) + f('sp', 'Split', '', o([['30-40-30', 'Balanced 30/40/30'], ['40-30-30', 'Higher protein 40/30/30'], ['25-50-25', 'Higher carb 25/50/25'], ['30-20-50', 'Lower carb 30/20/50']])),
      R('p', 'Protein') + R('c', 'Carbs') + M('fa', 'Fat'),
      `function go() { const [p, c, fa] = $('sp').value.split('-').map(Number), cal = v('cal'); put('p', Math.round((cal * p) / 100 / 4) + ' g'); put('c', Math.round((cal * c) / 100 / 4) + ' g'); put('fa', Math.round((cal * fa) / 100 / 9) + ' g'); }`));

  A('stepsmiles', 'health', 'Steps to Miles', 'footprints', '#3f7d3a', '10,000 steps is about 4.7 miles.',
    'Turn a step count into miles and kilometres, using your height to estimate your stride.',
    'steps to miles converter distance walking stride length km pedometer',
    calc('stepsmiles', 'Steps to Miles', 'Stride is estimated from height.',
      f('s', 'Steps', 10000) + f('h', 'Height (in)', 68),
      R('km', 'Kilometres') + M('mi', 'Miles'),
      `function go() { const ft = (v('h') * 0.415) / 12, mi = (v('s') * ft) / 5280; put('mi', num(mi, 2)); put('km', num(mi * 1.609, 2)); }`));

  A('squat30', 'health', '30-Day Squat Challenge', 'target', '#d93f4c', 'Day 12: 70 squats.',
    'A 30-day squat challenge with a number for each day. Check off each day as you go.',
    'squat challenge 30 day fitness legs glutes daily workout plan',
    checklist({ key: 'squat30', title: '30-Day Squat Challenge', sub: 'Rest days are part of it.', sections: [
      ['Week 1', ['Day 1: 50', 'Day 2: 55', 'Day 3: 60', 'Day 4: rest', 'Day 5: 70', 'Day 6: 75', 'Day 7: 80']],
      ['Week 2', ['Day 8: rest', 'Day 9: 100', 'Day 10: 105', 'Day 11: 110', 'Day 12: rest', 'Day 13: 130', 'Day 14: 135']],
      ['Week 3', ['Day 15: 140', 'Day 16: rest', 'Day 17: 150', 'Day 18: 155', 'Day 19: 160', 'Day 20: rest', 'Day 21: 180']],
      ['Weeks 4–5', ['Day 22: 185', 'Day 23: 190', 'Day 24: rest', 'Day 25: 220', 'Day 26: 225', 'Day 27: 230', 'Day 28: rest', 'Day 29: 240', 'Day 30: 250']]] }));

  A('selfcare', 'health', 'Self-Care Ideas', 'smile', '#c2417a', 'Something kind for yourself.',
    'When you need a break, tap for a small, kind thing to do for yourself. Add your own.',
    'self care ideas relax wellbeing mental health break random kind yourself',
    picker({ key: 'selfcare', title: 'Self-Care Ideas', sub: 'Tap for something small and kind.', button: 'What should I do?', items: ['Go for a 10-minute walk', 'Call a friend', 'Take a long shower', 'Read a chapter of a book', 'Make a cup of tea and sit outside', 'Tidy one small space', 'Listen to a favourite album', 'Stretch for five minutes', 'Write down three good things', 'Go to bed early'] }));

  A('waistheight', 'health', 'Waist-to-Height Ratio', 'ruler', '#0e7490', 'Keep your waist under half your height.',
    'A simple health measure: your waist should be less than half your height. Measure your waist at the belly button.',
    'waist to height ratio health measure belly fat calculator',
    calc('waistheight', 'Waist-to-Height Ratio', 'Under 0.5 is the usual healthy target.',
      f('w', 'Waist (in)', 34) + f('h', 'Height (in)', 68),
      R('t', 'Healthy waist up to') + M('r', 'Your ratio'),
      `function go() { const r = v('h') ? v('w') / v('h') : 0; put('r', r.toFixed(2) + (r && r < 0.5 ? ', healthy range' : r ? ', above 0.5' : '')); put('t', num(v('h') / 2) + ' in'); }`));

  A('shoemiles', 'health', 'Shoe Mileage', 'footprints', '#ea7a24', 'Time for new running shoes?',
    'Track miles on each pair of running or walking shoes. Most need replacing around 300 to 500 miles.',
    'shoe mileage running shoes miles replace sneakers tracker',
    records({ key: 'shoemiles', title: 'Shoe Mileage', sub: 'Most shoes last 300–500 miles.', fields: [['n', 'Shoes'], ['mi', 'Miles so far', 'number', ' mi'], ['d', 'Bought', 'date']], sort: { k: 'mi', desc: true }, right: 'mi', count: '# pairs', empty: 'Add a pair of shoes.',
      seed: [{ n: 'Daily trainers', mi: 412, d: D(-240) }, { n: 'Race shoes', mi: 96, d: D(-90) }] }));

  A('blooddonation', 'health', 'Blood Donations', 'heart', '#d93f4c', 'You can give again in 3 weeks.',
    'Log your blood donations and see when you’re next eligible. Whole blood is usually every 56 days in the US.',
    'blood donation donor give blood eligible next date red cross log',
    records({ key: 'blooddonation', title: 'Blood Donations', sub: 'Next date is usually 56 days after whole blood.', fields: [['d', 'Donated on', 'date'], ['k', 'Type, e.g. Whole blood'], ['nx', 'Next eligible', 'date']], sort: { k: 'd', desc: true }, count: '# donations, thank you', empty: 'Log a donation.',
      seed: [{ d: D(-35), k: 'Whole blood', nx: D(21) }, { d: D(-120), k: 'Whole blood', nx: D(-64) }] }));

  A('lenses', 'health', 'Contact Lenses', 'scan-barcode', '#2f6fe4', 'New pair due on the 14th.',
    'When to swap your contact lenses and case, and your prescription for reordering.',
    'contact lenses replace schedule monthly two weekly case prescription reorder',
    records({ key: 'lenses', title: 'Contact Lenses', fields: [['n', 'What, e.g. Monthly lenses'], ['d', 'Replace by', 'date'], ['note', 'Prescription or brand']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Replaced', note: 'Replaced' }, count: '# things to swap', empty: 'Add your lenses.',
      seed: [{ n: 'Monthly lenses', d: D(9), note: 'Air Optix, −2.25 both' }, { n: 'Lens case', d: D(30), note: '' }] }));

  A('healthysnacks', 'health', 'Healthy Snack Ideas', 'apple', '#3f7d3a', 'Apple and peanut butter?',
    'Hungry between meals? Tap for a healthy snack idea, and add the ones you like.',
    'healthy snacks ideas snack between meals nutrition random picker',
    picker({ key: 'healthysnacks', title: 'Healthy Snack Ideas', sub: 'Tap for a snack.', button: 'Snack idea', items: ['Apple with peanut butter', 'Greek yogurt and berries', 'Hummus and carrots', 'A handful of almonds', 'Hard-boiled egg', 'Cheese and whole-grain crackers', 'Banana', 'Popcorn', 'Cottage cheese and pineapple', 'Edamame'] }));

  A('gymbag', 'health', 'Gym Bag', 'briefcase', '#4338ca', 'Did you pack a towel?',
    'What to pack in your gym bag so nothing’s left at home.',
    'gym bag packing checklist workout towel shoes water bottle lock',
    checklist({ key: 'gymbag', title: 'Gym Bag', sub: 'Pack the night before.', sections: [
      ['Wear', ['Workout clothes', 'Shoes', 'Socks']],
      ['Bring', ['Water bottle', 'Towel', 'Headphones', 'Lock', 'Gym card', 'Snack']],
      ['After', ['Change of clothes', 'Shower things', 'Deodorant', 'Bag for wet clothes']]] }));

  return list;
}
