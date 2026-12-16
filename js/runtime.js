// The Afterware runtime: runs a user app inside a sandboxed iframe (its own opaque
// origin, so it can never read the builder's storage or your API key), gives it a
// persistent localStorage bridged to IndexedDB, and packs apps into share links/files.
import { kv } from './store.js';
import { iconName, validIcon, validColor, ICON_COLORS } from './icons.js';

/* ---------- metadata ---------- */

const META_RE = /<!--\s*afterware\s*(\{[\s\S]*?\})\s*-->/i;
const FILE_META_RE = /<meta\s+name=["']afterware["']\s+content='([^']*)'\s*\/?>\n?/i;

export function parseMeta(code) {
  const m = code.match(META_RE);
  if (!m) return {};
  try {
    const j = JSON.parse(m[1]);
    const out = {};
    if (typeof j.name === 'string') out.name = j.name.slice(0, 40);
    const icon = validIcon(j.icon) || (typeof j.emoji === 'string' ? iconName({ emoji: j.emoji }) : null);
    if (icon) out.icon = icon;
    if (validColor(j.color)) out.color = j.color;
    return out;
  } catch {
    return {};
  }
}

/* ---------- sandbox ---------- */

// Runs inside the sandbox before any app code.
function shimSource(appId, data) {
  const init = JSON.stringify(data || {}).replace(/</g, '\\u003c');
  return `<script>(function(){
var data=${init};var has=Object.prototype.hasOwnProperty;
function post(m){m.__aw=1;try{parent.postMessage(m,'*')}catch(e){}}
function mk(persist){var d=persist?data:{};return{
getItem:function(k){k=String(k);return has.call(d,k)?d[k]:null},
setItem:function(k,v){k=String(k);v=String(v);d[k]=v;if(persist)post({t:'set',k:k,v:v})},
removeItem:function(k){k=String(k);delete d[k];if(persist)post({t:'del',k:k})},
clear:function(){for(var k in d)delete d[k];if(persist)post({t:'clear'})},
key:function(i){var ks=Object.keys(d);return i<ks.length?ks[i]:null},
get length(){return Object.keys(d).length}}}
var ls=mk(true),ss=mk(false);
try{Object.defineProperty(window,'localStorage',{value:ls,configurable:true})}catch(e){}
try{Object.defineProperty(window,'sessionStorage',{value:ss,configurable:true})}catch(e){}
window.afterware={appId:${JSON.stringify(appId)},storage:ls,widget:{set:function(p){try{post({t:'widget',p:JSON.parse(JSON.stringify(p))})}catch(e){}},clear:function(){post({t:'widget',p:null})}}};
['log','info','warn','error'].forEach(function(l){var o=console[l];console[l]=function(){try{post({t:'log',l:l,m:Array.prototype.map.call(arguments,function(a){try{return typeof a==='string'?a:JSON.stringify(a)}catch(e){return String(a)}}).join(' ')})}catch(e){}return o.apply(console,arguments)}});
var ht=null;addEventListener('touchstart',function(e){if(e.touches.length===2){clearTimeout(ht);ht=setTimeout(function(){post({t:'menu'})},700)}else clearTimeout(ht)},{passive:true,capture:true});
['touchend','touchcancel','touchmove'].forEach(function(n){addEventListener(n,function(){clearTimeout(ht)},{passive:true,capture:true})});
addEventListener('error',function(e){post({t:'log',l:'error',m:(e.message||'Error')+(e.lineno?' (line '+e.lineno+')':'')})});
addEventListener('unhandledrejection',function(e){post({t:'log',l:'error',m:'Unhandled: '+(e.reason&&e.reason.message||e.reason)})});
})();<\/script>`;
}

// Afterware is light only. Apps made before that may carry dark-mode CSS, so it is
// left out when they run (the saved code is not changed).
export function lightOnly(code) {
  const re = /@media[^{]*prefers-color-scheme\s*:\s*dark[^{]*\{/gi;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    let depth = 1, i = re.lastIndex;
    while (i < code.length && depth) { if (code[i] === '{') depth++; else if (code[i] === '}') depth--; i++; }
    out += code.slice(last, m.index);
    last = re.lastIndex = i;
  }
  return (out + code.slice(last)).replace(/color-scheme\s*:\s*light\s+dark/gi, 'color-scheme: light')
    .replace(/(<meta[^>]+name=["']color-scheme["'][^>]+content=["'])[^"']*/gi, '$1light');
}

export function buildSrcdoc(code, appId, data) {
  code = lightOnly(code);
  const shim = shimSource(appId, data);
  const viewport = '<meta name="color-scheme" content="light">' + (/<meta[^>]+name=["']viewport/i.test(code)
    ? ''
    : '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">');
  const inject = shim + viewport;
  if (/<head[^>]*>/i.test(code)) return code.replace(/<head[^>]*>/i, (m) => m + inject);
  if (/<html[^>]*>/i.test(code)) return code.replace(/<html[^>]*>/i, (m) => m + '<head>' + inject + '</head>');
  return '<!doctype html><html><head><meta charset="utf-8">' + inject + '</head><body>' + code + '</body></html>';
}

export const SANDBOX =
  'allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads';

// Keeps one app's storage in memory and in IndexedDB, and answers its iframe's messages.
export class AppHost {
  constructor(appId, { onLog, onWidget, onChange, onMenu } = {}) {
    this.appId = appId;
    this.onLog = onLog;
    this.onWidget = onWidget;
    this.onChange = onChange;
    this.onMenu = onMenu;
    this.data = null;
    this.frame = null;
    this._pending = false;
    this._onMsg = (e) => this._handle(e);
    addEventListener('message', this._onMsg);
  }
  async load() {
    if (!this.data) this.data = (await kv.get('data:' + this.appId)) || {};
    return this;
  }
  async run(frame, code) {
    await this.load();
    this.frame = frame;
    frame.setAttribute('sandbox', SANDBOX);
    frame.srcdoc = buildSrcdoc(code, this.appId, this.data);
  }
  _handle(e) {
    if (!this.frame || e.source !== this.frame.contentWindow) return;
    const m = e.data;
    if (!m || m.__aw !== 1) return;
    if (m.t === 'set') this.data[m.k] = m.v;
    else if (m.t === 'del') delete this.data[m.k];
    else if (m.t === 'clear') this.data = {};
    else if (m.t === 'log') return this.onLog?.(m.l, m.m);
    else if (m.t === 'menu') return this.onMenu?.();
    else if (m.t === 'widget') {
      kv.set('widget:' + this.appId, m.p ? { ...m.p, at: Date.now() } : null);
      return this.onWidget?.(m.p);
    } else return;
    this.onChange?.();
    // Save right away (batched per tick): Home Screen apps can be closed at any moment.
    if (!this._pending) {
      this._pending = true;
      queueMicrotask(() => {
        this._pending = false;
        kv.set('data:' + this.appId, this.data);
      });
    }
  }
  async resetData() {
    this.data = {};
    await kv.del('data:' + this.appId);
  }
  async replaceData(data) {
    this.data = { ...(data || {}) };
    await kv.set('data:' + this.appId, this.data);
  }
  dispose() {
    if (this.data) kv.set('data:' + this.appId, this.data);
    removeEventListener('message', this._onMsg);
  }
}

/* ---------- share links ---------- */

function b64url(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64url(str) {
  const s = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

export async function pack(app) {
  const payload = { v: 2, id: app.id, name: app.name, icon: iconName(app), color: app.color, code: app.code };
  const raw = new TextEncoder().encode(JSON.stringify(payload));
  const stream = new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  return b64url(new Uint8Array(await new Response(stream).arrayBuffer()));
}

export async function unpack(str) {
  const stream = new Blob([unb64url(str)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  const j = JSON.parse(await new Response(stream).text());
  if (!j || typeof j.code !== 'string') throw new Error('Not an Afterware app');
  return {
    id: String(j.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 24) || 'shared',
    name: String(j.name || 'Untitled').slice(0, 40),
    icon: validIcon(j.icon) || iconName({ emoji: j.emoji }),
    color: validColor(j.color) || ICON_COLORS[0],
    code: j.code,
  };
}

export async function runLink(app) {
  return new URL('run.html#a=' + (await pack(app)), location.href).href;
}
export async function remixLink(app) {
  return new URL('index.html#remix=' + (await pack(app)), location.href).href;
}

/* ---------- app files (for the Files app) ---------- */

// An exported app is a normal, runnable HTML file with a little metadata tag.
export function toFile(app) {
  const meta = `<meta name="afterware" content='${JSON.stringify({
    id: app.id, name: app.name, icon: iconName(app), color: app.color,
  }).replace(/'/g, '&#39;')}'>\n`;
  let html = app.code.replace(FILE_META_RE, '');
  html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (m) => m + meta) : meta + html;
  return new File([html], slug(app.name) + '.afterware.html', { type: 'text/html' });
}

export async function fromFile(file) {
  const text = await file.text();
  const m = text.match(FILE_META_RE);
  let meta = {};
  if (m) {
    try { meta = JSON.parse(m[1].replace(/&#39;/g, "'")); } catch {}
  }
  const code = text.replace(FILE_META_RE, '');
  const inner = parseMeta(code);
  return {
    id: String(meta.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 24),
    name: String(meta.name || inner.name || file.name.replace(/\.(afterware\.)?html?$/i, '')).slice(0, 40),
    icon: validIcon(meta.icon) || inner.icon || iconName({ emoji: meta.emoji }),
    color: validColor(meta.color) || inner.color || ICON_COLORS[0],
    code,
  };
}

export function slug(s) {
  return (s || 'app').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'app';
}
