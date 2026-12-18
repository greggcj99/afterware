// Shelf, part seven: more everyday apps for the house, health and money.
import { H } from './more-apps.js';
import { records, checklist, numlog, money, timing, big, sel, seg, fieldCss, result } from './engines.js';

const D = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

export function shelf7(doc) {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Around the house ---------------- */

  A('moving', 'home', 'Moving Checklist', 'package', '#7c5a3a', 'Everything to do before moving day.',
    'A moving checklist split into the weeks before you move, moving day and the first week after. Tick things off and add your own.',
    'moving move house home checklist new apartment boxes packing address utilities',
    checklist({ key: 'moving', title: 'Moving Checklist', sub: 'From a month out to the first week in.', sections: [
      ['A month before', ['Book movers or a van', 'Start packing what you don’t use', 'Give notice to your landlord', 'Order boxes and tape']],
      ['Two weeks before', ['Change your address with the post office', 'Set up internet at the new place', 'Move utilities to the new address', 'Tell your bank and employer']],
      ['Moving day', ['Take meter readings', 'Check every cupboard and drawer', 'Hand over the keys', 'Keep a box of essentials with you']],
      ['First week', ['Unpack the kitchen and beds first', 'Update your driver’s license address', 'Meet the neighbours', 'Find the fuse box and water shut-off']]] }));

  A('deepclean', 'home', 'Cleaning Checklist', 'sparkles', '#0f8a7e', 'Room by room, nothing missed.',
    'A deep-clean checklist for each room of the house. Work through it at your own pace, then uncheck everything to start again next time.',
    'cleaning clean deep clean house rooms checklist kitchen bathroom spring cleaning chores',
    checklist({ key: 'deepclean', title: 'Cleaning Checklist', sub: 'Uncheck everything when you start again.', sections: [
      ['Kitchen', ['Wipe the counters and backsplash', 'Clean the microwave', 'Clean out the fridge', 'Mop the floor']],
      ['Bathroom', ['Scrub the toilet', 'Clean the shower or tub', 'Wipe the mirror', 'Wash the bath mats']],
      ['Bedrooms', ['Change the sheets', 'Dust surfaces', 'Vacuum under the bed']],
      ['Living room', ['Dust shelves and TV', 'Vacuum the sofa', 'Vacuum or mop the floor']]] }));

  A('emergencykit', 'home', 'Emergency Kit', 'umbrella', '#d93f4c', 'Water, flashlight, batteries, first aid.',
    'What your home emergency kit should have, as a checklist. Check it over twice a year, and add what your family needs.',
    'emergency kit preparedness storm hurricane power outage supplies first aid checklist safety',
    checklist({ key: 'emergencykit', title: 'Emergency Kit', sub: 'Check it over twice a year.', sections: [
      ['Basics', ['Water, a gallon per person per day for 3 days', 'Non-perishable food for 3 days', 'Flashlight', 'Spare batteries', 'Phone charger and power bank']],
      ['Health', ['First aid kit', 'A week of prescription medicine', 'Copies of insurance cards']],
      ['Other', ['Cash in small bills', 'Blankets', 'Whistle', 'Local map']]] }));

  A('inventory', 'home', 'Home Inventory', 'layout-grid', '#4338ca', 'What you own, room by room, for insurance.',
    'List the valuable things in your home, room by room, with what they’re worth. If you ever need to make an insurance claim, the list is ready.',
    'home inventory insurance belongings valuables possessions list rooms claim',
    records({ key: 'inventory', title: 'Home Inventory', fields: [['n', 'Item, e.g. TV'], ['room', 'Room'], ['v', 'Value $', 'money'], ['note', 'Model or serial']], group: 'room', right: 'v',
      total: { k: 'v', label: '# items, worth $ in all' }, empty: 'Add the first thing you own.', seed: [{ n: 'TV', room: 'Living room', v: 650, note: 'Samsung 55"' }, { n: 'Sofa', room: 'Living room', v: 1200, note: '' }, { n: 'Laptop', room: 'Office', v: 1400, note: 'SN C02X…' }, { n: 'Bike', room: 'Garage', v: 800, note: '' }, { n: 'Engagement ring', room: 'Bedroom', v: 3500, note: 'Appraised 2024' }] }));

  A('garden', 'home', 'Garden Planner', 'sprout', '#3f7d3a', 'Tomatoes ready in about 3 weeks.',
    'Note what you planted and when, and how long it takes to be ready. It counts down to harvest so you know what’s coming up.',
    'garden gardening plants vegetables planting harvest seeds grow sow',
    {
      css: `.ready{color:#178a4e;font-weight:600}.add{flex-wrap:wrap}.add input{flex:1 1 28%;min-width:0}.bar{height:6px;border-radius:3px;background:rgba(35,32,27,.08);margin-top:6px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}`,
      body: `<h1>Garden Planner</h1><div class="mute">Closest to harvest first.</div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="What you planted"><input id="d" type="date" aria-label="Planted on"><input id="k" type="number" min="1" placeholder="Days to harvest"><button class="primary">Add</button></form>`,
      js: `let s = load('garden', [{ n: 'Tomatoes', d: '${D(-55)}', k: 75 }, { n: 'Lettuce', d: '${D(-20)}', k: 30 }, { n: 'Zucchini', d: '${D(-30)}', k: 50 }, { n: 'Carrots', d: '${D(-10)}', k: 70 }]);
const left = (x) => x.k - daysBetween(x.d, new Date());
function render() {
  s.sort((a, b) => left(a) - left(b));
  $('list').innerHTML = s.map((x, i) => { const l = left(x), p = Math.min(1, Math.max(0, 1 - l / x.k));
    return '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small class="' + (l <= 0 ? 'ready' : '') + '">' + (l <= 0 ? 'Ready to harvest' : 'Ready in about ' + dd(l)) + ' · planted ' + short(toDate(x.d)) + '</small><div class="bar"><i style="width:' + p * 100 + '%"></i></div></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add what you planted.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('garden', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), k = +$('k').value; if (!n || !k) return; s.push({ n, d: $('d').value || dayKey(), k }); $('n').value = $('d').value = $('k').value = ''; keep('garden', s); render(); };
render();`,
    });

  A('paintcalc', 'home', 'Paint Calculator', 'palette', '#c2417a', 'How many gallons for this room?',
    'Type the size of the room and how many doors and windows it has. It works out the wall area and how many gallons of paint to buy for one or two coats.',
    'paint calculator gallons room walls coats decorating diy area square feet',
    {
      css: fieldCss + result + seg,
      body: `<h1>Paint Calculator</h1><div class="mute">Measurements in feet.</div><div class="fl"><label>Length<input id="l" type="number" step="any"></label><label>Width<input id="w" type="number" step="any"></label><label>Ceiling height<input id="h" type="number" step="any"></label><label>Doors<input id="d" type="number" min="0"></label><label>Windows<input id="wi" type="number" min="0"></label></div>
<div class="seg" id="coats"></div><div class="card res"><div><span class="mute">Wall area</span><span id="a"></span></div><div><span class="mute">Paint needed</span><span id="q"></span></div><div class="main"><span>Buy</span><span id="buy"></span></div></div><p class="mute" style="font-size:14px">Assumes 350 sq ft a gallon, a door is 21 sq ft and a window is 15.</p>`,
      js: `let s = load('paintcalc', { l: 12, w: 10, h: 8, d: 1, wi: 2, c: 2 });
function render() {
  ['l', 'w', 'h', 'd', 'wi'].forEach((k) => { if (document.activeElement !== $(k)) $(k).value = s[k]; });
  $('coats').innerHTML = [1, 2].map((c) => '<button data-c="' + c + '" class="' + (c === s.c ? 'on' : '') + '">' + c + ' coat' + (c > 1 ? 's' : '') + '</button>').join('');
  const area = Math.max(0, 2 * (s.l + s.w) * s.h - s.d * 21 - s.wi * 15), gal = (area * s.c) / 350;
  $('a').textContent = Math.round(area) + ' sq ft'; $('q').textContent = gal.toFixed(1) + ' gallons';
  $('buy').textContent = gal <= 0 ? '–' : gal < 0.3 ? '1 quart' : Math.ceil(gal) + ' gallon' + (Math.ceil(gal) > 1 ? 's' : '');
}
['l', 'w', 'h', 'd', 'wi'].forEach((k) => ($(k).oninput = () => { s[k] = +$(k).value || 0; keep('paintcalc', s); render(); }));
$('coats').onclick = (e) => { const c = e.target.dataset.c; if (c) { s.c = +c; keep('paintcalc', s); render(); } };
render();`,
    });

  /* ---------------- Health and habits ---------------- */

  A('steps', 'health', 'Step Count', 'footprints', '#178a4e', '8,400 steps today, goal 10,000.',
    'Write down your steps from your phone or watch at the end of each day. It shows your weekly average against your goal and the trend over time.',
    'steps walking walk pedometer step count goal 10000 fitness daily',
    numlog({ key: 'steps', title: 'Step Count', placeholder: 'Steps', unit: '', goal: 10000, latest: 'Last logged', seed: [[6, 7200], [5, 9100], [4, 10400], [3, 6800], [2, 11200], [1, 8400]] }));

  A('bloodsugar', 'health', 'Blood Sugar', 'droplet', '#d93f4c', 'Your readings, before and after meals.',
    'Log each blood glucose reading with a note like “before breakfast”. It shows the 7-day average and a trend line to share with your doctor. A record, not medical advice.',
    'blood sugar glucose diabetes reading log mg/dl a1c insulin health',
    numlog({ key: 'bloodsugar', title: 'Blood Sugar', placeholder: 'mg/dL', unit: 'mg/dL', note: 'e.g. Before breakfast', seed: [[3, 104, 'Before breakfast'], [2.7, 142, 'After lunch'], [2, 98, 'Before breakfast'], [1.6, 131, 'After dinner'], [1, 101, 'Before breakfast']] }));

  A('fever', 'health', 'Fever Log', 'thermometer', '#ea580c', '101.2° at 2 pm, gave Tylenol.',
    'When someone’s sick, log each temperature with a note of any medicine given and when. Handy when the doctor asks how the night went.',
    'fever temperature sick illness kids child medicine tylenol ibuprofen log thermometer',
    numlog({ key: 'fever', title: 'Fever Log', placeholder: '°F', unit: '°F', days: 2, latest: 'Latest temperature', note: 'Medicine given, or a note', seed: [[0.6, 101.8, 'Gave ibuprofen'], [0.45, 100.9, ''], [0.3, 101.2, 'Gave Tylenol'], [0.1, 99.6, 'Ate some toast']] }));

  A('running', 'health', 'Running Log', 'zap', '#e4532c', '12.4 miles this week, best pace 8:52.',
    'Log each run with distance and time. It works out your pace and adds up the week and the month.',
    'running run runs jog jogging log distance pace miles km training marathon 5k',
    {
      css: `.st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.st div{padding:14px}.st b{display:block;font:600 26px var(--serif)}.st small{color:var(--mute);font-size:13px}.add input{min-width:0}`,
      body: `<h1>Running Log</h1><div class="st" id="st"></div><form class="add" id="f"><input id="d" type="number" step="0.01" min="0" placeholder="Miles"><input id="t" placeholder="Time, e.g. 28:30"><button class="primary">Log</button></form><div class="list" id="list"></div>`,
      js: `let s = load('running', [[6, 3.1, 1720], [4, 4, 2280], [2, 5.3, 3010], [0, 3.1, 1650]].map(([d, mi, sec]) => ({ at: +daysAgo(d), mi, sec })));
const secs = (t) => t.split(':').reduce((a, x) => a * 60 + (+x || 0), 0);
const clock = (s) => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
function render() {
  s.sort((a, b) => b.at - a.at);
  const wk = s.filter((x) => Date.now() - x.at < 7 * 864e5), mo = s.filter((x) => Date.now() - x.at < 30 * 864e5), sum = (l) => l.reduce((a, x) => a + x.mi, 0);
  const best = s.length ? Math.min(...s.map((x) => x.sec / x.mi)) : 0;
  $('st').innerHTML = '<div class="card"><b>' + sum(wk).toFixed(1) + '</b><small>miles, last 7 days</small></div><div class="card"><b>' + sum(mo).toFixed(1) + '</b><small>miles, last 30 days</small></div><div class="card"><b>' + s.length + '</b><small>runs logged</small></div><div class="card"><b>' + (best ? clock(best) : '–') + '</b><small>best pace a mile</small></div>';
  $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + x.mi + ' mi in ' + clock(x.sec) + '</b><small>' + short(x.at) + ' · ' + clock(x.sec / x.mi) + ' a mile</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Log your first run.</p>';
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('running', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const mi = +$('d').value, sec = secs($('t').value); if (!mi || !sec) return; s.push({ at: Date.now(), mi, sec }); $('d').value = $('t').value = ''; keep('running', s); render(); };
render();`,
    });

  A('symptoms', 'health', 'Symptom Diary', 'notebook-pen', '#a63fc9', 'What you felt, when, and how bad.',
    'Write down symptoms as they happen, with a rating from 1 to 5. When you see the doctor, you have dates and details instead of guesses.',
    'symptoms symptom diary health doctor pain headache allergy log journal notes',
    records({ key: 'symptoms', title: 'Symptom Diary', fields: [['n', 'Symptom, e.g. Headache'], ['d', 'Date', 'date'], ['sev', 'How bad, 1–5', 'stars'], ['note', 'Notes']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Nothing logged. Good.',
      seed: [{ n: 'Headache', d: D(-2), sev: 3, note: 'After a long screen day' }, { n: 'Sore throat', d: D(-6), sev: 2, note: '' }, { n: 'Lower back pain', d: D(-11), sev: 4, note: 'After moving boxes' }] }));

  A('appointments', 'health', 'Appointments', 'bell', '#2f6fe4', 'Dentist Tuesday at 3:30.',
    'Doctor, dentist, vet and haircut appointments in one list, soonest first, with how many days away each one is.',
    'appointments appointment doctor dentist vet schedule upcoming reminder visits',
    records({ key: 'appointments', title: 'Appointments', fields: [['n', 'What, e.g. Dentist'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['note', 'Where or note']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# appointments', empty: 'No appointments coming up.',
      seed: [{ n: 'Dentist cleaning', d: D(4), t: '15:30', note: 'Dr. Lee' }, { n: 'Annual physical', d: D(19), t: '09:00', note: 'Bring insurance card' }, { n: 'Vet, Biscuit', d: D(33), t: '11:15', note: 'Vaccines' }] }));

  A('medicalid', 'health', 'Medical Info', 'stethoscope', '#d93f4c', 'Allergies, medicines, blood type.',
    'The medical details you’d want a doctor or paramedic to know: allergies, conditions, medicines, blood type and an emergency contact. Easy to show when filling in forms too.',
    'medical id info information allergies blood type conditions medications emergency contact ice health',
    records({ key: 'medicalid', title: 'Medical Info', fields: [['n', 'Heading, e.g. Allergies'], ['v', 'Details']], count: 'Show this to a doctor or paramedic.', empty: 'Add your allergies and medicines.',
      seed: [{ n: 'Allergies', v: 'Penicillin, peanuts' }, { n: 'Conditions', v: 'Asthma' }, { n: 'Medicines', v: 'Albuterol inhaler as needed' }, { n: 'Blood type', v: 'O positive' }, { n: 'Emergency contact', v: 'Sam, 555-0142' }] }));

  A('stretch', 'health', 'Stretch Break', 'activity', '#0e7490', 'Five stretches, 30 seconds each.',
    'A short guided stretch routine. It shows each stretch for 30 seconds, beeps when it’s time to switch, and you can edit the list.',
    'stretch stretching break desk routine flexibility mobility back neck timer guided',
    {
      css: `${big}.big b{font-size:34px}.t{font:600 60px var(--serif);font-variant-numeric:tabular-nums}.add input{min-width:0}`,
      body: `<h1>Stretch Break</h1><div class="card big"><span class="mute" id="pos"></span><b id="name"></b><div class="t" id="t"></div></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Add a stretch"><button>Add</button></form>`,
      js: timing + `let s = load('stretch', ['Neck rolls', 'Shoulder shrugs', 'Reach for the sky', 'Touch your toes', 'Hip circles']), i = 0, left = 30, timer = null;
function show() { $('pos').textContent = timer ? (i + 1) + ' of ' + s.length : s.length + ' stretches, 30 seconds each'; $('name').textContent = timer ? s[i] : 'Ready'; $('t').textContent = timer ? left : ''; $('list').innerHTML = s.map((x, j) => '<div class="card item"><div class="t" style="font:inherit"><b>' + esc(x) + '</b></div><button class="x" data-x="' + j + '" aria-label="Remove">✕</button></div>').join(''); }
function tick() { if (--left > 0) return show(); beep(); if (++i >= s.length) { stop(); $('name').textContent = 'All done'; return; } left = 30; show(); }
function stop() { clearInterval(timer); timer = null; $('go').textContent = 'Start'; show(); }
$('go').onclick = () => { if (timer) return stop(); if (!s.length) return; i = 0; left = 30; timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; show(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('stretch', s); show(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push(n); $('n').value = ''; keep('stretch', s); show(); };
show();`,
    });

  A('fasting', 'health', 'Fasting Timer', 'hourglass', '#6550e8', '14 hours in. 2 to go.',
    'Tap when you start fasting and when you eat again. It shows how long you’ve been going against your goal, like 16 hours, and keeps a history.',
    'fasting fast intermittent fasting 16:8 timer eat window diet health',
    {
      css: `${big}.bar{height:12px;border-radius:6px;background:rgba(35,32,27,.08);margin:14px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}${seg}`,
      body: `<h1>Fasting Timer</h1><div class="card big"><span class="mute" id="st"></span><b id="t"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="end"></span></div>
<button class="primary" id="go" style="width:100%;margin-top:14px"></button><div class="seg" id="goals"></div><div class="list" id="list"></div>`,
      js: timing + `let s = load('fasting', { goal: 16, start: Date.now() - 14 * 36e5, log: [{ a: Date.now() - 38 * 36e5, b: Date.now() - 22 * 36e5 }, { a: Date.now() - 62 * 36e5, b: Date.now() - 46.5 * 36e5 }] });
const hrs = (ms) => Math.floor(ms / 36e5) + 'h ' + String(Math.floor((ms % 36e5) / 6e4)).padStart(2, '0') + 'm';
function render() {
  const on = s.start, el = on ? Date.now() - on : 0;
  $('st').textContent = on ? 'Fasting since ' + hm(on) : 'Not fasting'; $('t').textContent = on ? hrs(el) : '–';
  $('bar').style.width = Math.min(1, el / (s.goal * 36e5)) * 100 + '%';
  $('end').textContent = on ? (el >= s.goal * 36e5 ? 'Goal reached' : 'Goal at ' + hm(on + s.goal * 36e5)) : s.goal + '-hour goal';
  $('go').textContent = on ? 'End fast' : 'Start fasting';
  $('goals').innerHTML = [12, 14, 16, 18].map((g) => '<button data-g="' + g + '" class="' + (g === s.goal ? 'on' : '') + '">' + g + 'h</button>').join('');
  $('list').innerHTML = s.log.slice().reverse().slice(0, 14).map((x) => '<div class="card item"><div class="t"><b>' + hrs(x.b - x.a) + '</b><small>' + short(x.a) + ', ' + hm(x.a) + ' to ' + hm(x.b) + '</small></div></div>').join('');
}
$('go').onclick = () => { if (s.start) { s.log.push({ a: s.start, b: Date.now() }); s.start = null; } else s.start = Date.now(); keep('fasting', s); render(); };
$('goals').onclick = (e) => { const g = e.target.dataset.g; if (g) { s.goal = +g; keep('fasting', s); render(); } };
render(); setInterval(render, 30000);`,
    });

  A('eyebreak', 'health', 'Eye Break', 'lightbulb', '#0f8a7e', 'Every 20 minutes, look 20 feet away.',
    'Screen strain helper using the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Leave it running while you work and it beeps when it’s time.',
    'eye break eyes screen strain 20 20 20 rule computer work timer reminder',
    {
      css: `${big}.big b{font-size:64px;font-variant-numeric:tabular-nums}.look{background:var(--accent);color:#fff}.look .mute{color:rgba(255,255,255,.85)}`,
      body: `<h1>Eye Break</h1><div class="card big" id="box"><span class="mute" id="ph">Ready</span><b id="t"></b><span class="mute" id="n"></span></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>`,
      js: timing + `let s = load('eyebreak', { days: {} }), timer = null, look = false, left = 1200;
function show() { $('t').textContent = mmss(left); $('ph').textContent = !timer ? 'Ready' : look ? 'Look at something far away' : 'Next break in'; $('box').className = 'card big' + (look ? ' look' : ''); const n = s.days[dayKey()] || 0; $('n').textContent = n + ' break' + (n === 1 ? '' : 's') + ' today'; }
function tick() { if (--left > 0) return show(); beep(); if (look) { s.days[dayKey()] = (s.days[dayKey()] || 0) + 1; keep('eyebreak', s); } look = !look; left = look ? 20 : 1200; show(); }
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; look = false; left = 1200; $('go').textContent = 'Start'; } else { timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; } show(); };
show();`,
    });

  A('gratitude', 'health', 'Gratitude Journal', 'sticky-note', '#ca8a04', 'Three good things, every day.',
    'Each day, write down three things you’re grateful for. It takes a minute, and scrolling back through old days is a lift on a hard one.',
    'gratitude journal diary thankful grateful happiness wellbeing mental health daily writing',
    {
      css: `.today{padding:16px;margin-top:18px}.today input{margin-top:8px}.day{padding:14px 16px}.day b{font:600 16px var(--serif)}.day ol{margin:6px 0 0;padding-left:20px}.n{font:600 26px var(--serif)}`,
      body: `<h1>Gratitude Journal</h1><div class="mute"><span class="n" id="n"></span> days written</div><form class="card today" id="f"><b id="dt"></b><input id="a" placeholder="1."><input id="b" placeholder="2."><input id="c" placeholder="3."><button class="primary" style="width:100%;margin-top:10px">Save today</button></form><div class="list" id="list"></div>`,
      js: `let s = load('gratitude', { '${D(-1)}': ['Long call with my sister', 'Sun came out at lunch', 'Finished the book'], '${D(-2)}': ['Good coffee', 'Kids laughing at dinner', 'Got the report done'] });
function render() {
  const k = dayKey(), t = s[k] || ['', '', ''];
  $('dt').textContent = 'Today, ' + new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }); ['a', 'b', 'c'].forEach((id, i) => { if (document.activeElement !== $(id)) $(id).value = t[i] || ''; });
  $('n').textContent = Object.keys(s).length;
  $('list').innerHTML = Object.keys(s).filter((d) => d !== k).sort().reverse().map((d) => '<div class="card day"><b>' + toDate(d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) + '</b><ol>' + s[d].filter(Boolean).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol></div>').join('');
}
$('f').onsubmit = (e) => { e.preventDefault(); const v = ['a', 'b', 'c'].map((id) => $(id).value.trim()); if (!v.some(Boolean)) return; s[dayKey()] = v; keep('gratitude', s); render(); };
render();`,
    });

  A('drinks', 'health', 'Drinks This Week', 'hash', '#a16207', '6 of your 10-drink limit this week.',
    'Count alcoholic drinks with one tap and set a weekly limit. It shows where you are for the week, which days were dry, and starts fresh every Monday.',
    'alcohol drinks drinking beer wine limit weekly count sober dry cut back health',
    {
      css: `${big}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.over{color:#b8441f}
.r{display:flex;gap:10px;margin-top:14px}.r button{flex:1}.wk{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:18px;text-align:center;font-size:13px;color:var(--mute)}.wk b{display:block;font:600 20px var(--serif);color:var(--fg);padding:10px 0;border-radius:5px;background:var(--card);margin-bottom:4px}.wk b.dry{color:#178a4e}`,
      body: `<h1>Drinks This Week</h1><div class="card big"><span class="mute">This week</span><b id="n"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="sub"></span></div>
<div class="r"><button id="minus">Undo</button><button class="primary" id="plus">+ A drink</button></div><div class="wk" id="wk"></div><button id="lim" style="width:100%;margin-top:16px">Change weekly limit</button>`,
      js: `const mon = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
let s = load('drinks', { limit: 10, days: (() => { const o = {}, m = mon(); [2, 0, 1, 0, 3, 0, 0].forEach((n, i) => { const d = new Date(m); d.setDate(d.getDate() + i); if (d <= new Date() && n) o[dayKey(d)] = n; }); return o; })() });
function render() {
  const m = mon(), days = Array.from({ length: 7 }, (_, i) => { const d = new Date(m); d.setDate(d.getDate() + i); return d; });
  const n = days.reduce((a, d) => a + (s.days[dayKey(d)] || 0), 0);
  $('n').textContent = n; $('n').className = n > s.limit ? 'over' : ''; $('bar').style.width = Math.min(1, n / s.limit) * 100 + '%';
  $('sub').textContent = n > s.limit ? (n - s.limit) + ' over your limit of ' + s.limit : (s.limit - n) + ' left of your limit of ' + s.limit;
  $('wk').innerHTML = days.map((d) => { const v = s.days[dayKey(d)] || 0, fut = d > new Date(); return '<div><b class="' + (!v && !fut ? 'dry' : '') + '">' + (fut ? '·' : v || '✓') + '</b>' + d.toLocaleDateString(undefined, { weekday: 'short' }) + '</div>'; }).join('');
}
const bump = (x) => { const k = dayKey(); s.days[k] = Math.max(0, (s.days[k] || 0) + x); keep('drinks', s); render(); };
$('plus').onclick = () => bump(1); $('minus').onclick = () => bump(-1);
$('lim').onclick = () => { const l = parseInt(prompt('Weekly limit', s.limit)); if (l >= 0) { s.limit = l; keep('drinks', s); render(); } };
render();`,
    });

  A('quitsmoking', 'health', 'Quit Smoking', 'leaf', '#178a4e', '23 days smoke-free. $184 saved.',
    'Set the day you quit and what you used to spend. It counts the smoke-free days and the money you’ve kept, and you can reset if you slip without losing your best run.',
    'quit smoking stop cigarettes vaping vape nicotine smoke free days money saved sober',
    {
      css: `${big}.big b{font-size:60px}.st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.st div{padding:14px;text-align:center}.st b{display:block;font:600 24px var(--serif)}.st small{color:var(--mute);font-size:13px}${fieldCss}`,
      body: `<h1>Quit Smoking</h1><div class="card big"><span class="mute">Smoke-free for</span><b id="d"></b><span class="mute">days</span></div><div class="st" id="st"></div>
<div class="fl"><label>Quit on<input id="q" type="date"></label><label>Spent a day, $<input id="c" type="number" step="0.01" min="0"></label></div><button id="slip" style="width:100%;margin-top:16px">I slipped, start again today</button>`,
      js: money + `let s = load('quitsmoking', { quit: '${D(-23)}', cost: 8, best: 23 });
function render() {
  const d = Math.max(0, daysBetween(s.quit, new Date())); s.best = Math.max(s.best || 0, d);
  $('d').textContent = d; $('q').value = s.quit; if (document.activeElement !== $('c')) $('c').value = s.cost;
  $('st').innerHTML = '<div class="card"><b>' + $$(d * s.cost) + '</b><small>saved so far</small></div><div class="card"><b>' + s.best + '</b><small>days, best run</small></div>';
}
$('q').onchange = () => { if ($('q').value) { s.quit = $('q').value; keep('quitsmoking', s); render(); } };
$('c').oninput = () => { s.cost = +$('c').value || 0; keep('quitsmoking', s); render(); };
$('slip').onclick = () => { if (confirm('Start counting again from today?')) { s.quit = dayKey(); keep('quitsmoking', s); render(); } };
render();`,
    });

  A('booklog', 'health', 'Book Log', 'notebook', '#6550e8', '14 books this year.',
    'Every book you finish, with the date and a star rating. See how many you’ve read this year and which ones you loved.',
    'books book log reading read list rating reviews library year goodreads',
    records({ key: 'booklog', title: 'Book Log', fields: [['n', 'Title'], ['a', 'Author'], ['d', 'Finished', 'date'], ['r', 'Stars, 1–5', 'stars']], sort: { k: 'd', desc: true }, count: '# books logged', empty: 'Add the last book you finished.',
      seed: [{ n: 'Lessons in Chemistry', a: 'Bonnie Garmus', d: D(-9), r: 5 }, { n: 'Atomic Habits', a: 'James Clear', d: D(-30), r: 4 }, { n: 'The Midnight Library', a: 'Matt Haig', d: D(-52), r: 4 }, { n: 'Project Hail Mary', a: 'Andy Weir', d: D(-80), r: 5 }] }));

  /* ---------------- Money ---------------- */

  A('debtpayoff', 'money', 'Debt Payoff', 'chart-line', '#d93f4c', '$8,240 to go. Card first, then the car.',
    'List what you owe with each balance and interest rate. It orders them to pay off the highest interest first (or smallest balance first), and tracks your total as you pay.',
    'debt payoff pay off loans credit card snowball avalanche balance interest money',
    {
      css: `${big}${seg}.d{padding:14px 16px}.d .h{display:flex;justify-content:space-between;align-items:baseline}.d small{color:var(--mute)}.d .r{display:flex;gap:8px;margin-top:10px}.d .r button{flex:1;min-height:40px;padding:6px}.first{box-shadow:inset 3px 0 0 var(--accent),0 0 0 .5px rgba(35,32,27,.16)}
.add{flex-wrap:wrap}.add input{flex:1 1 28%;min-width:0}`,
      body: `<h1>Debt Payoff</h1><div class="card big"><span class="mute">Left to pay</span><b id="tot"></b><span class="mute" id="sub"></span></div><div class="seg" id="m"></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Debt"><input id="b" type="number" step="0.01" min="0" placeholder="Balance $"><input id="r" type="number" step="0.01" min="0" placeholder="Rate %"><button class="primary">Add</button></form>`,
      js: money + `let s = load('debtpayoff', { mode: 'rate', paid: 1860, d: [{ n: 'Credit card', b: 3120, r: 24.9 }, { n: 'Car loan', b: 4400, r: 6.4 }, { n: 'Store card', b: 720, r: 29.9 }] });
function render() {
  const live = s.d.filter((x) => x.b > 0);
  s.d.sort((a, b) => (b.b > 0) - (a.b > 0) || (s.mode === 'rate' ? b.r - a.r : a.b - b.b));
  $('tot').textContent = $$(live.reduce((a, x) => a + x.b, 0)); $('sub').textContent = $$(s.paid) + ' paid off so far';
  $('m').innerHTML = [['rate', 'Highest interest first'], ['small', 'Smallest first']].map(([k, n]) => '<button data-m="' + k + '" class="' + (k === s.mode ? 'on' : '') + '">' + n + '</button>').join('');
  $('list').innerHTML = s.d.map((x, i) => '<div class="card d' + (i === 0 && x.b > 0 ? ' first' : '') + '"><div class="h"><b>' + esc(x.n) + '</b><b>' + (x.b > 0 ? $$(x.b) : 'Paid off') + '</b></div><small>' + x.r + '% interest' + (i === 0 && x.b > 0 ? ' · pay this one first' : '') + '</small>' + (x.b > 0 ? '<div class="r"><button data-p="' + i + '">Made a payment</button><button class="x" data-x="' + i + '">✕</button></div>' : '') + '</div>').join('') || '<p class="empty">Add what you owe.</p>';
}
$('m').onclick = (e) => { const m = e.target.dataset.m; if (m) { s.mode = m; keep('debtpayoff', s); render(); } };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.p && s.d[d.p]) { const v = parseFloat(prompt('Payment amount, $')); if (v > 0) { const p = Math.min(v, s.d[d.p].b); s.d[d.p].b = Math.round((s.d[d.p].b - p) * 100) / 100; s.paid += p; } } if (d.x && confirm('Remove ' + s.d[d.x].n + '?')) s.d.splice(d.x, 1); keep('debtpayoff', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), b = +$('b').value; if (!n || !b) return; s.d.push({ n, b, r: +$('r').value || 0 }); $('n').value = $('b').value = $('r').value = ''; keep('debtpayoff', s); render(); };
render();`,
    });

  A('networth', 'money', 'Net Worth', 'chart-bar', '#178a4e', 'What you own minus what you owe.',
    'List your accounts and what you own, and what you owe. It shows your net worth, and each time you save a snapshot it adds a point to your progress over time.',
    'net worth assets liabilities savings accounts debt money wealth finances progress',
    {
      css: `${big}${seg}.amt{font-weight:600;white-space:nowrap}.neg{color:#b8441f}h2{font:600 18px var(--serif);margin:20px 0 0}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}${sel}`,
      body: `<h1>Net Worth</h1><div class="card big"><span class="mute">Net worth</span><b id="nw"></b><span class="mute" id="sub"></span></div><button id="snap" style="width:100%;margin-top:12px">Save a snapshot</button>
<h2>You own</h2><div class="list" id="own"></div><h2>You owe</h2><div class="list" id="owe"></div>
<form class="add" id="f"><input id="n" placeholder="Account or thing"><input id="v" type="number" step="0.01" min="0" placeholder="$"><select id="k"><option value="a">I own it</option><option value="l">I owe it</option></select><button class="primary">Add</button></form>`,
      js: money + `let s = load('networth', { items: [{ n: 'Checking', v: 3400, k: 'a' }, { n: 'Savings', v: 12500, k: 'a' }, { n: '401(k)', v: 28700, k: 'a' }, { n: 'Car', v: 9000, k: 'a' }, { n: 'Student loan', v: 14200, k: 'l' }, { n: 'Credit card', v: 1150, k: 'l' }], snaps: [{ at: +daysAgo(90), v: 33100 }, { at: +daysAgo(30), v: 36200 }] });
const sum = (k) => s.items.filter((x) => x.k === k).reduce((a, x) => a + x.v, 0);
function render() {
  const nw = sum('a') - sum('l'), last = s.snaps[s.snaps.length - 1];
  $('nw').textContent = $$(nw); $('nw').className = nw < 0 ? 'neg' : '';
  $('sub').textContent = last ? (nw >= last.v ? 'Up ' : 'Down ') + $$(Math.abs(nw - last.v)) + ' since ' + short(last.at) : 'Save a snapshot to track progress';
  const row = (x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b></div><button class="amt" data-e="' + i + '">' + $$(x.v) + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>';
  $('own').innerHTML = s.items.map((x, i) => [x, i]).filter(([x]) => x.k === 'a').map(([x, i]) => row(x, i)).join('');
  $('owe').innerHTML = s.items.map((x, i) => [x, i]).filter(([x]) => x.k === 'l').map(([x, i]) => row(x, i)).join('');
}
const click = (e) => { const d = e.target.dataset; if (d.e && s.items[d.e]) { const v = parseFloat(prompt('New amount for ' + s.items[d.e].n, s.items[d.e].v)); if (v >= 0) s.items[d.e].v = v; } if (d.x && confirm('Remove ' + s.items[d.x].n + '?')) s.items.splice(d.x, 1); keep('networth', s); render(); };
$('own').onclick = click; $('owe').onclick = click;
$('snap').onclick = () => { s.snaps.push({ at: Date.now(), v: sum('a') - sum('l') }); keep('networth', s); render(); $('snap').textContent = 'Saved'; setTimeout(() => ($('snap').textContent = 'Save a snapshot'), 1200); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), v = +$('v').value; if (!n) return; s.items.push({ n, v, k: $('k').value }); $('n').value = $('v').value = ''; keep('networth', s); render(); };
render();`,
    });

  A('garagesale', 'money', 'Yard Sale', 'tag', '#ca8a04', 'What’s for sale, what sold, and the total.',
    'Price everything before the yard sale or before listing online, then tap Sold as things go. It keeps a running total of what you’ve made.',
    'yard sale garage sale selling sell sold marketplace declutter prices money',
    records({ key: 'garagesale', title: 'Yard Sale', fields: [['n', 'Item'], ['p', 'Price $', 'money']], right: 'p', toggle: { k: 'sold', on: 'Sold', note: 'Sold' }, total: { k: 'p', open: true, label: '# still for sale, worth $' }, empty: 'Add what you’re selling.',
      seed: [{ n: 'Kids’ bike', p: 40, sold: 1 }, { n: 'Bookshelf', p: 25, sold: 0 }, { n: 'Box of DVDs', p: 10, sold: 0 }, { n: 'Coffee table', p: 35, sold: 1 }, { n: 'Lamp', p: 8, sold: 0 }] }));

  A('invoices', 'money', 'Invoices', 'file-text', '#4338ca', '$2,400 still owed to you.',
    'For freelancers and side jobs: log each invoice with the client, amount and due date. It shows what’s overdue and what you’re still waiting on.',
    'invoices invoice freelance clients billing paid unpaid overdue side hustle self employed',
    records({ key: 'invoices', title: 'Invoices', fields: [['n', 'Client or job'], ['a', 'Amount $', 'money'], ['d', 'Due', 'date']], right: 'a', dueIn: 'd', sort: { k: 'd' }, toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', open: true, label: '$ still owed to you' }, empty: 'Add your first invoice.',
      seed: [{ n: 'Logo for Bloom Bakery', a: 800, d: D(-5), paid: 0 }, { n: 'Website updates, Hale & Co', a: 1600, d: D(12), paid: 0 }, { n: 'Photos, Park wedding', a: 1200, d: D(-20), paid: 1 }] }));

  A('expenses', 'money', 'Expense Report', 'receipt', '#0f8a7e', 'Work expenses to claim back.',
    'Log work expenses as you go: taxi, lunch with a client, hotel. Mark them claimed once you’ve submitted them, and see what’s still to claim.',
    'expenses expense report work business reimbursement claim receipts travel company',
    records({ key: 'expenses', title: 'Expense Report', fields: [['n', 'What'], ['a', 'Amount $', 'money'], ['d', 'Date', 'date']], right: 'a', sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Claimed', note: 'Claimed' }, total: { k: 'a', open: true, label: '$ to claim, # receipts' }, empty: 'Add a work expense.',
      seed: [{ n: 'Taxi to the airport', a: 46.5, d: D(-3), done: 0 }, { n: 'Client lunch', a: 82.1, d: D(-2), done: 0 }, { n: 'Hotel, 1 night', a: 189, d: D(-3), done: 0 }, { n: 'Train ticket', a: 34, d: D(-15), done: 1 }] }));

  A('giftcards', 'money', 'Gift Cards', 'gift', '#c2417a', '$85 left across 4 cards.',
    'Keep track of gift cards and store credit, with what’s left on each. Tap a balance to update it after you spend some.',
    'gift cards gift card balance store credit vouchers money spend remaining',
    {
      css: `${big}.amt{font-weight:600}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Gift Cards</h1><div class="card big"><span class="mute">Left to spend</span><b id="tot"></b><span class="mute" id="n"></span></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="w" placeholder="Store"><input id="b" type="number" step="0.01" min="0" placeholder="Balance $"><button class="primary">Add</button></form>`,
      js: money + `let s = load('giftcards', [{ w: 'Target', b: 25 }, { w: 'Coffee shop', b: 12.5 }, { w: 'Amazon', b: 40 }, { w: 'Bookstore', b: 7.5 }]);
function render() {
  s.sort((a, b) => b.b - a.b); const live = s.filter((x) => x.b > 0);
  $('tot').textContent = $$(live.reduce((a, x) => a + x.b, 0)); $('n').textContent = 'across ' + live.length + ' card' + (live.length === 1 ? '' : 's');
  $('list').innerHTML = s.map((x, i) => '<div class="card item' + (x.b > 0 ? '' : ' done') + '"><div class="t"><b>' + esc(x.w) + '</b><small>Tap the balance after you spend</small></div><button class="amt" data-e="' + i + '">' + $$(x.b) + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add a gift card.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.e && s[d.e]) { const v = parseFloat(prompt('Balance left on ' + s[d.e].w, s[d.e].b)); if (v >= 0) s[d.e].b = v; } if (d.x && confirm('Remove ' + s[d.x].w + '?')) s.splice(d.x, 1); keep('giftcards', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const w = $('w').value.trim(), b = +$('b').value; if (!w) return; s.push({ w, b }); $('w').value = $('b').value = ''; keep('giftcards', s); render(); };
render();`,
    });

  A('giftbudget', 'money', 'Holiday Budget', 'piggy-bank', '#d93f4c', '$420 of $600 spent on gifts.',
    'Set a gift budget for each person, then log what you spend on them. It shows who’s done, who’s over and how much of the total budget is left.',
    'holiday christmas gift budget presents spending per person family money plan',
    {
      css: `${big}.p{padding:14px 16px}.p .h{display:flex;justify-content:space-between}.p small{color:var(--mute)}.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);margin:8px 0 4px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.over{color:#b8441f}.p .r{display:flex;gap:8px;margin-top:8px}.p .r button{min-height:38px;padding:6px 12px}
.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Holiday Budget</h1><div class="card big"><span class="mute">Spent so far</span><b id="sp"></b><span class="mute" id="sub"></span></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Person"><input id="b" type="number" step="1" min="0" placeholder="Budget $"><button class="primary">Add</button></form>`,
      js: money + `let s = load('giftbudget', [{ n: 'Mom', b: 120, sp: 95 }, { n: 'Dad', b: 100, sp: 110 }, { n: 'Ava', b: 150, sp: 140 }, { n: 'Leo', b: 150, sp: 75 }, { n: 'Teacher gifts', b: 80, sp: 0 }]);
function render() {
  const b = s.reduce((a, x) => a + x.b, 0), sp = s.reduce((a, x) => a + x.sp, 0);
  $('sp').textContent = $$(sp); $('sp').className = sp > b ? 'over' : ''; $('sub').textContent = 'of ' + $$(b) + ' · ' + (sp > b ? $$(sp - b) + ' over' : $$(b - sp) + ' left');
  $('list').innerHTML = s.map((x, i) => '<div class="card p"><div class="h"><b>' + esc(x.n) + '</b><span class="' + (x.sp > x.b ? 'over' : '') + '">' + $$(x.sp) + ' / ' + $$(x.b) + '</span></div><div class="bar"><i style="width:' + Math.min(1, x.b ? x.sp / x.b : 0) * 100 + '%"></i></div><div class="r"><button data-s="' + i + '">+ Spent</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">Add someone to buy for.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.s && s[d.s]) { const v = parseFloat(prompt('Spent on ' + s[d.s].n + ', $')); if (v) s[d.s].sp = Math.max(0, s[d.s].sp + v); } if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('giftbudget', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, b: +$('b').value || 0, sp: 0 }); $('n').value = $('b').value = ''; keep('giftbudget', s); render(); };
render();`,
    });

  A('envelopes', 'money', 'Envelope Budget', 'mail', '#3f7d3a', 'Groceries $142 left, fun money $30.',
    'Split your monthly money into envelopes: groceries, gas, eating out. Spend from each one and see what’s left in it. Refill them all at the start of the month.',
    'envelope budget budgeting cash categories monthly groceries spending plan money',
    {
      css: `.e{padding:14px 16px}.e .h{display:flex;justify-content:space-between;align-items:baseline}.e .h b:last-child{font:600 22px var(--serif)}.e small{color:var(--mute)}.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);margin:8px 0 4px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.low{color:#b8441f}
.e .r{display:flex;gap:8px;margin-top:8px}.e .r button{min-height:38px;padding:6px 12px}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Envelope Budget</h1><div class="mute" id="sub"></div><div class="list" id="list"></div><button id="refill" style="width:100%;margin-top:12px">Refill all for a new month</button>
<form class="add" id="f"><input id="n" placeholder="Envelope"><input id="b" type="number" step="1" min="0" placeholder="Monthly $"><button class="primary">Add</button></form>`,
      js: money + `let s = load('envelopes', [{ n: 'Groceries', b: 500, left: 142 }, { n: 'Gas', b: 160, left: 75 }, { n: 'Eating out', b: 150, left: 60 }, { n: 'Fun money', b: 100, left: 30 }]);
function render() {
  $('sub').textContent = $$(s.reduce((a, x) => a + x.left, 0)) + ' left of ' + $$(s.reduce((a, x) => a + x.b, 0)) + ' this month';
  $('list').innerHTML = s.map((x, i) => '<div class="card e"><div class="h"><b>' + esc(x.n) + '</b><b class="' + (x.left < x.b * 0.15 ? 'low' : '') + '">' + $$(x.left) + '</b></div><div class="bar"><i style="width:' + Math.max(0, Math.min(1, x.b ? x.left / x.b : 0)) * 100 + '%"></i></div><small>left of ' + $$(x.b) + '</small><div class="r"><button class="primary" data-s="' + i + '">Spend</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">Add your first envelope.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.s && s[d.s]) { const v = parseFloat(prompt('Spent from ' + s[d.s].n + ', $')); if (v) s[d.s].left = Math.round((s[d.s].left - v) * 100) / 100; } if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('envelopes', s); render(); };
$('refill').onclick = () => { if (confirm('Refill every envelope to its monthly amount?')) { s.forEach((x) => (x.left = x.b)); keep('envelopes', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), b = +$('b').value; if (!n) return; s.push({ n, b, left: b }); $('n').value = $('b').value = ''; keep('envelopes', s); render(); };
render();`,
    });

  A('rentsplit', 'money', 'Rent Split', 'house', '#2f6fe4', 'Split rent fairly by room size.',
    'Housemates with different-sized rooms? Type the rent and each room’s size, and it splits the rent by size, with shared space split evenly.',
    'rent split roommates housemates rooms fair share room size bills apartment money',
    {
      css: `${result}.r{display:flex;gap:8px;align-items:center;margin-top:8px}.r input{min-width:0}.r .sz{width:110px;flex:none}.lbl{font-size:13px;color:var(--mute);margin-top:16px}`,
      body: `<h1>Rent Split</h1><div class="lbl">Total rent, $</div><input id="rent" type="number" step="1" min="0"><div class="lbl">Share of rent for shared space (kitchen, living room), %</div><input id="sh" type="number" min="0" max="100">
<div class="lbl">Each person and their room size (sq ft)</div><div id="ppl"></div><button id="add" style="width:100%;margin-top:10px">Add a person</button><div class="card res" id="res"></div>`,
      js: money + `let s = load('rentsplit', { rent: 2400, sh: 40, p: [{ n: 'Sam', z: 150 }, { n: 'Alex', z: 110 }, { n: 'Jo', z: 120 }] });
function calc() { const tz = s.p.reduce((a, x) => a + (+x.z || 0), 0), shared = (s.rent * s.sh) / 100;
  $('res').innerHTML = s.p.map((x) => '<div><span>' + esc(x.n || 'Someone') + '</span><b>' + $$(shared / s.p.length + (tz ? ((s.rent - shared) * (+x.z || 0)) / tz : 0)) + '</b></div>').join('') + '<div class="main"><span>Total</span><span>' + $$(s.rent) + '</span></div>'; }
function render() {
  $('rent').value = s.rent; $('sh').value = s.sh;
  $('ppl').innerHTML = s.p.map((x, i) => '<div class="r"><input data-i="' + i + '" data-k="n" value="' + esc(x.n) + '" placeholder="Name"><input class="sz" data-i="' + i + '" data-k="z" type="number" min="0" value="' + x.z + '"><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
  calc();
}
$('rent').oninput = () => { s.rent = +$('rent').value || 0; keep('rentsplit', s); calc(); };
$('sh').oninput = () => { s.sh = Math.min(100, +$('sh').value || 0); keep('rentsplit', s); calc(); };
$('ppl').oninput = (e) => { const d = e.target.dataset; if (d.i) { s.p[d.i][d.k] = d.k === 'z' ? +e.target.value || 0 : e.target.value; keep('rentsplit', s); calc(); } };
$('ppl').onclick = (e) => { const x = e.target.dataset.x; if (x && s.p.length > 1) { s.p.splice(x, 1); keep('rentsplit', s); render(); } };
$('add').onclick = () => { s.p.push({ n: '', z: 100 }); keep('rentsplit', s); render(); };
render();`,
    });

  A('savings52', 'money', '52-Week Savings', 'calendar-check', '#178a4e', 'Save $1 week one, $52 week 52.',
    'The 52-week savings challenge: put away $1 the first week, $2 the second, and so on. Tick off each week as you save it. By the end of the year you’ll have $1,378.',
    'savings challenge 52 week save money weekly goal year piggy bank',
    {
      css: `${big}.g{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:16px}.g button{min-height:44px;padding:4px 0;font-size:14px}.g button.on{background:var(--accent);color:#fff}.g button.now{box-shadow:inset 0 0 0 2px var(--accent)}`,
      body: `<h1>52-Week Savings</h1><div class="card big"><span class="mute">Saved so far</span><b id="tot"></b><span class="mute" id="sub"></span></div><div class="mute" style="margin-top:14px;font-size:14px">Tap a week when you’ve put that amount away.</div><div class="g" id="g"></div>`,
      js: money + `let s = load('savings52', { start: '${D(-60)}', done: [1, 2, 3, 4, 5, 6, 7, 8] });
function render() {
  const now = Math.min(52, Math.floor(daysBetween(s.start, new Date()) / 7) + 1), tot = s.done.reduce((a, x) => a + x, 0);
  $('tot').textContent = $$(tot); $('sub').textContent = s.done.length + ' of 52 weeks · this is week ' + now + ' · ' + $$(1378 - tot) + ' to go';
  $('g').innerHTML = Array.from({ length: 52 }, (_, i) => i + 1).map((w) => '<button data-w="' + w + '" class="' + (s.done.includes(w) ? 'on' : '') + (w === now ? ' now' : '') + '">$' + w + '</button>').join('');
}
$('g').onclick = (e) => { const w = +e.target.dataset.w; if (!w) return; s.done = s.done.includes(w) ? s.done.filter((x) => x !== w) : [...s.done, w]; keep('savings52', s); render(); };
render();`,
    });

  A('pricebook', 'money', 'Price Book', 'scan-barcode', '#a16207', 'Eggs are cheapest at Aldi.',
    'Note the price of things you buy often at each store. Grouped by item, so you can see where it’s cheapest before you shop.',
    'price book prices compare stores grocery cheapest shopping list deals save money',
    records({ key: 'pricebook', title: 'Price Book', fields: [['st', 'Store'], ['it', 'Item, e.g. Eggs (dozen)'], ['p', 'Price $', 'money']], group: 'it', right: 'p', sort: { k: 'p' }, count: '# prices noted', empty: 'Add a price you’ve seen.',
      seed: [{ st: 'Aldi', it: 'Eggs (dozen)', p: 2.89 }, { st: 'Kroger', it: 'Eggs (dozen)', p: 3.49 }, { st: 'Target', it: 'Eggs (dozen)', p: 3.29 }, { st: 'Costco', it: 'Coffee beans (2 lb)', p: 14.99 }, { st: 'Kroger', it: 'Coffee beans (2 lb)', p: 18.49 }] }));

  return list;
}
