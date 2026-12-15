// Hand-written starter apps. Each is a complete app, exactly what the AI would produce.

const base = `
:root{color-scheme:light dark;--bg:#f6f4ef;--fg:#141414;--mute:#8a877f;--card:#fff;--accent:ACCENT}
@media (prefers-color-scheme:dark){:root{--bg:#0f0f10;--fg:#f2efe8;--mute:#8d8a83;--card:#1b1b1d}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;background:var(--bg);color:var(--fg);font:17px/1.4 system-ui,-apple-system,sans-serif}
body{padding:calc(env(safe-area-inset-top) + 20px) 20px calc(env(safe-area-inset-bottom) + 20px)}
h1{font-size:28px;margin:0 0 4px;letter-spacing:-.02em}
.mute{color:var(--mute)}
button{font:inherit;border:0;border-radius:14px;padding:14px 18px;background:var(--card);color:var(--fg);min-height:48px}
button.primary{background:var(--accent);color:#fff;font-weight:600}
input{font:inherit;font-size:17px;width:100%;padding:14px;border-radius:14px;border:0;background:var(--card);color:var(--fg)}
`;

const water = `<!-- afterware {"name":"Water","emoji":"💧","color":"#2f7cf6"} -->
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

const tips = `<!-- afterware {"name":"Tip Split","emoji":"🧾","color":"#1f9d6b"} -->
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

const today = `<!-- afterware {"name":"Today","emoji":"✅","color":"#ff5b2e"} -->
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

const blank = `<!-- afterware {"name":"New App","emoji":"✦","color":"#6b5cff"} -->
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

export const STARTERS = [
  { key: 'water', name: 'Water', emoji: '💧', color: '#2f7cf6', blurb: 'Count glasses. Feeds a widget.', code: water },
  { key: 'tips', name: 'Tip Split', emoji: '🧾', color: '#1f9d6b', blurb: 'Split a bill fast.', code: tips },
  { key: 'today', name: 'Today', emoji: '✅', color: '#ff5b2e', blurb: 'A list for today only.', code: today },
];

export const BLANK = blank;
