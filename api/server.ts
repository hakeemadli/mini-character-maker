import express from 'express'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { z } from 'zod'
import { asset, job, root, store, submit } from './jobs.ts'
import { capabilities, character, defaultDesign, render, storyboard } from './schema.ts'

const presets = resolve(store, 'characters')
await mkdir(presets, { recursive: true })
async function load(id: string) {
  character.shape.id.parse(id)
  if (id === 'default') return { id, design: defaultDesign }
  return character.parse(JSON.parse(await readFile(join(presets, `preset-${id}.json`), 'utf8')))
}
const app = express()
const api = express.Router()
app.use((req, res, next) => {
  const host = req.headers.host
  if (
    !host ||
    !['localhost', '127.0.0.1'].some((h) => host === `${h}:${req.socket.localPort}`) ||
    (req.headers.origin && req.headers.origin !== `http://${host}`) ||
    (req.method === 'POST' && !req.is('application/json'))
  ) {
    res.status(403).json({ error: 'Local JSON requests only' })
    return
  }
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Cross-Origin-Resource-Policy': 'same-origin',
    'Cache-Control': 'no-store',
  })
  next()
})
app.use('/api/v1', express.json({ limit: '2mb' }), api)
const editor = await readFile(join(root, 'dist/index.html'), 'utf8')
app.get(['/', '/index.html'], (req, res) => {
  const config = {
    command: process.execPath,
    args: [join(root, 'api', 'mcp.ts')],
    env: { MINI_PORT: String(req.socket.localPort) },
  }
  const setup = encodeURIComponent(JSON.stringify(config))
  res.send(editor.replace('<title>', `<meta name=mini-presets content="${setup}"><title>`))
})
app.use(express.static(join(root, 'dist')))
api.get('/capabilities', (_, res) => res.json(capabilities))
api.get('/characters', async (_, res) => {
  const names = (await readdir(presets)).filter((f) => /^preset-[a-z0-9-]+\.json$/.test(f))
  res.json({ characters: ['default', ...names.map((f) => f.slice(7, -5)).sort()] })
})
api.get('/characters/:id', async (req, res) => {
  res.json(await load(req.params.id))
})
api.post('/characters', async (req, res) => {
  const value = character.parse(req.body)
  if (value.id === 'default') return res.status(409).json({ error: 'default is reserved' })
  if (value.design.logo) {
    const png = Buffer.from(value.design.logo.split(',')[1], 'base64')
    if (
      png.length < 33 ||
      png.toString('hex', 0, 16) !== '89504e470d0a1a0a0000000d49484452' ||
      [16, 20].some((i) => png.readUInt32BE(i) < 1 || png.readUInt32BE(i) > 512)
    )
      return res.status(400).json({ error: 'Expected PNG up to 512 px per side' })
  }
  await writeFile(join(presets, `preset-${value.id}.json`), JSON.stringify(value), { flag: 'wx' })
  res.status(201).json({ id: value.id })
})
for (const path of ['render', 'storyboard'])
  api.post('/' + path, async (req, res) => {
    const input = path === 'render' ? render.parse(req.body) : storyboard.parse(req.body)
    const { design } = await load(input.character)
    try {
      const board = 'scene' in input ? { ...input, scenes: [input.scene] } : input
      res.status(202).json(submit(board, design))
    } catch (e) {
      res.status(400).json({ error: (e as Error).message })
    }
  })
api.get('/jobs/:id', async (req, res) => {
  res.json(await job(z.uuid().parse(req.params.id)))
})
api.get('/assets/:name', (req, res) => {
  const name = z
    .string()
    .regex(/^[0-9a-f-]{36}-\d+\.(zip|png|gif|mp4)$/)
    .parse(req.params.name)
  res.download(resolve(asset(name)), name, { dotfiles: 'allow' })
})
api.get('/openapi.json', (_, res) => {
  const paths: Record<string, object> = {}
  for (const name of ['capabilities', 'characters', 'characters/{id}', 'jobs/{id}', 'assets/{name}']) {
    const param = name.match(/\{(\w+)\}/)?.[1]
    paths['/' + name] = {
      get: {
        parameters: param
          ? [{ name: param, in: 'path', required: true, schema: { type: 'string' } }]
          : [],
        responses: { 200: { description: name } },
      },
    }
  }
  for (const [name, schema] of Object.entries(capabilities.requests)) {
    paths['/' + name] = {
      ...paths['/' + name],
      post: {
        requestBody: { required: true, content: { 'application/json': { schema } } },
        responses: {
          [name === 'characters' ? 201 : 202]: {
            description: name === 'characters' ? 'Saved ID' : 'Job ID and status URL',
          },
        },
      },
    }
  }
  res.json({
    openapi: '3.1.0',
    info: { title: 'Mini Studio', version: '1.0.0' },
    servers: [{ url: '/api/v1' }],
    paths,
  })
})
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err instanceof z.ZodError) return res.status(400).json({ error: z.prettifyError(err) })
  if (err.code === 'ENOENT') return res.status(404).json({ error: 'Unknown preset, job or file' })
  if (err.code === 'EEXIST')
    return res.status(409).json({ error: 'Preset already exists. Choose another ID.' })
  if (err.status === 400 || err.status === 413)
    return res.status(err.status).json({ error: 'Invalid or oversized JSON' })
  console.error(err)
  res.status(500).json({ error: 'Server error' })
})
const server = app.listen(Number(process.env.MINI_PORT ?? 8787), '127.0.0.1', () => {
  console.log(`Mini Studio http://127.0.0.1:${(server.address() as any).port}`)
})
