import { expect, test } from '@playwright/test'
import { canvasProjects, canvasPreviews } from '../src/data/home-canvas'
import { categories } from '../src/data/categories'

test('case titles match every internal card and marathon has one cover', async ({ page }) => {
  await page.goto('/')
  const projects = await page.evaluate(async () => {
    const path = '/src/data/projects.ts'
    return (await import(path)).projects as { slug: string; title: string; displayTitle?: string }[]
  })
  for (const card of canvasProjects.filter(card => card.href?.startsWith('/projects/'))) {
    const project = projects.find(project => card.href === `/projects/${project.slug}`)!
    expect(project.title).toBe(card.title)
    expect(project.displayTitle ?? project.title).toBe(card.title)
  }
  for (const card of categories.flatMap(category => category.projects)) {
    expect(projects.find(project => project.slug === card.slug)?.title).toBe(card.title)
  }
  expect(canvasPreviews.filter(preview => preview.project.id === 'cultural-marathon')).toHaveLength(1)
  expect(canvasProjects.find(card => card.id === 'party-posters')?.tags).toContain('AI')
})

test('video selects highest available quality before autoplay and pauses offscreen', async ({ page }) => {
  await page.route('https://player.vimeo.com/video/**', route => route.fulfill({ contentType: 'text/html', body: `
    <script>
    window.commands = [];
    addEventListener('message', event => {
      const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
      commands.push(data);
      const value = data.method === 'getQualities' ? [{id:'auto'}, {id:'720p'}, {id:'1080p'}, {id:'2k'}] : data.value;
      parent.postMessage({method:data.method,value}, '*');
    });
    parent.postMessage({event:'ready'}, '*');
    </script>` }))
  await page.goto('/projects/animatics')
  const first = page.locator('.case-video').first()
  await first.scrollIntoViewIfNeeded()
  await expect(first.locator('iframe')).toHaveAttribute('src', /muted=1/)
  await expect.poll(async () => page.frames()[1]?.evaluate(() => (window as unknown as { commands: {method: string; value?: string}[] }).commands)).toEqual(expect.arrayContaining([
    expect.objectContaining({method: 'setQuality', value: '2k'}),
    expect.objectContaining({method: 'play'}),
  ]))
  const commands = await page.frames()[1].evaluate(() => (window as unknown as {commands: {method: string}[]}).commands)
  expect(commands.findIndex(c => c.method === 'setQuality')).toBeLessThan(commands.findIndex(c => c.method === 'play'))
  await page.locator('.case-return').scrollIntoViewIfNeeded()
  await expect.poll(async () => page.frames()[1].evaluate(() => (window as unknown as {commands: {method: string}[]}).commands.at(-1)?.method)).toBe('pause')
})
