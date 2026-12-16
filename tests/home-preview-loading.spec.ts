import { expect, test } from '@playwright/test'

test.skip(({ isMobile }) => isMobile, 'Desktop preview loading and playback.')

test('slow covers retain image placeholders and load before videos', async ({ page }) => {
  let releaseCovers!: () => void
  const gate = new Promise<void>(resolve => { releaseCovers = resolve })
  const videoRequests: string[] = []
  page.on('request', request => { if (request.url().endsWith('.mp4')) videoRequests.push(request.url()) })
  await page.route('**/media/home-canvas/optimized/*.webp', async route => { await gate; await route.continue() })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  try {
    await expect(page.locator('.canvas-card')).toHaveCount(36)
    const placeholders = await page.locator('.canvas-card').evaluateAll(async cards => {
      return Promise.all(cards.map(async card => {
        const placeholder = new Image()
        placeholder.src = getComputedStyle(card).backgroundImage.slice(5, -2)
        await placeholder.decode()
        return placeholder.src.startsWith('data:image/webp') && placeholder.naturalWidth > 0
      }))
    })
    expect(placeholders.every(Boolean)).toBe(true)
    expect(videoRequests).toEqual([])
    await expect(page.locator('.canvas-card-vimeo iframe')).toHaveCount(0)
  } finally {
    releaseCovers()
  }
  const firstVideo = page.locator('[data-preview="preview-18"] video')
  await expect(firstVideo).toHaveAttribute('data-playing', 'true', { timeout: 15000 })
  expect(videoRequests.every(url => url.includes('/optimized/'))).toBe(true)
  const image = page.locator('[data-preview="preview-18"] > img')
  await expect(image).toHaveAttribute('data-loaded', 'true')
})

test('video errors leave a cover; hidden videos do not seek on every drag frame', async ({ page }) => {
  await page.route('**/optimized/volna-alternate.mp4', route => route.abort())
  await page.goto('/')
  const firstVideo = page.locator('[data-preview="preview-18"] video')
  await expect(firstVideo).toHaveAttribute('data-playing', 'true', { timeout: 15000 })
  const failedVideo = page.locator('[data-preview="preview-volna-video"] video')
  await expect(failedVideo).toHaveAttribute('data-failed', 'true')
  await expect(failedVideo).toHaveCSS('opacity', '0')
  await expect(page.locator('[data-preview="preview-volna-video"] > img')).toHaveAttribute('data-loaded', 'true')
  await firstVideo.evaluate(video => {
    video.dataset.seeks = '0'
    video.addEventListener('seeking', () => { video.dataset.seeks = String(Number(video.dataset.seeks) + 1) })
  })
  await page.mouse.move(900, 500)
  await page.mouse.wheel(0, 1600)
  await expect(firstVideo).toHaveJSProperty('paused', true)
  for (let i = 0; i < 4; i++) await page.mouse.wheel(20, 40)
  await expect(firstVideo).toHaveAttribute('data-seeks', '0')
  const retainedPosition = await firstVideo.evaluate(video => (video as HTMLVideoElement).currentTime)
  expect(retainedPosition).toBeGreaterThan(0)
})
