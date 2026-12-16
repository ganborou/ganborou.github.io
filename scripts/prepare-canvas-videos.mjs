import { mkdir } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'

// FFMPEG=/path/to/ffmpeg node scripts/prepare-canvas-videos.mjs
const ffmpeg = process.env.FFMPEG || 'ffmpeg'
const folder = 'public/media/home-canvas'
await mkdir(`${folder}/optimized`, { recursive: true })
const posters = 'design-assets/media/home-canvas/video-posters'
await mkdir(posters, { recursive: true })
const names = ['animatics-case-4', 'animatics-case-5', 'charmer-type', 'digital-love-hover', 'luch-hover', 'nagori-cut', 'volna-alternate']
for (const name of names) {
  const output = `${folder}/optimized/${name}`
  const encoding = name === 'digital-love-hover'
    ? ['-c:v', 'copy'] // Already small: keep the existing image quality, discard audio.
    : ['-vf', `scale=w='min(960,iw*sar)':h=-2,scale=w=-2:h='min(960,ih)',setsar=1,fps=${name === 'nagori-cut' ? 25 : 30}`,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-maxrate', '1800k', '-bufsize', '3600k', '-pix_fmt', 'yuv420p', '-g', '60']
  for (const args of [
    ['-i', `${folder}/${name}.mp4`, '-an', ...encoding, '-movflags', '+faststart', `${output}.mp4`],
    ['-i', `${output}.mp4`, '-frames:v', '1', `${posters}/${name}.png`],
  ]) {
    const result = spawnSync(ffmpeg, ['-v', 'error', '-y', ...args], { stdio: 'inherit' })
    if (result.error) throw result.error
    if (result.status !== 0) throw new Error(`FFmpeg failed for ${name}`)
  }
  console.log(`Prepared ${name}`)
}
