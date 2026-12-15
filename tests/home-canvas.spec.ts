import { expect, test } from '@playwright/test'

test.skip(({ isMobile }) => isMobile, 'Desktop MVP; mobile design is pending.')

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.canvas-card')).toHaveCount(36)
})

test('animated covers and Volna covers stay separated across canvas seams', async ({ page }) => {
  const cards = await page.locator('.canvas-card').evaluateAll(nodes => nodes.map(node => ({
    id: node.getAttribute('data-preview'),
    animated: !!node.querySelector('video, .canvas-card-vimeo'),
    volna: node.getAttribute('href') === '/projects/volna',
  })))
  expect(new Set(cards.map(card => card.id)).size).toBe(36)
  const columns = 4, rows = cards.length / columns
  cards.forEach((card, i) => {
    cards.slice(0, i).forEach((other, j) => {
      const rowGap = Math.abs(Math.floor(i / columns) - Math.floor(j / columns))
      const columnGap = Math.abs(i % columns - j % columns)
      const dy = Math.min(rowGap, rows - rowGap)
      const dx = Math.min(columnGap, columns - columnGap)
      if (card.animated && other.animated) expect(dx + dy, `${card.id} / ${other.id}`).toBeGreaterThan(1)
      if (card.volna && other.volna) expect(Math.max(dx, dy), `${card.id} / ${other.id}`).toBeGreaterThan(1)
    })
  })
})

test('desktop composition, all covers, destinations and editorial previews', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Лаврова Аня')
  const sidebar = await page.locator('.profile-sidebar').boundingBox()
  expect(sidebar?.width).toBe(334)
  await page.getByRole('button', { name: 'Все проекты' }).click()
  await expect(page.locator('.project-browser-item')).toHaveCount(23)
  await expect(page.locator('.project-browser-item[href^="/projects/"]')).toHaveCount(14)
  await expect(page.locator('.project-browser-item[target="_blank"]')).toHaveCount(9)
  await expect(page.locator('.project-browser-item[href*="DYZ5RhaMLog"]')).toContainText('Анонс вечеринки Луч')
  await page.getByRole('dialog').getByRole('link', { name: /Ghost In The Shell/ }).click()
  await expect(page).toHaveURL('/projects/ghost-in-the-shell')
  await expect(page.locator('.case-gallery img').first()).toBeVisible()
  await page.getByRole('link', { name: '← Назад', exact: true }).click()
  await expect(page).toHaveURL('/')
  const images = await page.locator('.canvas-card img').evaluateAll(async images => {
    for (const img of images as HTMLImageElement[]) {
      const source = img.dataset.src!
      const loaded = new Image()
      loaded.src = source
      await loaded.decode()
      if (!loaded.naturalWidth) return false
    }
    return true
  })
  expect(images).toBe(true)
})

test('wraps in both axes without gaps or growing DOM; sidebar stays fixed', async ({ page }) => {
  const before = await page.locator('.profile-sidebar').boundingBox()
  await page.mouse.move(800, 200)
  for (const [dx, dy] of [[9000,0],[-19000,0],[0,19000],[0,-29000],[27000,33000],[-49000,-44000]]) {
    await page.mouse.wheel(dx,dy)
    await page.waitForTimeout(80)
    expect(await page.locator('.canvas-card').count()).toBe(36)
    const covered = await page.evaluate(() => {
      for(let x=4;x<innerWidth;x+=100) for(let y=4;y<innerHeight;y+=100) {
        if(!document.elementsFromPoint(x,y).some(e=>e.classList.contains('canvas-card'))) return false
      }
      return true
    })
    expect(covered).toBe(true)
  }
  expect(await page.locator('.profile-sidebar').boundingBox()).toEqual(before)
  expect(await page.evaluate(()=>scrollY)).toBe(0)
})

test('drag does not click a case; navigation restores position', async ({ page }) => {
  const first = page.locator('.canvas-card').first()
  const initial = await first.getAttribute('style')
  await page.mouse.move(800,200)
  await page.mouse.down()
  await page.mouse.move(500,450,{steps:10})
  await page.mouse.up()
  await expect(page).toHaveURL('/')
  await expect(first).not.toHaveAttribute('style',initial!)
  await page.waitForTimeout(80)
  const position = await first.getAttribute('style')
  await page.getByRole('button', { name: 'Все проекты' }).click()
  await page.locator('.project-browser-item[href="/projects/onboarding"]').click()
  await expect(page).toHaveURL('/projects/onboarding')
  await expect(page.locator('body')).not.toHaveClass(/has-infinite-canvas/)
  await page.getByRole('link',{name:'← Назад',exact:true}).click()
  await expect(page).toHaveURL('/')
  await expect(first).toHaveAttribute('style',position!)
})

test('keyboard controls, modal focus and desktop resizing', async ({ page }) => {
  const surface = page.getByRole('main')
  const first = page.locator('.canvas-card').first()
  const initial = await first.getAttribute('style')
  await surface.focus()
  await page.keyboard.press('ArrowRight')
  await expect(first).not.toHaveAttribute('style',initial!)
  const catalog = page.getByRole('button', { name: 'Все проекты' })
  await catalog.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(catalog).toBeFocused()
  for(const width of [1024,1440,1920]) {
    await page.setViewportSize({width,height:1000})
    await expect(page.locator('.profile-sidebar')).toBeVisible()
    expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false)
  }
})
