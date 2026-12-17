// Afterware runner. One page that becomes any app: the app travels in the URL
// (#a=...), so each Home Screen icon points at its own app with no server needed.
import { kv, listByPrefix } from './store.js';
import { AppHost, pack, unpack, fromFile } from './runtime.js';
import { iconPNG, iconSVG, iconName } from './icons.js';
import * as backup from './backup.js';

const $ = (s) => document.querySelector(s);
const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
// Afterware's "Add to Home Screen" button opens run.html?install#a=…. Drop the flag
// before anything reads the URL, so the Home Screen icon saves the clean link.
const wantInstall = new URLSearchParams(location.search).has('install');
if (wantInstall) history.replaceState(null, '', location.pathname + location.hash);

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

async function brand(app) {
  const glyph = iconName(app);
  const icon = await iconPNG(glyph, app.color, 360);
  document.title = app.name;
  $('#appTitle').content = app.name;
  $('#touchIcon').href = icon;
  $('#favicon').href = icon;
  document.querySelector('meta[name="theme-color"]').content = '#f3efe5';
  // A per-app manifest, so Add to Home Screen uses this app's name, icon and URL.
  const manifest = {
    name: app.name,
    short_name: app.name,
    start_url: location.href,
    scope: new URL('./', location.href).href,
    id: new URL('run.html?app=' + app.id, location.href).href,
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: app.color,
    icons: [
      { src: await iconPNG(glyph, app.color, 512), sizes: '512x512', type: 'image/png', purpose: 'any' },
      // White glyph alone, for systems that tint icons themselves.
      { src: await iconPNG(glyph, app.color, 512, { background: false }), sizes: '512x512', type: 'image/png', purpose: 'monochrome' },
    ],
  };
  const link = document.createElement('link');
  link.rel = 'manifest';
  link.href = 'data:application/manifest+json,' + encodeURIComponent(JSON.stringify(manifest));
  document.head.append(link);
  return icon;
}

const splashOff = () => { const s = $('#splash'); if (!s || s.classList.contains('out')) return; s.classList.add('out'); setTimeout(() => s.remove(), 300); };
async function runApp(app, packed) {
  $('#spName').textContent = app.name;
  const icon = await brand(app);
  $('#spIcon').innerHTML = `<img src="${icon}" alt="">`;
  await kv.set('installed:' + app.id, { id: app.id, name: app.name, icon: iconName(app), color: app.color, packed, at: Date.now() });
  const frame = $('#frame');
  frame.hidden = false;
  const host = new AppHost(app.id, {
    onLog: (l, m) => console[l]?.('[app]', m),
    onMenu: () => openMenu(app, host, frame),
  });
  await host.run(frame, app.code);
  setTimeout(splashOff, 150);
  addEventListener('pagehide', () => host.dispose());
  backup.protectStorage();

  // Home Screen apps have no browser chrome, so tell people once how to reach backups.
  if (standalone && !localStorage.getItem('aw.tip.menu')) {
    localStorage.setItem('aw.tip.menu', '1');
    const tip = $('#tip');
    tip.hidden = false;
    setTimeout(() => (tip.hidden = true), 5000);
    tip.onclick = () => (tip.hidden = true);
  }

  // In the browser (not yet on the Home Screen): draw out the browser's own steps.
  // Arriving from Afterware's "Add to Home" button opens them with an arrow at the
  // button to tap; arriving from a shared link starts folded, tap to unfold.
  if (!standalone && !sessionStorage.getItem('aw.hint.' + app.id)) showHint(app, icon, packed);
}

const svg = (d, w = 22) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const G = {
  more: svg('<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>'),
  kebab: svg('<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>'),
  burger: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  share: svg('<path d="M12 3v12M7 8l5-5 5 5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),
  add: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>'),
  safari: svg('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
  done: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
};

// Android Chrome can install for real; keep its prompt for the Install button.
let installPrompt = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; document.dispatchEvent(new Event('aw-can-install')); });

// The steps differ by phone and browser. Only Safari on iPhone puts the button
// at the bottom; the rest keep it at the top.
function installPlan() {
  const ua = navigator.userAgent;
  const iOS = /iPhone|iPod|iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const iPhone = /iPhone|iPod/.test(ua);
  if (iOS && /FBAN|FBAV|Instagram|LinkedInApp|Snapchat|musical_ly|TikTok|Line\/|GSA\//.test(ua)) return {
    steps: [[G.more, 'Tap the menu'], [G.safari, 'Open in Safari'], [G.add, 'Add to Home Screen']],
    sub: 'This app’s browser can’t add to your Home Screen, so open the page in Safari first.', action: 'copy',
  };
  if (iOS && /CriOS|EdgiOS/.test(ua)) return {
    steps: [[G.share, 'Tap Share at the top'], [G.add, 'Add to Home Screen'], [G.done, 'Tap Add']], arrow: 'up', top: true,
  };
  if (iOS && /FxiOS/.test(ua)) return {
    steps: [[G.burger, 'Tap the menu'], [G.share, 'Share'], [G.add, 'Add to Home Screen']],
  };
  if (iOS && !iPhone) return {
    steps: [[G.share, 'Tap Share at the top'], [G.add, 'Add to Home Screen'], [G.done, 'Tap Add']], top: true,
  };
  if (iOS) return {
    steps: [[G.more, 'Tap ⋯ below'], [G.share, 'Tap Share'], [G.add, 'Add to Home Screen']],
    sub: 'Don’t see it? Tap View More in the share sheet. Then tap Add.', arrow: 'down',
  };
  if (/Android/.test(ua)) return {
    steps: [[G.kebab, 'Tap ⋮ at the top'], [G.add, 'Add to Home screen'], [G.done, 'Tap Install']], arrow: 'up', top: true, android: true,
  };
  return { steps: [], sub: 'Open this link on your phone to put the app on its Home Screen.', action: 'copy' };
}

function showHint(app, icon, packed) {
  const plan = installPlan();
  const hint = $('#hint');
  const arrow = $('#arrow');
  $('#hintIcon').src = icon;
  $('#hintName').textContent = app.name;
  $('#remixLink').href = 'index.html#remix=' + packed;
  $('#hintSteps').style.setProperty('--n', plan.steps.length || 1);
  $('#hintSteps').innerHTML = plan.steps.map(([g, t], i) => `<li class="${i ? '' : 'now'}"><span class="g">${g}</span><span>${t}</span></li>`).join('');
  $('#hintSteps').hidden = !plan.steps.length;
  $('#hintSub').textContent = plan.sub || '';
  hint.classList.toggle('top', !!plan.top);
  arrow.classList.toggle('up', plan.arrow === 'up');

  const act = $('#hintAction');
  const setAction = (label, fn) => { act.textContent = label; act.onclick = fn; act.hidden = false; };
  if (plan.action === 'copy') {
    setAction('Copy link', async () => {
      try { await navigator.clipboard.writeText(location.href); act.textContent = 'Copied'; } catch { act.textContent = 'Copy from the address bar'; }
    });
  }
  const offerInstall = () => setAction('Install', async () => {
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') close();
  });
  if (plan.android) { if (installPrompt) offerInstall(); else document.addEventListener('aw-can-install', offerInstall, { once: true }); }

  const unfold = () => {
    hint.classList.remove('min');
    $('#hintLead').textContent = 'Put it on your Home Screen';
    arrow.hidden = !plan.arrow;
  };
  const close = () => {
    hint.hidden = true;
    arrow.hidden = true;
    sessionStorage.setItem('aw.hint.' + app.id, '1');
  };
  $('#hintClose').onclick = (e) => { e.stopPropagation(); close(); };
  hint.hidden = false;
  if (wantInstall) unfold();
  else {
    hint.classList.add('min');
    $('#hintLead').textContent = 'Tap to put it on your Home Screen';
    arrow.hidden = true;
    hint.querySelector('.hh').onclick = unfold;
  }
}

// Backup menu for one app, opened by holding two fingers on the screen.
function openMenu(app, host, frame) {
  const m = $('#menu');
  $('#menuName').textContent = app.name;
  $('#menuLast').textContent = 'Last backup of this app: ' + backup.ago(+localStorage.getItem('aw.lastBackup.' + app.id) || 0);
  m.hidden = false;
  $('#menuClose').onclick = () => (m.hidden = true);
  $('#menuBackup').onclick = async () => {
    await host.load();
    const ok = await backup.saveFile(backup.backupFile(backup.appBackup(app, host.data), app.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-backup'));
    if (ok) {
      localStorage.setItem('aw.lastBackup.' + app.id, String(Date.now()));
      m.hidden = true;
    }
  };
  $('#menuRestore').onchange = async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try {
      const data = backup.dataFor(app.id, await backup.readJSON(f));
      if (!data) throw new Error();
      if (!confirm(`Replace ${app.name}'s data on this phone with the backup?`)) return;
      await host.replaceData(data);
      await host.run(frame, app.code);
  setTimeout(splashOff, 150);
      m.hidden = true;
    } catch {
      alert(`That file has no backup of ${app.name}.`);
    }
  };
  $('#menuRemix').href = 'index.html#remix=' + location.hash.slice(3);
}

async function showLauncher(message) {
  $('#launcher').hidden = false;
  if (message) $('#err').textContent = message;
  const recent = (await listByPrefix('installed:')).filter(Boolean).sort((a, b) => b.at - a.at);
  $('#recent').innerHTML = '';
  for (const r of recent) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#a=' + r.packed;
    const img = document.createElement('img');
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSVG(iconName(r), r.color));
    a.append(img, document.createTextNode(r.name));
    li.append(a);
    $('#recent').append(li);
  }
  $('#pick').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const app = await fromFile(f);
      if (!app.id) {
        // A file without an id gets one from its contents, so re-importing it keeps its data.
        const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(app.code)));
        app.id = [...hash.slice(0, 6)].map((b) => b.toString(16).padStart(2, '0')).join('');
      }
      location.replace('#a=' + (await pack(app)));
    } catch {
      $('#err').textContent = 'That file is not an app Afterware can run.';
    }
  };
}

async function boot() {
  const m = location.hash.match(/^#a=([A-Za-z0-9_-]+)/);
  if (!m) { $('#splash')?.remove(); return showLauncher(); }
  try {
    const app = await unpack(m[1]);
    await runApp(app, m[1]);
  } catch (e) {
    $('#splash')?.remove();
    showLauncher('This app link is damaged or incomplete.');
  }
}

addEventListener('hashchange', () => location.reload());
boot();
setTimeout(() => { const s = document.querySelector('#splash'); if (s) { s.classList.add('out'); setTimeout(() => s.remove(), 300); } }, 4000);
