# YouTube Thumbnail Generator

Paste a YouTube link and get a clean video card. Style it, then copy it or download it in the format of each social network.

**Live:** https://yt-thumbnail-generator.netlify.app

## Features

- **Any YouTube link:** watch, youtu.be, shorts, live and embed links. Paste it anywhere on the page.
- **An export you can trust:** the preview and the file come from the same drawing, so they are always identical.
- **Copy, download or share:** PNG (with transparency), JPG or WebP, in HD or 4K.
- **Formats:** card, 1:1, 4:5, 16:9 and 9:16.
- **Ready-made styles:** each one is shown with your own video.
- **Backgrounds:** transparent (the rounded card alone), blurred thumbnail, colours taken from the thumbnail, gradients or any colour.
- **Editable texts:** title, channel, views and duration.
- **Your own image:** test a thumbnail before you publish it.
- **Recent videos and settings** are kept in the browser.
- English and French, light and dark, phone and desktop.

## Run it

You need Node 22 or later.

```bash
npm install
npm run dev
```

The site reads the videos with the YouTube Data API v3. Put your key in `.env`:

```env
VITE_API_YOUTUBE=your_key
```

This key ends up in the browser, so restrict it to your own domain in the Google Cloud Console.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site on your computer |
| `npm run check` | Runs the linter, the type check and the build |
| `npm run preview` | Serves the built site |

## How it is organised

```
src/
  lib/card/     The drawing of the card: positions, texts, background
  lib/          YouTube, export, image loading, texts in both languages
  store/        Settings and videos, saved in the browser
  components/   The screen: preview, settings, layout and shared parts
```

Built with React 19, Vite, TypeScript, Tailwind CSS 4, HeroUI 3 and Zustand.

## Contributing

Contributions are welcome. Fork the repository, create a branch, run `npm run check`, then open a pull request.

## Credits

Idea by BastiUi, challenge by Benjamin Code. Made by [Prince Ekpinse](https://prince0xdev.vercel.app).

Released under the [MIT License](./LICENSE).
