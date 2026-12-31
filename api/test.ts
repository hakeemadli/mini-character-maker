import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright'
import { unzipSync } from 'fflate'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'

test('editor → preset → MCP → local renderer and downloads', { timeout: 90000 }, async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'mini-test-'))
  const child = spawn(process.execPath, ['api/server.ts'], {
    env: { ...process.env, MINI_DATA: dir, MINI_PORT: '0' },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  t.after(async () => {
    if (child.exitCode === null) {
      child.kill()
      await once(child, 'exit')
    }
    await rm(dir, { recursive: true, force: true })
  })
  const origin = String((await once(child.stdout, 'data'))[0])
    .trim()
    .split(' ')
    .pop()!
  const base = origin + '/api/v1'
  const post = (path: string, data: unknown, from = origin) =>
    fetch(base + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: from },
      body: JSON.stringify(data),
    })
  assert.equal((await post('/characters', { id: 'x', design: {} }, 'https://other.example')).status, 403)
  assert.equal((await post('/characters', { id: '../x', design: {} })).status, 400)
  assert.equal((await post('/render', { scene: { action: 'fly' } })).status, 400)
  assert.equal((await post('/render', { scene: { action: 'talk', direction: 'right' } })).status, 400)
  assert.equal(
    (await post('/render', { scene: { action: 'talk', duration: 30 }, output: { fps: 24 } })).status,
    400,
  )
  assert.equal((await post('/render', { character: 'unknown', scene: { action: 'talk' } })).status, 404)
  assert.ok((await (await fetch(base + '/openapi.json')).json()).paths['/storyboard'].post)
  const browser = await chromium.launch()
  t.after(() => browser.close())
  const page = await browser.newPage()
  page.setDefaultTimeout(7000)
  await page.goto(origin)
  await page.getByRole('button', { name: 'Link MCP' }).click()
  const readConfig = async () => JSON.parse(await page.inputValue('#mcpText')).mcpServers['mini-character-maker']
  const detected = await readConfig()
  assert.equal(detected.args[0], join(import.meta.dirname, 'mcp.ts'))
  await page.selectOption('#mcpMode', 'custom')
  await page.fill('#mcpFolder', 'relative/folder')
  assert.ok(await page.isDisabled('#copyMcp'))
  await page.fill('#mcpFolder', '"D:\\My Projects\\Studio\\"')
  assert.equal((await readConfig()).args[0], 'D:\\My Projects\\Studio\\api\\mcp.ts')
  await page.fill('#mcpFolder', '/home/user/My Studio/')
  assert.equal((await readConfig()).args[0], '/home/user/My Studio/api/mcp.ts')
  await page.selectOption('#mcpMode', 'auto')
  assert.deepEqual(await readConfig(), detected)
  await page.selectOption('#mcpMode', 'relative')
  const settings = await readConfig()
  assert.deepEqual(settings.args, ['./api/mcp.ts'])
  assert.equal(settings.env.MINI_PORT, new URL(origin).port)
  await page.context().grantPermissions(['clipboard-write', 'clipboard-read'])
  await page.click('#copyMcp')
  await page.getByText('Copied to clipboard.').waitFor()
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await page.inputValue('#mcpText'))
  await page.keyboard.press('Escape')
  for (const label of ['Music', 'Film']) {
    await page.locator('#actions').getByText(label, { exact: true }).click()
    assert.equal(await page.locator('#actions .selected').innerText(), label)
  }
  await page.selectOption('#styleChoice', '64')
  await page.click('[title=Spiky]')
  await page.getByText('Clothes', { exact: true }).click()
  await page.setInputFiles('#file', 'docs/screenshot.png')
  await page.waitForSelector('.previewLogo')
  await page.click('[title="Character presets"]')
  await page.fill('#presetId', 'hero')
  await page.click('#storeDesign')
  await page.getByText('Saved. Agent character ID: hero').waitFor()
  const saved = await (await fetch(base + '/characters/hero')).json()
  assert.equal(saved.design.hair, 'spiky')
  assert.ok(saved.design.logo.startsWith('data:image/png;base64,'))
  assert.equal((await post('/characters', saved)).status, 409)
  await page.reload()
  await page.click('[title="Character presets"]')
  await page.selectOption('#designList', 'hero')
  await page.click('#loadDesign')
  await page.waitForSelector('[title=Spiky].selected')
  assert.equal(await page.inputValue('#styleChoice'), '64')
  const client = new Client({ name: 'test', version: '1' })
  await client.connect(new StdioClientTransport(settings))
  t.after(() => client.close())
  assert.equal((await client.listTools()).tools.length, 7)
  async function call(name: string, args: Record<string, unknown>) {
    const result = await client.callTool({ name, arguments: args })
    const text = (result.content as { text: string }[])[0].text
    assert.ok(!result.isError, text)
    return JSON.parse(text)
  }
  assert.deepEqual((await call('list_characters', {})).characters, ['default', 'hero'])
  for (const format of ['png-sequence', 'gif', 'sprite-sheet', 'mp4']) {
    const { id } = await call('storyboard', {
      character: 'hero',
      output: { size: 256, fps: 8, format },
      scenes: [
        { action: 'walk', view: 'side', movement: 'across', duration: 0.5 },
        { action: 'talk', emotion: 'joy', duration: 0.25 },
        { action: 'music', view: 'side', direction: 'left', duration: 0.5 },
        { action: 'film', view: 'headshot', duration: 0.5 },
      ],
    })
    let manifest
    do {
      await delay(100)
      manifest = await call('job', { id })
    } while (['queued', 'rendering'].includes(manifest.status))
    assert.equal(manifest.status, 'completed', manifest.error)
    assert.equal(manifest.style, 'pixel64')
    assert.equal(manifest.scenes[1].startFrame, 4)
    assert.equal(manifest.scenes[1].frames, 2)
    assert.deepEqual(manifest.scenes.slice(2).map((scene: { action: string }) => scene.action), ['music', 'film'])
    const response = await fetch(manifest.scenes[0].url)
    assert.ok(response.ok)
    const bytes = Buffer.from(await response.arrayBuffer())
    if (format === 'png-sequence') {
      const frames = Object.values(unzipSync(bytes))
      assert.equal(frames.length, 4)
      assert.notDeepEqual(frames[0], frames[1])
      assert.equal(Buffer.from(frames[0]).readUInt32BE(16), 256)
    } else if (format === 'sprite-sheet') assert.equal(bytes.readUInt32BE(16), 512)
    else if (format === 'gif') assert.equal(bytes.toString('ascii', 0, 6), 'GIF89a')
    else assert.equal(bytes.toString('ascii', 4, 8), 'ftyp')
  }
})
