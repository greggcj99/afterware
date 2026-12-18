// Shelf, part eight: family and friends, out and about, and handy tools (calculators, timers, pickers).
import { H } from './more-apps.js';
import { records, checklist, money, timing, big, sel, seg, fieldCss, result } from './engines.js';

const D = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

export function shelf8(doc) {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });
  const calc = (title, sub, fields, out, js, extraCss = '') => ({
    css: fieldCss + result + sel + extraCss,
    body: `<h1>${title}</h1>${sub ? `<div class="mute">${sub}</div>` : ''}<div class="fl">${fields}</div><div class="card res" id="res">${out}</div>`,
    js,
  });

  /* ---------------- Family and friends ---------------- */

  A('brush', 'people', 'Tooth Brushing Timer', 'timer', '#0e7490', 'Two minutes, all four corners.',
    'A two-minute toothbrushing timer for kids. It tells them which part of the mouth to brush every 30 seconds and celebrates at the end.',
    'toothbrush brushing teeth timer kids children two minutes dentist bedtime',
    {
      css: `${big}.big b{font-size:72px;font-variant-numeric:tabular-nums}.q{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.q div{padding:14px;text-align:center;border-radius:6px;background:rgba(35,32,27,.06);font-weight:600}.q div.on{background:var(--accent);color:#fff}.q div.done{opacity:.45}.yay{font:600 26px var(--serif);color:var(--accent)}`,
      body: `<h1>Tooth Brushing Timer</h1><div class="card big"><span class="mute" id="ph">Ready?</span><b id="t">2:00</b><div class="q" id="q"></div></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start brushing</button>`,
      js: timing + `const Q = ['Top left', 'Top right', 'Bottom left', 'Bottom right'];
let left = 120, timer = null;
function show() { const part = Math.min(3, Math.floor((120 - left) / 30));
  $('t').textContent = mmss(left); $('ph').innerHTML = !timer ? (left === 0 ? '<span class="yay">Sparkly clean!</span>' : 'Ready?') : 'Brush the ' + Q[part].toLowerCase();
  $('q').innerHTML = Q.map((x, i) => '<div class="' + (timer && i === part ? 'on' : (120 - left) / 30 > i + 1 || left === 0 ? 'done' : '') + '">' + x + '</div>').join(''); }
function tick() { left--; if (left % 30 === 0) beep(); if (left <= 0) { clearInterval(timer); timer = null; $('go').textContent = 'Again'; } show(); }
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; left = 120; $('go').textContent = 'Start brushing'; return show(); } left = 120; timer = setInterval(tick, 1000); $('go').textContent = 'Stop'; show(); };
show();`,
    });

  A('vet', 'people', 'Pet Health', 'paw-print', '#7c5a3a', 'Rabies shot due in March.',
    'Your pet’s vaccines, flea and worm treatments and checkups, with when each is next due. Overdue ones go to the top.',
    'pet dog cat vet vaccines vaccinations shots flea worming checkup health records due',
    records({ key: 'vet', title: 'Pet Health', fields: [['n', 'What, e.g. Rabies shot'], ['pet', 'Pet'], ['d', 'Next due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# things to keep up with', empty: 'Add a vaccine or treatment.',
      seed: [{ n: 'Flea and tick treatment', pet: 'Biscuit', d: D(3), done: 0 }, { n: 'Heartworm pill', pet: 'Biscuit', d: D(-1), done: 0 }, { n: 'Rabies booster', pet: 'Biscuit', d: D(88), done: 0 }, { n: 'Annual checkup', pet: 'Pepper', d: D(40), done: 0 }] }));

  A('milestones', 'people', 'Baby Milestones', 'medal', '#c2417a', 'First steps: 11 months, 2 days.',
    'Write down the firsts as they happen: first smile, first word, first steps. Add the birthday and it shows how old they were for each one.',
    'baby milestones firsts first steps words smile toddler development memories age',
    {
      css: `.m{padding:14px 16px}.m b{display:block}.m small{color:var(--mute)}.age{color:var(--accent);font-weight:600;font-size:14px}.bd{display:flex;align-items:center;gap:10px;margin-top:12px}.bd input{flex:1}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Baby Milestones</h1><div class="bd"><span class="mute">Born</span><input id="born" type="date"></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Milestone, e.g. First word"><input id="d" type="date" aria-label="Date"><input id="note" placeholder="Note" style="flex:1 1 100%"><button class="primary">Add</button></form>`,
      js: `let s = load('milestones', { born: '${D(-420)}', m: [{ n: 'First smile', d: '${D(-375)}', note: '' }, { n: 'Rolled over', d: '${D(-300)}', note: 'In the middle of the rug' }, { n: 'First word', d: '${D(-110)}', note: '"Dog!"' }, { n: 'First steps', d: '${D(-80)}', note: 'Three steps to Grandma' }] });
function age(d) { const b = toDate(s.born), x = toDate(d); let m = (x.getFullYear() - b.getFullYear()) * 12 + x.getMonth() - b.getMonth(); if (x.getDate() < b.getDate()) m--; if (m < 0) return ''; const days = daysBetween(new Date(b.getFullYear(), b.getMonth() + m, b.getDate()), x); return m ? m + ' month' + (m > 1 ? 's' : '') + (days ? ', ' + dd(days) : '') : dd(days); }
function render() {
  $('born').value = s.born; s.m.sort((a, b) => (b.d > a.d ? 1 : -1));
  $('list').innerHTML = s.m.map((x, i) => '<div class="card item m"><div class="t"><b>' + esc(x.n) + '</b>' + (s.born ? '<span class="age">' + age(x.d) + '</span> ' : '') + '<small>' + toDate(x.d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + (x.note ? ' · ' + esc(x.note) : '') + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('') || '<p class="empty">Add the first milestone.</p>';
}
$('born').onchange = () => { s.born = $('born').value; keep('milestones', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x && confirm('Remove ' + s.m[x].n + '?')) { s.m.splice(x, 1); keep('milestones', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.m.push({ n, d: $('d').value || dayKey(), note: $('note').value.trim() }); $('n').value = $('d').value = $('note').value = ''; keep('milestones', s); render(); };
render();`,
    });

  A('screentime', 'people', 'Screen Time', 'gamepad-2', '#6550e8', 'Leo has 25 minutes left today.',
    'Give each kid a daily screen-time allowance. Start their timer when the tablet comes out and stop it when it goes away. It shows what’s left and resets each morning.',
    'screen time kids children tablet tv games limit timer daily allowance parents',
    {
      css: `.k{padding:16px}.k .h{display:flex;justify-content:space-between;align-items:baseline}.k h2{font:600 22px var(--serif);margin:0}.k .left{font:600 30px var(--serif);font-variant-numeric:tabular-nums}.k.run{box-shadow:inset 3px 0 0 var(--accent),0 0 0 .5px rgba(35,32,27,.16)}.out{color:#b8441f}
.bar{height:8px;border-radius:4px;background:rgba(35,32,27,.08);margin:10px 0;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.k .r{display:flex;gap:8px}.k .r button{flex:1}${'.add input{min-width:0}'}`,
      body: `<h1>Screen Time</h1><div class="mute">Resets every morning.</div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Kid’s name"><input id="m" type="number" min="1" placeholder="Min a day" style="flex:0 0 110px"><button class="primary">Add</button></form>`,
      js: timing + `let s = load('screentime', { day: dayKey(), kids: [{ n: 'Ava', mins: 60, used: 35 * 60, run: null }, { n: 'Leo', mins: 45, used: 20 * 60, run: null }] });
if (s.day !== dayKey()) { s.day = dayKey(); s.kids.forEach((k) => { k.used = 0; k.run = null; }); keep('screentime', s); }
const used = (k) => k.used + (k.run ? (Date.now() - k.run) / 1000 : 0);
function render() {
  $('list').innerHTML = s.kids.map((k, i) => { const l = k.mins * 60 - used(k);
    if (k.run && l <= 0 && !k.rang) { k.rang = 1; beep(); }
    return '<div class="card k' + (k.run ? ' run' : '') + '"><div class="h"><h2>' + esc(k.n) + '</h2><span class="left ' + (l <= 0 ? 'out' : '') + '">' + (l > 0 ? mmss(l) : 'Time’s up') + '</span></div><div class="bar"><i style="width:' + Math.min(1, used(k) / (k.mins * 60)) * 100 + '%"></i></div><div class="r"><button class="' + (k.run ? '' : 'primary') + '" data-g="' + i + '">' + (k.run ? 'Stop' : 'Start') + '</button><button data-a="' + i + '">+15 min today</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add a kid.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.g && s.kids[d.g]) { const k = s.kids[d.g]; if (k.run) { k.used += (Date.now() - k.run) / 1000; k.run = null; } else { k.run = Date.now(); k.rang = 0; } } if (d.a && s.kids[d.a]) s.kids[d.a].used -= 15 * 60; if (d.x && confirm('Remove ' + s.kids[d.x].n + '?')) s.kids.splice(d.x, 1); keep('screentime', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.kids.push({ n, mins: +$('m').value || 60, used: 0, run: null }); $('n').value = $('m').value = ''; keep('screentime', s); render(); };
render(); setInterval(render, 1000);`,
    });

  A('rewards', 'people', 'Reward Chart', 'star', '#ca8a04', '7 of 10 stars to the zoo trip.',
    'A sticker chart for kids. Give a star for good behaviour or a job done, and they can watch it fill up toward the reward you chose together.',
    'reward chart sticker chart stars kids children behaviour behavior incentive goal prize parents',
    {
      css: `.k{padding:16px;margin-top:14px}.k .h{display:flex;justify-content:space-between;align-items:baseline}.k h2{font:600 22px var(--serif);margin:0}.k .goal{color:var(--mute);font-size:15px;margin-top:2px}
.stars{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.stars span{font-size:28px;line-height:1;color:rgba(35,32,27,.18)}.stars span.on{color:#eab308}.yay{color:var(--accent);font:600 20px var(--serif);margin-bottom:8px}.k .r{display:flex;gap:8px}.k .r button{flex:1}.add{flex-wrap:wrap}.add input{flex:1 1 30%;min-width:0}`,
      body: `<h1>Reward Chart</h1><div class="mute">Tap “+ Star” when they earn one.</div><div id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Name"><input id="g" placeholder="Reward, e.g. Zoo trip"><input id="c" type="number" min="1" placeholder="Stars"><button class="primary">Add</button></form>`,
      js: `let s = load('rewards', [{ n: 'Ava', g: 'Trip to the zoo', c: 10, have: 7 }, { n: 'Leo', g: 'New Lego set', c: 15, have: 4 }]);
function render() {
  $('list').innerHTML = s.map((k, i) => '<div class="card k"><div class="h"><h2>' + esc(k.n) + '</h2><b>' + k.have + ' / ' + k.c + '</b></div><div class="goal">For: ' + esc(k.g) + '</div><div class="stars">' + Array.from({ length: k.c }, (_, j) => '<span class="' + (j < k.have ? 'on' : '') + '">★</span>').join('') + '</div>' + (k.have >= k.c ? '<div class="yay">Reward earned!</div>' : '') + '<div class="r"><button class="primary" data-s="' + i + '">+ Star</button><button data-u="' + i + '">Undo</button>' + (k.have >= k.c ? '<button data-r="' + i + '">Start over</button>' : '') + '<button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>').join('') || '<p class="empty">Add a chart for someone.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.s && s[d.s]) s[d.s].have = Math.min(s[d.s].c, s[d.s].have + 1); if (d.u && s[d.u]) s[d.u].have = Math.max(0, s[d.u].have - 1); if (d.r && s[d.r]) s[d.r].have = 0; if (d.x && confirm('Remove ' + s[d.x].n + '’s chart?')) s.splice(d.x, 1); keep('rewards', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, g: $('g').value.trim() || 'A treat', c: Math.min(30, +$('c').value || 10), have: 0 }); $('n').value = $('g').value = $('c').value = ''; keep('rewards', s); render(); };
render();`,
    });

  A('carpool', 'people', 'Carpool', 'bus', '#2f6fe4', 'Tomorrow: the Parks drive.',
    'Whose turn is it to drive? List the families or friends in the carpool, tap when someone drives, and it shows who’s next and how many times each has driven.',
    'carpool car pool school run driving rides turns kids parents rota whose turn',
    {
      css: `${big}.p{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px}.p .t{flex:1}.p small{color:var(--mute)}.add input{min-width:0}`,
      body: `<h1>Carpool</h1><div class="card big"><span class="mute">Next to drive</span><b id="next"></b><button class="primary" id="drove">They drove today</button></div><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="Add a driver or family"><button class="primary">Add</button></form>`,
      js: `let s = load('carpool', [{ n: 'The Parks', c: 6, last: +daysAgo(3) }, { n: 'Us', c: 6, last: +daysAgo(2) }, { n: 'The Garcias', c: 5, last: +daysAgo(1) }]);
const next = () => s.slice().sort((a, b) => a.c - b.c || a.last - b.last)[0];
function render() {
  const n = next(); $('next').textContent = n ? n.n : '–'; $('drove').style.display = n ? '' : 'none';
  $('list').innerHTML = s.map((x, i) => '<div class="card p"><div class="t"><b>' + esc(x.n) + '</b><br><small>Drove ' + x.c + ' time' + (x.c === 1 ? '' : 's') + (x.last ? ' · last ' + short(x.last) : '') + '</small></div><button data-d="' + i + '">Drove</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
}
const drove = (x) => { x.c++; x.last = Date.now(); keep('carpool', s); render(); };
$('drove').onclick = () => { const n = next(); if (n) drove(n); };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.d && s[d.d]) drove(s[d.d]); if (d.x && confirm('Remove ' + s[d.x].n + '?')) { s.splice(d.x, 1); keep('carpool', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; const min = s.length ? Math.min(...s.map((x) => x.c)) : 0; s.push({ n, c: min, last: 0 }); $('n').value = ''; keep('carpool', s); render(); };
render();`,
    });

  A('contacts', 'people', 'Emergency Contacts', 'phone', '#d93f4c', 'Who to call, one tap away.',
    'The numbers that matter in a hurry: family, neighbours, the doctor, the school, poison control. Tap a number to call it.',
    'emergency contacts phone numbers call family doctor school neighbor poison control ice',
    records({ key: 'contacts', title: 'Emergency Contacts', fields: [['n', 'Who, e.g. Grandma'], ['p', 'Phone', 'tel'], ['note', 'Note']], count: 'Tap a number to call.', empty: 'Add the first number.',
      seed: [{ n: 'Sam (mobile)', p: '555-0142', note: '' }, { n: 'Rosa next door', p: '555-0199', note: 'Has a spare key' }, { n: 'Dr. Patel', p: '555-0110', note: 'Pediatrician' }, { n: 'Poison Control', p: '1-800-222-1222', note: 'US, 24 hours' }, { n: 'School office', p: '555-0175', note: '' }] }));

  A('secretsanta', 'people', 'Secret Santa', 'gift', '#178a4e', 'Draw names, and nobody gets themselves.',
    'Add everyone in the gift exchange and draw names. Nobody gets themselves, and each person taps their own name to see who they’re buying for, one at a time.',
    'secret santa gift exchange draw names christmas holiday office party white elephant',
    {
      css: `${big}.big b{font-size:34px}.p{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px}.p .t{flex:1}.p small{color:var(--mute)}.seen{opacity:.55}.add input{min-width:0}.r{display:flex;gap:10px;margin-top:12px}.r button{flex:1}`,
      body: `<h1>Secret Santa</h1><div class="mute" id="sub"></div><div class="card big" id="reveal" style="display:none"><span class="mute" id="who"></span><b id="got"></b><button id="hide">Hide it and pass the phone</button></div>
<div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Add a person"><button class="primary">Add</button></form><div class="r"><button class="primary" id="draw">Draw names</button><button id="clear">Clear the draw</button></div>`,
      js: `let s = load('secretsanta', { p: ['Maya', 'Theo', 'Priya', 'Jon', 'Rosa', 'Dev'], to: null, seen: [] });
function render() {
  $('sub').textContent = s.to ? 'Names are drawn. Each person taps their own name.' : s.p.length + ' people. Add everyone, then draw.';
  $('list').innerHTML = s.p.map((n, i) => '<div class="card p' + (s.seen.includes(i) ? ' seen' : '') + '"><div class="t"><b>' + esc(n) + '</b>' + (s.to ? '<br><small>' + (s.seen.includes(i) ? 'Has looked' : 'Hasn’t looked yet') + '</small>' : '') + '</div>' + (s.to ? '<button data-v="' + i + '">See mine</button>' : '<button class="x" data-x="' + i + '" aria-label="Remove">✕</button>') + '</div>').join('');
  $('draw').style.display = s.to ? 'none' : ''; $('clear').style.display = s.to ? '' : 'none';
}
function draw() { const n = s.p.length; let o; do { o = [...Array(n).keys()].sort(() => Math.random() - 0.5); } while (o.some((x, i) => x === i)); return o; }
$('draw').onclick = () => { if (s.p.length < 3) return alert('Add at least three people.'); s.to = draw(); s.seen = []; keep('secretsanta', s); render(); };
$('clear').onclick = () => { if (confirm('Clear the draw and start again?')) { s.to = null; s.seen = []; keep('secretsanta', s); render(); } };
$('list').onclick = (e) => { const d = e.target.dataset; if (d.v) { const i = +d.v; if (s.seen.includes(i) && !confirm(s.p[i] + ' has already looked. Show it again?')) return; $('who').textContent = s.p[i] + ', you’re buying for'; $('got').textContent = s.p[s.to[i]]; $('reveal').style.display = ''; $('list').style.display = 'none'; if (!s.seen.includes(i)) s.seen.push(i); keep('secretsanta', s); } if (d.x) { s.p.splice(d.x, 1); keep('secretsanta', s); render(); } };
$('hide').onclick = () => { $('reveal').style.display = 'none'; $('list').style.display = ''; render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n || s.to) return; s.p.push(n); $('n').value = ''; keep('secretsanta', s); render(); };
render();`,
    });

  A('homework', 'people', 'Homework', 'graduation-cap', '#4338ca', 'Math worksheet due tomorrow.',
    'Assignments and tests with their due dates, soonest first. Tick them off when they’re handed in. Works for kids, or for your own classes.',
    'homework assignments school class due dates tests exams study students kids planner',
    records({ key: 'homework', title: 'Homework', fields: [['n', 'Assignment'], ['c', 'Class'], ['d', 'Due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Handed in' }, count: '# assignments', empty: 'No homework. Nice.',
      seed: [{ n: 'Fractions worksheet', c: 'Math', d: D(1), done: 0 }, { n: 'Book report', c: 'English', d: D(6), done: 0 }, { n: 'Volcano project', c: 'Science', d: D(12), done: 0 }, { n: 'Spelling test', c: 'English', d: D(-2), done: 1 }] }));

  A('partyplan', 'people', 'Party Planner', 'party-popper', '#e4532c', 'Two weeks out, one week out, the day.',
    'A checklist for hosting a party, from sending invites to cleaning up. Tick it off as you go and add anything specific to yours.',
    'party planner planning host hosting birthday checklist invites food decorations event',
    checklist({ key: 'partyplan', title: 'Party Planner', sub: 'From invites to clean-up.', sections: [
      ['Two weeks before', ['Pick the date and time', 'Send the invites', 'Plan the food and drinks']],
      ['A few days before', ['Shop for food and drinks', 'Get decorations', 'Make a playlist', 'Clean the house']],
      ['On the day', ['Set up decorations', 'Prep the food', 'Ice the drinks', 'Put out a spot for coats']],
      ['After', ['Clean up', 'Send thank-yous']]] }));

  /* ---------------- Out and about ---------------- */

  A('travelbudget', 'out', 'Travel Budget', 'map', '#0e7490', '€310 spent, $340 at today’s rate.',
    'Track spending on a trip in the local currency. Set the exchange rate once, and it shows each purchase and the total in your own money, against your budget.',
    'travel budget trip vacation holiday spending money currency exchange rate abroad expenses',
    {
      css: `${big}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:12px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}.over{color:#b8441f}${fieldCss}.amt{text-align:right;font-size:14px;color:var(--mute)}.amt b{display:block;color:var(--fg);font-size:17px}.add input{min-width:0}`,
      body: `<h1>Travel Budget</h1><div class="card big"><span class="mute">Spent so far</span><b id="sp"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="sub"></span></div>
<div class="fl"><label>Local currency<input id="cur"></label><label>1 dollar buys<input id="rate" type="number" step="any" min="0"></label><label class="w">Budget in dollars<input id="bud" type="number" step="1" min="0"></label></div>
<form class="add" id="f"><input id="n" placeholder="What"><input id="a" type="number" step="0.01" min="0" placeholder="Local amount" style="flex:0 0 130px"><button class="primary">Add</button></form><div class="list" id="list"></div>`,
      js: money + `let s = load('travelbudget', { cur: '€', rate: 0.92, bud: 1500, items: [{ n: 'Hotel deposit', a: 180, at: +daysAgo(1) }, { n: 'Dinner', a: 64, at: +daysAgo(1) }, { n: 'Museum tickets', a: 34, at: +daysAgo(0) }, { n: 'Train', a: 32, at: +daysAgo(0) }] });
const usd = (a) => a / (s.rate || 1);
function render() {
  ['cur', 'rate', 'bud'].forEach((k) => { if (document.activeElement !== $(k)) $(k).value = s[k]; });
  const loc = s.items.reduce((a, x) => a + x.a, 0), us = usd(loc);
  $('sp').textContent = $$(us); $('sp').className = us > s.bud ? 'over' : ''; $('bar').style.width = Math.min(1, s.bud ? us / s.bud : 0) * 100 + '%';
  $('sub').textContent = esc(s.cur) + loc.toFixed(2) + ' · ' + (us > s.bud ? $$(us - s.bud) + ' over budget' : $$(s.bud - us) + ' left of ' + $$(s.bud));
  $('list').innerHTML = s.items.slice().reverse().map((x) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + short(x.at) + '</small></div><div class="amt"><b>' + esc(s.cur) + x.a.toFixed(2) + '</b>' + $$(usd(x.a)) + '</div><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join('');
}
['cur', 'rate', 'bud'].forEach((k) => ($(k).oninput = () => { s[k] = k === 'cur' ? $(k).value : +$(k).value || 0; keep('travelbudget', s); render(); }));
$('list').onclick = (e) => { const at = e.target.dataset.at; if (at) { s.items = s.items.filter((x) => x.at !== +at); keep('travelbudget', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim() || 'Spent', a = +$('a').value; if (!a) return; s.items.push({ n, a, at: Date.now() }); $('n').value = $('a').value = ''; keep('travelbudget', s); render(); };
render();`,
    });

  A('visited', 'out', 'Places Visited', 'mountain', '#3f7d3a', '14 countries, 23 states.',
    'Every country, state or city you’ve been to, with when and a note. Grouped by country so the list doubles as a travel diary.',
    'travel places visited countries states cities been map trips list diary',
    records({ key: 'visited', title: 'Places Visited', fields: [['n', 'Place, e.g. Kyoto'], ['c', 'Country'], ['y', 'Year'], ['note', 'Note']], group: 'c', sort: { k: 'y', desc: true }, count: '# places', empty: 'Add somewhere you’ve been.',
      seed: [{ n: 'Lisbon', c: 'Portugal', y: '2025', note: 'Tram 28, pastéis de nata' }, { n: 'Porto', c: 'Portugal', y: '2025', note: '' }, { n: 'Kyoto', c: 'Japan', y: '2023', note: 'Temples at sunrise' }, { n: 'Chicago', c: 'United States', y: '2024', note: 'Architecture boat tour' }, { n: 'Montreal', c: 'Canada', y: '2022', note: '' }] }));

  A('winenotes', 'out', 'Wine Notes', 'star', '#a63fc9', 'That Rioja you liked: 4 stars.',
    'Remember the wines you’ve tried, with where you had them, a star rating and a short note. Next time you’re in the shop, you know what to buy again.',
    'wine notes tasting rating ratings red white beer list liked remember drinks',
    records({ key: 'winenotes', title: 'Wine Notes', fields: [['n', 'Wine'], ['r', 'Stars, 1–5', 'stars'], ['p', 'Price $', 'money'], ['note', 'Note']], sort: { k: 'r', desc: true }, count: '# wines', empty: 'Add a wine you tried.',
      seed: [{ n: 'Rioja Crianza 2019', r: 4, p: 16, note: 'Smooth, great with steak' }, { n: 'Sancerre', r: 5, p: 28, note: 'Crisp, the one from Jo’s dinner' }, { n: 'House Pinot Grigio', r: 2, p: 9, note: 'Too sweet' }] }));

  A('tickets', 'out', 'Tickets', 'music', '#c2417a', 'Concert Friday, Section 112, Row F.',
    'Concert, game and show tickets in one place, with the date, seats and confirmation number. Upcoming first, past ones fade out.',
    'tickets concert game show theater event seats confirmation booking upcoming',
    records({ key: 'tickets', title: 'Tickets', fields: [['n', 'Event'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['seat', 'Seats'], ['conf', 'Confirmation #']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# tickets', empty: 'Add your next event.',
      seed: [{ n: 'Taylor & the Lights concert', d: D(8), t: '19:30', seat: 'Sec 112, Row F, 7–8', conf: 'TX4K29' }, { n: 'Hockey game', d: D(23), t: '19:00', seat: 'Sec 210, Row C', conf: 'GM88213' }, { n: 'The Nutcracker', d: D(-6), t: '14:00', seat: 'Balcony, Row A', conf: 'NB2210' }] }));

  A('golf', 'out', 'Golf Scorecard', 'flag', '#178a4e', '+6 through 9 holes.',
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

  /* ---------------- Handy tools ---------------- */

  A('stopwatch', 'tools', 'Stopwatch', 'timer', '#3f3f46', 'Start, lap, stop.',
    'A simple stopwatch with laps. It keeps running even if you leave the app and come back.',
    'stopwatch timer lap laps time race running stop watch',
    {
      css: `${big}.big b{font-size:60px;font-variant-numeric:tabular-nums}.r{display:flex;gap:10px;margin-top:14px}.r button{flex:1}.lap{display:flex;justify-content:space-between;padding:12px 16px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Stopwatch</h1><div class="card big"><b id="t">0:00.0</b></div><div class="r"><button class="primary" id="go">Start</button><button id="lap">Lap</button><button id="reset">Reset</button></div><div class="list" id="list"></div>`,
      js: `let s = load('stopwatch', { start: null, acc: 0, laps: [] }), raf = 0;
const el = () => s.acc + (s.start ? Date.now() - s.start : 0);
const fmt = (ms) => { const t = Math.floor(ms / 100), m = Math.floor(t / 600), sec = Math.floor((t % 600) / 10); return m + ':' + String(sec).padStart(2, '0') + '.' + (t % 10); };
function show() { $('t').textContent = fmt(el()); $('go').textContent = s.start ? 'Stop' : el() ? 'Resume' : 'Start';
  $('list').innerHTML = s.laps.map((l, i) => '<div class="card lap"><span class="mute">Lap ' + (s.laps.length - i) + '</span><span>' + fmt(l - (s.laps[i + 1] || 0)) + '</span><span class="mute">' + fmt(l) + '</span></div>').join(''); }
function loop() { $('t').textContent = fmt(el()); raf = requestAnimationFrame(loop); }
$('go').onclick = () => { if (s.start) { s.acc = el(); s.start = null; cancelAnimationFrame(raf); } else { s.start = Date.now(); loop(); } keep('stopwatch', s); show(); };
$('lap').onclick = () => { if (s.start) { s.laps.unshift(el()); keep('stopwatch', s); show(); } };
$('reset').onclick = () => { s = { start: null, acc: 0, laps: [] }; cancelAnimationFrame(raf); keep('stopwatch', s); show(); };
show(); if (s.start) loop();`,
    });

  A('tally', 'tools', 'Tally Counter', 'hash', '#0f8a7e', 'Count anything with a tap.',
    'Big tap-to-count buttons for anything: laps, people through the door, rows knitted. Keep several counters at once.',
    'tally counter count clicker counting tap people laps rows knitting score',
    {
      css: `.c{padding:16px}.c .h{display:flex;justify-content:space-between;align-items:center}.c b.n{font:600 44px var(--serif);font-variant-numeric:tabular-nums}.c .r{display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:10px}.c .r button.primary{font-size:24px}.add input{min-width:0}`,
      body: `<h1>Tally Counter</h1><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="New counter"><button class="primary">Add</button></form>`,
      js: `let s = load('tally', [{ n: 'Laps', v: 7 }, { n: 'Rows knitted', v: 42 }]);
function render() { $('list').innerHTML = s.map((c, i) => '<div class="card c"><div class="h"><span><b>' + esc(c.n) + '</b><br><button class="x" data-z="' + i + '" style="padding:4px 0;min-height:30px">Reset</button> <button class="x" data-x="' + i + '" style="padding:4px 0;min-height:30px">Remove</button></span><b class="n">' + c.v + '</b></div><div class="r"><button data-m="' + i + '">–1</button><button class="primary" data-p="' + i + '">+1</button></div></div>').join('') || '<p class="empty">Add a counter.</p>'; }
$('list').onclick = (e) => { const d = e.target.dataset; if (d.p && s[d.p]) s[d.p].v++; if (d.m && s[d.m]) s[d.m].v = Math.max(0, s[d.m].v - 1); if (d.z && s[d.z] && confirm('Reset ' + s[d.z].n + ' to zero?')) s[d.z].v = 0; if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('tally', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, v: 0 }); $('n').value = ''; keep('tally', s); render(); };
render();`,
    });

  A('coin', 'tools', 'Coin Flip', 'coins', '#ca8a04', 'Heads or tails?',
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

  A('dice', 'tools', 'Dice Roller', 'dice-5', '#d93f4c', 'Lost the dice? Roll here.',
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

  A('randomnum', 'tools', 'Random Number', 'sparkles', '#6550e8', 'Pick a number from 1 to 100.',
    'Pick a random number between any two numbers. Handy for raffles, games and settling who goes first.',
    'random number generator pick raffle lottery draw range',
    calc('Random Number', '', `<label>From<input id="a" type="number"></label><label>To<input id="b" type="number"></label>`, `<div class="main" style="justify-content:center;font-size:64px;border:0;margin:0" id="r">?</div><button class="primary" id="go" style="width:100%;margin-top:10px">Pick a number</button><div class="mute" style="justify-content:center;font-size:14px" id="hist"></div>`,
      `let s = load('randomnum', { a: 1, b: 100, h: [] });
$('a').value = s.a; $('b').value = s.b; $('hist').textContent = s.h.length ? 'Before: ' + s.h.join(', ') : '';
$('go').onclick = () => { s.a = Math.round(+$('a').value); s.b = Math.round(+$('b').value); const lo = Math.min(s.a, s.b), hi = Math.max(s.a, s.b), r = lo + Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) * (hi - lo + 1)); $('r').textContent = r; s.h = [r].concat(s.h).slice(0, 10); $('hist').textContent = 'Before: ' + s.h.slice(1).join(', '); keep('randomnum', s); };`));

  A('teams', 'tools', 'Team Picker', 'users', '#2f6fe4', 'Split the group into fair, random teams.',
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

  A('percent', 'tools', 'Percent Calculator', 'calculator', '#4338ca', 'What’s 15% of 80? 80 is what % of 200?',
    'The three percentage questions everyone asks: what’s X% of a number, what percent one number is of another, and the percent change between two numbers.',
    'percent percentage calculator increase decrease change math of what',
    {
      css: `.q{padding:14px 16px;margin-top:14px}.q .r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.q input{width:90px;padding:10px}.q b{font:600 24px var(--serif);display:block;margin-top:8px;color:var(--accent)}`,
      body: `<h1>Percent Calculator</h1>
<div class="card q"><div class="r">What is <input id="a1" type="number" step="any" value="15">% of <input id="a2" type="number" step="any" value="80">?</div><b id="r1"></b></div>
<div class="card q"><div class="r"><input id="b1" type="number" step="any" value="80"> is what % of <input id="b2" type="number" step="any" value="200">?</div><b id="r2"></b></div>
<div class="card q"><div class="r">From <input id="c1" type="number" step="any" value="50"> to <input id="c2" type="number" step="any" value="65"></div><b id="r3"></b></div>`,
      js: `const v = (id) => parseFloat($(id).value), f = (n) => (isFinite(n) ? Math.round(n * 100) / 100 : '–').toLocaleString();
function calc() { $('r1').textContent = f((v('a1') / 100) * v('a2')); $('r2').textContent = f((v('b1') / v('b2')) * 100) + '%'; const c = ((v('c2') - v('c1')) / v('c1')) * 100; $('r3').textContent = (c > 0 ? 'Up ' : c < 0 ? 'Down ' : '') + f(Math.abs(c)) + '%'; }
document.querySelectorAll('input').forEach((i) => (i.oninput = calc)); calc();`,
    });

  A('discount', 'tools', 'Sale Price', 'tag', '#e4532c', '30% off $79.99 is $55.99.',
    'Type the price and the discount to see what you’ll actually pay and how much you save, with sales tax if you like.',
    'sale price discount percent off calculator shopping save savings tax coupon',
    calc('Sale Price', '', `<label>Price, $<input id="p" type="number" step="0.01" min="0"></label><label>Percent off<input id="d" type="number" step="any" min="0" max="100"></label><label class="w">Sales tax %, optional<input id="t" type="number" step="any" min="0"></label>`,
      `<div><span class="mute">You save</span><span id="sv"></span></div><div><span class="mute">Tax</span><span id="tx"></span></div><div class="main"><span>You pay</span><span id="pay"></span></div>`,
      money + `let s = load('discount', { p: 79.99, d: 30, t: 0 });
['p', 'd', 't'].forEach((k) => { $(k).value = s[k] || ''; $(k).oninput = () => { s[k] = +$(k).value || 0; keep('discount', s); calc(); }; });
function calc() { const sale = s.p * (1 - s.d / 100), tax = sale * (s.t / 100); $('sv').textContent = $$(s.p - sale); $('tx').textContent = $$(tax); $('pay').textContent = $$(sale + tax); }
calc();`));

  A('loan', 'tools', 'Loan Calculator', 'chart-line', '#178a4e', '$25,000 over 5 years at 6%: $483/mo.',
    'Work out the monthly payment on a car loan, mortgage or personal loan, and how much interest you’ll pay in total.',
    'loan calculator mortgage car loan payment monthly interest rate apr finance borrow',
    calc('Loan Calculator', '', `<label>Amount, $<input id="a" type="number" step="100" min="0"></label><label>Interest rate, %<input id="r" type="number" step="0.01" min="0"></label><label class="w">Length, years<input id="y" type="number" step="0.5" min="0.5"></label>`,
      `<div class="main" style="border:0;margin:0;padding-top:0"><span>Monthly</span><span id="m"></span></div><div><span class="mute">Total paid</span><span id="tp"></span></div><div><span class="mute">Total interest</span><span id="ti"></span></div>`,
      money + `let s = load('loan', { a: 25000, r: 6, y: 5 });
['a', 'r', 'y'].forEach((k) => { $(k).value = s[k]; $(k).oninput = () => { s[k] = +$(k).value || 0; keep('loan', s); calc(); }; });
function calc() { const n = s.y * 12, i = s.r / 1200, m = !n ? 0 : i ? (s.a * i) / (1 - Math.pow(1 + i, -n)) : s.a / n; $('m').textContent = $$(m); $('tp').textContent = $$(m * n); $('ti').textContent = $$(m * n - s.a); }
calc();`));

  A('datediff', 'tools', 'Days Between Dates', 'calendar', '#0e7490', 'How many days until, or since?',
    'Pick two dates to see the days, weeks and months between them. Also tells you how old someone is, or how long ago something was.',
    'days between dates calculator how many days until since age date difference weeks months',
    calc('Days Between Dates', '', `<label>From<input id="a" type="date"></label><label>To<input id="b" type="date"></label>`,
      `<div class="main" style="border:0;margin:0;padding-top:0"><span>Days</span><span id="d"></span></div><div><span class="mute">Weeks</span><span id="w"></span></div><div><span class="mute">Months and days</span><span id="m"></span></div><div><span class="mute">Years</span><span id="y"></span></div>`,
      `let s = load('datediff', { a: dayKey(), b: '${D(100)}' });
$('a').value = s.a; $('b').value = s.b;
['a', 'b'].forEach((k) => ($(k).onchange = () => { s[k] = $(k).value; keep('datediff', s); calc(); }));
function calc() { if (!s.a || !s.b) return; let a = toDate(s.a), b = toDate(s.b); if (b < a) [a, b] = [b, a]; const d = daysBetween(a, b);
  let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(); if (b.getDate() < a.getDate()) m--; const rest = daysBetween(new Date(a.getFullYear(), a.getMonth() + m, a.getDate()), b);
  $('d').textContent = d.toLocaleString(); $('w').textContent = Math.floor(d / 7) + (d % 7 ? ' and ' + dd(d % 7) : ''); $('m').textContent = m + ' months, ' + dd(rest); $('y').textContent = (d / 365.25).toFixed(2); }
calc();`));

  A('bmi', 'tools', 'BMI Calculator', 'scale', '#d93f4c', 'Height and weight to body mass index.',
    'Type your height and weight to get your body mass index and the standard range it falls in. A rough guide only: BMI doesn’t account for muscle or build.',
    'bmi body mass index calculator weight height health obesity range',
    calc('BMI Calculator', 'Feet, inches and pounds.', `<label>Feet<input id="ft" type="number" min="0"></label><label>Inches<input id="in" type="number" min="0" step="any"></label><label class="w">Weight, lb<input id="lb" type="number" min="0" step="any"></label>`,
      `<div class="main" style="border:0;margin:0;padding-top:0"><span>BMI</span><span id="b"></span></div><div><span class="mute">Range</span><span id="r"></span></div><div class="mute" style="font-size:13px;display:block">Under 18.5 underweight · 18.5–24.9 healthy · 25–29.9 overweight · 30 and over obese</div>`,
      `let s = load('bmi', { ft: 5, in: 9, lb: 165 });
['ft', 'in', 'lb'].forEach((k) => { $(k).value = s[k]; $(k).oninput = () => { s[k] = +$(k).value || 0; keep('bmi', s); calc(); }; });
function calc() { const h = s.ft * 12 + s.in, b = h ? (703 * s.lb) / (h * h) : 0; $('b').textContent = b ? b.toFixed(1) : '–'; $('r').textContent = !b ? '' : b < 18.5 ? 'Underweight' : b < 25 ? 'Healthy weight' : b < 30 ? 'Overweight' : 'Obese'; }
calc();`));

  A('pace', 'tools', 'Pace Calculator', 'footprints', '#ea580c', 'What pace for a sub-30 5K?',
    'For runners: type a distance and a finish time to get your pace per mile and per kilometre, or pick a race to plan for.',
    'pace calculator running run race 5k 10k half marathon marathon per mile km speed time',
    calc('Pace Calculator', '', `<label class="w">Distance<select id="race"><option value="3.10686">5K</option><option value="6.21371">10K</option><option value="13.1094">Half marathon</option><option value="26.2188">Marathon</option><option value="1">1 mile</option><option value="0">Other…</option></select></label><label>Miles<input id="mi" type="number" step="any" min="0"></label><label>Finish time<input id="t" placeholder="h:mm:ss or mm:ss"></label>`,
      `<div class="main" style="border:0;margin:0;padding-top:0"><span>Per mile</span><span id="pm"></span></div><div><span class="mute">Per km</span><span id="pk"></span></div><div><span class="mute">Speed</span><span id="sp"></span></div>`,
      `let s = load('pace', { mi: 3.10686, t: '28:30' });
const secs = (t) => t.split(':').reduce((a, x) => a * 60 + (+x || 0), 0);
const clock = (x) => { x = Math.round(x); const h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60), r = x % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(r).padStart(2, '0'); };
$('mi').value = +s.mi.toFixed(2); $('t').value = s.t; const o = [...$('race').options].find((x) => Math.abs(+x.value - s.mi) < 0.001); $('race').value = o ? o.value : '0';
$('race').onchange = () => { if (+$('race').value) { s.mi = +$('race').value; $('mi').value = +s.mi.toFixed(2); keep('pace', s); calc(); } };
$('mi').oninput = () => { s.mi = +$('mi').value || 0; $('race').value = '0'; keep('pace', s); calc(); };
$('t').oninput = () => { s.t = $('t').value; keep('pace', s); calc(); };
function calc() { const sec = secs(s.t); if (!sec || !s.mi) { $('pm').textContent = $('pk').textContent = $('sp').textContent = '–'; return; } $('pm').textContent = clock(sec / s.mi); $('pk').textContent = clock(sec / (s.mi * 1.60934)); $('sp').textContent = (s.mi / (sec / 3600)).toFixed(1) + ' mph'; }
calc();`));

  A('currency', 'tools', 'Currency Converter', 'globe', '#0f8a7e', 'Dollars to euros at your own rate.',
    'Convert between dollars and another currency at a rate you set (check today’s rate once, then use it offline all trip). Quick buttons for common amounts.',
    'currency converter exchange rate dollars euros pounds yen money travel convert',
    {
      css: `${fieldCss}.big{text-align:center;padding:20px 16px;margin-top:18px}.big b{display:block;font:600 40px var(--serif)}.sw{width:100%;margin-top:10px}.qk{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:16px}.qk div{padding:10px 4px;text-align:center;font-size:14px}.qk b{display:block}`,
      body: `<h1>Currency Converter</h1><div class="fl"><label>Currency code<input id="c"></label><label id="rl">1 USD =<input id="r" type="number" step="any" min="0"></label><label class="w" id="al">Amount<input id="a" type="number" step="any" min="0"></label></div>
<div class="card big"><span class="mute" id="from"></span><b id="out"></b></div><button class="sw" id="sw">Swap direction</button><div class="qk" id="qk"></div><p class="mute" style="font-size:13px">Rates change daily. Set the rate from your bank or a news site.</p>`,
      js: `let s = load('currency', { c: 'EUR', r: 0.92, a: 50, back: false });
const f = (n, c) => { try { return n.toLocaleString(undefined, { style: 'currency', currency: c }); } catch { return n.toFixed(2) + ' ' + c; } };
function render() {
  ['c', 'r', 'a'].forEach((k) => { if (document.activeElement !== $(k)) $(k).value = s[k]; }); $('rl').firstChild.textContent = '1 USD = '; const C = (s.c || 'EUR').toUpperCase();
  const conv = (x) => (s.back ? x / (s.r || 1) : x * s.r), [fc, tc] = s.back ? [C, 'USD'] : ['USD', C];
  $('from').textContent = f(+s.a || 0, fc) + ' is'; $('out').textContent = f(conv(+s.a || 0), tc);
  $('qk').innerHTML = [1, 5, 10, 20, 50, 100, 200, 500].map((x) => '<div class="card"><b>' + f(x, fc).replace(/\\.00$/, '') + '</b>' + f(conv(x), tc) + '</div>').join('');
}
['c', 'r', 'a'].forEach((k) => ($(k).oninput = () => { s[k] = k === 'c' ? $(k).value.trim().slice(0, 3) : +$(k).value || 0; keep('currency', s); render(); }));
$('sw').onclick = () => { s.back = !s.back; keep('currency', s); render(); };
render();`,
    });

  A('units', 'tools', 'Unit Converter', 'ruler', '#a16207', 'Miles to km, pounds to kilos, °F to °C.',
    'Convert length, weight, temperature, speed and volume. Type a number and it shows it in every other unit of the same kind.',
    'unit converter convert units metric imperial miles km feet meters inches cm pounds kg fahrenheit celsius',
    {
      css: `${seg}${sel}.top{display:flex;gap:8px;margin-top:16px}.top input{flex:1;min-width:0}.top select{width:150px}.res{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.res div{padding:14px}.res b{display:block;font:600 22px var(--serif)}.res small{color:var(--mute)}`,
      body: `<h1>Unit Converter</h1><div class="seg" id="k"></div><div class="top"><input id="v" type="number" step="any" aria-label="Amount"><select id="u"></select></div><div class="res" id="res"></div>`,
      js: `const K = { Length: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 }, Weight: { g: 1, kg: 1000, oz: 28.3495, lb: 453.592, stone: 6350.29 }, Temp: { '°F': 0, '°C': 0, K: 0 }, Speed: { 'mph': 0.44704, 'km/h': 0.277778, 'm/s': 1, knots: 0.514444 }, Volume: { ml: 1, l: 1000, 'fl oz': 29.5735, cup: 236.588, pint: 473.176, quart: 946.353, gallon: 3785.41 } };
let s = load('units', { k: 'Length', u: 'mi', v: 1 });
const fmt = (n) => (Math.abs(n) >= 1000 ? Math.round(n).toLocaleString() : Math.abs(n) >= 1 ? (Math.round(n * 100) / 100).toLocaleString() : (+n.toPrecision(3)).toString());
const toC = (v, u) => (u === '°C' ? v : u === '°F' ? ((v - 32) * 5) / 9 : v - 273.15), fromC = (c, u) => (u === '°C' ? c : u === '°F' ? (c * 9) / 5 + 32 : c + 273.15);
function render() {
  $('k').innerHTML = Object.keys(K).map((k) => '<button data-k="' + k + '" class="' + (k === s.k ? 'on' : '') + '">' + k + '</button>').join('');
  $('u').innerHTML = Object.keys(K[s.k]).map((u) => '<option' + (u === s.u ? ' selected' : '') + '>' + u + '</option>').join('');
  if (document.activeElement !== $('v')) $('v').value = s.v;
  const U = K[s.k], v = +s.v || 0;
  $('res').innerHTML = Object.keys(U).filter((u) => u !== s.u).map((u) => '<div class="card"><b>' + fmt(s.k === 'Temp' ? fromC(toC(v, s.u), u) : (v * U[s.u]) / U[u]) + '</b><small>' + u + '</small></div>').join('');
}
$('k').onclick = (e) => { const k = e.target.dataset.k; if (k) { s.k = k; s.u = Object.keys(K[k])[0]; keep('units', s); render(); } };
$('u').onchange = () => { s.u = $('u').value; keep('units', s); render(); };
$('v').oninput = () => { s.v = $('v').value; keep('units', s); render(); };
render();`,
    });

  A('fuelcost', 'tools', 'Trip Fuel Cost', 'car', '#2f6fe4', '340 miles at 30 mpg: about $41.',
    'How much will the drive cost in gas? Type the distance, your car’s miles per gallon and the gas price. Split it between passengers too.',
    'trip fuel cost gas road trip drive calculator mpg gallons price split passengers',
    calc('Trip Fuel Cost', '', `<label>Miles<input id="mi" type="number" min="0" step="any"></label><label>Car’s mpg<input id="mpg" type="number" min="1" step="any"></label><label>Gas price, $/gal<input id="p" type="number" min="0" step="0.01"></label><label>People splitting<input id="n" type="number" min="1"></label><label class="w" style="display:flex;align-items:center;gap:8px;color:var(--fg)"><input id="rt" type="checkbox" style="width:22px;height:22px;margin:0;accent-color:var(--accent)"> Round trip</label>`,
      `<div><span class="mute">Gallons</span><span id="g"></span></div><div class="main"><span>Gas cost</span><span id="c"></span></div><div><span class="mute">Each person</span><span id="e"></span></div>`,
      money + `let s = load('fuelcost', { mi: 340, mpg: 30, p: 3.6, n: 2, rt: false });
['mi', 'mpg', 'p', 'n'].forEach((k) => { $(k).value = s[k]; $(k).oninput = () => { s[k] = +$(k).value || 0; keep('fuelcost', s); calc(); }; });
$('rt').checked = s.rt; $('rt').onchange = () => { s.rt = $('rt').checked; keep('fuelcost', s); calc(); };
function calc() { const g = (s.mi * (s.rt ? 2 : 1)) / (s.mpg || 1), c = g * s.p; $('g').textContent = g.toFixed(1); $('c').textContent = $$(c); $('e').textContent = $$(c / Math.max(1, s.n)); }
calc();`));

  A('sleepcalc', 'tools', 'Bedtime Calculator', 'moon', '#4338ca', 'Up at 6:30? Try bed at 10:45.',
    'Tell it when you need to get up and it suggests bedtimes that line up with full 90-minute sleep cycles, allowing about 15 minutes to fall asleep. Or see when to wake if you go to bed now.',
    'sleep calculator bedtime wake up cycles rem alarm when to sleep rest',
    {
      css: `${fieldCss}${seg}.opts{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:16px}.opts div{padding:14px;text-align:center}.opts b{display:block;font:600 24px var(--serif)}.opts small{color:var(--mute)}.opts .best{box-shadow:inset 0 0 0 2px var(--accent)}`,
      body: `<h1>Bedtime Calculator</h1><div class="seg" id="m"></div><div class="fl" id="wk"><label class="w">I need to wake up at<input id="w" type="time"></label></div><div class="opts" id="o"></div><p class="mute" style="font-size:13px">Based on 90-minute cycles plus 15 minutes to fall asleep. Most adults need 5 or 6 cycles.</p>`,
      js: `let s = load('sleepcalc', { m: 'wake', w: '06:30' });
const hm = (d) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
function render() {
  $('m').innerHTML = [['wake', 'I need to wake at…'], ['now', 'Going to bed now']].map(([k, n]) => '<button data-m="' + k + '" class="' + (k === s.m ? 'on' : '') + '">' + n + '</button>').join('');
  $('wk').style.display = s.m === 'wake' ? '' : 'none'; $('w').value = s.w;
  let out = [];
  if (s.m === 'wake') { const [h, mi] = s.w.split(':'); const t = new Date(); t.setHours(+h, +mi, 0, 0); out = [6, 5, 4, 3].map((c) => [new Date(t - (c * 90 + 15) * 6e4), c]); }
  else out = [3, 4, 5, 6].map((c) => [new Date(Date.now() + (c * 90 + 15) * 6e4), c]);
  $('o').innerHTML = out.map(([d, c]) => '<div class="card' + (c === 5 || c === 6 ? ' best' : '') + '"><b>' + hm(d) + '</b><small>' + (s.m === 'wake' ? 'bed for ' : 'wake after ') + c + ' cycles, ' + (c * 1.5) + 'h</small></div>').join('');
}
$('m').onclick = (e) => { const m = e.target.dataset.m; if (m) { s.m = m; keep('sleepcalc', s); render(); } };
$('w').onchange = () => { if ($('w').value) { s.w = $('w').value; keep('sleepcalc', s); render(); } };
render();`,
    });

  return list;
}
