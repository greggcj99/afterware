// Afterware builder.
import { kv, listByPrefix, uid } from './store.js';
import { AppHost, parseMeta, runLink, remixLink, unpack, toFile, fromFile, buildSrcdoc, SANDBOX } from './runtime.js';
import { generate, settings, MODELS, friendlyError, checkKey } from './ai.js';
import { STARTERS, NEWEST, CATEGORIES, BLANK } from './starters.js';
import { MOMENTS, momentNow, lifeOrder, QUICK, pickApps, collection } from './collections.js';
import * as backup from './backup.js';
import { iconHTML, iconSVG, iconName, ICON_NAMES, ICON_COLORS } from './icons.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const COLORS = ICON_COLORS;
const MAX_VERSIONS = 30;

let current = null; // the app open in the editor
let host = null;
let job = null; // running AI request { abort, appId }
let saveTimer = null;
let pendingPrompt = null;
let runTimer = null;
const making = new Set(); // app ids being generated from the home screen

/* ---------- data ---------- */

async function allApps() {
  return (await listByPrefix('app:')).filter(Boolean).sort((a, b) => b.updatedAt - a.updatedAt);
}
const getApp = (id) => kv.get('app:' + id);
async function putApp(app) {
  app.updatedAt = Date.now();
  backup.markChanged();
  await kv.set('app:' + app.id, app);
  return app;
}
// Opening the same starter, remix link or file again reuses the copy you already have,
// as long as you haven't changed it. Otherwise every tap or reload added another copy.
async function findUntouched(code) {
  if (!code) return null;
  return (await allApps()).find((a) => a.code === code && (a.versions?.length || 0) <= 1) || null;
}
async function createApp({ name, icon, color, code, prompts = [], remixedFrom = null, reuse = false, starter = null, copyOf = null }) {
  if (reuse) {
    const existing = await findUntouched(code);
    if (existing) return existing;
  }
  const meta = parseMeta(code || '');
  const app = {
    id: uid(),
    name: name || meta.name || 'New App',
    icon: icon || meta.icon || 'sparkles',
    color: color || meta.color || COLORS[Math.floor(Math.random() * COLORS.length)],
    code: code || '',
    prompts,
    remixedFrom,
    ...(starter ? { starter } : {}),
    ...(copyOf ? { copyOf } : {}),
    versions: code ? [{ at: Date.now(), code, note: remixedFrom ? 'Remixed from ' + remixedFrom : 'Created' }] : [],
    createdAt: Date.now(),
  };
  backup.protectStorage();
  return putApp(app);
}
function addVersion(app, note) {
  const last = app.versions.at(-1);
  if (last && last.code === app.code) return;
  app.versions.push({ at: Date.now(), code: app.code, note });
  if (app.versions.length > MAX_VERSIONS) app.versions.splice(0, app.versions.length - MAX_VERSIONS);
}

/* ---------- ui helpers ---------- */

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('on'), 2400);
}
const sheet = $('#sheet');
function openSheet(title, html) {
  $('#sheetTitle').textContent = title;
  $('#sheetBody').innerHTML = html;
  if (!sheet.open) sheet.showModal();
  return $('#sheetBody');
}
const closeSheet = () => sheet.open && sheet.close();
$('#sheetClose').onclick = closeSheet;
sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });

async function share(url, title) {
  if (navigator.share) {
    try { await navigator.share({ title, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  await navigator.clipboard.writeText(url);
  toast('Link copied');
}

/* ---------- routing ---------- */

async function route() {
  const before = document.querySelector('.view:not([hidden])');
  await routeInner();
  // Motion: tabs cross-fade, pages pushed from a tab slide in a little from the right.
  const v = document.querySelector('.view:not([hidden])');
  if (!v || v === before || reduceMotionNow()) return;
  const push = !/^#\/(mine|templates)?$/.test(location.hash || '#/') || /^#\/templates\/./.test(location.hash);
  v.classList.remove('enter-tab', 'enter-push');
  void v.offsetWidth;
  v.classList.add(push ? 'enter-push' : 'enter-tab');
}
const reduceMotionNow = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
async function routeInner() {
  const h = location.hash;
  if (h.startsWith('#remix=')) {
    try {
      const src = await unpack(h.slice(7));
      const app = await createApp({ name: src.name, icon: src.icon, color: src.color, code: src.code, remixedFrom: src.name, reuse: true });
      history.replaceState(null, '', '#/app/' + app.id);
      toast('Your own copy of ' + src.name);
    } catch {
      history.replaceState(null, '', '#/');
      toast('That remix link is broken');
    }
    return route();
  }
  const m = h.match(/^#\/app\/([a-z0-9]+)/i);
  const t = h.match(/^#\/templates(?:\/([a-z0-9]+))?/i);
  const mine = /^#\/mine/.test(h);
  const setp = /^#\/settings/.test(h);
  // The tab bar shows on the three tab pages, and back buttons return to the last one.
  const tab = m || (t && t[1]) || setp ? null : mine ? 'mine' : t ? 'shelf' : 'store';
  if (tab) lastTab = { mine: '#/mine', shelf: '#/templates', store: '#/' }[tab];
  $('#tabbar').hidden = !tab;
  document.body.classList.toggle('has-tabs', !!tab);
  $('#tabbar').querySelectorAll('a').forEach((a) => a.classList.toggle('on', a.dataset.tab === tab));
  $('#vBack').setAttribute('href', lastTab);
  $('#templates').hidden = !t || !!t[1];
  $('#viewer').hidden = !t || !t[1];
  if (!t || !t[1]) $('#vFrame').srcdoc = '';
  $('#settings').hidden = !setp;
  if (setp) return showSettings();
  if (m) return openEditor(m[1]);
  if (t) return showTemplates(t[1]);
  return showHome(mine ? 'mine' : 'store');
}
let lastTab = '#/';
addEventListener('hashchange', route);

/* ---------- home ---------- */

const ADD_GLYPH = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
const SHARE_GLYPH = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
// Each app's link is worked out ahead of time: iOS only opens the share sheet straight
// from a tap, and packing the app is async.
const appLinks = new Map();
async function linkFor(app) {
  const c = appLinks.get(app.id);
  if (c?.code === app.code && c.name === app.name && c.color === app.color) return c.url;
  const url = await runLink(app);
  appLinks.set(app.id, { code: app.code, name: app.name, color: app.color, url });
  return url;
}
const readyLink = (app) => { const c = appLinks.get(app.id); return c?.code === app.code ? c.url : null; };
// Opens the share sheet for the app's own page, nothing else. The link is normally
// ready before the tap; if not, it's made first (iOS still allows the sheet a moment
// after the tap). Browsers with no share sheet get the link copied instead.
async function shareApp(app, url) {
  if (!app?.code) return toast('Find the app first');
  url = url || (await linkFor(app));
  if (navigator.share) return navigator.share({ title: app.name, url }).catch(() => {});
  try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch { toast('Sharing isn’t available in this browser'); }
}
// One line under an app's name: the shelf's blurb, or what you asked for.
function blurbOf(a) {
  const s = STARTERS.find((x) => x.key === starterOf(a));
  if (s) return s.blurb;
  const p = a.prompts?.[0];
  return p ? p.charAt(0).toUpperCase() + p.slice(1) : 'Found by you';
}

async function showHome(tab = 'store') {
  await leaveEditor();
  $('#editor').hidden = true;
  $('#templates').hidden = true;
  $('#viewer').hidden = true;
  $('#home').hidden = tab !== 'store';
  $('#mine').hidden = tab !== 'mine';
  document.title = tab === 'mine' ? 'Your apps · Afterware' : 'Afterware';
  const apps = await allApps();
  $('#mineCount').textContent = apps.length ? apps.length + (apps.length === 1 ? ' app' : ' apps') + ' on this phone' : 'On this phone';
  $('#noApps').hidden = apps.length > 0;
  $('#backupNudge').hidden = !apps.length || !backup.backupIsStale(Math.min(...apps.map((a) => a.createdAt || Date.now())));
  $('#tabbar [data-tab=mine]').classList.toggle('dot', !$('#backupNudge').hidden);
  $('#nudgeText').textContent = 'Last backup: ' + backup.ago(backup.lastBackup());
  $('#backupRowValue').textContent = backup.ago(backup.lastBackup());
  $('#apps').innerHTML = apps
    .map((a) => `<div class="arow mine ${making.has(a.id) ? 'making' : ''}">
      <button class="tile" data-id="${a.id}">${iconHTML(a)}<span class="app-name"><b>${esc(a.name)}</b><small>${making.has(a.id) ? 'Being found…' : esc(blurbOf(a))}</small></span></button>
      ${a.code ? `<div class="app-actions"><button class="get add-home" data-add="${a.id}" aria-label="Add ${esc(a.name)} to Home Screen">${ADD_GLYPH}<span>Add to Home</span></button><button class="get row-share" data-share="${a.id}" aria-label="Share ${esc(a.name)}">${SHARE_GLYPH}<span>Share</span></button></div>` : ''}
    </div>`)
    .join('');
  renderStore(apps);
  apps.filter((a) => a.code).forEach((a) => linkFor(a));
  $('#apps').onclick = async (e) => {
    const add = e.target.closest('[data-add]');
    const sh = e.target.closest('[data-share]');
    if (sh) { const app = apps.find((x) => x.id === sh.dataset.share); return shareApp(app, readyLink(app)); }
    if (add) return openInstall(apps.find((x) => x.id === add.dataset.add));
    const t = e.target.closest('.tile');
    if (t) location.hash = '#/app/' + t.dataset.id;
  };
}

// The store front: an app of the day, then the start of each shelf as swipeable pages of
// three rows. "See all" opens the whole shelf. Drawing every app here made the Store slow.
const PER_SHELF = 12;
function storeRow(s, owned, cls = 'starter') {
  return `<div class="arow ${cls}" data-key="${s.key}">
    <button class="tile">${iconHTML(s)}<span class="app-name"><b>${esc(s.name)}</b><small>${esc(s.blurb)}</small></span></button>
    <button class="get" data-get="${s.key}" aria-label="${owned ? 'Open' : 'Get'} ${esc(s.name)}">${owned ? 'Open' : 'Get'}</button>
  </div>`;
}
function storeClick(e) {
  const g = e.target.closest('[data-get]');
  if (g) return getFlow(g, g.dataset.get);
  const r = e.target.closest('[data-key]');
  if (r) location.hash = '#/templates/' + r.dataset.key;
}
function renderStore(apps) {
  const owned = new Set(apps.map(starterOf).filter(Boolean));
  ownedKeys = owned;
  renderSearch();
  const now = new Date();
  const day = Math.floor((Date.now() - now.getTimezoneOffset() * 6e4) / 864e5);
  const mk = momentNow(now), m = MOMENTS[mk], mApps = pickApps(m.keys);
  // App of the day comes from what's useful right now, and changes every day.
  const f = mApps[day % mApps.length] || STARTERS[day % STARTERS.length];
  const cat = CATEGORIES.find((c) => c.key === f.cat)?.name || '';
  $('#feature').innerHTML = `<div class="feature" data-key="${f.key}" style="--c:${f.color}">
    <div class="feature-copy" role="link" tabindex="0" aria-label="App of the day: ${esc(f.name)}. ${esc(f.blurb)}">
      <span class="feature-kicker">${esc(m.greet)} · App of the day</span>
      <h2>${esc(f.blurb)}</h2>
    </div>
    <span class="tcard-shot feature-shot"><iframe data-key="${f.key}" tabindex="-1" aria-hidden="true" sandbox="${SANDBOX}"></iframe></span>
    <div class="feature-foot">${iconHTML(f, 'sm')}<span><b>${esc(f.name)}</b><small>${esc(cat)}</small></span>
      <button class="get" data-get="${f.key}">${owned.has(f.key) ? 'Open' : 'Get'}</button></div>
  </div>`;
  $('#feature').onclick = storeClick;
  $('#feature').onkeydown = (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.feature-copy')) { e.preventDefault(); storeClick(e); } };
  const rows = (list, cls) => `<div class="rowpages${list.length > 3 ? ' paged' : ''}">${list.map((s) => storeRow(s, owned.has(s.key), cls)).join('')}</div>`;
  const when = now.toLocaleDateString(undefined, { weekday: 'long' }) + ' ' + m.kicker.toLowerCase();
  // Right now: the rest of this moment's apps, after the app of the day.
  const nowList = mApps.filter((s) => s.key !== f.key);
  // Life moments, the one in season first.
  const life = lifeOrder(now);
  const lifeCard = (c, i) => { const list = pickApps(c.keys);
    return `<a class="life${i === 0 && c.months.includes(now.getMonth()) ? ' season' : ''}" href="#/templates" data-coll="c:${c.key}">
      <span class="life-fan">${list.slice(0, 3).map((s) => iconHTML(s)).join('')}</span>
      ${i === 0 && c.months.includes(now.getMonth()) ? '<span class="life-tag">In season</span>' : ''}
      <b>${esc(c.name)}</b><small>${esc(c.line)}</small><span class="life-n">${list.length} apps</span></a>`; };
  // The newest arrivals, a different handful each day.
  const start = (day * 9) % NEWEST.length;
  const newList = NEWEST.slice(start, start + 9).concat(NEWEST.slice(0, Math.max(0, start + 9 - NEWEST.length)));
  $('#starters').innerHTML = `
    <div class="sec-head now-head"><div><span class="sec-kicker">${esc(when)}</span><h2>${esc(m.title)}</h2></div><a href="#/templates" data-coll="m:${mk}">See all</a></div>
    ${rows(nowList, 'pick')}
    <div class="sec-head"><div><span class="sec-kicker">Collections</span><h2>What’s going on?</h2></div></div>
    <div class="lifes">${life.map(lifeCard).join('')}</div>
    <div class="sec-head"><div><span class="sec-kicker">In a hurry</span><h2>Quick tools</h2></div><a href="#/templates" data-cat="tools">See all</a></div>
    <div class="quick">${pickApps(QUICK).map((s) => `<button class="qt" data-key="${s.key}">${iconHTML(s)}<span>${esc(s.name)}</span></button>`).join('')}</div>
    <div class="sec-head"><div><span class="sec-kicker">Just in</span><h2>New on the shelf</h2></div></div>
    ${rows(newList, 'pick')}
    <div class="every"><span>Every shelf</span></div>
    ${CATEGORIES.map((c) => `
    <div class="sec-head"><h2>${esc(c.name)}</h2><a href="#/templates" data-cat="${c.key}">See all</a></div>
    ${rows(STARTERS.filter((s) => s.cat === c.key).slice(0, PER_SHELF), 'starter')}`).join('')}`;
  $('#starters').onclick = (e) => {
    const a = e.target.closest('a[data-cat], a[data-coll]');
    if (a) { tplCat = a.dataset.cat || a.dataset.coll; return; }
    storeClick(e);
  };
  lazyPreviews($('#feature'));
}

// A template is a way to get your copy of it, not a new copy on every tap.
async function getTemplate(key) {
  const s = STARTERS.find((x) => x.key === key);
  if (!s) return null;
  const mine = (await allApps()).find((a) => starterOf(a) === s.key);
  return mine || createApp({ name: s.name, icon: s.icon, color: s.color, code: s.code, starter: s.key });
}
async function useTemplate(key) {
  const app = await getTemplate(key);
  if (app) location.hash = '#/app/' + app.id;
}

// Get works like a store: the button turns into a filling ring, then into Open, and
// you stay where you were. Open (or the app page's Get) goes into the app.
const RING = '<svg class="ring" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="2.2"/><circle class="fill" cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 10 10)"/></svg>';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
async function getFlow(btn, key, { open = false } = {}) {
  if (btn.classList.contains('getting')) return;
  if (ownedKeys.has(key)) return useTemplate(key);
  const name = STARTERS.find((x) => x.key === key)?.name || 'app';
  btn.classList.add('getting');
  btn.setAttribute('aria-label', 'Getting ' + name);
  btn.innerHTML = RING;
  const [app] = await Promise.all([getTemplate(key), new Promise((r) => setTimeout(r, reduceMotion ? 0 : 750))]);
  ownedKeys.add(key);
  document.querySelectorAll(`[data-get="${key}"], #vUse[data-key="${key}"]`).forEach((b) => {
    b.classList.remove('getting');
    b.classList.add('got');
    b.textContent = 'Open';
    b.setAttribute('aria-label', 'Open ' + name);
  });
  if (open && app) setTimeout(() => (location.hash = '#/app/' + app.id), reduceMotion ? 0 : 350);
}

/* ---------- template gallery ---------- */

// Each card shows the template actually running, shrunk down. Previews start with no
// saved data and can't save any (nothing listens to their storage messages).
const previewDoc = (s) => buildSrcdoc(s.code, 'preview' + s.key, {});
// Nine small previews are cheap, and loading them all at once avoids blank cards
// when the shelf is scrolled while hidden. They are staggered so the page stays quick.
function lazyPreviews(root) {
  root.querySelectorAll('iframe[data-key]').forEach((f, i) => {
    setTimeout(() => {
      f.style.setProperty('--s', ((f.parentElement.clientWidth || 158) / 390).toFixed(4));
      f.srcdoc = previewDoc(STARTERS.find((x) => x.key === f.dataset.key));
    }, 60 * i);
  });
}

let tplCat = 'all';
// The shelf page lists one shelf, a collection from the Store, or everything.
document.addEventListener('click', (e) => { if (tplCat.includes(':') && e.target.closest('#tabbar [data-tab=shelf], #allTemplates')) tplCat = 'all'; });
const tplList = () => collection(tplCat)?.apps || STARTERS.filter((s) => tplCat === 'all' || s.cat === tplCat);
async function showTemplates(key) {
  await leaveEditor();
  $('#home').hidden = true;
  $('#mine').hidden = true;
  $('#editor').hidden = true;
  if (key) return showViewer(key);
  document.title = 'The shelf · Afterware';
  const cur = collection(tplCat);
  $('#tplCats').innerHTML = [...(cur ? [{ key: tplCat, name: cur.name }] : []), { key: 'all', name: 'All' }, ...CATEGORIES]
    .map((c) => `<button class="pill ${c.key === tplCat ? 'on' : ''}" data-cat="${c.key}">${esc(c.name)}</button>`).join('');
  $('#tplCats').onclick = (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    tplCat = b.dataset.cat;
    showTemplates();
  };
  const coll = collection(tplCat);
  $('#tplColl').hidden = !coll;
  if (coll) $('#tplColl').innerHTML = `<h2>${esc(coll.name)}</h2>${coll.line ? `<p>${esc(coll.line)}</p>` : ''}`;
  const list = tplList();
  const owned = new Set((await allApps()).map(starterOf).filter(Boolean));
  $('#tplGrid').innerHTML = list.map((s) => storeRow(s, owned.has(s.key)).replace('class="arow starter"', 'class="arow tcard"')).join('');
  $('#tplGrid').onclick = storeClick;
}

$('#wishBtn').onclick = () => {
  location.hash = '#/';
  setTimeout(() => $('#makeInput').focus(), 80);
};

async function showViewer(key) {
  const list = tplList().some((s) => s.key === key) ? tplList() : STARTERS;
  const i = list.findIndex((s) => s.key === key);
  if (i < 0) { location.hash = '#/templates'; return; }
  const s = list[i];
  document.title = s.name + ' · Afterware';
  $('#vIdent').innerHTML = '';
  $('#vIcon').innerHTML = iconHTML(s);
  $('#vName').textContent = s.name;
  const catName = CATEGORIES.find((c) => c.key === s.cat)?.name || '';
  $('#vCat').textContent = catName;
  $('#vAbout').textContent = s.about || s.blurb;
  const kb = Math.max(1, Math.round(new Blob([s.code]).size / 1024));
  $('#vInfo').innerHTML = [
    ['Category', catName],
    ['Works offline', 'Yes, once it’s on your phone'],
    ['Your data', 'Stays on this phone'],
    ['Account', 'None needed'],
    ['Size', kb + ' KB'],
    ['From', 'The Afterware shelf'],
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
  requestAnimationFrame(() => { const w = $('.v-phone').clientWidth; if (w) $('.v-phone').style.setProperty('--vs', (w / 390).toFixed(4)); });
  if ($('#vScroll').dataset.key !== s.key) { $('#vScroll').scrollTop = 0; $('#vScroll').dataset.key = s.key; }
  $('#vBlurb').textContent = s.blurb;
  const mine = (await allApps()).find((a) => starterOf(a) === s.key);
  $('#vUse').textContent = mine ? 'Open' : 'Get';
  $('#vUse').className = 'get';
  $('#vUse').dataset.key = s.key;
  if (mine) ownedKeys.add(s.key);
  $('#vUse').onclick = () => getFlow($('#vUse'), s.key, { open: true });
  const f = $('#vFrame');
  f.setAttribute('sandbox', SANDBOX);
  if (f.dataset.key !== s.key) { f.dataset.key = s.key; f.srcdoc = previewDoc(s); }
  // Up to 9 dots, sliding with the current app; long shelves also say where you are.
  const d0 = Math.max(0, Math.min(i - 4, list.length - 9));
  $('#vDots').innerHTML = list.slice(d0, d0 + 9).map((x, j) => `<a href="#/templates/${x.key}" class="${j + d0 === i ? 'on' : ''}" aria-label="${esc(x.name)}"></a>`).join('')
    + (list.length > 9 ? `<span class="v-count">${i + 1} of ${list.length}</span>` : '');
  const go = (d) => { location.hash = '#/templates/' + list[(i + d + list.length) % list.length].key; };
  $('#vPrev').onclick = () => go(-1);
  $('#vNext').onclick = () => go(1);
  viewerGo = go;
}
// Swipe left or right anywhere outside the running app to move between templates.
let viewerGo = null;
{
  let x0 = null, y0 = 0;
  const v = $('#viewer');
  v.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  v.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) viewerGo?.(dx < 0 ? 1 : -1);
  });
  addEventListener('keydown', (e) => {
    if ($('#viewer').hidden || e.target.closest?.('input,textarea')) return;
    if (e.key === 'ArrowRight') viewerGo?.(1);
    if (e.key === 'ArrowLeft') viewerGo?.(-1);
  });
}

$('#makeForm').onsubmit = async (e) => {
  e.preventDefault();
  const prompt = $('#makeInput').value.trim();
  if (!prompt) return $('#makeInput').focus();
  if (!settings.key) return openConnect(() => $('#makeForm').requestSubmit());
  const app = await createApp({ name: 'Finding…', icon: 'sparkles', code: '', prompts: [prompt] });
  $('#makeInput').value = '';
  renderSearch();
  pendingPrompt = { id: app.id, prompt }; // openEditor picks this up
  location.hash = '#/app/' + app.id;
};
$('#makeInput').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.shiftKey) return;
  e.preventDefault();
  // With shelf matches on screen, Enter just shows them; asking Claude is the explicit last row.
  if (shelfMatches(e.target.value).length) e.target.blur();
  else $('#makeForm').requestSubmit();
});
$('#makeInput').addEventListener('input', (e) => {
  const t = e.target;
  t.style.height = 'auto';
  t.style.height = Math.min(120, t.scrollHeight) + 'px';
  renderSearch();
});
$('#clearBtn').onclick = () => {
  const i = $('#makeInput');
  i.value = '';
  i.dispatchEvent(new Event('input'));
  i.focus();
};

// Search looks on the shelf first, as you type. Asking Claude for a new app is the last row.
const STOP = new Set('a an and app apps the for my me to of that with which what when where i in on it is be can do get want need some keep track tracks'.split(' '));
const words = (t) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
function shelfMatches(q) {
  const qs = words(q);
  if (!qs.length) return [];
  return STARTERS.map((s) => {
    const name = words(s.name), rest = words([s.blurb, s.tags || '', CATEGORIES.find((c) => c.key === s.cat)?.name || ''].join(' '));
    let score = 0;
    for (const w of qs) {
      const hit = (list) => list.some((x) => x === w || (w.length > 3 && (x.startsWith(w) || w.startsWith(x.slice(0, Math.max(4, x.length - 2))))));
      if (hit(name)) score += 3; else if (hit(rest)) score += 1;
    }
    return { s, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).map((x) => x.s);
}
let ownedKeys = new Set();
function renderSearch() {
  const q = $('#makeInput').value.trim();
  const on = q.length > 0;
  $('#clearBtn').hidden = !on;
  $('#ideas').hidden = on;
  $('#feature').hidden = on;
  $('#storeBody').hidden = on;
  $('#results').hidden = !on;
  if (!on) return;
  const found = shelfMatches(q).slice(0, 5);
  $('#results').innerHTML = (found.length
    ? `<div class="sec-head"><h2>On the shelf</h2><span class="count">${found.length} ${found.length === 1 ? 'match' : 'matches'}</span></div>
       <div class="rows">${found.map((s) => storeRow(s, ownedKeys.has(s.key))).join('')}</div>`
    : `<p class="no-match">Nothing on the shelf matches yet.</p>`)
    + `<button type="button" class="find-new" id="findNew">
         <span class="find-new-mark">${ADD_GLYPH}</span>
         <span><b>Find a new one</b><small>“${esc(q)}”</small></span>
         <span class="get">Find</span>
       </button>`;
}
$('#results').onclick = (e) => {
  if (e.target.closest('#findNew')) return $('#makeForm').requestSubmit();
  storeClick(e);
};

$('#blankBtn').onclick = async () => {
  const app = await createApp({ code: BLANK, reuse: true });
  setBuilder(true);
  location.hash = '#/app/' + app.id;
  setTimeout(() => setTab('code'), 50);
};

$('#importFile').onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    if (/\.json$/i.test(f.name) || f.type === 'application/json') return restoreFrom(f);
    const src = await fromFile(f);
    const app = await createApp({ name: src.name, icon: src.icon, color: src.color, code: src.code, reuse: true });
    toast('Imported ' + app.name);
    location.hash = '#/app/' + app.id;
  } catch (err) {
    toast('Could not read that file');
  }
};

/* ---------- first run ---------- */

// Three cards the first time someone opens Afterware.
const WELCOME = [
  { t: 'Any app you can think of', p: 'Afterware is a store of small, oddly specific apps, for the things no big app does quite right.', g: '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>' },
  { t: 'Found for you', p: 'Search the shelf first. If nothing fits, describe what you need and Claude finds you a new one in about a minute.', g: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>' },
  { t: 'Yours, on this phone', p: 'No account. Your apps and what you save in them are kept on this phone. Put them on your Home Screen and back them up to Files.', g: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>' },
];
function showWelcome() {
  if (localStorage.getItem('aw.welcomed')) return;
  const w = document.createElement('div');
  w.id = 'welcome';
  w.setAttribute('role', 'dialog');
  w.setAttribute('aria-label', 'Welcome to Afterware');
  let i = 0;
  const draw = () => {
    const c = WELCOME[i];
    w.innerHTML = `<div class="w-card">
      <div class="w-mark"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${c.g}</svg></div>
      <span class="kicker">${i === 0 ? 'Welcome to Afterware' : `${i + 1} of ${WELCOME.length}`}</span>
      <h1>${c.t}</h1><p>${c.p}</p></div>
      <div class="w-foot"><div class="v-dots">${WELCOME.map((_, j) => `<a class="${j === i ? 'on' : ''}"></a>`).join('')}</div>
      <button class="primary" id="wNext">${i < WELCOME.length - 1 ? 'Next' : 'Start browsing'}</button>
      ${i < WELCOME.length - 1 ? '<button class="link" id="wSkip">Skip</button>' : ''}</div>`;
    w.querySelector('#wNext').onclick = () => (i < WELCOME.length - 1 ? (i++, draw()) : done());
    w.querySelector('#wSkip')?.addEventListener('click', done);
  };
  const done = () => { localStorage.setItem('aw.welcomed', '1'); w.classList.add('out'); setTimeout(() => w.remove(), 250); };
  draw();
  document.body.append(w);
}

// The Claude key step, shown the first time someone asks for a new app.
function openConnect(then) {
  const body = openSheet('Connect Claude', `
    <p>Afterware asks Claude to find new apps. Claude needs a key from your own Anthropic account. Each new app usually costs a few cents.</p>
    <ol class="connect">
      <li><b>Get a key</b><span>Sign in at platform.claude.com, open API keys, and create one.</span>
        <a class="get" href="https://platform.claude.com/" target="_blank" rel="noopener">Open platform.claude.com</a></li>
      <li><b>Paste it here</b>
        <div class="paste-row"><input type="password" id="cKey" placeholder="sk-ant-…" autocomplete="off" aria-label="Claude API key"><button class="get" id="cPaste" type="button">Paste</button></div></li>
      <li><b>Check it works</b><span id="cMsg">Checking is free. Nothing is charged.</span></li>
    </ol>
    <button class="primary" id="cGo" style="width:100%">Check and continue</button>
    <p class="note">The key is saved only in this browser and sent only to Anthropic. You can change it in Settings.</p>`);
  const input = body.querySelector('#cKey');
  if (!navigator.clipboard?.readText) body.querySelector('#cPaste').hidden = true;
  body.querySelector('#cPaste').onclick = async () => { try { input.value = (await navigator.clipboard.readText()).trim(); } catch {} input.focus(); };
  body.querySelector('#cGo').onclick = async () => {
    const key = input.value.trim();
    const msg = body.querySelector('#cMsg');
    msg.className = '';
    if (!key) { msg.textContent = 'Paste your key first.'; msg.className = 'bad'; return input.focus(); }
    const go = body.querySelector('#cGo');
    go.disabled = true; go.textContent = 'Checking…';
    try {
      await checkKey(key);
      settings.key = key;
      msg.textContent = 'It works.'; msg.className = 'good';
      setTimeout(() => { closeSheet(); toast('Claude is connected'); then?.(); }, 500);
    } catch (e) {
      msg.textContent = e?.status === 401 ? 'That key wasn’t accepted. Check you copied all of it.' : friendlyError(e);
      msg.className = 'bad';
      go.disabled = false; go.textContent = 'Check and continue';
    }
  };
}

/* ---------- settings ---------- */

function openSettings() { location.hash = '#/settings'; }
async function showSettings() {
  await leaveEditor();
  for (const id of ['home', 'mine', 'templates', 'viewer', 'editor']) $('#' + id).hidden = true;
  $('#settings').hidden = false;
  document.title = 'Settings · Afterware';
  $('#setBack').setAttribute('href', lastTab);
  const body = $('#setBody');
  body.innerHTML = `
    <h4 class="sub">Finding apps</h4>
    <div class="set-card">
    <label for="sKey">Claude API key</label>
    <input type="password" id="sKey" placeholder="sk-ant-…" autocomplete="off" value="${esc(settings.key)}">
    <p class="note">Saved only in this browser and sent only to Anthropic. Each new app usually costs a few cents.${settings.key ? '' : ' <button class="link" id="sConnect" type="button">Walk me through it</button>'}</p>
    <label for="sModel">Model</label>
    <select id="sModel">${MODELS.map((m) => `<option value="${m.id}" ${m.id === settings.model ? 'selected' : ''}>${m.label}</option>`).join('')}</select>
    <label for="sEffort">Effort</label>
    <select id="sEffort">${['low', 'medium', 'high'].map((x) => `<option ${x === settings.effort ? 'selected' : ''}>${x}</option>`).join('')}</select>
    <div class="row" style="margin-top:18px"><button class="ghost" id="sClear">Remove key</button><button class="primary" id="sSave">Save</button></div>
    </div>
    <h4 class="sub">Keeping your apps safe</h4>
    <div class="set-card">
    <p id="sStore">Checking storage…</p>
    <p>Last backup: <b>${backup.ago(backup.lastBackup())}</b>. A backup is one file with every app, its versions and its data. Keep it in Files or iCloud Drive.</p>
    <div class="row"><button class="primary" id="sBackup">Back up all</button>
    <label class="ghost" style="justify-content:center">Restore<input type="file" id="sRestore" accept=".json,application/json" hidden></label></div>
    <div id="sAside"></div>
    <p class="note" style="margin-top:14px">Apps on your Home Screen keep their own data. To back that up, open the app, hold two fingers on the screen, and choose “Back up this app”.</p>
    </div>
    <h4 class="sub">About</h4>
    <div class="set-card set-list">
      <button class="tool" id="sWelcome" type="button"><b>Show the welcome again</b><small>The three cards new visitors see</small></button>
      <button class="tool" id="sBuilder" type="button"><b>${builderMode() ? 'Hide the code' : 'Show the code'}</b><small>For people who like to write or read apps themselves</small></button>
      <div class="tool"><b>Afterware</b><small>A prototype. No account and no Afterware server. Your apps and your key are kept on this phone. When you ask for a new app or a change, your request, your key and the app’s code go to Anthropic. Version <span id="sVer">…</span>.</small></div>
    </div>
  `;
  caches?.keys?.().then((k) => { const v = k.find((x) => x.startsWith('aw-v')); if (v && $('#sVer')) $('#sVer').textContent = v.slice(3); }).catch(() => {});
  body.querySelector('#sConnect')?.addEventListener('click', () => openConnect(() => showSettings()));
  body.querySelector('#sWelcome').onclick = () => { localStorage.removeItem('aw.welcomed'); showWelcome(); };
  body.querySelector('#sBuilder').onclick = () => { setBuilder(!builderMode()); showSettings(); toast(builderMode() ? 'Code is shown in every app' : 'Code is hidden'); };
  backup.isProtected().then((p) => {
    const el = body.querySelector('#sStore');
    if (el) el.innerHTML = p
      ? '✓ <b>Protected.</b> This browser has agreed not to clear Afterware’s storage on its own.'
      : p === false
        ? '<b>Not protected yet.</b> Safari may clear website data you haven’t used for a while. Add Afterware to your Home Screen and keep a backup.'
        : 'This browser can’t say whether storage is protected. Keep a backup.';
  });
  listByPrefix('aside:').then((aside) => {
    aside = aside.filter(Boolean);
    const el = body.querySelector('#sAside');
    if (!el || !aside.length) return;
    el.innerHTML = `<p>${aside.length} extra cop${aside.length === 1 ? 'y was' : 'ies were'} of shelf apps set aside so each shows up once. Their data is still here.</p><div class="row"><button class="ghost" id="sAsideBack">Put them back</button></div>`;
    el.querySelector('#sAsideBack').onclick = async () => {
      for (const a of aside) {
        const { asideAt, starter, ...app } = a;
        await kv.set('app:' + app.id, { ...app, copyOf: 'restored', updatedAt: Date.now() });
        await kv.del('aside:' + app.id);
      }
      toast(`Put back ${aside.length} app${aside.length === 1 ? '' : 's'}`);
      route();
    };
  });
  body.querySelector('#sBackup').onclick = backupNow;
  body.querySelector('#sRestore').onchange = (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) restoreFrom(f); };
  body.querySelector('#sSave').onclick = () => {
    settings.key = body.querySelector('#sKey').value;
    settings.model = body.querySelector('#sModel').value;
    settings.effort = body.querySelector('#sEffort').value;
    toast('Saved');
    showSettings();
  };
  body.querySelector('#sClear').onclick = () => { settings.key = ''; toast('Key removed'); showSettings(); };
}
$('#settingsBtn').onclick = $('#mineSettingsBtn').onclick = () => openSettings();

async function backupNow() {
  const all = await backup.collectAll();
  if (!all.apps.length) return toast('No apps to back up yet');
  const ok = await backup.saveFile(backup.backupFile(all, 'afterware-backup'));
  if (!ok) return;
  backup.markBackedUp();
  closeSheet();
  toast(`Backed up ${all.apps.length} app${all.apps.length === 1 ? '' : 's'}`);
  if (!current) route();
}

async function restoreFrom(file) {
  try {
    const r = await backup.restoreAll(await backup.readJSON(file));
    closeSheet();
    toast(`Restored: ${r.added} new, ${r.updated} updated` + (r.kept ? `, ${r.kept} already up to date` : ''));
    if (current) location.hash = '#/mine'; else route();
  } catch {
    toast('That file is not an Afterware backup');
  }
}
$('#nudgeBtn').onclick = backupNow;
$('#backupRowBtn').onclick = backupNow;
// Small line glyphs for the list rows.
document.querySelectorAll('[data-glyph]').forEach((el) => { el.innerHTML = iconSVG(el.dataset.glyph, '#000', { background: false }); });

/* ---------- editor ---------- */

const codeEl = $('#code');
let frame = $('#frame');
// A fresh iframe for every run: reusing one across quick app switches can leave it blank.
function freshFrame() {
  const f = document.createElement('iframe');
  f.id = 'frame';
  f.title = 'App preview';
  frame.replaceWith(f);
  frame = f;
  return f;
}
const consoleEl = $('#console');
let errors = 0;

// Most people just want the app, so the code and console are tucked away. Anyone who
// wants them turns them on from the ⋯ menu (or by writing an app themselves).
const builderMode = () => localStorage.getItem('aw.builder') === '1';
function setBuilder(on) {
  localStorage.setItem('aw.builder', on ? '1' : '0');
  $('#editor').classList.toggle('builder', on);
  if (!on) setTab('preview');
}
function setTab(tab) {
  $('#panes').dataset.tab = tab;
  for (const b of $('#tabs').children) b.classList.toggle('on', b.dataset.tab === tab);
}
$('#tabs').onclick = (e) => { const b = e.target.closest('button'); if (b) setTab(b.dataset.tab); };

function log(level, msg) {
  const line = document.createElement('div');
  line.className = level;
  line.textContent = msg;
  consoleEl.append(line);
  consoleEl.scrollTop = consoleEl.scrollHeight;
  if (level === 'error') {
    errors++;
    $('#errCount').textContent = errors;
    $('#errCount').hidden = false;
  }
}
function clearConsole() {
  consoleEl.textContent = '';
  errors = 0;
  $('#errCount').hidden = true;
}
$('#consoleBtn').onclick = () => { consoleEl.hidden = !consoleEl.hidden; };
$('#reloadBtn').onclick = () => runPreview();

async function runPreview() {
  if (!current || !host) return;
  clearConsole();
  freshFrame();
  if (!current.code.trim()) {
    frame.srcdoc = '<body style="font:15px system-ui;color:#999;display:grid;place-items:center;height:90vh;margin:0">Writing your app…</body>';
    return;
  }
  await host.run(frame, current.code);
}

function renderIdent() {
  if (current?.code) linkFor(current);
  $('#edIcon').innerHTML = iconSVG(iconName(current), current.color);
  $('#edName').textContent = current.name;
  document.title = current.name + ' · Afterware';
}

async function openEditor(id) {
  const app = await getApp(id);
  if (!app) { location.hash = '#/'; return; }
  if (current?.id !== id) await leaveEditor();
  current = app;
  $('#home').hidden = true;
  $('#mine').hidden = true;
  $('#editor').hidden = false;
  $('#editor').classList.toggle('builder', builderMode());
  linkFor(app);
  renderIdent();
  renderFinding();
  codeEl.value = app.code;
  host?.dispose();
  host = new AppHost(app.id, {
    onLog: log,
    onWidget: () => {},
    onChange: backup.markChanged,
  });
  setTab('preview');
  await runPreview();
  setStatus(null);
  if (job && job.appId === id) setStatus('Writing…');
  if (pendingPrompt?.id === id) {
    const p = pendingPrompt.prompt;
    pendingPrompt = null;
    runAI(p, true);
  }
}

async function leaveEditor() {
  if (!current) return;
  // Tear down synchronously first, so a fast tap into another app can't be undone
  // by this function finishing later.
  const leaving = current;
  clearTimeout(saveTimer);
  clearTimeout(runTimer);
  host?.dispose();
  host = null;
  current = null;
  freshFrame();
  const app = await getApp(leaving.id);
  if (app && job?.appId !== leaving.id && app.versions.at(-1)?.code !== leaving.code) {
    app.code = leaving.code;
    addVersion(app, 'Edited by hand');
    await putApp(app);
  }
}

codeEl.addEventListener('input', () => {
  if (!current || job?.appId === current.id) return;
  current.code = codeEl.value;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    const app = await getApp(current.id);
    app.code = current.code;
    const meta = parseMeta(app.code);
    Object.assign(app, meta);
    Object.assign(current, meta);
    renderIdent();
    await putApp(app);
  }, 400);
  clearTimeout(runTimer);
  runTimer = setTimeout(runPreview, 700);
});
codeEl.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    document.execCommand('insertText', false, '  ');
  }
});

$('#backBtn').onclick = () => { location.hash = lastTab; };

/* ---------- AI ---------- */

function setStatus(text, isErr = false) {
  $('#status').hidden = !text;
  $('#status').classList.toggle('err', isErr);
  $('#statusText').textContent = text || '';
  $('#stopBtn').hidden = isErr || !job;
  $('#askBtn').disabled = !!job;
}
$('#stopBtn').onclick = () => job?.abort();

// Plain words for a version's note, and a short date for it.
function describeUpdate(note = '') {
  const m = note.match(/^(Found|Made|Changed|Before|Remixed from):?\s*(.*)$/);
  if (!m) return { title: note === 'Restored' ? 'Went back to an earlier version' : note === 'Created' ? 'First version' : note || 'Edited', quote: '' };
  if (m[1] === 'Found' || m[1] === 'Made') return { title: 'First version', quote: m[2] };
  if (m[1] === 'Changed') return { title: 'Changed', quote: m[2] };
  if (m[1] === 'Before') return { title: 'Your edits before a change', quote: m[2] };
  return { title: 'Your copy of ' + m[2], quote: '' };
}
function when(at) {
  const d = new Date(at), now = new Date();
  const t = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const days = Math.round((new Date(now.toDateString()) - new Date(d.toDateString())) / 864e5);
  if (days === 0) return 'Today, ' + t;
  if (days === 1) return 'Yesterday, ' + t;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: d.getFullYear() === now.getFullYear() ? undefined : 'numeric' });
}

/* ---------- the finding moment ---------- */
// A new app gets a store-style progress page instead of a code editor waiting.
const FSTEPS = ['Reading your request', 'Sketching the screens', 'Building it', 'Checking it works'];
let finding = null; // { appId, prompt, step, pct, meta, state: 'working' | 'done' | 'failed', msg }
function renderFinding() {
  const f = finding;
  const show = !!f && current?.id === f.appId;
  $('#finding').hidden = !show;
  $('#editor').classList.toggle('is-finding', show);
  if (!show) return;
  $('#fAsk').textContent = '“' + f.prompt + '”';
  $('#fName').textContent = f.state === 'done' ? f.meta.name : f.state === 'failed' ? 'Not found this time' : f.meta?.name || 'Finding your app';
  $('#fIcon').innerHTML = f.meta?.icon ? iconHTML(f.meta) : '<span class="f-blank"></span>';
  $('#fIcon').classList.toggle('shaping', f.state === 'working');
  $('#fBar').style.width = (f.state === 'done' ? 100 : f.pct) + '%';
  $('#finding').classList.toggle('done', f.state === 'done');
  $('#finding').classList.toggle('failed', f.state === 'failed');
  $('#fSteps').innerHTML = FSTEPS.map((t, i) => {
    const cls = f.state === 'done' || i < f.step ? 'did' : i === f.step ? (f.state === 'failed' ? 'stuck' : 'now') : '';
    return `<li class="${cls}"><span class="f-tick"></span>${t}</li>`;
  }).join('');
  $('#fErr').hidden = f.state !== 'failed';
  $('#fErr').textContent = f.msg || '';
  $('#fOpen').hidden = $('#fHome').hidden = f.state !== 'done';
  $('#fRetry').hidden = f.state !== 'failed';
  $('#fCancel').hidden = f.state === 'done';
  $('#fCancel').textContent = f.state === 'failed' ? 'Back to the Store' : 'Cancel';
}
function findingUpdate(patch) {
  if (!finding) return;
  Object.assign(finding, patch);
  renderFinding();
}
// Creep forward while waiting for the first words, so the page never looks stuck.
setInterval(() => {
  if (finding?.state === 'working' && finding.step === 0 && finding.pct < 9) findingUpdate({ pct: finding.pct + 0.5 });
}, 400);
$('#fOpen').onclick = () => { finding = null; renderFinding(); };
$('#fHome').onclick = () => { finding = null; renderFinding(); openInstall(); };
$('#fRetry').onclick = () => { const p = finding.prompt; finding = null; runAI(p, true); };
$('#fCancel').onclick = async () => {
  if (finding?.state === 'working') return job?.abort();
  const id = finding?.appId;
  finding = null;
  renderFinding();
  const a = id && (await getApp(id));
  if (a && !a.code) await kv.del('app:' + id);
  location.hash = '#/';
};

async function runAI(prompt, fresh = false) {
  if (!current) return;
  if (!settings.key) return openConnect(() => runAI(prompt, fresh));
  if (job) return toast('Already working on it');
  const appId = current.id;
  const app = await getApp(appId);
  const before = app.code;
  const ctrl = new AbortController();
  job = { appId, abort: () => ctrl.abort() };
  making.add(appId);
  const big = fresh && !before?.trim();
  if (big) {
    finding = { appId, prompt, step: 0, pct: 3, meta: null, state: 'working' };
    renderFinding();
  } else {
    setStatus(fresh ? 'Finding your app…' : 'Changing your app…');
    if (fresh) setTab('code');
  }
  let chars = 0;
  try {
    const res = await generate({
      prompt,
      code: fresh ? '' : before,
      history: fresh ? [] : (app.prompts || []).slice(-6),
      signal: ctrl.signal,
      onText: (html) => {
        chars = html.length;
        if (big) {
          const m = parseMeta(html);
          findingUpdate({
            step: chars > 2500 ? 2 : 1,
            pct: Math.min(88, 10 + (chars / 14000) * 78),
            meta: m.name ? { name: m.name, icon: m.icon || 'sparkles', color: m.color || '#6b6256' } : finding?.meta,
          });
        }
        if (current?.id === appId) {
          if (fresh || $('#panes').dataset.tab === 'code') {
            codeEl.value = html;
            codeEl.scrollTop = codeEl.scrollHeight;
          }
          $('#statusText').textContent = `Writing… ${(chars / 1000).toFixed(1)}k characters`;
        }
      },
    });
    const latest = await getApp(appId);
    if (!latest) return;
    if (!fresh && before) addVersion(latest, 'Before: ' + prompt);
    latest.code = res.html;
    Object.assign(latest, parseMeta(res.html));
    latest.prompts = fresh && latest.prompts?.length ? latest.prompts : [...(latest.prompts || []), prompt];
    addVersion(latest, (fresh ? 'Found: ' : 'Changed: ') + prompt);
    await putApp(latest);
    if (big) findingUpdate({ step: 3, pct: 94 });
    if (current?.id === appId) {
      current = latest;
      codeEl.value = latest.code;
      renderIdent();
      setTab('preview');
      await runPreview();
    }
    if (big) findingUpdate({ state: res.truncated ? 'failed' : 'done', meta: { name: latest.name, icon: latest.icon, color: latest.color },
      msg: res.truncated ? 'The app got cut off before the end. Try again, or ask for something smaller.' : '' });
    job = null;
    setStatus(res.truncated ? 'The app got cut off before the end. Try asking for something smaller.' : null, res.truncated);
    if (!res.truncated && !(big && current?.id === appId)) toast(fresh ? latest.name + ' is ready' : 'Done');
  } catch (e) {
    job = null;
    const msg = ctrl.signal.aborted ? 'Stopped before it was finished.' : friendlyError(e);
    if (big) findingUpdate({ state: 'failed', msg });
    if (current?.id === appId && !big) {
      codeEl.value = before;
      setStatus(msg, true);
      if (fresh && !before) setTab('preview');
    }
    if (fresh && !before) {
      const a = await getApp(appId);
      if (a && !a.code) { a.name = 'Untitled'; await putApp(a); if (current?.id === appId) { current.name = 'Untitled'; renderIdent(); } }
    }
  } finally {
    job = null;
    making.delete(appId);
    $('#askBtn').disabled = false;
    $('#stopBtn').hidden = true;
  }
}

$('#askForm').onsubmit = (e) => {
  e.preventDefault();
  const p = $('#askInput').value.trim();
  if (!p) return;
  $('#askInput').value = '';
  autoGrow();
  runAI(p, !current?.code?.trim());
};
const autoGrow = () => {
  const t = $('#askInput');
  t.style.height = 'auto';
  t.style.height = Math.min(140, t.scrollHeight) + 'px';
};
$('#askInput').addEventListener('input', autoGrow);
$('#askInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); $('#askForm').requestSubmit(); }
});

/* ---------- app menus ---------- */

$('#identBtn').onclick = () => {
  if (!current) return;
  const body = openSheet('Name and icon', `
    <label for="iName">Name</label><input type="text" id="iName" maxlength="40" value="${esc(current.name)}">
    <div class="icon-preview" id="iPrev"></div>
    <label>Colour</label><div class="swatches">${COLORS.map((c) => `<button type="button" style="background:${c}" data-c="${c}" class="${c === current.color ? 'on' : ''}" aria-label="${c}"></button>`).join('')}</div>
    <label for="iSearch">Icon</label><input type="text" id="iSearch" placeholder="Search icons" autocomplete="off">
    <div class="glyphs" id="iGlyphs"></div>
    <div class="row" style="margin-top:20px"><button class="primary" id="iSave">Save</button></div>`);
  let color = COLORS.includes(current.color) ? current.color : COLORS[0];
  let icon = iconName(current);
  const preview = () => {
    body.querySelector('#iPrev').innerHTML = `<span class="appicon big">${iconSVG(icon, color)}</span>`;
    body.querySelectorAll('#iGlyphs button').forEach((x) => x.classList.toggle('on', x.dataset.g === icon));
  };
  const glyphs = (q = '') => {
    body.querySelector('#iGlyphs').innerHTML = ICON_NAMES.filter((n) => n.includes(q.trim().toLowerCase()))
      .map((n) => `<button type="button" data-g="${n}" title="${n}" aria-label="${n}">${iconSVG(n, '#000', { background: false })}</button>`).join('');
    preview();
  };
  body.querySelector('#iSearch').oninput = (e) => glyphs(e.target.value);
  body.querySelector('#iGlyphs').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) { icon = b.dataset.g; preview(); }
  };
  body.querySelector('.swatches').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    color = b.dataset.c;
    body.querySelectorAll('.swatches button').forEach((x) => x.classList.toggle('on', x === b));
    preview();
  };
  glyphs();
  body.querySelector('#iSave').onclick = async () => {
    const app = await getApp(current.id);
    app.name = body.querySelector('#iName').value.trim() || app.name;
    app.icon = icon;
    delete app.emoji;
    app.color = color;
    // keep the metadata comment in the code in step, so exports and AI edits keep it
    const metaLine = `<!-- afterware ${JSON.stringify({ name: app.name, icon: app.icon, color: app.color })} -->`;
    app.code = /<!--\s*afterware\s*\{[\s\S]*?\}\s*-->/i.test(app.code)
      ? app.code.replace(/<!--\s*afterware\s*\{[\s\S]*?\}\s*-->/i, metaLine)
      : metaLine + '\n' + app.code;
    await putApp(app);
    current = app;
    codeEl.value = app.code;
    renderIdent();
    closeSheet();
  };
};

$('#shareBtn').onclick = () => current && shareApp(current, readyLink(current));
$('#installBtn').onclick = () => openInstall();

// A web page can't open Safari's "Add to Home Screen" itself (no install API on iOS,
// and the share sheet a page can open doesn't offer it). So this goes straight to the
// app's own page with a step-by-step guide that points at Safari's buttons.
async function openInstall(app = current) {
  if (!app?.code) return toast('Find the app first');
  const url = (await runLink(app)).replace('run.html#', 'run.html?install#');
  await leaveEditor();
  // Inside a Home Screen web app there's no Safari bar to add from, so use Safari.
  if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) window.open(url, '_blank');
  else location.href = url;
}

$('#moreBtn').onclick = () => {
  if (!current) return;
  const body = openSheet(current.name, `
    <div class="menu">
      <button data-a="install">Put on Home Screen</button>
      <button data-a="share">Share a link <small>others get their own copy</small></button>
      <button data-a="file">Save as a file <small>for the Files app</small></button>
      <button data-a="versions">Updates <small>${current.versions?.length || 0}</small></button>
      <button data-a="builder">${builderMode() ? 'Hide the code' : 'Show the code'} <small>for people who code</small></button>
      <button data-a="dup">Duplicate</button>
      <button data-a="reset">Clear this app’s saved data</button>
      <button data-a="delete" class="danger">Delete app</button>
    </div>`);
  body.querySelector('.menu').onclick = (e) => {
    const a = e.target.closest('button')?.dataset.a;
    if (a) menuAction(a);
  };
};

async function menuAction(a) {
  if (!current) return;
  if (a === 'install') return openInstall();
  if (a === 'share') {
    if (!current.code) return toast('Find the app first');
    const run = await runLink(current);
    const remix = await remixLink(current);
    const body = openSheet('Share ' + current.name, `
      <p>Links hold the whole app. Your saved data is never included.</p>
      <div class="menu">
        <button data-l="run">Share the app <small>opens and runs it</small></button>
        <button data-l="remix">Share for remixing <small>opens a copy in Afterware</small></button>
      </div>
      <p class="note">A public gallery where people browse and remix apps needs a small server. It is the next step after this prototype.</p>`);
    body.querySelector('.menu').onclick = (e) => {
      const l = e.target.closest('button')?.dataset.l;
      if (l) share(l === 'run' ? run : remix, current.name);
    };
    return;
  }
  if (a === 'file') {
    const file = toFile(current);
    if (navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], title: current.name }); return closeSheet(); } catch (e) { if (e.name === 'AbortError') return; }
    }
    const url = URL.createObjectURL(file);
    const link = Object.assign(document.createElement('a'), { href: url, download: file.name });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    closeSheet();
    return toast('Saved ' + file.name);
  }
  if (a === 'builder') {
    setBuilder(!builderMode());
    closeSheet();
    return;
  }
  if (a === 'versions') {
    const vs = [...(current.versions || [])].reverse();
    const body = openSheet('Updates', vs.length
      ? `<p>Every change to this app is kept, so you can always go back (the last ${MAX_VERSIONS}).</p><ol class="updates">${vs.map((v, i) => {
          const u = describeUpdate(v.note);
          const n = vs.length - i;
          const isNow = v.code === current.code && i === vs.findIndex((x) => x.code === current.code);
          return `<li>
            <div class="u-head"><b>${esc(u.title)}</b><span>${esc(when(v.at))} · Version ${n}</span></div>
            ${u.quote ? `<p class="u-quote">“${esc(u.quote)}”</p>` : ''}
            ${isNow ? '<span class="u-now">You’re on this one</span>' : `<button class="get" data-i="${vs.length - 1 - i}">Go back to this</button>`}
          </li>`;
        }).join('')}</ol>`
      : '<p>No updates yet.</p>');
    body.onclick = async (e) => {
      const b = e.target.closest('button[data-i]');
      if (!b) return;
      const app = await getApp(current.id);
      app.code = app.versions[+b.dataset.i].code;
      Object.assign(app, parseMeta(app.code));
      addVersion(app, 'Restored');
      await putApp(app);
      current = app;
      codeEl.value = app.code;
      renderIdent();
      closeSheet();
      runPreview();
      toast('Went back to that version');
    };
    return;
  }
  if (a === 'dup') {
    const app = await createApp({ name: current.name + ' copy', icon: iconName(current), color: current.color, code: current.code, copyOf: current.id });
    closeSheet();
    location.hash = '#/app/' + app.id;
    return;
  }
  if (a === 'reset') {
    if (!confirm('Clear everything ' + current.name + ' has saved in this browser?')) return;
    await host.resetData();
    closeSheet();
    runPreview();
    return toast('Data cleared');
  }
  if (a === 'delete') {
    if (!confirm('Delete ' + current.name + '? This cannot be undone.')) return;
    const id = current.id;
    host?.dispose();
    host = null;
    current = null;
    await Promise.all([kv.del('app:' + id), kv.del('data:' + id), kv.del('widget:' + id)]);
    closeSheet();
    location.hash = '#/mine';
  }
}

/* ---------- boot ---------- */

// An app that was still being made when the page reloaded has no code and can never finish.
async function cleanUp() {
  for (const a of await allApps()) {
    if (!a.code && !a.versions?.length) await kv.del('app:' + a.id);
  }
  await dedupeStarters();
}

// Which template an app came from. Untagged apps (older copies, remixes, imports) count
// only if they are the template itself, name and code. A name alone isn't enough: your
// own app may share one with something on the shelf.
const untouched = (a) => (a.versions?.length || 0) <= 1 && !a.prompts?.length && !a.remixedFrom && !a.copyOf;
function starterOf(a) {
  if (a.copyOf === 'restored') return null; // you put it back on purpose
  if (a.starter) return a.starter;
  if (a.prompts?.length) return null;
  return STARTERS.find((s) => s.name === a.name && s.code === a.code)?.key || null;
}
const hasData = (d) => d && typeof d === 'object' && Object.keys(d).length > 0;

// Earlier versions added a new copy of a template on some taps. Keep one copy of each
// template on the home screen. Extra copies move to "Set aside" in Settings, with
// their code, versions and saved data kept, so nothing is lost. Home Screen apps run
// from their own link and data, so they keep working.
async function dedupeStarters() {
  const groups = {};
  for (const a of await allApps()) {
    const k = starterOf(a);
    if (k) (groups[k] ||= []).push(a);
  }
  let moved = 0;
  for (const list of Object.values(groups)) {
    if (list.length < 2) continue;
    const info = await Promise.all(list.map(async (a) => ({ a, edited: untouched(a) ? 0 : 1, data: hasData(await kv.get('data:' + a.id)) ? 1 : 0, home: (await kv.get('installed:' + a.id)) ? 1 : 0 })));
    // Keep the copy most likely to be the one you use: saved data, then your edits,
    // then on your Home Screen, then the most recent. The rest are set aside whole.
    info.sort((x, y) => (y.data - x.data) || (y.edited - x.edited) || (y.home - x.home) || ((y.a.updatedAt || 0) - (x.a.updatedAt || 0)));
    for (const { a } of info.slice(1)) {
      await kv.set('aside:' + a.id, { ...a, asideAt: Date.now() });
      await kv.del('app:' + a.id);
      moved++;
    }
  }
  return moved;
}

$('#today').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
// A few requests to show what "any app" means. Tapping one fills the box; it doesn't send.
const IDEAS = [
  'Remind me which bin goes out on which week',
  'Track which plants I watered and when',
  'A tip jar counter for my coffee cart',
  'Log my kid’s reading minutes, with a weekly goal',
  'A packing list that remembers what I forgot last time',
  'Split rent and utilities between 3 people',
];
$('#ideas').innerHTML = IDEAS.sort(() => Math.random() - 0.5).slice(0, 3)
  .map((t) => `<button type="button" class="idea"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span>${esc(t)}</span></button>`).join('');
$('#ideas').onclick = (e) => {
  const b = e.target.closest('.idea');
  if (!b) return;
  const i = $('#makeInput');
  i.value = b.textContent.trim();
  i.dispatchEvent(new Event('input'));
  i.focus();
};
cleanUp().then(route);
showWelcome();

// Follow the phone's text size (Dynamic Type on iPhone): scale the whole page with it, within limits.
{
  const probe = document.createElement('span');
  probe.style.cssText = 'font: -apple-system-body; position: absolute; visibility: hidden';
  document.body.append(probe);
  const px = parseFloat(getComputedStyle(probe).fontSize);
  probe.remove();
  if (CSS.supports('font', '-apple-system-body') && px > 17) document.documentElement.style.zoom = Math.min(1.3, px / 17).toFixed(3);
}
listByPrefix('app:').then((a) => a.length && backup.protectStorage());
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
