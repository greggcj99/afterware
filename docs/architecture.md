# Architecture

Afterware is a static site made of plain JavaScript modules, with no framework, build step or server code. It has two pages:

- **The builder** (`index.html`, `js/app.js`): the Store, the shelf, your apps, the editor and Settings.
- **The runner** (`run.html`, `js/run.js`): shows one app full screen. This is the page that goes on the Home Screen.

```mermaid
flowchart LR
  shelf[Shelf apps] --> builder
  claude[Claude API] <--> builder
  code[Code editor] --> builder
  builder[Builder<br>index.html] -->|link holding the app| runner[Runner<br>run.html]
  builder --> frameA[App in a sandboxed frame]
  runner --> frameB[App in a sandboxed frame]
  builder <--> db[(IndexedDB)]
  runner <--> db
```

## Files

| File | Job |
|---|---|
| `js/app.js` | Everything on the builder page: routing, Store, search, editor, versions, Settings |
| `js/run.js` | The runner, its Add to Home Screen steps, and the per-app backup menu |
| `js/runtime.js` | Runs an app in its sandbox; packs apps into links and files |
| `js/ai.js` | The Claude API call, the instructions Claude follows, and the model list |
| `js/store.js` | A small key-value store on IndexedDB |
| `js/backup.js` | Persistent storage, backup files and restores |
| `js/starters.js` | Gathers the shelf into `STARTERS` and `NEWEST` |
| `js/shelf/*.js` | The shelf apps, one file per category |
| `js/engines.js`, `js/kit.js`, `js/kit2.js` | Shared builders for shelf apps |
| `js/collections.js` | What the Store features, and when |
| `js/icons.js`, `js/glyphs.js` | App icons, drawn as SVG or PNG |
| `sw.js` | The offline cache, and the version number |
| `vendor/anthropic.js` | `@anthropic-ai/sdk` 1.21.0, bundled for the browser with esbuild. Loaded only when Claude is needed. |

## An app is one HTML file

The first line is a comment holding the name, icon and colour. The format is described in [Writing an app](writing-apps.md). An app from the shelf, from Claude or from the code editor is the same kind of thing, so every feature works on all of them.

## How an app runs

`AppHost` in `js/runtime.js` puts the app in an `<iframe sandbox>` without `allow-same-origin`. The browser then treats it as a separate site, so it can't read the API key, other apps or the builder's page.

That also blocks the real `localStorage`, so the runtime adds a replacement before the app's own code. The replacement holds the saved data in memory and posts each change to the page outside, which writes it to IndexedDB straight away.

The sandbox does not block network requests. Claude is told not to use the network, but a hand-written or shared app could.

## Finding an app with Claude

`generate()` in `js/ai.js` calls the Claude API directly from the browser with the person's own key. It streams the reply, takes out the HTML document, and hands it back to be saved as a new version.

For a change, it sends the app's current code and up to six earlier requests, and asks Claude to keep the same storage keys so saved data still works.

## Links that hold an app

`pack()` compresses the app and puts it after the `#` in a link. Browsers don't send that part to the server, so the host never sees the app.

| Link | Opens |
|---|---|
| `run.html#a=…` | The app, full screen |
| `run.html?install#a=…` | The app, with the Add to Home Screen steps open |
| `index.html#remix=…` | A new editable copy in the builder |
| `run.html` | A page that runs an app file from the Files app |

Changing the packed format can break links people have shared and icons on their Home Screens. `unpack()` has to keep reading the old ones.

## What is stored

IndexedDB, database `afterware`:

| Key | Holds |
|---|---|
| `app:<id>` | An app: code, name, icon, past requests and up to 30 versions |
| `data:<id>` | What the person saved in that app |
| `installed:<id>` | An app the runner has opened |
| `aside:<id>` | An extra copy of a shelf app, moved out of the way. Settings can put it back. |
| `widget:<id>` | Reserved for Home Screen widgets |

The browser's `localStorage` holds settings, all starting with `aw.`: the API key, model, effort, backup dates, and whether code is shown.

## Backups

A full backup is one JSON file with every app, its versions and its data. Restoring merges it. For each app the newer copy wins, and nothing on the device is deleted. Afterware suggests a backup when something has changed and the last one is over 7 days old, or when there has never been one and the oldest app is over 3 days old.

## Offline use and updates

`sw.js` answers from its cache first and refreshes the cache in the background. A new `VERSION` makes the browser download every file in `SHELL` again and drop the old cache.

Because the cache answers first, people see a new release on their second load.

## Choices to keep

- **No build step.** The files in the repository are the files that run.
- **The Store draws 12 apps per shelf.** Drawing all of them made it slow. The shelf page shows the rest.
- **An app counts as a shelf copy only if it is tagged as one, or its name and code both match.** Someone's own app may share a name with a shelf app.
- **Widgets are parked.** `afterware.widget.set()` still stores what an app sends, but nothing shows it until there is a native app.
