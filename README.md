# Afterware

*The end of software.* Any app you can think of, found for you.

**[Open Afterware](https://greggcj99.github.io/afterware/)** (best on a phone)

<p>
  <img src="docs/images/store.png" width="31%" alt="The Store: a search box that says Find any app, three example searches, and the app of the day.">
  <img src="docs/images/search.png" width="31%" alt="Searching for “water the plants” shows five matching apps on the shelf, each with a Get button.">
  <img src="docs/images/your-apps.png" width="31%" alt="Your apps: IOU, Packing List and Leftovers, each with Add to Home and Share buttons.">
</p>

Afterware is a store of small, personal apps that run in your phone's browser. Search a shelf of 1,984 ready-made apps. If nothing fits, describe what you need and Claude finds you a new one. Each app can go on your Home Screen with its own name and icon.

There is no account and no Afterware server. The whole thing is a static website, and it is still a prototype.

## What you can do

- **Get an app from the shelf.** Every shelf app is free and works without an API key.
- **Ask for a new app, or a change to one you have.** This needs your own Claude API key. See [Using Claude](#using-claude).
- **Write one yourself.** Your apps → **Write an app yourself** opens a code editor with a live preview. An app is one HTML file. See [Writing an app](docs/writing-apps.md).
- **Put it on your Home Screen.** **Add to Home** shows the steps for your phone and browser.
- **Share it.** A share link holds the whole app. The other person gets the app, never your saved data.
- **Go back.** Afterware keeps the last 30 versions of each app, under ⋯ → **Updates**.

## Using Claude

1. Create an API key at [platform.claude.com](https://platform.claude.com/).
2. In Afterware, open **Settings** and paste it under **Claude API key**. Afterware also walks you through this the first time you ask for a new app.

Anthropic bills your account for each request. You can pick the model and effort level in Settings.

## Your data

| What | Where it goes |
|---|---|
| Your apps and what you save in them | Stored in this browser. |
| Your API key | Stored in this browser, and sent only to Anthropic. |
| What you ask Claude for | Sent to Anthropic. When you ask for a change, that app's code and your recent requests for it go too. What you saved in the app does not. |

Because everything is on your device, **clearing your browser's website data deletes it.** To keep a copy, use **Settings → Back up all**, which saves one file you can keep in Files or iCloud Drive. **Restore** merges that file back in: the newer copy of each app wins, and apps that aren't in the file stay. The file never includes your API key.

Apps on your Home Screen keep their own separate data. To back one up, open it and hold two fingers on the screen.

## Run it locally

You need any static file server. There is nothing to install or build.

```sh
git clone https://github.com/greggcj99/afterware.git
cd afterware
npx http-server -c-1 .
```

Then open <http://localhost:8080>. To try it on a phone, host it over HTTPS, because service workers need it. GitHub Pages works.

## Documentation

| Read this | When you want to |
|---|---|
| [Writing an app](docs/writing-apps.md) | Write or edit an app's code by hand |
| [Adding shelf apps](docs/shelf.md) | Add ready-made apps to the Store |
| [Architecture](docs/architecture.md) | Understand how the code fits together, or change it |
| [iPhone notes](docs/iphone.md) | Work on icons, Home Screen installs or anything specific to iOS |
| [Contributing](CONTRIBUTING.md) | Check, version and release a change |

## Not built yet

- A public gallery for sharing apps, which needs a small server with moderation and reporting
- Finding new apps without your own API key
- Each app on its own subdomain
- A native iPhone app for Home Screen widgets
- A full code editor, and apps made of more than one file

## License

Afterware is under the [MIT License](LICENSE). The bundled icons, fonts and Anthropic SDK keep their own licenses.

## Credits

Icons are from [Lucide](https://lucide.dev) ([license](vendor/LUCIDE-LICENSE)). Type is [Fraunces](fonts/OFL-Fraunces.txt) and [IBM Plex](fonts/OFL-IBM-Plex.txt), both under the SIL Open Font License. New apps come from Claude through [Anthropic's SDK](https://www.npmjs.com/package/@anthropic-ai/sdk).
