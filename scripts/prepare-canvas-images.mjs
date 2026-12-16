import { mkdir, writeFile, stat } from 'node:fs/promises'
import sharp from 'sharp'

// Use the original covers; only encode smaller delivery variants.
const output = 'public/media/home-canvas/optimized'
const posters = 'design-assets/media/home-canvas/video-posters'
await mkdir(output, { recursive: true })
const sources = Array.from({ length: 32 }, (_, i) => ({
  id: `preview-${String(i + 1).padStart(2, '0')}`,
  source: `design-assets/media/home-canvas/preview-${String(i + 1).padStart(2, '0')}@3x.png`,
}))
sources[5].source = 'design-assets/media/home-canvas/digital-lesson-cover.png'
const videoPosters = { 0: 'animatics-case-4', 17: 'animatics-case-5', 10: 'digital-love-hover', 19: 'digital-love-hover', 24: 'nagori-cut' }
for (const [index, name] of Object.entries(videoPosters)) sources[Number(index)].source = `${posters}/${name}.png`
sources.push(
  { id: 'preview-charmer-type', source: `${posters}/charmer-type.png` },
  { id: 'preview-party-addition-13', source: 'public/media/projects/party-posters/addition-13-1440.webp' },
  { id: 'preview-digital-lesson-video', source: 'design-assets/media/home-canvas/digital-lesson-cover.png' },
  { id: 'preview-volna-video', source: `${posters}/volna-alternate.png` },
)
const manifest = {}
let total = 0
for (const { id, source } of sources) {
  const metadata = await sharp(source).metadata()
  const widths = [...new Set([320, 640, 960, 1440].map(width => Math.min(width, metadata.width)))].sort((a, b) => a - b)
  const variants = []
  for (const width of widths) {
    const name = `${id}-${width}.webp`
    await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(`${output}/${name}`)
    total += (await stat(`${output}/${name}`)).size
    variants.push({ src: `/media/home-canvas/optimized/${name}`, width })
  }
  const placeholder = await sharp(source).resize({ width: 24 }).webp({ quality: 35 }).toBuffer()
  manifest[id] = {
    src: (variants.find(variant => variant.width >= 640) ?? variants.at(-1)).src,
    srcSet: variants.map(variant => `${variant.src} ${variant.width}w`).join(', '),
    placeholder: `data:image/webp;base64,${placeholder.toString('base64')}`,
  }
}
await writeFile('src/data/canvas-images.generated.json', JSON.stringify(manifest, null, 2) + '\n')
console.log(`${sources.length} covers: ${(total / 1024 / 1024).toFixed(2)} MB across all sizes`)
