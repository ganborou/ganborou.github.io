import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const media = JSON.parse(await readFile('src/data/media.generated.json', 'utf8'))
const cases = [
  { slug: 'ghost-in-the-shell', title: 'Ghost In The Shell', order: [3, 1, 2, 4, 5, 7, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21] },
  { slug: 'industrial', title: 'Индастриал', order: [6, 1, 4, 2, 3, 5, 7, 8, 10, 9, 11, 12, 13] },
  { slug: 'concrete', title: 'Бетон', order: [1, 2, 3, 4, 6, 7, 5, 8] },
]
const sources = {}
for (const { slug, title, order } of cases) {
  const dir = `design-assets/media/projects/editorials/${slug}`
  const files = (await readdir(dir)).filter(file => /\.jpe?g$/i.test(file)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  if (files.length !== order.length) throw new Error(`Update the photo sequence for ${slug}: ${files.length} files`)
  const images = []
  sources[slug] = []
  await mkdir(`public/media/projects/editorials/${slug}`, { recursive: true })
  for (const [index, number] of order.entries()) {
    const file = files[number - 1]
    const input = `${dir}/${file}`
    const metadata = await sharp(input).metadata()
    const rotated = metadata.orientation >= 5
    const width = rotated ? metadata.height : metadata.width
    const height = rotated ? metadata.width : metadata.height
    const base = `/media/projects/editorials/${slug}/${String(index + 1).padStart(2, '0')}`
    const variants = []
    for (const size of [...new Set([480, 960, 1440, 2400, Math.min(width, 2880)].filter(size => size <= width))].sort((a, b) => a - b)) {
      const src = `${base}-${size}.webp`
      await sharp(input).rotate().resize({ width: size, withoutEnlargement: true }).webp({ quality: 93, effort: 5 }).toFile(`public${src}`)
      variants.push({ src, width: size })
    }
    const src = `${base}.jpg`
    media[src] = { src: variants.at(-1).src, srcSet: variants.map(item => `${item.src} ${item.width}w`).join(', '), width, height }
    images.push({ src, alt: `Фото-эдиториал ${title} — кадр ${index + 1}`, width, height })
    sources[slug].push({ src, original: input })
  }
  await writeFile(`src/data/editorials/${slug}.json`, JSON.stringify(images, null, 2) + '\n')
  console.log(`${slug}: ${images.length} photographs`)
}
await writeFile('src/data/media.generated.json', JSON.stringify(media, null, 2) + '\n')
await writeFile('src/data/editorials/sources.json', JSON.stringify(sources, null, 2) + '\n')
