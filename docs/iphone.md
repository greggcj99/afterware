# iPhone notes

What iOS allows, and how Afterware works within it.

## Adding to the Home Screen

A web page can't add itself to the Home Screen, or open that screen for you. The person has to do it from Safari's own menu.

The share sheet that a web page opens does not include Add to Home Screen (seen on an iPhone in December 2026). Only the one in Safari's own menu does. That is why **Share** and **Add to Home** are separate buttons, and why **Add to Home** shows the steps to tap.

The steps differ between Safari, Chrome, Firefox, iPad and browsers inside other apps. `installPlan()` in [`js/run.js`](../js/run.js) picks them.

## Icons

A Home Screen web app gives iOS one flat image. iOS creates the dark, clear and tinted versions from it, and as of December 2026 a web app can't supply its own. Afterware's icons are designed to survive that:

- one bright, simple glyph;
- a solid colour to every edge, since iOS rounds the corners;
- nearly even background brightness, so tinting leaves only the glyph bright;
- no text, fine detail, transparency or emoji.

## Separate storage

An app on the Home Screen has its own storage, separate from Safari's. What someone enters in Safari's preview does not carry over. The app itself does, because it is inside the link.

This is also why Home Screen apps have their own backup menu, opened by holding two fingers on the screen. A full backup from the builder can restore an app's data there too.

## What Afterware relies on

If something breaks on an iPhone, start with this list. Automated checks so far used Chromium, which can't confirm any of it.

1. Add to Home Screen keeps the part of the link after `#`, so each icon opens its own app.
2. iOS uses the name and icon that `run.html` sets for each app, not the page's defaults.
3. A Home Screen app needs a connection the first time it opens, and works offline after that.
4. The replacement `localStorage` works inside a sandboxed frame in Safari.
5. Safari can call the Claude API directly.
6. Sharing a `.json` backup offers Save to Files.
7. The two-finger hold is noticed inside the app's frame.
