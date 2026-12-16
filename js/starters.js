// Hand-written starter apps. Each is a complete app, exactly what the AI would produce.

const base = `
:root{color-scheme:light dark;--bg:#f3efe5;--fg:#23201b;--mute:rgba(35,32,27,.58);--card:#faf7f0;--rule:rgba(35,32,27,.13);--dot:rgba(35,32,27,.18);--accent:ACCENT;--serif:ui-serif,"New York","Iowan Old Style",Georgia,serif}
@media (prefers-color-scheme:dark){:root{--bg:#1c1b18;--fg:#ece5d6;--mute:rgba(236,229,214,.6);--card:#26241f;--rule:rgba(236,229,214,.12);--dot:rgba(236,229,214,.12)}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;min-height:100%;color:var(--fg);font:17px/1.4 -apple-system,system-ui,sans-serif}
html{background:var(--bg)}
body{background:var(--bg) radial-gradient(circle,var(--dot) 1px,transparent 1.3px) 0 0/22px 22px;padding:calc(env(safe-area-inset-top) + 22px) 20px calc(env(safe-area-inset-bottom) + 20px)}
h1{font:600 32px/1.1 var(--serif);margin:0 0 6px;letter-spacing:-.01em}
.mute{color:var(--mute)}
button{font:inherit;border:0;border-radius:999px;padding:13px 18px;background:var(--card);color:var(--fg);min-height:48px;box-shadow:0 0 0 .5px var(--rule),0 3px 8px -4px rgba(60,40,20,.25)}
button.primary{background:var(--accent);color:#fff;font-weight:600;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 4px 10px -4px rgba(60,40,20,.4)}
input{font:inherit;font-size:17px;width:100%;padding:13px 14px;border-radius:12px 12px 3px 3px;border:0;border-bottom:1px solid var(--rule);background:var(--card);color:var(--fg);outline:none}
input:focus{border-bottom-color:var(--accent)}
`;

const water = `<!-- afterware {"name":"Water","icon":"droplet","color":"#2f6fe4"} -->
<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Water</title>
<style>${base.replace('ACCENT', '#2f7cf6')}
main{display:flex;flex-direction:column;align-items:center;gap:28px;margin-top:6vh}
.ring{--p:0;width:240px;height:240px;border-radius:50%;display:grid;place-items:center;
background:conic-gradient(var(--accent) calc(var(--p)*1turn),var(--card) 0)}
.ring>div{width:200px;height:200px;border-radius:50%;background:var(--bg);display:grid;place-items:center;text-align:center}
.big{font-size:64px;font-weight:700;letter-spacing:-.04em;line-height:1}
.row{display:flex;gap:12px}
</style></head>
<body><h1>Water</h1><div class="mute" id="date"></div>
<main>
  <div class="ring" id="ring"><div><div><div class="big" id="count">0</div><div class="mute">of <span id="goal">8</span> glasses</div></div></div></div>
  <div class="row"><button id="minus" aria-label="Remove a glass">−</button><button class="primary" id="plus">+ Glass</button></div>
  <button id="goalBtn" class="mute">Change daily goal</button>
</main>
<script>
const today = new Date().toISOString().slice(0,10);
const s = JSON.parse(localStorage.getItem('water') || '{}');
if (s.day !== today) { s.day = today; s.count = 0; }
s.goal = s.goal || 8;
function render(){
  localStorage.setItem('water', JSON.stringify(s));
  count.textContent = s.count; goal.textContent = s.goal;
  ring.style.setProperty('--p', Math.min(1, s.count / s.goal));
  date.textContent = new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
  window.afterware && afterware.widget.set({template:'stat',title:'Water',value:s.count+' / '+s.goal,progress:Math.min(1,s.count/s.goal)});
}
plus.onclick = () => { s.count++; render(); };
minus.onclick = () => { s.count = Math.max(0, s.count-1); render(); };
goalBtn.onclick = () => { const g = parseInt(prompt('Glasses per day', s.goal)); if (g > 0) { s.goal = g; render(); } };
render();
</script></body></html>`;

const tips = `<!-- afterware {"name":"Tip Split","icon":"receipt","color":"#178a4e"} -->
<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Tip Split</title>
<style>${base.replace('ACCENT', '#1f9d6b')}
label{display:block;margin:22px 0 8px;color:var(--mute);font-size:14px;text-transform:uppercase;letter-spacing:.06em}
.seg{display:flex;gap:8px}.seg button{flex:1}.seg button.on{background:var(--accent);color:#fff}
.step{display:flex;align-items:center;gap:12px}.step b{font-size:28px;min-width:40px;text-align:center}
.out{margin-top:28px;padding:22px;border-radius:20px;background:var(--card)}
.out .big{font-size:48px;font-weight:700;letter-spacing:-.03em}
</style></head>
<body><h1>Tip Split</h1>
<label for="bill">Bill</label><input id="bill" inputmode="decimal" placeholder="0.00">
<label>Tip</label><div class="seg" id="tips"></div>
<label>People</label><div class="step"><button id="less">−</button><b id="ppl">2</b><button id="more">+</button></div>
<div class="out"><div class="mute">Each person pays</div><div class="big" id="each">0.00</div><div class="mute" id="detail"></div></div>
<script>
const st = Object.assign({tip:18, people:2}, JSON.parse(localStorage.getItem('tipsplit')||'{}'));
const fmt = n => n.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
[15,18,20,25].forEach(p => { const b = document.createElement('button'); b.textContent = p+'%'; b.onclick = () => { st.tip = p; calc(); }; b.dataset.p = p; tips.append(b); });
function calc(){
  localStorage.setItem('tipsplit', JSON.stringify({tip:st.tip, people:st.people}));
  [...tips.children].forEach(b => b.classList.toggle('on', +b.dataset.p === st.tip));
  ppl.textContent = st.people;
  const bill = parseFloat(bill_.value.replace(',','.')) || 0, tip = bill * st.tip / 100;
  each.textContent = fmt((bill + tip) / st.people);
  detail.textContent = 'Tip ' + fmt(tip) + ' · Total ' + fmt(bill + tip);
}
const bill_ = document.getElementById('bill');
bill_.oninput = calc;
less.onclick = () => { st.people = Math.max(1, st.people-1); calc(); };
more.onclick = () => { st.people++; calc(); };
calc();
</script></body></html>`;

const today = `<!-- afterware {"name":"Today","icon":"list-checks","color":"#e4532c"} -->
<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Today</title>
<style>${base.replace('ACCENT', '#ff5b2e')}
form{display:flex;gap:8px;margin:20px 0}form input{flex:1}
ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px}
li{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:14px;background:var(--card)}
li.done span{text-decoration:line-through;color:var(--mute)}
li span{flex:1}li .x{background:none;padding:6px 10px;min-height:0;color:var(--mute)}
.box{width:26px;height:26px;border-radius:50%;border:2px solid var(--accent);flex:none;display:grid;place-items:center;color:#fff;font-size:15px}
li.done .box{background:var(--accent)}
</style></head>
<body><h1>Today</h1><div class="mute" id="left"></div>
<form id="f"><input id="t" placeholder="Add something" autocomplete="off"><button class="primary">Add</button></form>
<ul id="list"></ul>
<script>
let items = JSON.parse(localStorage.getItem('today') || '[]');
function save(){ localStorage.setItem('today', JSON.stringify(items)); render(); }
function render(){
  list.innerHTML = '';
  items.forEach((it, i) => {
    const li = document.createElement('li'); if (it.done) li.className = 'done';
    li.innerHTML = '<div class="box">'+(it.done?'✓':'')+'</div><span></span><button class="x" aria-label="Delete">✕</button>';
    li.querySelector('span').textContent = it.text;
    li.querySelector('.box').onclick = li.querySelector('span').onclick = () => { it.done = !it.done; save(); };
    li.querySelector('.x').onclick = () => { items.splice(i,1); save(); };
    list.append(li);
  });
  const open = items.filter(i => !i.done);
  left.textContent = items.length ? open.length + ' left' : 'Nothing yet';
  window.afterware && afterware.widget.set({template:'list',title:'Today',items:open.slice(0,4).map(i=>i.text)});
}
f.onsubmit = e => { e.preventDefault(); const v = t.value.trim(); if (v) { items.push({text:v, done:false}); t.value=''; save(); } };
render();
</script></body></html>`;

const blank = `<!-- afterware {"name":"New App","icon":"sparkles","color":"#3f3f46"} -->
<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>New App</title>
<style>
:root{color-scheme:light dark}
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

const countdown = doc({ name: 'Countdown', icon: 'hourglass', color: '#a63fc9' }, '#d946ef', `
.list{display:flex;flex-direction:column;gap:10px;margin-top:20px}
.ev{padding:18px;border-radius:18px;background:var(--card);display:flex;align-items:center;gap:14px}
.ev .d{font-size:40px;font-weight:700;letter-spacing:-.03em;min-width:72px;text-align:center;line-height:1}
.ev .d small{display:block;font-size:12px;font-weight:600;color:var(--mute);letter-spacing:0}
.ev .t{flex:1}.ev .t b{display:block}.ev .x{background:none;min-height:0;padding:6px 10px;color:var(--mute)}
form{display:grid;grid-template-columns:1fr;gap:8px;margin-top:20px}
input[type=date]{min-height:50px}`,
`<h1>Countdown</h1><div class="mute">Days until the things you're waiting for</div>
<div class="list" id="list"></div>
<form id="f"><input id="newName" placeholder="What's happening?" autocomplete="off" required><input id="date" type="date" required><button class="primary">Add</button></form>`,
`let evs = JSON.parse(localStorage.getItem('countdown') || '[]');
const DAY = 864e5;
const daysTo = d => Math.ceil((new Date(d + 'T00:00') - new Date(new Date().toDateString())) / DAY);
function save(){ localStorage.setItem('countdown', JSON.stringify(evs)); render(); }
function render(){
  evs.sort((a,b) => a.date.localeCompare(b.date));
  list.innerHTML = '';
  evs.forEach((e,i) => {
    const n = daysTo(e.date), el = document.createElement('div'); el.className = 'ev';
    el.innerHTML = '<div class="d"></div><div class="t"><b></b><span class="mute"></span></div><button class="x" aria-label="Delete">✕</button>';
    el.querySelector('.d').innerHTML = n === 0 ? 'Today' : Math.abs(n) + '<small>' + (n > 0 ? (n === 1 ? 'day' : 'days') : 'days ago') + '</small>';
    el.querySelector('b').textContent = e.name;
    el.querySelector('span').textContent = new Date(e.date + 'T00:00').toLocaleDateString(undefined,{weekday:'short',month:'long',day:'numeric',year:'numeric'});
    el.querySelector('.x').onclick = () => { evs.splice(i,1); save(); };
    list.append(el);
  });
  const next = evs.find(e => daysTo(e.date) >= 0);
  window.afterware && afterware.widget.set(next ? {template:'stat',title:next.name,value:daysTo(next.date) === 0 ? 'Today' : daysTo(next.date) + ' days'} : {template:'stat',title:'Countdown',value:'—'});
}
f.onsubmit = e => { e.preventDefault(); evs.push({name:newName.value.trim(), date:date.value}); newName.value=''; date.value=''; save(); };
render();`);

const habits = doc({ name: 'Habits', icon: 'flame', color: '#b45309' }, '#f97316', `
.h{padding:14px 16px;border-radius:18px;background:var(--card);margin-top:10px}
.h .top{display:flex;align-items:center;gap:10px}.h .top b{flex:1;font-size:18px}
.h .streak{color:var(--accent);font-weight:700}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:12px}
.days button{min-height:40px;padding:0;border-radius:12px;background:var(--bg);font-size:12px;color:var(--mute);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}
.days button.on{background:var(--accent);color:#fff}
.days button.today{outline:2px solid var(--accent);outline-offset:-2px}
.days button b{font-size:15px}
.del{background:none;min-height:0;padding:4px 8px;color:var(--mute)}
form{display:flex;gap:8px;margin-top:20px}form input{flex:1}`,
`<h1>Habits</h1><div class="mute" id="sum"></div>
<div id="list"></div>
<form id="f"><input id="newName" placeholder="New habit" autocomplete="off"><button class="primary">Add</button></form>`,
`let hs = JSON.parse(localStorage.getItem('habits') || 'null') || [{name:'Read', done:[]},{name:'Walk', done:[]}];
const key = d => d.toISOString().slice(0,10);
const day = n => { const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()-n); return d; };
function streak(h){ let n = 0, i = h.done.includes(key(day(0))) ? 0 : 1; while (h.done.includes(key(day(i)))) { n++; i++; } return n; }
function save(){ localStorage.setItem('habits', JSON.stringify(hs)); render(); }
function render(){
  list.innerHTML = '';
  hs.forEach((h,hi) => {
    const el = document.createElement('div'); el.className = 'h';
    el.innerHTML = '<div class="top"><b></b><span class="streak"></span><button class="del" aria-label="Delete">✕</button></div><div class="days"></div>';
    el.querySelector('b').textContent = h.name;
    const s = streak(h); el.querySelector('.streak').textContent = s ? '🔥 ' + s : '';
    el.querySelector('.del').onclick = () => { if (confirm('Delete ' + h.name + '?')) { hs.splice(hi,1); save(); } };
    for (let i = 6; i >= 0; i--) {
      const d = day(i), k = key(d), b = document.createElement('button');
      b.innerHTML = d.toLocaleDateString(undefined,{weekday:'narrow'}) + '<b>' + d.getDate() + '</b>';
      if (h.done.includes(k)) b.classList.add('on'); if (i === 0) b.classList.add('today');
      b.onclick = () => { h.done = h.done.includes(k) ? h.done.filter(x => x !== k) : [...h.done, k]; save(); };
      el.querySelector('.days').append(b);
    }
    list.append(el);
  });
  const today = hs.filter(h => h.done.includes(key(day(0)))).length;
  sum.textContent = today + ' of ' + hs.length + ' done today';
  window.afterware && afterware.widget.set({template:'stat',title:'Habits today',value:today + ' / ' + hs.length,progress:hs.length ? today/hs.length : 0});
}
f.onsubmit = e => { e.preventDefault(); const v = newName.value.trim(); if (v) { hs.push({name:v, done:[]}); newName.value=''; save(); } };
render();`);

const tally = doc({ name: 'Tally', icon: 'hash', color: '#0e7490' }, '#0ea5a4', `
.c{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 18px;border-radius:18px;background:var(--card);margin-top:10px}
.c .n{flex:1}.c .n b{display:block;font-size:34px;letter-spacing:-.03em;line-height:1.1}
.c button{width:56px;height:56px;padding:0;font-size:26px;border-radius:16px;background:var(--bg)}
.c button.plus{background:var(--accent);color:#fff}
.c .name{color:var(--mute)}
form{display:flex;gap:8px;margin-top:20px}form input{flex:1}`,
`<h1>Tally</h1><div class="mute">Count anything. Hold a counter's name to reset it.</div>
<div id="list"></div>
<form id="f"><input id="newName" placeholder="New counter" autocomplete="off"><button class="primary">Add</button></form>`,
`let cs = JSON.parse(localStorage.getItem('tally') || 'null') || [{name:'Coffees', n:0}];
function save(){ localStorage.setItem('tally', JSON.stringify(cs)); render(); }
function render(){
  list.innerHTML = '';
  cs.forEach((c,i) => {
    const el = document.createElement('div'); el.className = 'c';
    el.innerHTML = '<div class="n"><b></b><span class="name"></span></div><button aria-label="Minus">−</button><button class="plus" aria-label="Plus">+</button>';
    el.querySelector('b').textContent = c.n; el.querySelector('.name').textContent = c.name;
    const [minus, plus] = el.querySelectorAll('button');
    minus.onclick = () => { c.n = Math.max(0, c.n - 1); save(); };
    plus.onclick = () => { c.n++; navigator.vibrate && navigator.vibrate(10); save(); };
    let t; const nm = el.querySelector('.n');
    nm.addEventListener('pointerdown', () => { t = setTimeout(() => { const a = prompt('Rename, or leave empty to delete. Type 0 to reset.', c.name); if (a === null) return; if (a === '') cs.splice(i,1); else if (a === '0') c.n = 0; else c.name = a; save(); }, 600); });
    ['pointerup','pointerleave','pointercancel'].forEach(ev => nm.addEventListener(ev, () => clearTimeout(t)));
    list.append(el);
  });
  const c = cs[0];
  window.afterware && afterware.widget.set(c ? {template:'counter',title:c.name,value:String(c.n)} : null);
}
f.onsubmit = e => { e.preventDefault(); const v = newName.value.trim(); if (v) { cs.push({name:v, n:0}); newName.value=''; save(); } };
render();`);

const focus = doc({ name: 'Focus', icon: 'timer', color: '#d93f4c' }, '#e5484d', `
main{display:flex;flex-direction:column;align-items:center;gap:26px;margin-top:5vh}
.ring{--p:0;width:260px;height:260px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--accent) calc(var(--p)*1turn),var(--card) 0)}
.ring>div{width:224px;height:224px;border-radius:50%;background:var(--bg);display:grid;place-items:center;text-align:center}
.time{font-size:60px;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums;line-height:1}
.modes{display:flex;gap:8px}.modes button.on{background:var(--accent);color:#fff}
.row{display:flex;gap:12px}`,
`<h1>Focus</h1><div class="mute" id="today"></div>
<main>
  <div class="modes" id="modes"><button data-m="25">Focus 25</button><button data-m="5">Break 5</button><button data-m="15">Long 15</button></div>
  <div class="ring" id="ring"><div><div><div class="time" id="time">25:00</div><div class="mute" id="label">Ready</div></div></div></div>
  <div class="row"><button id="reset">Reset</button><button class="primary" id="go">Start</button></div>
</main>`,
`const st = Object.assign({mins:25, endsAt:0, left:25*60, doneDay:'', done:0}, JSON.parse(localStorage.getItem('focus') || '{}'));
const todayKey = new Date().toDateString();
if (st.doneDay !== todayKey) { st.doneDay = todayKey; st.done = 0; }
const save = () => localStorage.setItem('focus', JSON.stringify(st));
const fmt = s => String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
function remaining(){ return st.endsAt ? Math.max(0, Math.round((st.endsAt - Date.now())/1000)) : st.left; }
function tick(){
  const r = remaining();
  time.textContent = fmt(r);
  ring.style.setProperty('--p', 1 - r / (st.mins*60));
  go.textContent = st.endsAt ? 'Pause' : (r < st.mins*60 ? 'Resume' : 'Start');
  label.textContent = st.endsAt ? (st.mins === 25 ? 'Focusing' : 'On a break') : 'Ready';
  [...modes.children].forEach(b => b.classList.toggle('on', +b.dataset.m === st.mins));
  today.textContent = st.done + ' focus session' + (st.done === 1 ? '' : 's') + ' today';
  if (st.endsAt && r === 0) {
    if (st.mins === 25) st.done++;
    st.endsAt = 0; st.left = st.mins*60; save();
    navigator.vibrate && navigator.vibrate([200,100,200]);
    alert(st.mins === 25 ? 'Focus session done. Take a break.' : 'Break over.');
    publish();
  }
}
function publish(){ window.afterware && afterware.widget.set({template:'stat',title:'Focus today',value:st.done + (st.done === 1 ? ' session' : ' sessions')}); }
go.onclick = () => { if (st.endsAt) { st.left = remaining(); st.endsAt = 0; } else { st.endsAt = Date.now() + remaining()*1000; } save(); tick(); };
reset.onclick = () => { st.endsAt = 0; st.left = st.mins*60; save(); tick(); };
modes.onclick = e => { const b = e.target.closest('button'); if (!b) return; st.mins = +b.dataset.m; st.endsAt = 0; st.left = st.mins*60; save(); tick(); };
setInterval(tick, 250); tick(); publish();`);

const spend = doc({ name: 'Spending', icon: 'wallet', color: '#0f8a7e' }, '#16a34a', `
.total{margin-top:18px;padding:22px;border-radius:20px;background:var(--card)}
.total .big{font-size:46px;font-weight:700;letter-spacing:-.03em;line-height:1.1}
.bar{height:8px;border-radius:4px;background:var(--bg);margin-top:12px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}
form{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}form button{grid-column:1/-1}
.chips{display:flex;gap:6px;flex-wrap:wrap;grid-column:1/-1}.chips button{min-height:36px;padding:6px 12px;font-size:14px}.chips button.on{background:var(--accent);color:#fff}
ul{list-style:none;padding:0;margin:18px 0 0}li{display:flex;gap:10px;padding:12px 4px;border-bottom:1px solid var(--card)}li span{flex:1}li b{font-variant-numeric:tabular-nums}
.link{background:none;padding:0;min-height:0;color:var(--accent);font-size:15px}`,
`<h1>Spending</h1><div class="mute" id="month"></div>
<div class="total"><div class="mute">Spent this month</div><div class="big" id="total">0</div><div class="mute" id="left"></div><div class="bar"><i id="bar"></i></div>
<button class="link" id="budgetBtn" style="margin-top:10px">Set monthly budget</button></div>
<form id="f"><input id="amt" inputmode="decimal" placeholder="Amount" required autocomplete="off"><input id="note" placeholder="What for?" autocomplete="off">
<div class="chips" id="cats"></div><button class="primary">Add</button></form>
<ul id="list"></ul>`,
`const st = Object.assign({budget:0, items:[]}, JSON.parse(localStorage.getItem('spending') || '{}'));
const CATS = ['Food','Transport','Fun','Shopping','Bills','Other']; let cat = 'Food';
const fmt = n => n.toLocaleString(undefined,{style:'currency',currency:st.currency||'USD'});
const ym = new Date().toISOString().slice(0,7);
function save(){ localStorage.setItem('spending', JSON.stringify(st)); render(); }
function render(){
  month.textContent = new Date().toLocaleDateString(undefined,{month:'long',year:'numeric'});
  cats.innerHTML = ''; CATS.forEach(c => { const b = document.createElement('button'); b.type='button'; b.textContent = c; b.className = c === cat ? 'on' : ''; b.onclick = () => { cat = c; render(); }; cats.append(b); });
  const mine = st.items.filter(i => i.at.startsWith(ym));
  const sum = mine.reduce((a,i) => a + i.amt, 0);
  total.textContent = fmt(sum);
  left.textContent = st.budget ? fmt(Math.max(0, st.budget - sum)) + ' left of ' + fmt(st.budget) : '';
  bar.parentElement.hidden = !st.budget; bar.style.width = st.budget ? Math.min(100, sum/st.budget*100) + '%' : 0;
  list.innerHTML = '';
  mine.slice().reverse().forEach(i => { const li = document.createElement('li'); li.innerHTML = '<span></span><b></b>'; li.querySelector('span').textContent = (i.note || i.cat) + ' · ' + new Date(i.at).toLocaleDateString(undefined,{month:'short',day:'numeric'}); li.querySelector('b').textContent = fmt(i.amt); li.onclick = () => { if (confirm('Delete this entry?')) { st.items.splice(st.items.indexOf(i),1); save(); } }; list.append(li); });
  window.afterware && afterware.widget.set({template:'stat',title:'Spent this month',value:fmt(sum),progress:st.budget ? Math.min(1,sum/st.budget) : undefined});
}
f.onsubmit = e => { e.preventDefault(); const a = parseFloat(amt.value.replace(',','.')); if (!(a > 0)) return; st.items.push({amt:a, note:note.value.trim(), cat, at:new Date().toISOString()}); amt.value=''; note.value=''; save(); };
budgetBtn.onclick = () => { const b = parseFloat(prompt('Monthly budget', st.budget || '')); if (b >= 0) { st.budget = b; save(); } };
render();`);

const notes = doc({ name: 'Notes', icon: 'notebook-pen', color: '#6550e8' }, '#ca8a04', `
.bar{display:flex;gap:8px;margin-top:16px}.bar input{flex:1}
ul{list-style:none;padding:0;margin:14px 0 0;display:flex;flex-direction:column;gap:8px}
li{padding:14px 16px;border-radius:16px;background:var(--card)}li b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
li span{color:var(--mute);font-size:14px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ed{position:fixed;inset:0;background:var(--bg);display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top) + 12px) 16px calc(env(safe-area-inset-bottom) + 12px)}
#ed[hidden]{display:none}#ed .tools{display:flex;justify-content:space-between}
#ed textarea{flex:1;border:0;background:none;color:var(--fg);font:18px/1.5 system-ui,-apple-system,sans-serif;resize:none;outline:none;margin-top:10px}
.ghost{background:none;padding:8px 0;color:var(--accent);font-weight:600}`,
`<h1>Notes</h1>
<div class="bar"><input id="q" placeholder="Search" autocomplete="off"><button class="primary" id="add">New</button></div>
<ul id="list"></ul>
<div id="ed" hidden><div class="tools"><button class="ghost" id="done">Done</button><button class="ghost" id="del" style="color:var(--mute)">Delete</button></div><textarea id="txt" placeholder="Start writing…"></textarea></div>`,
`let ns = JSON.parse(localStorage.getItem('notes') || '[]'), open = null;
function save(){ localStorage.setItem('notes', JSON.stringify(ns)); }
function render(){
  const s = q.value.toLowerCase();
  list.innerHTML = '';
  ns.slice().sort((a,b) => b.at - a.at).filter(n => n.text.toLowerCase().includes(s)).forEach(n => {
    const [first, ...rest] = n.text.trim().split('\\n'); const li = document.createElement('li');
    li.innerHTML = '<b></b><span></span>'; li.querySelector('b').textContent = first || 'New note';
    li.querySelector('span').textContent = new Date(n.at).toLocaleDateString() + '  ' + rest.join(' ').slice(0,80);
    li.onclick = () => edit(n); list.append(li);
  });
  const latest = ns.slice().sort((a,b) => b.at - a.at).slice(0,4).map(n => n.text.trim().split('\\n')[0] || 'New note');
  window.afterware && afterware.widget.set({template:'list',title:'Notes',items:latest});
}
function edit(n){ open = n; txt.value = n.text; ed.hidden = false; txt.focus(); }
add.onclick = () => { const n = {id:Date.now(), text:'', at:Date.now()}; ns.push(n); edit(n); };
txt.oninput = () => { open.text = txt.value; open.at = Date.now(); save(); };
done.onclick = () => { if (!open.text.trim()) ns = ns.filter(n => n !== open); open = null; ed.hidden = true; save(); render(); };
del.onclick = () => { if (confirm('Delete this note?')) { ns = ns.filter(n => n !== open); open = null; ed.hidden = true; save(); render(); } };
q.oninput = render; render();`);

export const STARTERS = [
  { key: 'water', name: 'Water', icon: 'droplet', color: '#2f6fe4', blurb: 'Count glasses each day.', code: water },
  { key: 'tips', name: 'Tip Split', icon: 'receipt', color: '#178a4e', blurb: 'Split a bill fast.', code: tips },
  { key: 'today', name: 'Today', icon: 'list-checks', color: '#e4532c', blurb: 'A list for today only.', code: today },
  { key: 'habits', name: 'Habits', icon: 'flame', color: '#b45309', blurb: 'Tick off days, keep streaks.', code: habits },
  { key: 'countdown', name: 'Countdown', icon: 'hourglass', color: '#a63fc9', blurb: 'Days until what’s next.', code: countdown },
  { key: 'focus', name: 'Focus', icon: 'timer', color: '#d93f4c', blurb: 'A 25-minute focus timer.', code: focus },
  { key: 'spend', name: 'Spending', icon: 'wallet', color: '#0f8a7e', blurb: 'Log spending, watch a budget.', code: spend },
  { key: 'tally', name: 'Tally', icon: 'hash', color: '#0e7490', blurb: 'Count anything, fast.', code: tally },
  { key: 'notes', name: 'Notes', icon: 'notebook-pen', color: '#6550e8', blurb: 'Quick notes, searchable.', code: notes },
];

export const BLANK = blank;
