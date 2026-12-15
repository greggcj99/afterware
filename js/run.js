// Afterware runner. One page that becomes any app: the app travels in the URL
// (#a=...), so each Home Screen icon points at its own app with no server needed.
import { kv, listByPrefix } from './store.js';
import { AppHost, pack, unpack, fromFile, iconDataURL } from './runtime.js';

const $ = (s) => document.querySelector(s);
const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

function brand(app) {
  const icon = iconDataURL(app.emoji, app.color, 180);
  document.title = app.name;
  $('#appTitle').content = app.name;
  $('#touchIcon').href = icon;
  $('#favicon').href = icon;
  document.querySelector('meta[name="theme-color"]').content = app.color;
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
    icons: [{ src: iconDataURL(app.emoji, app.color, 512), sizes: '512x512', type: 'image/png', purpose: 'any' }],
  };
  const link = document.createElement('link');
  link.rel = 'manifest';
  link.href = 'data:application/manifest+json,' + encodeURIComponent(JSON.stringify(manifest));
  document.head.append(link);
  return icon;
}

async function runApp(app, packed) {
  const icon = brand(app);
  await kv.set('installed:' + app.id, { id: app.id, name: app.name, emoji: app.emoji, color: app.color, packed, at: Date.now() });
  const frame = $('#frame');
  frame.hidden = false;
  const host = new AppHost(app.id, { onLog: (l, m) => console[l]?.('[app]', m) });
  await host.run(frame, app.code);
  addEventListener('pagehide', () => host.dispose());

  if (!standalone && !sessionStorage.getItem('aw.hint.' + app.id)) {
    $('#hintIcon').src = icon;
    $('#hintName').textContent = app.name;
    $('#remixLink').href = 'index.html#remix=' + packed;
    $('#hint').hidden = false;
    $('#hintClose').onclick = () => {
      $('#hint').hidden = true;
      sessionStorage.setItem('aw.hint.' + app.id, '1');
    };
  }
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
    img.src = iconDataURL(r.emoji, r.color, 80);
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
