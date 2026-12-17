// Prompt-to-app with Claude. Calls the Claude API straight from this browser with the
// person's own key. The key is stored only in this browser's localStorage.

import { ICON_NAMES, ICON_COLORS } from './icons.js';

const KEY = 'aw.apiKey';
const MODEL = 'aw.model';
const EFFORT = 'aw.effort';

export const MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5 (best)' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5 (faster)' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 (cheapest)' },
];

export const settings = {
  get key() { return localStorage.getItem(KEY) || ''; },
  set key(v) { v ? localStorage.setItem(KEY, v.trim()) : localStorage.removeItem(KEY); },
  get model() { return localStorage.getItem(MODEL) || MODELS[0].id; },
  set model(v) { localStorage.setItem(MODEL, v); },
  get effort() { return localStorage.getItem(EFFORT) || 'medium'; },
  set effort(v) { localStorage.setItem(EFFORT, v); },
};

const SYSTEM = `You are the app maker inside Afterware, a place where people make small, personal software for their own iPhone instead of shopping for apps.

You write one complete, self-contained HTML document that is the whole app. It runs full screen from the iPhone Home Screen, inside a sandboxed frame.

Rules for every app:
- The very first line is an HTML comment with the app's metadata: <!-- afterware {"name":"Short Name","icon":"droplet","color":"#2f6fe4"} -->
  - name: at most 20 characters.
  - icon: the one name from this list that best fits the app (never an emoji): ${ICON_NAMES.join(', ')}.
  - color: one of ${ICON_COLORS.join(', ')}.
- Everything inline: CSS in <style>, JavaScript in <script>. No external scripts, stylesheets, fonts, images or network requests, so the app works offline.
- Mobile first: <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">, large touch targets, respect env(safe-area-inset-*), no hover-only interactions, font-size of inputs at least 16px.
- Afterware apps are an advanced scratch pad, so they look like a page of it: warm paper background (#f3efe5) with a faint 22px dot grid, ink-coloured text (#23201b), a serif for headings (ui-serif, "New York", Georgia), system sans for body text, hairline rules instead of heavy boxes, and the app's icon colour as the single accent. Everything is paper: buttons and cards are matte card stock (#fbf9f4, a 0.5px hairline edge, a shadow no deeper than 2-5px, corners 4-6px), the main action is solid accent colour. No glass, blur, glossy gradients or big rounded pills. Light mode only: set color-scheme: light and add no dark-mode styles. No emoji.
- Save the person's data with localStorage so it survives relaunches.
- Keep it small and focused on what was asked. No sign-in, no placeholder content, no lorem ipsum.

Reply with only the HTML document. No Markdown fences and no explanation.`;

let sdk;
// Checks a key without spending anything: listing models is free.
export async function checkKey(key) {
  sdk ??= (await import('../vendor/anthropic.js')).Anthropic;
  const c = new sdk({ apiKey: key, dangerouslyAllowBrowser: true, maxRetries: 0 });
  await c.models.list({ limit: 1 });
}
async function client() {
  if (!settings.key) throw new Error('Add your Claude API key in Settings first.');
  sdk ??= (await import('../vendor/anthropic.js')).Anthropic;
  return new sdk({ apiKey: settings.key, dangerouslyAllowBrowser: true, maxRetries: 1 });
}

// Pull the HTML document out of whatever came back.
export function extractHtml(text) {
  let t = text.trim();
  const fence = t.match(/```(?:html)?\s*([\s\S]*?)(```|$)/i);
  if (fence && !/^<!--|^<!doctype|^<html/i.test(t)) t = fence[1].trim();
  const start = t.search(/<!--\s*afterware|<!doctype|<html/i);
  if (start > 0) t = t.slice(start);
  const end = t.lastIndexOf('</html>');
  if (end !== -1) t = t.slice(0, end + 7);
  return t;
}

/**
 * Make or change an app.
 * @param {object} o
 * @param {string} o.prompt      what the person asked for
 * @param {string} [o.code]      the app's current HTML, when changing an existing app
 * @param {string[]} [o.history] earlier requests for this app, oldest first
 * @param {(html:string)=>void} [o.onText] called with the HTML so far, while it streams
 * @param {AbortSignal} [o.signal]
 */
export async function generate({ prompt, code, history = [], onText, signal }) {
  const c = await client();
  let content;
  if (code) {
    const past = history.length
      ? `Earlier requests for this app, oldest first:\n${history.map((h) => '- ' + h).join('\n')}\n\n`
      : '';
    content = `${past}Here is the app as it is now:\n<current_app>\n${code}\n</current_app>\n\nChange it like this: ${prompt}\n\nReturn the complete updated HTML document, keeping the metadata comment on the first line (update it only if the change calls for it). Keep the localStorage keys the same so the person's data survives.`;
  } else {
    content = `Make this app: ${prompt}`;
  }

  const stream = c.beta.messages.stream(
    {
      model: settings.model,
      max_tokens: 64000,
      output_config: { effort: settings.effort },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM,
      messages: [{ role: 'user', content }],
    },
    { signal },
  );

  let text = '';
  for await (const ev of stream) {
    if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') {
      text += ev.delta.text;
      onText?.(extractHtml(text));
    }
  }
  const msg = await stream.finalMessage();
  if (msg.stop_reason === 'refusal') {
    throw new Error("Claude declined to make this app. Try describing it differently.");
  }
  const html = extractHtml(
    msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('') || text,
  );
  if (!/<(html|body|script|div|main)/i.test(html)) throw new Error('Claude did not return an app. Try again.');
  return { html, truncated: msg.stop_reason === 'max_tokens', usage: msg.usage, model: msg.model };
}

export function friendlyError(e) {
  const s = e?.status;
  if (s === 401) return 'That API key was not accepted. Check it in Settings.';
  if (s === 429) return 'Rate limited by the Claude API. Wait a moment and try again.';
  if (s === 529 || s === 503) return 'Claude is busy right now. Try again in a minute.';
  if (e?.name === 'AbortError' || /aborted/i.test(e?.message)) return 'Stopped.';
  return e?.error?.error?.message || e?.message || String(e);
}
