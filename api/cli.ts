import { readFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import { commands, run, type Command } from './client.ts'
const [name, arg] = process.argv.slice(2)
try {
  if (!Object.hasOwn(commands, name))
    throw Error(`Usage: npm run cli -- <${Object.keys(commands).join('|')}> [id|request.json] [--wait]`)
  const input = ['get_character', 'job'].includes(name)
    ? { id: arg }
    : arg
      ? JSON.parse(await readFile(arg, 'utf8'))
      : {}
  let result = await run(name as Command, input)
  if (['render', 'storyboard'].includes(name) && process.argv.includes('--wait')) {
    while (['queued', 'rendering'].includes(result.status)) {
      await delay(500)
      result = await run('job', { id: result.id })
    }
    if (result.status === 'failed') process.exitCode = 1
  }
  console.log(JSON.stringify(result, null, 2))
} catch (err) {
  console.error((err as Error).message)
  process.exitCode = 1
}
