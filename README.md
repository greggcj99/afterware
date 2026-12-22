# Afterware (web prototype)

*the end of software.* Make small apps for your own phone by describing them to Claude or by writing the code yourself. Then put each one on your Home Screen with its own icon.

This is a static site. It has no build step and no server code.

## Run it locally

```sh
npx http-server -c-1 .     # or any static server
```

Open http://localhost:8080. Service workers and Add to Home Screen need HTTPS on a phone, so host it somewhere such as GitHub Pages before you try it on an iPhone.

## What's in it

| File | Job |
|---|---|
| `index.html`, `js/app.js`, `styles.css` | The builder. It uses a paper look (warm stock, dot grid, grain, serif headings, ruled lists), and everything you press is matte card stock or ink, with no glass or blur. It has your apps, templates, a code editor, a live preview, versions, and menus for sharing, files and installing. |
| `js/ai.js` | Prompt-to-app. It calls the Claude API from the browser using your own key (Settings). The key is kept only in this browser's localStorage. Default model is `claude-opus-5-5` at medium effort. It uses server-side refusal fallbacks. |
| `js/runtime.js` | Runs apps in a sandboxed iframe, with a localStorage shim saved to IndexedDB, a widget API, share-link packing and app files. |
| `run.html`, `js/run.js` | The runner and launcher. `run.html#a=<packed app>` *is* the app: you add that page to your Home Screen. Without a hash it is a launcher that imports an app file from the Files app. |
| `sw.js` | Offline cache for the builder and the runner. |
| `vendor/anthropic.js` | `@anthropic-ai/sdk` 1.21.0, bundled with esbuild for the browser. It loads only when you generate. |
| `js/backup.js` | Keeps data safe without an account. It asks for persistent storage, makes whole-builder backup files (apps, versions and data) and per-app backups, and merges restores. |
| `js/icons.js`, `js/glyphs.js` | App icons. There is no emoji. Each icon is a white line glyph (116 from Lucide, ISC licence) on one of 12 colours with a soft top light. It renders to SVG for the UI and to PNG for `apple-touch-icon` and the per-app manifest, which also gets a `monochrome` icon. |
| `js/starters.js` | The shelf: every ready-made app, in `STARTERS`, and the latest batch, in `NEWEST`. The first few are written here. |
| `js/shelf/*.js` | The rest of the shelf, one file per category. To add apps, add a section to the category's file with the new version number, and the Store shows it as new. |
| `js/engines.js`, `js/kit.js`, `js/kit2.js` | Shared builders the shelf apps are made from: lists, checklists, number logs, references, pickers and calculators. |
| `js/collections.js` | What the Store features by time of day, life moment and quick tools. |

## How the pieces fit

- **One app = one HTML file.** The first line holds its metadata: `<!-- afterware {"name","icon","color"} -->`. `icon` is a glyph name from `js/glyphs.js`. Older apps that used `emoji` get mapped to a glyph automatically. Claude and the code editor both produce this same file.
- **Isolation.** Every app runs in `<iframe sandbox>` without `allow-same-origin`. It can't read the builder's storage or your API key. Its `localStorage` is a shim, persisted per app in IndexedDB (`data:<appId>`).
- **Share links need no server.** The app is deflated and base64url-encoded into the URL hash (about 2 KB for a starter). `run.html#a=…` runs it. `index.html#remix=…` gives the recipient their own editable copy. Saved data is never included.
- **Widgets (launch path B), parked.** The runtime still accepts `afterware.widget.set({...})` and stores the payload, but the builder doesn't show widgets, and Claude isn't asked to add them, until the native widget app exists (Corbin, 2026-12-16).
- **Files.** "Save as a file" exports a normal runnable `.afterware.html`, with a `<meta name="afterware">` tag. "Import from Files" in the builder or the runner reads it back.

## Icons and iOS 26

A Home Screen web app can only give iOS one flat image. iOS creates the dark, clear and tinted looks from it, and Apple offers no way to supply them yourself (as of Dec 2026). So icons are designed to survive that conversion:
- a single bright glyph;
- an opaque, full-bleed colour (iOS rounds the corners);
- a nearly even background brightness, so tinting keeps only the glyph bright;
- no text and no fine detail.

## Keeping data safe (no account)

- Afterware asks the browser for persistent storage, which stops Safari from clearing it automatically.
- **Settings → Back up everything** saves one `.json` file through the share sheet (Save to Files / iCloud Drive). **Restore**, or "Import an app or backup", merges a backup file: the newer copy of each app wins and nothing local is deleted. Home shows a nudge when there are changes and the last backup is over 7 days old.
- Home Screen apps keep their own storage. **Hold two fingers on the screen** in any Home Screen app to back up or restore that app. A whole-builder backup can also restore one app's data.
- Automatic encrypted sync with a recovery code was considered and deferred (Corbin, 2026-12-16).

## Guesses that need a real iPhone

1. Add to Home Screen from `run.html#a=…` keeps the hash, so each icon opens its own app. The page also sets a `data:` manifest with `start_url` set to the full URL, plus a canvas-drawn `apple-touch-icon` `data:` URL.
2. iOS uses the per-app name and icon above, not the defaults.
3. An installed web app has its own storage, separate from Safari's. Data you enter in Safari's preview does not carry over to the Home Screen copy. The app itself does carry over, because it is in the URL. The first launch needs a network connection to fetch `run.html`. After that it works offline.
4. The `localStorage` override inside a sandboxed iframe works in WebKit. It is tested in Chromium only.
5. Calling the Claude API directly from Safari with the browser-access header works.
6. `navigator.share` with a `.json` file offers Save to Files, and the two-finger hold reaches the app's frame on iOS.

## Not built yet

- Public share gallery (needs a small server with moderation and reporting)
- Hosting each app on its own subdomain
- The native widget app
- A real code editor (CodeMirror)
- Multi-file apps
