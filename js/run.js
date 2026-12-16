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

async function runApp(app, packed) {
  const icon = await brand(app);
  await kv.set('installed:' + app.id, { id: app.id, name: app.name, icon: iconName(app), color: app.color, packed, at: Date.now() });
  const frame = $('#frame');
  frame.hidden = false;
  const host = new AppHost(app.id, {
    onLog: (l, m) => console[l]?.('[app]', m),
    onMenu: () => openMenu(app, host, frame),
  });
  await host.run(frame, app.code);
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

  // In Safari (not yet on the Home Screen): guide people through Safari's own steps.
  // Arriving from Afterware's "Add to Home Screen" button shows every step and an arrow
  // at Safari's ⋯ button; arriving from a shared link starts folded, tap to unfold.
  if (!standalone && !sessionStorage.getItem('aw.hint.' + app.id)) {
    const wanted = wantInstall;
    const iPhone = /iPhone|iPod/.test(navigator.userAgent);
    const hint = $('#hint');
    $('#hintIcon').src = icon;
    $('#hintName').textContent = app.name;
    $('#remixLink').href = 'index.html#remix=' + packed;
    hint.classList.toggle('min', !wanted);
    $('#hintSub').textContent = wanted ? 'Four taps to put it on your Home Screen' : 'Tap to put it on your Home Screen';
    hint.hidden = false;
    $('#arrow').hidden = !(wanted && iPhone);
    hint.onclick = (e) => {
      if (e.target.closest('#hintClose, a') || !hint.classList.contains('min')) return;
      hint.classList.remove('min');
      $('#hintSub').textContent = 'Four taps to put it on your Home Screen';
      $('#arrow').hidden = !iPhone;
    };
    // The share sheet a page opens is the system one for this link. Whether it lists
    // "Add to Home Screen" (Safari's own sheet does) is to be checked on a real iPhone.
    if (navigator.share) {
      const t = $('#shareTry');
      t.hidden = false;
      t.onclick = () => navigator.share({ title: app.name, url: location.href }).catch(() => {});
    }
    $('#hintClose').onclick = () => {
      hint.hidden = true;
      $('#arrow').hidden = true;
      sessionStorage.setItem('aw.hint.' + app.id, '1');
    };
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
  if (!m) return showLauncher();
  try {
    const app = await unpack(m[1]);
    await runApp(app, m[1]);
  } catch (e) {
    showLauncher('This app link is damaged or incomplete.');
  }
}

addEventListener('hashchange', () => location.reload());
boot();
