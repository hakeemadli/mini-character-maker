import { z } from 'zod'
import { schemas } from './schema.ts'

const base = `http://127.0.0.1:${Number(process.env.MINI_PORT ?? 8787)}`
export const commands = {
  capabilities: {
    schema: z.strictObject({}),
    description: 'List supported actions, options, limits and request schemas.',
  },
  list_characters: { schema: z.strictObject({}), description: 'List locally saved character IDs.' },
  get_character: {
    schema: z.strictObject({ id: schemas.characters.shape.id }),
    description: 'Read a character design by ID.',
  },
  save_character: {
    schema: schemas.characters,
    description: 'Create a new named design. Existing IDs are protected.',
  },
  render: {
    schema: schemas.render,
    description: 'Queue a single scene for a character. Returns a job ID.',
  },
  storyboard: {
    schema: schemas.storyboard,
    description:
      'Translate the script into ordered scenes before calling. Keep the same character ID. Cue text is metadata. Returns a job ID.',
  },
  job: {
    schema: z.strictObject({ id: z.uuid() }),
    description: 'Get status, scene timing and local asset URLs for a job.',
  },
}
export type Command = keyof typeof commands
export async function run(command: Command, args: unknown) {
  const data = commands[command].schema.parse(args)
  const id = 'id' in data ? data.id : ''
  const path = {
    capabilities: 'capabilities',
    list_characters: 'characters',
    get_character: `characters/${id}`,
    save_character: 'characters',
    render: 'render',
    storyboard: 'storyboard',
    job: `jobs/${id}`,
  }[command]
  const post = ['save_character', 'render', 'storyboard'].includes(command)
  const res = await fetch(
    `${base}/api/v1/${path}`,
    post
      ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }
      : {},
  )
  const body = await res.json()
  if (!res.ok) throw Error(body.error)
  if (command === 'job') for (const scene of body.scenes) scene.url = base + scene.asset
  return body
}
