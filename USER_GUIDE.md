# Mini Character Maker — User Guide

Mini Character Maker is a browser-based character creator for building a chibi-style avatar and exporting it as animated artwork. The app is branded **Mini Studio** in its header. You can use the standalone editor or run the local server for agent access.

![Mini Studio character maker](docs/screenshot.png)

## Quick start

1. **Open the app.** If you are running it locally, start a static server from the project root with `python3 -m http.server 8080 --directory dist` and open <http://localhost:8080>.
2. **Name the character.** Click the name field (or the pencil button) in the header. The name is used for export filenames.
3. **Pick a style.** Use **Character style** at the top of the Customize panel: **Smooth**, **Pixel · 64 px**, or **Pixel · 128 px**.
4. **Customize the look.** Work through the **Hair**, **Face**, **Clothes**, and **Extras** tabs.
5. **Choose a view and background.** Use **Full body**, **Headshot**, or **Side scroll** above the preview, and the **Background** button in the lower-left corner.
6. **Choose an animation.** Select one of the nine action cards, set the playback speed, and press play. Drag the timeline to inspect any moment.
7. **Export.** Click **Export**, choose a format, frame size, and frame rate, then click **Download**.
8. **Save or export before refreshing.** There is no autosave.

## Use your character in a video script

1. Follow [Run with agent access](README.md#run-with-agent-access) and open the editor at <http://127.0.0.1:8787>. The standalone Python server has no preset button.
2. Customize your character. Click the folder icon beside Undo (**Character presets**), enter an ID such as `hakeem`, and click **Save current design**. Use a new ID for revisions.
3. Click **Link MCP** (chain icon beside Export). Use **Auto-detect** on this computer, **Relative** if your agent starts the MCP process in the project root, or **Enter my project folder** to paste your own path. Copy the configuration into your local agent’s MCP settings. Reload the agent and ask it to call `list_characters`. Give it the [agent instructions](AGENTS.md), the ID and your script. For example: “Use `hakeem`. Walk right for three seconds, wave happily for two, then say ‘Welcome!’ in a headshot for two seconds. Give me transparent PNG sequences.”
4. To edit a saved version, reopen the folder, select its ID and click **Load design**. This restores appearance, expression, logo and style. The current camera, action, background, timeline and filename stay separate.

Agents can read saved designs while the local API runs. Changes in a browser tab remain private to that tab until you save them. See the [API guide](docs/API.md) for downloads and cleanup.

## The workspace at a glance

| Area | What it contains |
| --- | --- |
| **Header** | Character name field and pencil button, undo and redo, and the **Export** button |
| **Preview stage** | View buttons (**Full body**, **Headshot**, **Side scroll**), **Background**, zoom controls, and the live character preview |
| **Animation panel** | Playback speed, the nine action cards, play/pause, the timeline slider, and the loop toggle |
| **Customize panel** | **Randomize**, **Character style**, and the **Hair**, **Face**, **Clothes**, and **Extras** tabs |

### Character name and history

- **Name:** Enter up to 36 characters. Click the field directly or click the pencil to select the existing name. The name is only used in download filenames; it does not appear on the character. A blank name falls back to `Mini` in filenames. The name field is hidden on narrow layouts (800 px wide or less).
- **Undo / Redo:** The curved-arrow buttons step backward and forward through changes to the character, view, background, action, logo, and Randomize. Starting a new change clears the redo stack. Character name, playback speed, zoom, play/pause, and the loop toggle are not part of undo history.

## Customize the character

### Character style

Choose how the character is drawn:

| Style | Look |
| --- | --- |
| **Smooth** | Clean, rounded vector-style artwork with soft colors and anti-aliased edges |
| **Pixel · 64 px** | A chunky 64 × 64 pixel-art rendering with stepped shading |
| **Pixel · 128 px** | A finer 128 × 128 pixel-art rendering |

The style applies to the preview, all customization thumbnails, and every export.

### Hair tab

- **Hairstyle:** Nine options — Fluffy, Side sweep, Spiky, Bob, Crop, Long, Curtains, Bun, and Puffs. Bun and Puffs add volume behind the head.
- **Hair color:** Eight preset swatches plus a rainbow swatch that opens a custom color picker.

### Face tab

- **Emotion:** Six expressions — Smile, Joy, Surprise, Sad, Angry, and Wink.
- **Skin tone:** Eight preset swatches plus a custom color picker. The chosen skin tone also applies to the ears and hands.

The chosen emotion applies to every animation, and the character blinks periodically in expressions that use open eyes.

### Clothes tab

- **Outfit:** Twelve outfits — Hoodie, T-shirt, Shirt, Stripes, Overalls, Coder, Varsity, Jersey, Vest, Raincoat, Sailor, and Puffer.
- **Clothing color:** Eight preset swatches plus a custom color picker. Accent colors (stripes, collars, cuffs, and similar details) stay fixed per outfit.
- **Shirt logo:** Upload your own image to place a chest mark on the outfit. Some outfits have their own built-in chest detail when no logo is uploaded; a custom logo takes its place.

#### Shirt logo requirements

| Rule | Value |
| --- | --- |
| Accepted formats | PNG, JPG/JPEG, WebP |
| Maximum file size | 5 MB |
| Maximum dimensions | 4096 px on either side |
| Processing | Downscaled so the longest side is at most 512 px |

A square 512 × 512 transparent PNG with a simple, bold mark works best. Large, detailed images are resized to fit and may look soft in pixel styles.

After a successful upload, the button changes to **Replace logo** and a trash button appears beside it to remove the logo. If a file is rejected, the hint under **Shirt logo** explains why. The logo follows the character when you change outfits and is included when you save a preset.

### Extras tab

- **Headphone color:** Eight preset swatches plus a custom color picker. Picking a headphone color automatically turns Headphones on.
- **Spectacles:** Six choices — None, Round, Square, Gold, Cat-eye, and Shades.
- **Accessories:**
  - **Headphones** (on by default): Shows or hides the headphones.
  - **Frog buddy** (off by default): Adds a frog on top of the head. The chest emblem is separate.
  - **Ground shadow** (on by default): Draws a soft oval shadow under the feet in full-body and side views. It is hidden in Headshot view.

### Randomize

**Randomize** creates a fresh look by changing hairstyle, emotion, outfit, clothing color, hair color, headphones on/off, frog buddy on/off, and spectacles. It does not change the character name, skin tone, headphone color, ground shadow, background, view, playback settings, or logo. Each press is a single undo step.

## Choose a view, background, and zoom

### Views

| View | Use it for |
| --- | --- |
| **Full body** | The default head-to-toe view. All animations and the ground shadow are visible. |
| **Headshot** | A close head-and-shoulders crop, useful for profile pictures, emotes, and stickers. The ground shadow is hidden. |
| **Side scroll** | A profile view with extra movement controls. |

When **Side scroll** is active, two extra controls appear in the Animation panel:

- **Left / Right:** Sets which way the character faces. The character is mirrored, while the shirt logo stays readable.
- **In place / Across frame:** **In place** animates the character at the center of the stage. **Across frame** adds horizontal travel so the character continually crosses the stage and re-enters from the opposite side during the loop.

If you enter Side scroll while **Idle** is selected, the app automatically switches to **Walk** so the side view has a useful default animation. You can choose any action afterward.

### Background

Click **Background** in the lower-left corner of the preview. The dialog offers:

- Seven solid presets: pale green (default), white, cream, pink, blue, lavender, and chroma-key green.
- A transparent checkerboard swatch.
- A custom color picker for any other color.

The dotted preview grid and the checkerboard shown behind transparent characters are preview guides only; neither is included in exports. A transparent background exports as real alpha in PNG sprite sheets and GIFs. MP4 has no alpha channel and uses a solid white background when the background is set to transparent. The chroma-key green preset is the best choice if you need to key out an MP4 background in a video editor.

### Zoom

Use the **−** and **+** buttons in the lower-right corner of the preview to zoom from 50% to 200% in 10% steps. Zoom only changes the on-screen preview; it has no effect on exports.

## Animate and play back

### Actions

| Action | Motion |
| --- | --- |
| **Idle** | Gentle breathing bob with relaxed arm movement |
| **Walk** | Walking stride with counter-swinging arms |
| **Run** | Faster, wider stride and stronger arm swing |
| **Wave** | Raised arm wave with a moving forearm and palm |
| **Jump** | Crouch, hop, and land while the character scales at the peak |
| **Dance** | Side-to-side groove with alternating arm poses |
| **Talk** | Moving mouth with expressive head bob |
| **Music** | Listens through headphones, nods and taps a foot as notes float up. Headphones appear for this action even if switched off in Extras. |
| **Film** | Watches a movie, holding a striped popcorn tub and tossing a kernel up for a snack. |

Both actions are silent. Choose **Smile** for relaxed closed eyes in Music and a wide-eyed reaction in Film. Other expressions keep your selected emotion.

Selecting an action card restarts that animation from the beginning and starts playback.

### Speed, timeline, and loop

- **Playback speed:** Choose **0.5×**, **1×** (default), **1.5×**, or **2×**. One loop lasts 2.0 seconds at 1×; slower speeds stretch the loop and faster speeds shorten it.

  | Speed | Loop length | Frames at 8 fps | Frames at 12 fps | Frames at 24 fps |
  | --- | --- | --- | --- | --- |
  | 0.5× | 4.0 s | 32 | 48 | 96 |
  | 1× | 2.0 s | 16 | 24 | 48 |
  | 1.5× | about 1.33 s | 11 | 16 | 32 |
  | 2× | 1.0 s | 8 | 12 | 24 |

- **Play / Pause:** The round green button starts and pauses the preview.
- **Timeline:** Drag the slider to scrub through the current loop. The readout at the right shows elapsed time and total loop length. Scrubbing pauses playback; press Play to continue.
- **Loop:** The repeat button at the far right is highlighted when looping is on. Turn it off to stop on the last frame; press Play afterward to restart from the beginning.

The loop length and frame counts above apply to exports as well as the preview.

## Export

1. Set up the character, view, background, action, and speed you want. The current state is what gets exported.
2. Click **Export** in the header.
3. Choose a **Format**, **Frame size**, and **Frames per second**. The summary line under the settings updates to show the frame count, duration, sheet layout, or video details.
4. Click **Download**. The button shows rendering progress (for example, `Rendering 8 / 24`). Keep the dialog open until the download starts; it closes automatically when finished.
5. Find the file in your browser's downloads folder.

### Formats

| Format | Output | Transparency | Audio |
| --- | --- | --- | --- |
| **Sprite sheet (PNG)** | One PNG containing every frame laid out in a grid | Yes, with real alpha | None |
| **Animated GIF** | A looping GIF at the chosen frame size | Yes, when the background is transparent | None |
| **MP4 video** | A silent H.264 MP4 | No; a transparent background becomes white | None |

Exports capture the current view, action, style, background, character name, and customization. The preview grid, transparent checkerboard, and preview zoom are never exported.

### Frame size and frame rate

- **Frame size:** 256, 512 (default), or 768 pixels. Every exported frame is square.
- **Frames per second (FPS):** 8, 12 (default), or 24.
- **Frame count:** The number of frames is the loop length multiplied by FPS, rounded to the nearest whole frame. See the speed table above for the exact counts at each speed. For example, a 1× loop at 12 fps has 24 frames.

### Sprite sheet layout

PNG sprite sheets are packed into a roughly square grid:

- **Columns:** the square root of the frame count, rounded up.
- **Rows:** the frame count divided by the columns, rounded up.
- **Order:** left to right, top to bottom, starting in the upper-left corner.
- **Canvas size:** `columns × frame size` wide by `rows × frame size` tall.
- **Unused cells:** any cells after the final frame in the last row stay transparent.

For example, the default 1×, 12 fps, 512 px export produces 24 frames in a 5 × 5 grid (the last row holds four frames), for a 2560 × 2560 px image. A 16-frame export uses a 4 × 4 grid; a 48-frame export uses a 7 × 7 grid. The export dialog always prints the exact grid before you download.

### GIF and MP4 notes

- **GIF:** The export loops continuously. GIF images are limited to a 256-color palette, so soft gradients and subtle shading can look slightly different from the preview. Use a PNG sprite sheet when you need exact colors or clean alpha edges.
- **MP4:** The export is silent H.264 with no audio track. If the background is set to a solid or custom color, that color is used. If the background is set to transparent, the video uses solid white. MP4 encoding can take a few seconds depending on the device; if it fails, choose a smaller frame size or lower FPS and click **Retry download**.

### Export filenames

Files are named from the character name and current action:

- Standard and Headshot views: `<Character name>-<Action>.<extension>`
- Side views: `<Character name>-<Action>-<left|right>.<extension>`
- Blank name: `Mini` is used in place of the character name.

Examples: `My Character-Wave.gif`, `My Character-Idle.png`, `My Character-Run-left.mp4`.

## Saving, privacy, and browser support

- **Session:** Refreshing resets the editor. You can reload explicitly saved presets on the local server.
- **Storage:** The standalone editor works entirely in the browser. Saving a preset sends its design and embedded logo to the local server. The server also stores rendered scenes and their cue text on disk.
- **Browser:** Use a current version of Chrome, Edge, Firefox, or Safari. GIF and MP4 export are best on a desktop or laptop because encoding runs on your device.
- **Serving:** Access the app through a web server (the local command in Quick start, or any static host) instead of double-clicking `dist/index.html`. Dynamic encoder loading can be blocked on `file://` URLs.

## Tips for better results

- **Crisp pixel art:** Use **Pixel · 64 px** or **Pixel · 128 px** with any export size; 256, 512, and 768 are all integer multiples of both native grids, so pixels stay sharp.
- **Stickers and emotes:** Choose **Headshot**, pick **Transparent** as the background, and export a GIF, or a PNG sprite sheet when you want every frame as a still image.
- **Side-scrolling walk cycles:** Choose **Side scroll**, **Across frame**, **Walk** or **Run**, and turn looping on.
- **Shirt logos:** Use a bold, simple mark inside a square transparent canvas with a little padding. Avoid tiny text, which disappears in Pixel · 64 px style and shrinks on side views.
- **MP4 for video editors:** Select a solid background color before exporting. If you plan to key the character out later, use the chroma-key green background preset rather than transparent.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| The page loads but GIF or MP4 export does not start | Make sure the app is served over `http://` or `https://`, not opened as a local file. Use the Quick start server command and avoid closing the tab while encoding. |
| My edits disappeared after refreshing | Load your saved preset from the folder menu. Unsaved changes cannot be recovered. |
| MP4 has a white background even though I chose Transparent | MP4 does not support alpha. Use PNG or GIF for transparency, choose a solid background for MP4, or use the chroma-key green preset and key it out in your editor. |
| A GIF looks slightly different from the preview | GIF exports are palette-limited. Use a PNG sprite sheet when color accuracy matters. |
| Export failed and the button says Retry download | Choose a smaller frame size or lower FPS, then click **Retry download**. Close other heavy tabs if needed and keep the export dialog open while it renders. |
| A logo upload is rejected | Use a PNG, JPG, or WebP file no larger than 5 MB and no more than 4096 px on either side. |
| I cannot find the character name field on my phone | The name field is hidden when the page is 800 px wide or less. Use a wider browser window when you need a custom filename. |
| Undo did not revert the name, speed, or zoom | Those controls are outside undo history by design. Use the field, speed menu, or zoom buttons directly. |
| Randomize did not change skin, background, or view | Randomize only changes hair, emotion, outfit, clothing color, hair color, headphones, frog buddy, and spectacles. Use the tabs and stage controls for everything else. |
| Entering Side scroll switched my action to Walk | That happens automatically when Idle was selected. Pick another action card if you want a different motion. |
| The action cards are cut off on a phone | The action row scrolls sideways on narrow screens. Swipe the row to reach the remaining actions. |

## Project notes

The app is a static site in `dist/` with no build step. See the [README](README.md) for the project layout and local run command. Third-party notices for Lucide, Nunito, gifenc, and h264-mp4-encoder are in `dist/licenses.txt`.
