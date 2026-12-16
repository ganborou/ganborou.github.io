import { expect, test } from '@playwright/test'

test.skip(({ isMobile }) => !isMobile, 'Mobile Figma layout.')

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
})

test('profile expands and collapses while contacts and resume remain available', async ({ page }) => {
  const sidebar = page.locator('.profile-sidebar')
  const compact = await sidebar.boundingBox()
  expect(compact?.x).toBe(16)
  expect(compact?.width).toBe(361)
  expect(Math.abs(compact!.height - 168)).toBeLessThan(2)
  await expect(page.locator('#profile-bio')).toBeHidden()
  await page.getByRole('button', { name: 'Подробнее', exact: true }).tap()
  await expect(page.getByRole('button', { name: 'Свернуть' })).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#profile-bio')).toBeVisible()
  expect((await sidebar.boundingBox())!.height).toBeGreaterThan(compact!.height + 150)
  await expect(page.locator('#profile-bio')).toContainText(/Запустила 3 всероссийских спецпроекта/)
  const contacts = page.getByRole('navigation', { name: 'Контакты' })
  await expect(contacts.getByRole('link')).toHaveCount(3)
  for (const link of await contacts.getByRole('link').all()) await expect(link).toBeVisible()
  await expect(page.getByRole('link', { name: 'Резюме' })).toHaveAttribute('download', '')
  const assets = await page.locator('.profile-sidebar img, .canvas-toolbar img').evaluateAll(async images => {
    const visible = (images as HTMLImageElement[]).filter(img => img.getBoundingClientRect().width)
    await Promise.all(visible.map(img => img.decode()))
    return visible.every(img => img.naturalWidth > 0 && !img.currentSrc.includes('figma.com'))
  })
  expect(assets).toBe(true)
  await page.getByRole('button', { name: 'Свернуть' }).tap()
  await expect(page.locator('#profile-bio')).toBeHidden()
})

test('touch dragging moves the canvas without opening a case and navigation restores it', async ({ page, context }) => {
  const first = page.locator('.canvas-card').first()
  const initial = await first.getAttribute('style')
  const sidebar = await page.locator('.profile-sidebar').boundingBox()
  const client = await context.newCDPSession(page)
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 280, y: 600 }] })
  for (let step = 1; step <= 8; step++) {
    await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 280 - step * 20, y: 600 - step * 20 }] })
  }
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await expect(page).toHaveURL('/')
  await expect(first).not.toHaveAttribute('style', initial!)
  expect(await page.locator('.profile-sidebar').boundingBox()).toEqual(sidebar)
  const position = await first.getAttribute('style')
  await page.getByRole('button', { name: 'Смотреть списком' }).tap()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.locator('.project-browser-item')).toHaveCount(23)
  await page.locator('.project-browser-item[href="/projects/volna"]').tap()
  await expect(page).toHaveURL('/projects/volna')
  await page.getByRole('link', { name: '← Назад', exact: true }).tap()
  await expect(first).toHaveAttribute('style', position!)
})

test('mobile layout fits narrow screens and landscape; catalog can be closed', async ({ page }) => {
  for (const [width, height] of [[320, 640], [375, 812], [393, 852], [430, 932], [667, 375]]) {
    await page.setViewportSize({ width, height })
    await page.getByRole('button', { name: 'Подробнее', exact: true }).tap()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    const sidebar = await page.locator('.profile-sidebar').boundingBox()
    expect(sidebar!.x + sidebar!.width).toBeLessThanOrEqual(width - 16)
    expect(sidebar!.y + sidebar!.height).toBeLessThan(height - 48)
    await page.getByRole('button', { name: 'Свернуть' }).tap()
    await page.getByRole('button', { name: 'Смотреть списком' }).tap()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
    await page.getByRole('button', { name: 'Закрыть', exact: true }).tap()
    await expect(dialog).not.toBeVisible()
    await expect(page.getByRole('button', { name: 'Смотреть списком' })).toBeFocused()
  }
})
