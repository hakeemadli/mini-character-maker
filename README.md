# Mini Studio

A browser-based character maker with animated headshots, side profiles, custom shirt logos, and smooth or pixel rendering. Export PNG sprite sheets, GIF loops, or silent H.264 MP4 video.

## Run locally

From the project root, run `python3 -m http.server 8080 --directory dist` and open http://localhost:8080. No build step, API key, or database is required. Deploy the contents of dist to a static host.

## Source

- dist/art.js draws the character and poses. The wave uses an articulated upper arm, forearm, and palm.
- dist/pixel.js renders 64 and 128 pixel styles.
- dist/app.js manages customization, playback, local image uploads, and export.
- dist/index.html provides the interface and styles.

Edits and image uploads stay in the current browser session. Export before refreshing. PNG and GIF support transparent backgrounds. MP4 uses a solid background.

Third-party notices are in dist/licenses.txt. The bundled libraries include Lucide, Nunito, gifenc and h264-mp4-encoder.
