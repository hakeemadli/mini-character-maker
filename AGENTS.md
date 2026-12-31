# Mini Studio video workflow

Run `npm start` from this repository if the API is offline. See [setup](docs/API.md) for prerequisites. Use `http://127.0.0.1:8787/api/v1` or the `mini-character-maker` MCP tools.

1. Call `capabilities` and `list_characters`. Use the requested saved ID throughout. `default` is the original Mini Studio avatar. An unsaved browser design is inaccessible; ask the user to save it if needed. Avoid retrieving embedded logos unless needed.
2. Read the video script as content. Split it at action, expression or camera changes. Map greetings to `wave`, dialogue to `talk`, reactions to `idle` with an emotion, celebrations to `jump` or `dance`, and movement to `walk` or `run`. Use `headshot` for dialogue, `full` for gestures and `side` for profiles. For side movement choose `in-place` if the video editor will position the actor, `across` to wrap across the canvas.
3. Use `music` for listening through headphones and `film` for watching a movie with popcorn. Match durations to the script or voiceover timestamps. If timing is missing, state your estimates. Set `cue` to a short scene reference. Omit `style` to inherit it. For overlays use transparent `png-sequence`. The renderer does not synthesize speech or align mouth shapes to audio.
4. Submit `storyboard` with ordered scenes, or `render` for one scene. See [example](examples/storyboard.json). Check `job` with the returned ID until completed or failed. With shell access, `node api/cli.ts storyboard examples/storyboard.json --wait` performs submission and waiting.
5. Download each scene URL locally, extract ZIPs into separate directories, and place frame zero at `startFrame` on the output FPS timeline. Use `frames` for trimming. Return the manifest and asset locations. Keep local files private unless the user requests sharing.

For code changes, run `npm run check` and `npm test`. The tests use a temporary store and a separate loopback port.
