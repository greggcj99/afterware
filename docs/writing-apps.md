# Writing an app

An Afterware app is one HTML file with its CSS and JavaScript inside. Claude, the code editor and the shelf all use this same format.

To start one, go to **Your apps → Write an app yourself**. To see the code of an app you already have, open it and choose **⋯ → Show the code**. The preview restarts as you type, and errors and `console` output appear under **Console**.

## A complete example

```html
<!-- afterware {"name":"Coffee Count","icon":"coffee","color":"#8a5a2b"} -->
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Coffee Count</title>
<style>
  body { margin: 0; padding: calc(env(safe-area-inset-top) + 24px) 20px; background: #f3efe5; color: #23201b; font: 17px system-ui; }
  h1 { font: 600 32px ui-serif, Georgia, serif; }
  button { font: inherit; min-height: 48px; padding: 0 20px; border: 0; border-radius: 6px; background: #8a5a2b; color: #fff; }
</style>
</head>
<body>
<h1><span id="n"></span> so far</h1>
<button id="add">Had a coffee</button>
<script>
  let n = Number(localStorage.getItem('count') || 0);
  const show = () => { document.getElementById('n').textContent = n; };
  document.getElementById('add').onclick = () => { n++; localStorage.setItem('count', n); show(); };
  show();
</script>
</body>
</html>
```

## The metadata comment

The first line tells Afterware the app's name and icon.

| Field | Value |
|---|---|
| `name` | Shown under the icon. Afterware cuts it at 40 characters, but about 20 is the most that reads well. |
| `icon` | A glyph name from [`js/glyphs.js`](../js/glyphs.js), such as `droplet` or `coffee`. Emoji are not used. |
| `color` | The icon's background, as a six-digit hex colour. The 12 standard ones are `ICON_COLORS` in [`js/icons.js`](../js/icons.js). They are dark enough for a white glyph to stand out. |

Afterware ignores an icon name it doesn't know, or a colour in another format.

## Saving data

Use `localStorage` as usual. Afterware swaps in its own version, so each app has separate storage that survives closing the app.

- Values are strings, so use `JSON.stringify` and `JSON.parse` for anything else.
- `sessionStorage` works too, but it is emptied each time the app starts.
- Cookies and IndexedDB are not available.
- **Don't rename your storage keys once you use the app.** The old data stays under the old name and looks lost.

## Rules that keep an app working

- **Put everything in the one file.** Links to outside scripts, fonts or images break the app when the phone is offline.
- **Respect the notch and the home bar** with `env(safe-area-inset-*)` padding.
- **Use a font size of 16px or more in inputs.** iOS zooms the page in on anything smaller.
- **Design for light mode.** Afterware removes `prefers-color-scheme: dark` styles when it runs an app.
- **Leave two-finger holds alone.** In a Home Screen app, that gesture opens the backup menu.

## Getting an app in and out

- **⋯ → Save as a file** saves a `.afterware.html` file. **Your apps → Import a file** reads it back.
- **Share the app** makes a link that runs it. **Share for remixing** makes a link that gives the other person their own editable copy.

The app is packed into the link itself, so a longer app makes a longer link.
