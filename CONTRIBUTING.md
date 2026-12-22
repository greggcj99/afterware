# Contributing

Afterware has no build step and no dependencies to install. Edit a file, reload the page, and you see the change. Start with [Architecture](docs/architecture.md) to find the right file.

## Work on a change

1. Create a branch from `main`.
2. Start a local server with `npx http-server -c-1 .` and open <http://localhost:8080>.
3. Make the change.
4. Check it, as described below.
5. Open a pull request that says what someone using Afterware will notice.

If the browser keeps showing old files, the service worker is answering from its cache. Reload a second time, or turn on "Bypass for network" under Application → Service workers in Chrome's developer tools.

## Check a change

There is no automated test suite. Try the change by hand in a phone-sized window, and then on a phone if it touches installing, sharing, storage or backups.

### Check the shelf

After changing shelf apps, run this from the repository folder. It needs Node.js 22 or later, and finds repeated keys and names, unknown icons and app scripts that don't parse.

```sh
node --input-type=module <<'EOF'
const { STARTERS, NEWEST } = await import('./js/starters.js');
const { validIcon, validColor } = await import('./js/icons.js');
const keys = new Set(), names = new Set();
let bad = 0;
const fail = (s, why) => { bad++; console.log(`${s.key}: ${why}`); };
for (const s of STARTERS) {
  if (!/^[a-z0-9]+$/.test(s.key)) fail(s, 'key must be lowercase letters and numbers');
  if (keys.has(s.key)) fail(s, 'repeated key');
  if (names.has(s.name)) fail(s, `repeated name "${s.name}"`);
  keys.add(s.key); names.add(s.name);
  if (!validIcon(s.icon)) fail(s, `unknown icon "${s.icon}"`);
  if (!validColor(s.color)) fail(s, `bad colour "${s.color}"`);
  for (const [, js] of s.code.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    try { new Function(js); } catch (e) { fail(s, e.message); }
  }
}
console.log(`${STARTERS.length} apps, ${NEWEST.length} new, ${bad} problems`);
EOF
```

It doesn't open the apps, so try new ones yourself.

## Release

GitHub Pages serves `main`, so merging a pull request publishes it.

1. Raise `VERSION` in [`sw.js`](sw.js), for example from `aw-v48` to `aw-v49`. Do this for any change to the site's files, so phones fetch them all together.
2. If you added a file that the site loads, add it to `SHELL` in `sw.js`. Otherwise it may be missing offline.
3. If the number of shelf apps changed, update it in the [README](README.md).
4. Merge, then load the site twice. **Settings → About** shows the version you are on.

Changes to documentation alone don't need a new version.

## House style

**Words**

- People *find* apps. In anything a user reads, write "found", not "made" or "created".
- Use plain words and short sentences. Say what happens, not how.

**Looks**

- Everything is paper: matte card stock, ink, thin rules and small corners. No glass, blur or gloss.
- Light mode only.
- No emoji. Icons come from [`js/glyphs.js`](js/glyphs.js).

**People's data**

- Never delete someone's apps or data automatically. Move them aside and offer to put them back.
- Keep old share links, app files and backups working.
- Don't change the storage keys of a released app.
