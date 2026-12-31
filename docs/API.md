# Mini Studio agent API

## Start the editor and renderer

Use Node.js 24 and npm. From the repository root:

```sh
npm ci
npx playwright install chromium
npm start
```

On Linux systems missing Chromium libraries, use `npx playwright install --with-deps chromium` with the appropriate system permissions. Keep the server running. Open <http://127.0.0.1:8787> and use **Character presets** (folder beside Undo) to save the current design. Agents can use `default` immediately. Each saved ID identifies a specific appearance, including its logo. Unsaved browser changes are never read by the API.

The calling agent interprets the script and selects supported motions. The server renders silent scene assets. A script in `cue` alone will not animate the character. See [agent instructions](../AGENTS.md).

## Command line

Run in a second terminal:

```sh
node api/cli.ts capabilities
node api/cli.ts list_characters
node api/cli.ts storyboard examples/storyboard.json --wait
```

Copy the [example](../examples/storyboard.json) and change `character` to your saved ID. `render`, `storyboard` and `save_character` take a JSON file. `get_character` and `job` take an ID. Omit `--wait` to get a job ID immediately. Use `node api/cli.ts job JOB_ID` to get the latest manifest. Each completed scene has a `url` for download.

## MCP

Click **Link MCP** beside Export in the local editor. Choose a project location, copy the configuration and merge it into your agent's MCP settings. Each mode uses the running server's port. Keep the server running and ensure the agent can reach it on loopback.

- **Auto-detect** uses the server's Node executable and project path. It works from any working directory in the same environment. If you move the project, restart the server and copy the updated configuration.
- **Relative** works across machines when the MCP process starts in the project root (the folder containing `package.json` and `api/`). The path resolves from the process's working directory, which can differ from the location of the settings file.
- **Enter my project folder** accepts a full Windows, macOS or Linux path as seen by the agent. Paste the folder containing `package.json` with normal slashes or backslashes. The modal appends the script name and escapes the JSON for you.

Relative and custom modes require `node` on the agent's PATH. Reload the client and ask it to call `list_characters` to verify the connection. Example for a project-root working directory and the default port:

```json
{
  "mcpServers": {
    "mini-character-maker": {
      "command": "node",
      "args": ["./api/mcp.ts"]
    }
  }
}
```

The seven MCP tools use the CLI command names. For `job` and `get_character` send `{"id":"..."}`; for listing and discovery send `{}`. For the three write tools use the corresponding REST request body below. The client must be able to access the server's loopback address to download assets.

## REST

Base URL: `http://127.0.0.1:8787/api/v1`. Send `Content-Type: application/json` with POST requests. [OpenAPI 3.1](http://127.0.0.1:8787/api/v1/openapi.json) and [live request schemas](http://127.0.0.1:8787/api/v1/capabilities) are available while running.

| Method and path | Purpose |
| --- | --- |
| `GET /capabilities` | Supported values, limits and input schemas |
| `GET /characters` | List preset IDs |
| `GET /characters/{id}` | Read a preset including its embedded logo |
| `POST /characters` | Create a preset; returns 201 or 409 if taken |
| `POST /render` | Queue one `scene` |
| `POST /storyboard` | Queue an ordered `scenes` array |
| `GET /jobs/{id}` | Read progress, timing and asset paths |
| `GET /assets/{name}` | Download a scene from its manifest path |

```sh
api=http://127.0.0.1:8787/api/v1
curl -fsS "$api/characters"
curl -fsS "$api/characters" -H 'Content-Type: application/json' \
  -d '{"id":"host-v1","design":{"hair":"spiky","shirt":"#305ca8","glasses":"round"}}'
curl -fsS "$api/render" -H 'Content-Type: application/json' \
  -d '{"character":"host-v1","scene":{"action":"wave","emotion":"joy","duration":2},"output":{"format":"gif"}}'
curl -fsS "$api/storyboard" -H 'Content-Type: application/json' \
  --data-binary @examples/storyboard.json
```

Render requests return HTTP 202 with `id`, `status` and `url`. Fetch the returned path on the same origin, for example `curl -fsS "$api/jobs/JOB_ID"`. Wait between checks. Status moves from `queued` to `rendering`, then `completed` or `failed`. On failure check `error` and the server terminal. Download each `scenes[].asset` with `curl -fOJ "http://127.0.0.1:8787/api/v1/assets/NAME_FROM_MANIFEST"`. Paths are relative to the origin. Invalid input returns 400, unknown IDs 404. A full queue rejects new jobs; retry after a job finishes.

### Render settings

- `character`: saved ID, default `default`. IDs use 1–48 lowercase letters, digits and hyphens, starting with a letter or digit. `design` fields omitted during creation inherit the original avatar's values. Save logos through the editor or supply a PNG data URL up to 512 px per side.
- `style`: optional `smooth`, `pixel64`, `pixel128`. Inherits the preset if omitted. `background`: `transparent` (default) or `#RRGGBB`. MP4 replaces transparency with white.
- `output`: `format` is `png-sequence` (default, ZIP per scene), `sprite-sheet` (PNG), `gif` (looping) or `mp4` (silent H.264). `size`: 256, 512 (default) or 768. `fps`: 8, 12 (default) or 24.
- Each scene requires `action`: `idle`, `walk`, `run`, `wave`, `jump`, `dance`, `talk`, `music` (listening with headphones) or `film` (watching a movie with popcorn). All are silent. `emotion` overrides the preset for this scene only: `smile`, `joy`, `surprise`, `sad`, `angry`, `wink`. `cue` is optional metadata (500 characters max).
- `view`: `full` (default), `headshot` or `side`. Only `side` accepts `direction` (`left` or `right`, default right) and `movement` (`in-place` or `across`, default in-place). Across travels one canvas width per scene, wrapping at the edge.
- `duration` in seconds: 0.125–30, default 2. `speed`: 0.5–2, default 1. Motion repeats every `2 / speed` seconds. The server rounds duration to the nearest frame. `startFrame` is zero-based and each scene has `frames` and actual `duration`. ZIPs start at `frame-0000.png`; sheets use row-major order with `columns` and `rows`.
- Up to 32 scenes, 360 frames per scene (100 for sheets), 1,440 frames total. Split long scripts into jobs. One job renders at a time, with eight outstanding jobs maximum and a five-minute rendering timeout.

## Local storage and access

The service binds to IPv4 loopback. No credentials are required: local processes can read presets, logos, script cues and assets. Only run on a trusted machine. Keep the port private. `MINI_PORT` changes the port (set it on the server and clients). `MINI_DATA` changes the server's data directory; keep it outside `dist/`.

Saved presets and completed jobs persist under `.mini-studio/characters/` and `.mini-studio/jobs/`, excluded from Git. No automatic cleanup runs. Stop the server before removing old job folders or unwanted preset files. Interrupted jobs must be submitted again. Browser-only static hosting continues to work without Node.js or agent features.
