# Adding shelf apps

The shelf is the Store's set of ready-made apps. There is one file per category in [`js/shelf/`](../js/shelf).

| Category key | File | Name in the Store |
|---|---|---|
| `home` | `js/shelf/home.js` | Around the house |
| `health` | `js/shelf/health.js` | Health and habits |
| `money` | `js/shelf/money.js` | Money |
| `people` | `js/shelf/people.js` | Family and friends |
| `out` | `js/shelf/out.js` | Out and about |
| `fun` | `js/shelf/fun.js` | Fun and games |
| `tools` | `js/shelf/tools.js` | Handy tools |

## Add a section

Add a section to the end of the category's file. The number is the Afterware version the apps arrive in, one higher than `VERSION` in [`sw.js`](../sw.js) today.

```js
/* ---------- Pantry ---------- */

add(50, (doc) => {
  const t = kit(doc, 'home');

  t.L('spicejars', 'Spice Jars', 'utensils', Z.am, 'Paprika: opened in March.', 'What’s in the spice rack, and when you opened it.',
    [['name', 'Spice'], ['opened', 'Opened', 'date']], { sort: { k: 'name' } });

  return t.list;
});
```

Then set `VERSION` in `sw.js` to the same number, here `aw-v50`. "New on the shelf" always shows the sections with the highest number, so the new apps appear there and the previous batch leaves it.

## Pick a builder

`kit(doc, category)` from [`js/kit2.js`](../js/kit2.js) returns one function for each kind of app. All of them start with the same six arguments: `key, name, icon, colour, blurb, about`.

| Function | For | Then takes |
|---|---|---|
| `L` | A list or log | `fields, options` |
| `N` | One number logged over time | `options`, such as `unit`, `goal` and `placeholder` |
| `C` | A checklist in sections | `sub, sections` |
| `G` | A searchable reference guide | `sub, sections, note` |
| `P` | Picking something at random | `sub, button, items, placeholder` |
| `K` | A calculator | `sub, fields, out, js, css` |
| `A` | Anything else | `{ css, body, js }, tags` |

The apps already in each file are the best examples. The options for `L`, `N`, `C`, `G` and `P` are in [`js/engines.js`](../js/engines.js), and the calculator's helpers are in [`js/kit.js`](../js/kit.js). `Z` holds the shelf's colours.

## Get the details right

- **`key`** must be unique across the whole shelf and use only lowercase letters and numbers, because it is part of the app's address. Never change one after release.
- **`name`** is plain and says what the app is.
- **`icon`** must be a name in [`js/glyphs.js`](../js/glyphs.js).
- **`blurb`** is one short line for the Store row. **`about`** is a sentence or two for the app's own page.
- **Search** looks at the name, blurb, tags and category name. `kit` builds the tags from the name, blurb and about text, so put the words people would search for there.
- **Apostrophes** in app text are `’`, not `'`, which would end the string.
- **Look for near-repeats** by meaning as well as by name. With almost 2,000 apps, a close match often exists already.

Don't change the storage keys of an app that is already on the shelf. People who have it would lose sight of what they saved.

## Feature an app

[`js/collections.js`](../js/collections.js) decides what the front of the Store shows, by app key:

- `MOMENTS`: apps for the time of day. The app of the day comes from these.
- `LIFE`: collections such as "Moving house". `months` (0 is January) moves one to the front in season.
- `QUICK`: the quick tools grid.

A key that doesn't exist is skipped without an error, so check your spelling.

## Check your work

Run the [shelf check](../CONTRIBUTING.md#check-the-shelf), then open each new app in the browser and use it.
