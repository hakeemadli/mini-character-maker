// Runs inside the isolated Chromium page with art.js and pixel.js loaded.
async function encode({ design, scene, background, output }) {
  const { restore, choices } = await import('./design.js')
  const { size, format, fps } = output
  const { frames } = scene
  const state = {
    ...(await restore(design)),
    bg: background === 'transparent' ? (format === 'mp4' ? '#ffffff' : '') : background,
    head: scene.view === 'headshot',
    side: scene.view === 'side',
    left: scene.direction === 'left',
    travel: scene.movement === 'across',
    action: choices.action.indexOf(scene.action),
  }
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const sheet = document.createElement('canvas')
  const cols = Math.ceil(Math.sqrt(frames))
  let video, gif, lib
  if (format === 'sprite-sheet') {
    sheet.width = cols * size
    sheet.height = Math.ceil(frames / cols) * size
  } else if (format === 'mp4') {
    video = await HME.createH264MP4Encoder()
    Object.assign(video, { width: size, height: size, frameRate: fps, quantizationParameter: 16 })
    video.initialize()
  } else if (format === 'gif') {
    lib = await import('./gif.mjs')
    gif = lib.GIFEncoder()
  }
  try {
    for (let i = 0; i < frames; i++) {
      // Repeat the pose cycle while travelling across the frame just once.
      draw(ctx, state, ((i * scene.speed) / (2 * fps)) % 1, '', 0, i / frames)
      if (format === 'png-sequence') await sendFrame(canvas.toDataURL().split(',')[1])
      else if (format === 'sprite-sheet')
        sheet.getContext('2d').drawImage(canvas, (i % cols) * size, Math.floor(i / cols) * size)
      else {
        const data = ctx.getImageData(0, 0, size, size).data
        if (video) video.addFrameRgba(data)
        else {
          const palette = lib.quantize(data, 255),
            ids = lib.applyPalette(data, palette)
          const transparentIndex = palette.length
          palette.push([0, 0, 0])
          for (let p = 0; p < ids.length; p++) if (data[p * 4 + 3] < 128) ids[p] = transparentIndex
          const delay = 10 * (Math.round(((i + 1) * 100) / fps) - Math.round((i * 100) / fps))
          gif.writeFrame(ids, size, size, {
            palette,
            delay,
            transparent: !state.bg,
            transparentIndex,
            dispose: 2,
          })
        }
      }
    }
    if (format === 'sprite-sheet') return sheet.toDataURL().split(',')[1]
    if (format === 'png-sequence') return ''
    if (video) video.finalize()
    else gif.finish()
    const bytes = video ? video.FS.readFile(video.outputFilename) : gif.bytes()
    return await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result.split(',')[1])
      reader.onerror = reject
      reader.readAsDataURL(new Blob([bytes]))
    })
  } finally {
    video?.delete()
  }
}
