import { z } from 'zod'
import { choices } from '../dist/design.js'

const color = z.string().regex(/^#[a-fA-F0-9]{6}$/)
const id = z
  .string()
  .regex(
    /^[a-z0-9][a-z0-9-]{0,47}$/,
    'Use 1–48 lowercase letters, digits or hyphens; start with a letter or digit.',
  )
const style = z.enum(choices.style)
const emotion = z.enum(choices.emotion)
const design = z.strictObject({
  style: style.default('smooth'),
  hair: z.enum(choices.hair).default('fluffy'),
  hairColor: color.default('#252824'),
  skin: color.default('#ffdfba'),
  outfit: z.enum(choices.outfit).default('hoodie'),
  shirt: color.default('#36835a'),
  emotion: emotion.default('smile'),
  glasses: z.enum(choices.glasses).default('none'),
  headphones: z.boolean().default(true),
  headphoneColor: color.default('#36835a'),
  frog: z.boolean().default(false),
  shadow: z.boolean().default(true),
  logo: z
    .string()
    .max(1600000)
    .regex(/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/)
    .nullable()
    .default(null),
})
export const character = z.strictObject({ id, design })
const scene = z.strictObject({
  cue: z.string().max(500).optional(),
  action: z.enum(choices.action),
  emotion: emotion.optional(),
  view: z.enum(['full', 'headshot', 'side']).default('full'),
  direction: z.enum(['left', 'right']).optional(),
  movement: z.enum(['in-place', 'across']).optional(),
  duration: z.number().min(0.125).max(30).default(2),
  speed: z.number().min(0.5).max(2).default(1),
})
const common = {
  character: id.default('default'),
  style: style.optional(),
  background: z.union([color, z.literal('transparent')]).default('transparent'),
  output: z
    .strictObject({
      format: z.enum(['png-sequence', 'sprite-sheet', 'gif', 'mp4']).default('png-sequence'),
      size: z.union([z.literal(256), z.literal(512), z.literal(768)]).default(512),
      fps: z.union([z.literal(8), z.literal(12), z.literal(24)]).default(12),
    })
    .prefault({}),
}
export const render = z.strictObject({ ...common, scene })
export const storyboard = z.strictObject({ ...common, scenes: z.array(scene).min(1).max(32) })
export type Board = z.infer<typeof storyboard>
export type Design = z.infer<typeof design>
export const defaultDesign = design.parse({})
export const limits = { scenes: 32, totalFrames: 1440, framesPerScene: 360, sheetFrames: 100 }
export function timing(board: Board) {
  let start = 0
  const { fps, format } = board.output
  const scenes = board.scenes.map((s) => {
    if (s.view !== 'side' && (s.direction || s.movement))
      throw Error('Direction and movement require side view')
    const frames = Math.round(s.duration * fps)
    if (frames > (format === 'sprite-sheet' ? limits.sheetFrames : limits.framesPerScene))
      throw Error('Too many frames in a scene; reduce duration or fps')
    const startFrame = start
    start += frames
    return { ...s, startFrame, frames, duration: frames / fps }
  })
  if (start > limits.totalFrames) throw Error('Storyboard exceeds 1440 frames')
  return scenes
}
export const schemas = { characters: character, render, storyboard }
export const capabilities = {
  choices,
  limits,
  requests: Object.fromEntries(
    Object.entries(schemas).map(([key, value]) => [key, z.toJSONSchema(value, { io: 'input' })]),
  ),
}
