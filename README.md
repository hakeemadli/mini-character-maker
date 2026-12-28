# Mini Character Maker

**Mini Studio** is a browser-based character maker for building a chibi-style avatar and turning it into animated assets. Customize the character, pick a view and animation, then export a PNG sprite sheet, a looping GIF, or a silent H.264 MP4 video. Everything runs locally in the browser: there is no build step, account, API key, or database.

[**Open the User Guide →**](USER_GUIDE.md)

![Mini Studio character maker](docs/screenshot.png)

## Features

- **Character customization:** 9 hairstyles, 6 emotions, 12 outfits, 6 spectacle styles, headphone colors, skin and hair colors, and a custom shirt logo. Each palette has preset swatches plus a custom color picker.
- **Rendering styles:** smooth artwork, Pixel · 64 px, and Pixel · 128 px.
- **Views:** Full body, Headshot, and Side scroll with left/right direction and either in-place or across-frame movement.
- **Animations:** Idle, Walk, Run, Wave, Jump, Dance, and Talk, with a scrubbable timeline, loop toggle, and 0.5×–2× playback speed.
- **Backgrounds:** seven solid presets and a custom color, or a transparent background.
- **Exports:** PNG sprite sheet, transparent-friendly animated GIF, and silent H.264 MP4 at 256, 512, or 768 px per frame and 8, 12, or 24 fps.
- **Quality-of-life extras:** undo/redo, Randomize, preview zoom, and a responsive layout for tablets and phones.

## Run locally

From the project root:

```sh
python3 -m http.server 8080 --directory dist
```

Then open <http://localhost:8080>. No install or build step is needed. Serve the files over HTTP (as above) rather than opening `dist/index.html` directly from disk, because the GIF and MP4 encoders are loaded dynamically.

To publish the app, deploy the contents of `dist/` to any static host. All asset paths are relative, so the app can be served from a domain root or a subdirectory.

## User guide

The [User Guide](USER_GUIDE.md) covers every control, view, animation, logo upload rule, export format, and troubleshooting step. It also includes a quick-start walkthrough for making a first character.

## Project layout

| Path | Purpose |
| --- | --- |
| `dist/index.html` | App shell, styles, and interface markup |
| `dist/app.js` | Customization state, playback, logo upload, undo/redo, and exports |
| `dist/art.js` | Smooth character drawing, outfits, poses, and motion curves |
| `dist/pixel.js` | 64 px and 128 px pixel rendering |
| `dist/gif.mjs` | Bundled GIF encoding module |
| `dist/mp4.js` | Bundled H.264 MP4 encoder |
| `dist/icons.js`, `dist/font.woff2` | Bundled icons and Nunito font |
| `dist/licenses.txt` | Third-party license notices |
| `docs/screenshot.png` | Screenshot used in the documentation |
| `DECISIONS.md` | Design notes for the character, grid, views, and exports |

## Good to know

- Edits, uploaded logos, undo history, and the character name live only in the current browser tab. Refreshing or closing the tab resets them, so export before you leave.
- PNG sprite sheets and GIFs can be transparent. Transparent MP4 exports fall back to a solid white background.
- Exported files are named `<Character name>-<Action>` with the current action and, for side views, `-left` or `-right`. Leave the name blank to use `Mini` instead.

## Third-party notices

Third-party notices are in [`dist/licenses.txt`](dist/licenses.txt). The bundled libraries include Lucide, Nunito, gifenc, and h264-mp4-encoder.
