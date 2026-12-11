import { mkdir, readdir, stat } from 'node:fs/promises'
import sharp from 'sharp'

const source = 'design-assets/media/home-canvas'
const destination = 'public/media/home-canvas'
await mkdir(destination, { recursive: true })
const files = (await readdir(source)).filter(file => /^preview-\d+\.jpeg$/.test(file)).sort()
let bytes = 0
for (const file of files) {
  for (const width of [480, 692]) {
    const output = `${destination}/${file.replace('.jpeg', `-${width}.webp`)}`
    await sharp(`${source}/${file}`).resize({ width, withoutEnlargement: true }).webp({ quality: 88 }).toFile(output)
    bytes += (await stat(output)).size
  }
}
console.log(`${files.length} previews, 2 sizes each, ${(bytes / 1024 / 1024).toFixed(2)} MB total`)
