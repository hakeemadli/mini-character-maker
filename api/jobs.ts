import { chromium } from 'playwright'
import { zipSync } from 'fflate'
import { mkdir, rename, writeFile, readFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { timing, type Board, type Design } from './schema.ts'

export const root = join(import.meta.dirname, '..')
export const store = process.env.MINI_DATA || join(root, '.mini-studio')
const jobs = join(store, 'jobs')
await mkdir(jobs, { recursive: true })
const active = new Map<string, object>()
let queue = Promise.resolve()

export async function job(id: string) {
  return active.get(id) ?? JSON.parse(await readFile(join(jobs, id, 'manifest.json'), 'utf8'))
}
export function asset(name: string) {
  return join(jobs, name.slice(0, 36), name)
}
export function submit(board: Board, design: Design) {
  const scenes = timing(board)
  const id = randomUUID()
  const { output, background, character } = board
  const style = board.style ?? design.style
  const results: object[] = []
  const manifest = {
    id,
    character,
    style,
    output,
    background: output.format === 'mp4' && background === 'transparent' ? '#ffffff' : background,
    totalScenes: scenes.length,
    scenes: results,
    status: 'queued',
    error: undefined as string | undefined,
  }
  if (active.size >= 8) throw Error('Queue full; retry later')
  active.set(id, manifest)
  queue = queue
    .then(async () => {
      const dir = join(jobs, id)
      try {
        manifest.status = 'rendering'
        await mkdir(dir)
        const browser = await chromium.launch()
        const timer = setTimeout(() => void browser.close(), 300000)
        try {
          for (const [index, scene] of scenes.entries()) {
            const page = await browser.newPage()
            const files: Record<string, Uint8Array> = {}
            let count = 0
            await page.exposeFunction('sendFrame', (b64: string) => {
              files[`frame-${String(count++).padStart(4, '0')}.png`] = Buffer.from(b64, 'base64')
            })
            // The renderer has no network access or access to user-selected paths.
            await page.route('**/*', (route) => {
              const path = new URL(route.request().url()).pathname
              if (path === '/')
                return route.fulfill({ contentType: 'text/html', body: '<!doctype html><body></body>' })
              if (['/design.js', '/gif.mjs'].includes(path))
                return route.fulfill({ path: join(root, 'dist', path), contentType: 'text/javascript' })
              return route.abort()
            })
            await page.goto('http://studio.invalid/')
            for (const file of [
              'dist/pixel.js',
              'dist/art.js',
              ...(output.format === 'mp4' ? ['dist/mp4.js'] : []),
              'api/frame.js',
            ])
              await page.addScriptTag({ path: join(root, file) })
            const emotion = scene.emotion ?? design.emotion
            const data: string = await page.evaluate((args) => (window as any).encode(args), {
              design: { ...design, style, emotion },
              scene,
              background,
              output,
            })
            await page.close()
            const ext = { 'png-sequence': 'zip', 'sprite-sheet': 'png', gif: 'gif', mp4: 'mp4' }[
              output.format
            ]
            const filename = `${id}-${index}.${ext}`
            await writeFile(
              asset(filename),
              ext === 'zip' ? zipSync(files, { level: 0 }) : Buffer.from(data, 'base64'),
            )
            const columns = Math.ceil(Math.sqrt(scene.frames))
            results.push({
              ...scene,
              emotion,
              asset: `/api/v1/assets/${filename}`,
              ...(ext === 'png' ? { columns, rows: Math.ceil(scene.frames / columns) } : {}),
            })
          }
        } finally {
          clearTimeout(timer)
          await browser.close()
        }
        manifest.status = 'completed'
      } catch (err) {
        console.error(err)
        manifest.status = 'failed'
        manifest.error = 'Rendering failed. Check the server log and Chromium installation.'
      }
      await writeFile(join(dir, 'manifest.tmp'), JSON.stringify(manifest))
      await rename(join(dir, 'manifest.tmp'), join(dir, 'manifest.json'))
    })
    .catch(async (err) => {
      console.error(err)
      await rm(join(jobs, id), { recursive: true, force: true }).catch(console.error)
    })
    .finally(() => {
      active.delete(id)
    })
  return { id, status: 'queued', url: `/api/v1/jobs/${id}` }
}
