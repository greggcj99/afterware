import { moreApps } from './more-apps.js';
import { shelf3 } from './shelf-3.js';
import { shelf4 } from './shelf-4.js';
import { shelf5 } from './shelf-5.js';
import { shelf6 } from './shelf-6.js';
import { shelf7 } from './shelf-7.js';
import { shelf8 } from './shelf-8.js';
import { shelf9 } from './shelf-9.js';
import { shelf10 } from './shelf-10.js';
import { shelf11 } from './shelf-11.js';
import { shelf12 } from './shelf-12.js';
import { shelf13 } from './shelf-13.js';
import { shelf14 } from './shelf-14.js';
import { shelf15 } from './shelf-15.js';
import { shelf16 } from './shelf-16.js';
import { shelf17 } from './shelf-17.js';
import { shelf18 } from './shelf-18.js';
import { shelf19 } from './shelf-19.js';
import { shelf20 } from './shelf-20.js';
import { shelf21 } from './shelf-21.js';
import { shelf22 } from './shelf-22.js';
import { shelf23 } from './shelf-23.js';
import { shelf24 } from './shelf-24.js';
import { shelf25 } from './shelf-25.js';
import { shelf26 } from './shelf-26.js';
import { shelf27 } from './shelf-27.js';
import { shelf28 } from './shelf-28.js';
import { shelf29 } from './shelf-29.js';
import { shelf30 } from './shelf-30.js';
import { shelf31 } from './shelf-31.js';
import { shelf32 } from './shelf-32.js';
import { shelf33 } from './shelf-33.js';
import { shelf34 } from './shelf-34.js';
import { shelf35 } from './shelf-35.js';
import { shelf36 } from './shelf-36.js';
import { shelf37 } from './shelf-37.js';
import { shelf38 } from './shelf-38.js';
import { shelf39 } from './shelf-39.js';
import { shelf40 } from './shelf-40.js';
import { shelf41 } from './shelf-41.js';
import { shelf42 } from './shelf-42.js';
import { shelf43 } from './shelf-43.js';
import { shelf44 } from './shelf-44.js';
import { shelf45 } from './shelf-45.js';
import { shelf46 } from './shelf-46.js';
import { shelf47 } from './shelf-47.js';
import { shelf48 } from './shelf-48.js';
import { shelf49 } from './shelf-49.js';
import { shelf50 } from './shelf-50.js';
import { shelf51 } from './shelf-51.js';
import { shelf52 } from './shelf-52.js';
import { shelf53 } from './shelf-53.js';
import { shelf54 } from './shelf-54.js';
import { shelf55 } from './shelf-55.js';
import { shelf56 } from './shelf-56.js';
import { shelf57 } from './shelf-57.js';
import { shelf58 } from './shelf-58.js';
import { shelf59 } from './shelf-59.js';
import { shelf60 } from './shelf-60.js';
import { shelf61 } from './shelf-61.js';
import { shelf62 } from './shelf-62.js';
// Hand-written starter apps. Each is a complete app, exactly what the AI would produce.
// They are deliberately small, personal tools that no app store sells on their own:
// the point of Afterware is making the oddly specific thing you actually need.

const base = `
:root{color-scheme:light;--bg:#f3efe5;--fg:#23201b;--mute:rgba(35,32,27,.58);--card:#faf7f0;--rule:rgba(35,32,27,.13);--dot:rgba(35,32,27,.18);--accent:ACCENT;--serif:ui-serif,"New York","Iowan Old Style",Georgia,serif}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;min-height:100%;color:var(--fg);font:17px/1.4 -apple-system,system-ui,sans-serif}
html{background:var(--bg)}
body{background:var(--bg) radial-gradient(circle,var(--dot) 1px,transparent 1.3px) 0 0/22px 22px;padding:calc(env(safe-area-inset-top) + 22px) 20px calc(env(safe-area-inset-bottom) + 20px)}
h1{font:600 32px/1.1 var(--serif);margin:0 0 6px;letter-spacing:-.01em}
.mute{color:var(--mute)}
button{font:inherit;border:0;border-radius:6px;padding:13px 18px;background:var(--card);color:var(--fg);min-height:48px;box-shadow:0 0 0 .5px rgba(35,32,27,.16),0 1px 0 rgba(60,40,20,.06),0 2px 5px -3px rgba(60,40,20,.22)}
button:active{transform:translateY(1px);box-shadow:0 0 0 .5px rgba(35,32,27,.16)}
button.primary{background:var(--accent);color:#fff;font-weight:600;box-shadow:0 1px 0 rgba(60,40,20,.1),0 3px 6px -3px rgba(40,25,10,.4)}
input{font:inherit;font-size:17px;width:100%;padding:13px 14px;border-radius:4px 4px 0 0;border:0;border-bottom:1px solid var(--rule);background:var(--card);color:var(--fg);outline:none}
input:focus{border-bottom-color:var(--accent)}
.card{background:var(--card);border-radius:6px;box-shadow:0 0 0 .5px rgba(35,32,27,.16),0 1px 0 rgba(60,40,20,.06),0 2px 6px -4px rgba(60,40,20,.25)}
.list{display:flex;flex-direction:column;gap:10px;margin-top:18px}
.item{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px}
.item .t{flex:1;min-width:0}.item .t b{display:block;font-weight:600}.item .t small{color:var(--mute);font-size:14px}
.add{display:flex;gap:8px;margin-top:18px}.add input{flex:1}
.empty{color:var(--mute);text-align:center;margin:40px 0;font-family:var(--serif);font-style:italic}
.x{background:none;box-shadow:none;color:var(--mute);min-height:40px;padding:8px 10px}
`;

const blank = `<!-- afterware {"name":"New App","icon":"sparkles","color":"#3f3f46"} -->
<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>New App</title>
<style>
:root{color-scheme:light}
body{margin:0;min-height:100vh;display:grid;place-items:center;font:17px system-ui,-apple-system,sans-serif;
padding:env(safe-area-inset-top) 20px env(safe-area-inset-bottom)}
</style></head>
<body>
<h1>Hello.</h1>
<script>
// Your app starts here. localStorage works and is saved on this phone.
</script>
</body></html>`;


function doc(meta, accent, css, body, js) {
  return `<!-- afterware ${JSON.stringify(meta)} -->
<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${meta.name}</title>
<style>${base.replace('ACCENT', accent)}
${css}
</style></head>
<body>${body}
<script>
${js}
</script></body></html>`;
}


const lastTime = doc({ name: 'Last Time', icon: 'calendar-check', color: '#0f8a7e' }, '#0f8a7e', `
.age{font-variant-numeric:tabular-nums;text-align:right;min-width:64px}
.age b{display:block;font-size:24px;letter-spacing:-.02em;line-height:1}
.age small{color:var(--mute);font-size:12px}
.late .age b{color:#c2410c}`,
`<h1>Last Time</h1><div class="mute">When did I last… Tap “Done” when you do it again.</div>
<div class="list" id="list"></div>
<form class="add" id="f"><input id="what" placeholder="Water the plants" autocomplete="off"><button class="primary">Add</button></form>`,
`const DAY = 864e5;
let items = JSON.parse(localStorage.getItem('lasttime') || 'null') || [
  { name: 'Changed the sheets', at: Date.now() - 9 * DAY, every: 7 },
  { name: 'Called Grandma', at: Date.now() - 4 * DAY, every: 14 },
  { name: 'Cleaned the coffee machine', at: Date.now() - 31 * DAY, every: 30 },
];
function save(){ localStorage.setItem('lasttime', JSON.stringify(items)); render(); }
function render(){
  list.innerHTML = '';
  items.sort((a, b) => (b.every ? (Date.now() - b.at) / (b.every * DAY) : 0) - (a.every ? (Date.now() - a.at) / (a.every * DAY) : 0));
  items.forEach((it) => {
    const days = Math.floor((Date.now() - it.at) / DAY);
    const el = document.createElement('div');
    el.className = 'card item' + (it.every && days >= it.every ? ' late' : '');
    el.innerHTML = '<div class="t"><b></b><small></small></div><div class="age"><b></b><small></small></div><button class="primary">Done</button>';
    el.querySelector('.t b').textContent = it.name;
    el.querySelector('.t small').textContent = it.every ? 'Every ' + it.every + ' days' : 'Tap to set how often';
    el.querySelector('.age b').textContent = days === 0 ? 'Today' : days;
    el.querySelector('.age small').textContent = days === 0 ? '' : days === 1 ? 'day ago' : 'days ago';
    el.querySelector('button').onclick = () => { it.at = Date.now(); save(); };
    el.querySelector('.t').onclick = () => {
      const v = prompt('How often, in days? Leave empty for no reminder. Type “delete” to remove.', it.every || '');
      if (v === null) return;
      if (v.trim().toLowerCase() === 'delete') items = items.filter((x) => x !== it);
      else it.every = parseInt(v) > 0 ? parseInt(v) : 0;
      save();
    };
    list.append(el);
  });
  if (!items.length) list.innerHTML = '<p class="empty">Add the things you always forget.</p>';
}
f.onsubmit = (e) => { e.preventDefault(); const v = what.value.trim(); if (v) { items.push({ name: v, at: Date.now(), every: 0 }); what.value = ''; save(); } };
render();`);

const didI = doc({ name: 'Daily Checklist', icon: 'lock', color: '#6550e8' }, '#6550e8', `
.big{width:100%;display:flex;align-items:center;gap:14px;text-align:left;padding:18px;border-radius:6px;min-height:76px}
.big .t{flex:1}.big b{display:block;font-size:19px}.big small{color:var(--mute);font-size:14px}
.big .mark{width:34px;height:34px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--rule);display:grid;place-items:center;flex:none}
.big.yes{background:color-mix(in srgb,var(--accent) 12%,var(--card))}
.big.yes .mark{background:var(--accent);box-shadow:none;color:#fff}
.big.yes .mark::after{content:"✓";font-weight:700}`,
`<h1>Daily Checklist</h1><div class="mute">For the things you second-guess. Resets every morning at 4.</div>
<div class="list" id="list"></div>
<form class="add" id="f"><input id="what" placeholder="Take my vitamins" autocomplete="off"><button class="primary">Add</button></form>`,
`const s = JSON.parse(localStorage.getItem('didi') || 'null') || { items: ['Lock the front door', 'Take my meds', 'Feed the cat', 'Turn off the hair straightener'], done: {} };
const dayOf = (t) => { const d = new Date(t - 4 * 36e5); return d.toDateString(); };
function save(){ localStorage.setItem('didi', JSON.stringify(s)); render(); }
function render(){
  list.innerHTML = '';
  const today = dayOf(Date.now());
  s.items.forEach((name) => {
    const at = s.done[name] && dayOf(s.done[name]) === today ? s.done[name] : null;
    const b = document.createElement('button');
    b.className = 'card big' + (at ? ' yes' : '');
    b.innerHTML = '<span class="t"><b></b><small></small></span><span class="mark"></span>';
    b.querySelector('b').textContent = name;
    b.querySelector('small').textContent = at ? 'Yes, at ' + new Date(at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : 'Not yet today';
    b.onclick = () => { if (at) { if (confirm('Undo “' + name + '”?')) delete s.done[name]; } else s.done[name] = Date.now(); save(); };
    let t; b.addEventListener('pointerdown', () => { t = setTimeout(() => { if (confirm('Remove “' + name + '” from the list?')) { s.items = s.items.filter((x) => x !== name); save(); } }, 700); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => clearTimeout(t)));
    list.append(b);
  });
}
f.onsubmit = (e) => { e.preventDefault(); const v = what.value.trim(); if (v && !s.items.includes(v)) { s.items.push(v); what.value = ''; save(); } };
render();`);

const leftovers = doc({ name: 'Leftovers', icon: 'utensils', color: '#b45309' }, '#c2410c', `
.d{font-size:14px;text-align:right;min-width:72px}.d b{display:block;font-size:22px}
.ok .d b{color:#15803d}.soon .d b{color:#b45309}.bad .d b{color:#b91c1c}
.row2{display:flex;gap:8px;margin-top:8px}.row2 button{flex:1;padding:10px;min-height:42px;font-size:15px}
.row2 button.on{background:var(--accent);color:#fff}`,
`<h1>Leftovers</h1><div class="mute">What’s in the fridge, and whether it’s still good.</div>
<form id="f" style="margin-top:18px"><input id="what" placeholder="Chili, rice, half an onion…" autocomplete="off">
<div class="row2" id="keep"></div><button class="primary" style="width:100%;margin-top:10px">Put in fridge</button></form>
<div class="list" id="list"></div>`,
`const DAY = 864e5;
const KEEP = [['3 days', 3], ['4 days', 4], ['1 week', 7], ['Frozen', 90]];
let keepDays = 4;
let items = JSON.parse(localStorage.getItem('leftovers') || 'null') || [{ name: 'Thai curry', at: Date.now() - 2 * DAY, keep: 4 }];
function save(){ localStorage.setItem('leftovers', JSON.stringify(items)); render(); }
function render(){
  keep.innerHTML = '';
  KEEP.forEach(([label, n]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.className = n === keepDays ? 'on' : ''; b.onclick = () => { keepDays = n; render(); }; keep.append(b); });
  list.innerHTML = '';
  items.sort((a, b) => (a.at + a.keep * DAY) - (b.at + b.keep * DAY)).forEach((it) => {
    const left = Math.ceil((it.at + it.keep * DAY - Date.now()) / DAY);
    const el = document.createElement('div');
    el.className = 'card item ' + (left <= 0 ? 'bad' : left <= 1 ? 'soon' : 'ok');
    el.innerHTML = '<div class="t"><b></b><small></small></div><div class="d"><b></b><span class="mute"></span></div><button class="x" aria-label="Eaten or tossed">✕</button>';
    el.querySelector('.t b').textContent = it.name;
    el.querySelector('.t small').textContent = 'In since ' + new Date(it.at).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    el.querySelector('.d b').textContent = left <= 0 ? 'Toss' : left;
    el.querySelector('.d span').textContent = left <= 0 ? 'past it' : left === 1 ? 'day left' : 'days left';
    el.querySelector('.x').onclick = () => { items = items.filter((x) => x !== it); save(); };
    list.append(el);
  });
  if (!items.length) list.innerHTML = '<p class="empty">Fridge is empty. Or you forgot to log it.</p>';
}
f.onsubmit = (e) => { e.preventDefault(); const v = what.value.trim(); if (v) { items.push({ name: v, at: Date.now(), keep: keepDays }); what.value = ''; save(); } };
render();`);

const parked = doc({ name: 'Where I Parked', icon: 'car', color: '#2f6fe4' }, '#2563eb', `
.spot{padding:22px;margin-top:18px;text-align:center}
.spot .lvl{font:600 44px/1.1 var(--serif);letter-spacing:-.02em;overflow-wrap:anywhere}
.spot .note{margin-top:8px;font-size:18px}
.timer{font-size:44px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.03em;margin-top:18px}
.timer.over{color:#b91c1c}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.grid input{text-align:center}`,
`<h1>Where I Parked</h1><div class="mute" id="sub">Where the car is, and when the meter runs out.</div>
<div id="view"></div>`,
`let s = JSON.parse(localStorage.getItem('parked') || 'null');
let tick;
function save(){ localStorage.setItem('parked', JSON.stringify(s)); render(); }
function render(){
  clearInterval(tick);
  if (!s) {
    view.innerHTML = '<form id="pf" class="card spot"><div class="grid"><input id="lvl" placeholder="Level / row" autocomplete="off"><input id="mins" type="number" inputmode="numeric" placeholder="Meter (min)"></div><input id="note" style="margin-top:10px" placeholder="Near the blue pillar, by the lifts…" autocomplete="off"><button class="primary" style="width:100%;margin-top:14px">I parked here</button></form>';
    pf.onsubmit = (e) => { e.preventDefault(); s = { lvl: lvl.value.trim(), note: note.value.trim(), at: Date.now(), until: +mins.value > 0 ? Date.now() + mins.value * 6e4 : 0 }; save(); };
    return;
  }
  view.innerHTML = '<div class="card spot"><div class="lvl"></div><div class="note"></div><div class="mute" id="since"></div><div class="timer" id="tm"></div></div><div class="grid"><button id="more">+15 min</button><button class="primary" id="gone">Got the car</button></div>';
  view.querySelector('.lvl').textContent = s.lvl || 'Parked';
  view.querySelector('.note').textContent = s.note;
  since.textContent = 'Since ' + new Date(s.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const upd = () => {
    if (!s.until) { tm.textContent = ''; return; }
    const left = Math.round((s.until - Date.now()) / 1000), a = Math.abs(left);
    tm.textContent = (left < 0 ? 'Over by ' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0');
    tm.className = 'timer' + (left < 0 ? ' over' : '');
  };
  upd(); tick = setInterval(upd, 1000);
  more.onclick = () => { s.until = Math.max(s.until || 0, Date.now()) + 15 * 6e4; save(); };
  gone.onclick = () => { s = null; save(); };
}
render();`);

const iou = doc({ name: 'IOU', icon: 'coins', color: '#178a4e' }, '#15803d', `
.amt{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums}
.pos{color:#15803d}.neg{color:#b91c1c}
.log{margin:6px 0 0;padding:0;list-style:none;font-size:14px;color:var(--mute)}
.log li{display:flex;justify-content:space-between;padding:3px 0}`,
`<h1>IOU</h1><div class="mute">Running tabs with friends and housemates. Tap a name to add.</div>
<div class="list" id="list"></div>
<form class="add" id="f"><input id="who" placeholder="Add a person" autocomplete="off"><button class="primary">Add</button></form>`,
`let people = JSON.parse(localStorage.getItem('iou') || 'null') || [{ name: 'Sam', log: [{ amt: 24, note: 'Concert tickets', at: Date.now() - 3 * 864e5 }] }];
const money = (n) => n.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
function save(){ localStorage.setItem('iou', JSON.stringify(people)); render(); }
function render(){
  list.innerHTML = '';
  people.forEach((p) => {
    const bal = p.log.reduce((a, x) => a + x.amt, 0);
    const el = document.createElement('div'); el.className = 'card'; el.style.padding = '14px 16px';
    el.innerHTML = '<div style="display:flex;align-items:center;gap:10px"><div class="t" style="flex:1"><b></b><div class="mute" style="font-size:14px"></div></div><div class="amt"></div></div><ul class="log"></ul>';
    el.querySelector('b').textContent = p.name;
    el.querySelector('.t .mute').textContent = bal > 0 ? 'owes you' : bal < 0 ? 'you owe' : 'all square';
    const a = el.querySelector('.amt'); a.textContent = money(Math.abs(bal)); a.className = 'amt ' + (bal > 0 ? 'pos' : bal < 0 ? 'neg' : '');
    p.log.slice(-3).reverse().forEach((x) => { const li = document.createElement('li'); li.innerHTML = '<span></span><span></span>'; li.children[0].textContent = x.note || new Date(x.at).toLocaleDateString(); li.children[1].textContent = (x.amt > 0 ? '+' : '−') + money(Math.abs(x.amt)); el.querySelector('.log').append(li); });
    el.onclick = () => {
      const v = prompt('Amount. Positive if ' + p.name + ' owes you, negative if you owe them. Type “settle” to clear, “delete” to remove.');
      if (v === null) return;
      const w = v.trim().toLowerCase();
      if (w === 'delete') { if (confirm('Remove ' + p.name + ' and their history?')) people = people.filter((x) => x !== p); }
      else if (w === 'settle') { if (bal) p.log.push({ amt: -bal, note: 'Settled up', at: Date.now() }); }
      else { const n = parseFloat(w.replace(/[^0-9.\-]/g, '')); if (!n) return; p.log.push({ amt: n, note: prompt('What for?') || '', at: Date.now() }); }
      save();
    };
    list.append(el);
  });
}
f.onsubmit = (e) => { e.preventDefault(); const v = who.value.trim(); if (v) { people.push({ name: v, log: [] }); who.value = ''; save(); } };
render();`);

const gifts = doc({ name: 'Gift Ideas', icon: 'gift', color: '#d93f4c' }, '#dc2626', `
.p{padding:14px 16px}.p h2{font:600 20px var(--serif);margin:0 0 4px;display:flex;justify-content:space-between;align-items:baseline}
.p h2 small{font:13px -apple-system,system-ui,sans-serif;color:var(--mute)}
.idea{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--rule)}
.idea span{flex:1}.idea.got span{text-decoration:line-through;color:var(--mute)}
.idea button{min-height:34px;padding:6px 12px;font-size:14px}
.p .add input{padding:9px 12px}`,
`<h1>Gift Ideas</h1><div class="mute">Write it down the moment they mention it.</div>
<div class="list" id="list"></div>
<form class="add" id="f"><input id="who" placeholder="Add a person" autocomplete="off"><button class="primary">Add</button></form>`,
`let people = JSON.parse(localStorage.getItem('gifts') || 'null') || [{ name: 'Mom', date: '', ideas: [{ text: 'That olive oil from the market', got: false }] }];
function save(){ localStorage.setItem('gifts', JSON.stringify(people)); render(); }
function render(){
  list.innerHTML = '';
  people.forEach((p) => {
    const el = document.createElement('div'); el.className = 'card p';
    el.innerHTML = '<h2><span></span><small></small></h2><div class="ideas"></div><form class="add"><input placeholder="New idea" autocomplete="off"><button>Add</button></form>';
    el.querySelector('h2 span').textContent = p.name;
    const sm = el.querySelector('h2 small'); sm.textContent = p.date ? new Date(p.date + 'T00:00').toLocaleDateString([], { month: 'short', day: 'numeric' }) : 'Set a date';
    sm.onclick = () => { const v = prompt('Birthday or occasion (YYYY-MM-DD). Type “delete” to remove ' + p.name + '.', p.date); if (v === null) return; if (v.trim().toLowerCase() === 'delete') { if (confirm('Remove ' + p.name + '?')) people = people.filter((x) => x !== p); } else p.date = /^\\d{4}-\\d{2}-\\d{2}$/.test(v.trim()) ? v.trim() : ''; save(); };
    p.ideas.forEach((g) => {
      const r = document.createElement('div'); r.className = 'idea' + (g.got ? ' got' : '');
      r.innerHTML = '<span></span><button></button><button class="x" aria-label="Remove">✕</button>';
      r.querySelector('span').textContent = g.text;
      r.querySelector('button').textContent = g.got ? 'Bought' : 'Got it';
      r.querySelector('button').onclick = () => { g.got = !g.got; save(); };
      r.querySelector('.x').onclick = () => { p.ideas = p.ideas.filter((x) => x !== g); save(); };
      el.querySelector('.ideas').append(r);
    });
    el.querySelector('form').onsubmit = (e) => { e.preventDefault(); const v = e.target.querySelector('input').value.trim(); if (v) { p.ideas.push({ text: v, got: false }); save(); } };
    list.append(el);
  });
}
f.onsubmit = (e) => { e.preventDefault(); const v = who.value.trim(); if (v) { people.push({ name: v, date: '', ideas: [] }); who.value = ''; save(); } };
render();`);

const dinner = doc({ name: 'Dinner Picker', icon: 'dice-5', color: '#e4532c' }, '#ea580c', `
.pick{padding:34px 20px;margin-top:18px;text-align:center}
.pick .v{font:600 38px/1.15 var(--serif);min-height:44px}
.pick.roll .v{animation:j .09s linear infinite}@keyframes j{50%{transform:translateY(-2px)}}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.chips button{min-height:38px;padding:8px 14px;font-size:15px}`,
`<h1>Dinner Picker</h1><div class="mute">Your own go-tos. It won’t pick anything you had in the last three rolls.</div>
<div class="card pick" id="pick"><div class="v" id="v">?</div></div>
<button class="primary" id="roll" style="width:100%;margin-top:14px">Roll</button>
<div class="chips" id="chips"></div>
<form class="add" id="f"><input id="what" placeholder="Add a meal or a place" autocomplete="off"><button>Add</button></form>`,
`const s = JSON.parse(localStorage.getItem('dinner') || 'null') || { opts: ['Tacos', 'Pasta night', 'The noodle place', 'Stir fry', 'Breakfast for dinner', 'Pizza'], recent: [] };
function save(){ localStorage.setItem('dinner', JSON.stringify(s)); render(); }
function render(){
  chips.innerHTML = '';
  s.opts.forEach((o) => { const b = document.createElement('button'); b.textContent = o + '  ✕'; b.onclick = () => { if (confirm('Remove “' + o + '”?')) { s.opts = s.opts.filter((x) => x !== o); save(); } }; chips.append(b); });
}
roll.onclick = () => {
  const pool = s.opts.filter((o) => !s.recent.includes(o));
  const from = pool.length ? pool : s.opts;
  if (!from.length) return;
  const pickOne = from[Math.floor(Math.random() * from.length)];
  pick.classList.add('roll'); let n = 0;
  const t = setInterval(() => { v.textContent = s.opts[Math.floor(Math.random() * s.opts.length)]; if (++n > 12) { clearInterval(t); pick.classList.remove('roll'); v.textContent = pickOne; s.recent = [pickOne, ...s.recent].slice(0, 3); save(); navigator.vibrate && navigator.vibrate(20); } }, 70);
};
f.onsubmit = (e) => { e.preventDefault(); const x = what.value.trim(); if (x && !s.opts.includes(x)) { s.opts.push(x); what.value = ''; save(); } };
render();`);

const scores = doc({ name: 'Score Keeper', icon: 'trophy', color: '#a63fc9' }, '#9333ea', `
table{width:100%;border-collapse:collapse;margin-top:18px;font-variant-numeric:tabular-nums}
th,td{padding:10px 6px;text-align:center;border-bottom:1px solid var(--rule)}
th{font:600 16px var(--serif)}td:first-child,th:first-child{text-align:left;color:var(--mute);font-size:14px;width:44px}
tfoot td{font-weight:700;font-size:22px;border:0}
.lead{color:var(--accent)}
.bar{display:flex;gap:8px;margin-top:16px}.bar button{flex:1}`,
`<h1>Score Keeper</h1><div class="mute">Game night, round by round. Tap a total to rename a player.</div>
<div id="t"></div>
<div class="bar"><button class="primary" id="round">Add round</button><button id="player">+ Player</button></div>
<div class="bar"><button id="undo">Undo round</button><button id="fresh">New game</button></div>`,
`let s = JSON.parse(localStorage.getItem('scorepad') || 'null') || { players: ['You', 'Alex'], rounds: [] };
function save(){ localStorage.setItem('scorepad', JSON.stringify(s)); render(); }
function render(){
  const tot = s.players.map((_, i) => s.rounds.reduce((a, r) => a + (r[i] || 0), 0));
  const best = Math.max(...tot);
  let h = '<table><thead><tr><th>#</th>' + s.players.map(() => '<th></th>').join('') + '</tr></thead><tbody>';
  s.rounds.forEach((r, k) => { h += '<tr><td>' + (k + 1) + '</td>' + s.players.map((_, i) => '<td>' + (r[i] || 0) + '</td>').join('') + '</tr>'; });
  h += '</tbody><tfoot><tr><td></td>' + tot.map((x) => '<td class="' + (s.rounds.length && x === best ? 'lead' : '') + '">' + x + '</td>').join('') + '</tr></tfoot></table>';
  t.innerHTML = h;
  t.querySelectorAll('th').forEach((th, i) => { if (i) th.textContent = s.players[i - 1]; });
  t.querySelectorAll('tfoot td').forEach((td, i) => { if (i) td.onclick = () => { const v = prompt('Rename, or leave empty to remove this player', s.players[i - 1]); if (v === null) return; if (v.trim()) s.players[i - 1] = v.trim(); else { s.players.splice(i - 1, 1); s.rounds.forEach((r) => r.splice(i - 1, 1)); } save(); }; });
}
round.onclick = () => { const r = []; for (const p of s.players) { const v = prompt('Points for ' + p, '0'); if (v === null) return; r.push(parseFloat(v) || 0); } s.rounds.push(r); save(); };
player.onclick = () => { const v = prompt('Player name'); if (v && v.trim()) { s.players.push(v.trim()); save(); } };
undo.onclick = () => { s.rounds.pop(); save(); };
fresh.onclick = () => { if (confirm('Start a new game with the same players?')) { s.rounds = []; save(); } };
render();`);

const packing = doc({ name: 'Packing List', icon: 'shirt', color: '#0e7490' }, '#0e7490', `
.tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.tags button{min-height:38px;padding:8px 14px;font-size:15px}.tags button.on{background:var(--accent);color:#fff}
.it{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid var(--rule)}
.it input{width:24px;height:24px;accent-color:var(--accent);flex:none;padding:0}
.it span{flex:1}.it small{color:var(--mute);font-size:13px}.it.done span{color:var(--mute);text-decoration:line-through}`,
`<h1>Packing List</h1><div class="mute">Your own list, reused every trip. Pick the kind of trip.</div>
<div class="tags" id="tags"></div>
<div id="list" style="margin-top:10px"></div>
<form class="add" id="f"><input id="what" placeholder="Item, e.g. Swimsuit #beach" autocomplete="off"><button class="primary">Add</button></form>
<button id="reset" style="width:100%;margin-top:14px">Unpack (clear ticks)</button>`,
`const s = JSON.parse(localStorage.getItem('packing') || 'null') || { on: ['always'], items: [
  { name: 'Phone charger', tag: 'always' }, { name: 'Toothbrush', tag: 'always' }, { name: 'Meds', tag: 'always' },
  { name: 'Swimsuit', tag: 'beach' }, { name: 'Sunscreen', tag: 'beach' }, { name: 'Laptop', tag: 'work' },
  { name: 'Badge', tag: 'work' }, { name: 'Gloves', tag: 'cold' }, { name: 'Thermals', tag: 'cold' } ], done: [] };
function save(){ localStorage.setItem('packing', JSON.stringify(s)); render(); }
function render(){
  const all = [...new Set(s.items.map((i) => i.tag))];
  tags.innerHTML = '';
  all.forEach((tg) => { const b = document.createElement('button'); b.textContent = tg; b.className = s.on.includes(tg) ? 'on' : ''; b.onclick = () => { s.on = s.on.includes(tg) ? s.on.filter((x) => x !== tg) : [...s.on, tg]; save(); }; tags.append(b); });
  list.innerHTML = '';
  const shown = s.items.filter((i) => s.on.includes(i.tag));
  shown.forEach((i) => {
    const r = document.createElement('label'); const done = s.done.includes(i.name);
    r.className = 'it' + (done ? ' done' : '');
    r.innerHTML = '<input type="checkbox"><span></span><small></small><button type="button" class="x" aria-label="Remove">✕</button>';
    r.querySelector('input').checked = done;
    r.querySelector('span').textContent = i.name; r.querySelector('small').textContent = i.tag;
    r.querySelector('input').onchange = () => { s.done = done ? s.done.filter((x) => x !== i.name) : [...s.done, i.name]; save(); };
    r.querySelector('.x').onclick = (e) => { e.preventDefault(); s.items = s.items.filter((x) => x !== i); save(); };
    list.append(r);
  });
  if (!shown.length) list.innerHTML = '<p class="empty">Pick a kind of trip above.</p>';
}
f.onsubmit = (e) => { e.preventDefault(); const v = what.value.trim(); if (!v) return; const m = v.match(/#(\\S+)/); const tag = m ? m[1].toLowerCase() : 'always'; s.items.push({ name: v.replace(/#\\S+/, '').trim(), tag }); if (!s.on.includes(tag)) s.on.push(tag); what.value = ''; save(); };
reset.onclick = () => { s.done = []; save(); };
render();`);

const EARLIER = [
  { key: 'lasttime', about: 'Keep a list of the things you only do now and then, like changing the sheets or calling Grandma. Tap Done and it counts the days since. Each item turns red once it\'s past the gap you set.', tags: 'chores cleaning habit habits reminder track tracker when last done routine house', cat: 'home', name: 'Last Time', icon: 'calendar-check', color: '#0f8a7e', blurb: 'When did I last change the sheets?', code: lastTime },
  { key: 'didi', about: 'A short list of the things you second-guess: the door, the stove, your meds. Tick each one off when you\'ve done it. Everything resets at 4 in the morning, so each day starts clean.', tags: 'checklist daily door lock meds medicine pills routine forget forgot stove', cat: 'home', name: 'Daily Checklist', icon: 'lock', color: '#6550e8', blurb: 'Did I lock the door? Take my meds?', code: didI },
  { key: 'leftovers', about: 'Add what goes in the fridge and how long it keeps. Each item counts down its days left and floats to the top as it gets close, so nothing gets forgotten at the back.', tags: 'fridge food expiry expire kitchen spoil meal', cat: 'home', name: 'Leftovers', icon: 'utensils', color: '#b45309', blurb: 'Is that curry still good?', code: leftovers },
  { key: 'parked', about: 'Save where you left the car, with the level, the spot and a note. Start a meter timer if you paid for parking, and it shows how long you have left.', tags: 'car parking park meter garage where', cat: 'out', name: 'Where I Parked', icon: 'car', color: '#2f6fe4', blurb: 'Level 3, near the elevators. 12 min left on the meter.', code: parked },
  { key: 'iou', about: 'Running tabs with the people you share costs with. Add what was paid and who owes what. It keeps a total per person and settles up in one tap.', tags: 'money owe owed debt split roommates housemates rent bills friends tab', cat: 'money', name: 'IOU', icon: 'coins', color: '#178a4e', blurb: 'Running tabs with housemates.', code: iou },
  { key: 'gifts', about: 'When someone mentions something they\'d love, save it under their name. Add their birthday and it shows who\'s coming up. Mark ideas as bought so you don\'t double up.', tags: 'presents present birthday christmas holiday ideas wishlist', cat: 'people', name: 'Gift Ideas', icon: 'gift', color: '#d93f4c', blurb: 'Save it when they mention it.', code: gifts },
  { key: 'dinner', about: 'Your list of go-to meals, picked for you when nobody can decide. Rule out what you had recently and roll again until something sounds right.', tags: 'meals meal food random decide cooking cook recipes eat', cat: 'people', name: 'Dinner Picker', icon: 'dice-5', color: '#e4532c', blurb: 'Your go-tos, picked for you.', code: dinner },
  { key: 'scores', about: 'Keep score for game night, round by round. Add the players, enter each round\'s points, and the running totals and leader stay at the top.', tags: 'games game cards board points score tally keep', cat: 'people', name: 'Score Keeper', icon: 'trophy', color: '#a63fc9', blurb: 'Game night, round by round.', code: scores },
  { key: 'packing', about: 'One packing list you reuse for every trip. Tick items off as they go in the bag, then reset it for next time. Anything you add stays on the list.', tags: 'travel trip list luggage suitcase vacation holiday checklist', cat: 'out', name: 'Packing List', icon: 'shirt', color: '#0e7490', blurb: 'Your list, reused every trip.', code: packing },
  ...moreApps(doc),
  ...shelf3(doc),
  ...shelf4(doc),
  ...shelf5(doc),
  ...shelf6(doc),
  ...shelf7(doc),
  ...shelf8(doc),
  ...shelf9(doc),
  ...shelf10(doc),
  ...shelf11(doc),
  ...shelf12(doc),
  ...shelf13(doc),
  ...shelf14(doc),
  ...shelf15(doc),
  ...shelf16(doc),
  ...shelf17(doc),
  ...shelf18(doc),
  ...shelf19(doc),
  ...shelf20(doc),
  ...shelf21(doc),
  ...shelf22(doc),
  ...shelf23(doc),
  ...shelf24(doc),
  ...shelf25(doc),
  ...shelf26(doc),
  ...shelf27(doc),
  ...shelf28(doc),
  ...shelf29(doc),
  ...shelf30(doc),
  ...shelf31(doc),
  ...shelf32(doc),
];

// The latest batch, shown as "New on the shelf". When adding a batch, move these up into
// EARLIER and list the new files here.
export const NEWEST = [
  ...shelf33(doc),
  ...shelf34(doc),
  ...shelf35(doc),
  ...shelf36(doc),
  ...shelf37(doc),
  ...shelf38(doc),
  ...shelf39(doc),
  ...shelf40(doc),
  ...shelf41(doc),
  ...shelf42(doc),
  ...shelf43(doc),
  ...shelf44(doc),
  ...shelf45(doc),
  ...shelf46(doc),
  ...shelf47(doc),
  ...shelf48(doc),
  ...shelf49(doc),
  ...shelf50(doc),
  ...shelf51(doc),
  ...shelf52(doc),
  ...shelf53(doc),
  ...shelf54(doc),
  ...shelf55(doc),
  ...shelf56(doc),
  ...shelf57(doc),
  ...shelf58(doc),
  ...shelf59(doc),
  ...shelf60(doc),
  ...shelf61(doc),
  ...shelf62(doc),
];

export const STARTERS = [...EARLIER, ...NEWEST];

// Games and pastimes that started on other shelves now live on Fun and games.
const FUN = ['scores', 'dice', 'coin', 'teams', 'golf', 'movies', 'booklog'];
STARTERS.forEach((s) => { if (FUN.includes(s.key)) s.cat = 'fun'; });

export const CATEGORIES = [
  { key: 'home', name: 'Around the house' },
  { key: 'health', name: 'Health and habits' },
  { key: 'money', name: 'Money' },
  { key: 'people', name: 'Family and friends' },
  { key: 'out', name: 'Out and about' },
  { key: 'fun', name: 'Fun and games' },
  { key: 'tools', name: 'Handy tools' },
];

export const BLANK = blank;
