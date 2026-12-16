// Keeping apps and their data safe without an account: persistent storage, plus
// backup files the person keeps in Files or iCloud Drive.
import { kv } from './store.js';

const LAST_BACKUP = 'aw.lastBackup';
const LAST_CHANGE = 'aw.lastChange';
export const REMIND_AFTER_DAYS = 7;

/* ---------- persistent storage ---------- */

// Asks the browser not to clear this site's storage on its own. Safari decides
// without a prompt; adding Afterware to the Home Screen makes a yes more likely.
export async function protectStorage() {
  if (!navigator.storage?.persist) return null;
  try {
    if (await navigator.storage.persisted()) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}
export async function isProtected() {
  try { return navigator.storage?.persisted ? await navigator.storage.persisted() : null; } catch { return null; }
}

/* ---------- bookkeeping ---------- */

export const markChanged = () => localStorage.setItem(LAST_CHANGE, String(Date.now()));
export const markBackedUp = () => localStorage.setItem(LAST_BACKUP, String(Date.now()));
export const lastBackup = () => +localStorage.getItem(LAST_BACKUP) || 0;

// Remind only when work would be lost: changes since the last backup, and either a
// week since that backup or, if there has never been one, apps that are a few days old.
export function backupIsStale(oldestAppAt = Date.now()) {
  const last = lastBackup();
  const changed = +localStorage.getItem(LAST_CHANGE) || 0;
  if (!changed || changed <= last) return false;
  if (!last) return Date.now() - oldestAppAt > 3 * 864e5;
  return Date.now() - last > REMIND_AFTER_DAYS * 864e5;
}

export function ago(t) {
  if (!t) return 'never';
  const d = Math.floor((Date.now() - t) / 864e5);
  if (d < 1) return 'today';
  if (d === 1) return 'yesterday';
  return d + ' days ago';
}

/* ---------- whole-builder backup ---------- */

export async function collectAll() {
  const keys = (await kv.keys()).filter((k) => typeof k === 'string');
  const out = { format: 'afterware-backup', version: 1, at: Date.now(), apps: [], data: {}, widgets: {} };
  for (const k of keys) {
    const v = await kv.get(k);
    if (k.startsWith('app:') && v?.code) out.apps.push(v);
    else if (k.startsWith('data:') && v) out.data[k.slice(5)] = v;
    else if (k.startsWith('widget:') && v) out.widgets[k.slice(7)] = v;
    else if (k.startsWith('aside:') && v) (out.aside ||= []).push(v);
  }
  return out;
}

// Merges a backup into this browser. Nothing local is deleted: an app is replaced
// only when the backup's copy is newer, and its data comes with it.
export async function restoreAll(b) {
  if (b?.format !== 'afterware-backup' || !Array.isArray(b.apps)) throw new Error('Not an Afterware backup');
  let added = 0, updated = 0, kept = 0;
  for (const app of b.apps) {
    if (!app?.id || typeof app.code !== 'string') continue;
    const id = String(app.id).replace(/[^a-z0-9]/gi, '');
    const local = await kv.get('app:' + id);
    if (local && (local.updatedAt || 0) >= (app.updatedAt || 0)) {
      kept++;
      if (!(await kv.get('data:' + id)) && b.data?.[id]) await kv.set('data:' + id, b.data[id]);
      continue;
    }
    await kv.set('app:' + id, { ...app, id });
    if (b.data?.[id]) await kv.set('data:' + id, b.data[id]);
    if (b.widgets?.[id]) await kv.set('widget:' + id, b.widgets[id]);
    local ? updated++ : added++;
  }
  for (const a of Array.isArray(b.aside) ? b.aside : []) {
    const id = String(a?.id || '').replace(/[^a-z0-9]/gi, '');
    if (id && typeof a.code === 'string' && !(await kv.get('app:' + id)) && !(await kv.get('aside:' + id))) {
      await kv.set('aside:' + id, { ...a, id });
      if (b.data?.[id] && !(await kv.get('data:' + id))) await kv.set('data:' + id, b.data[id]);
    }
  }
  return { added, updated, kept };
}

/* ---------- one app (used by Home Screen apps) ---------- */

export function appBackup(app, data) {
  return {
    format: 'afterware-app-backup',
    version: 1,
    at: Date.now(),
    app: { id: app.id, name: app.name, icon: app.icon, color: app.color, code: app.code },
    data: data || {},
  };
}

// Finds this app's data in an app backup or a whole-builder backup.
export function dataFor(appId, b) {
  if (b?.format === 'afterware-app-backup') return b.app?.id === appId ? b.data : null;
  if (b?.format === 'afterware-backup') return b.data?.[appId] || null;
  return null;
}

/* ---------- files ---------- */

const stamp = () => new Date().toISOString().slice(0, 10);

export function backupFile(obj, name) {
  return new File([JSON.stringify(obj)], `${name}-${stamp()}.json`, { type: 'application/json' });
}

// Share sheet first (Save to Files / iCloud Drive on iPhone), download otherwise.
export async function saveFile(file) {
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: file.name });
      return true;
    } catch (e) {
      if (e.name === 'AbortError') return false;
    }
  }
  const url = URL.createObjectURL(file);
  Object.assign(document.createElement('a'), { href: url, download: file.name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return true;
}

export async function readJSON(file) {
  return JSON.parse(await file.text());
}
