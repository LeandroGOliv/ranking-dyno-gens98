import { expect, test } from '@playwright/test'

const titles = {
  '/': 'Gens98 Ranking Dyno RS',
  '/ranking/supremo': 'Ranking Supremo | Gens98 Ranking Dyno RS',
  '/ranking/tdt': 'TDT · Dianteira Turbo | Gens98 Ranking Dyno RS',
  '/apoiadores': 'Apoiadores | Gens98 Ranking Dyno RS',
  '/nao-existe': 'Gens98 Ranking Dyno RS',
  '/ranking/xyz': 'Gens98 Ranking Dyno RS',
}

for (const [path, title] of Object.entries(titles)) {
  test(`${path} tem o título "${title}"`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    await expect(page).toHaveTitle(title)
    await expect(page.locator('title')).toHaveCount(1)
  })
}

test('o título acompanha a navegação', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Ver ranking' }).click()
  await expect(page).toHaveTitle(titles['/ranking/supremo'])

  await page.goBack()
  await expect(page).toHaveTitle(titles['/'])
})

// Link previews (WhatsApp, Instagram) read the raw HTML and never run the app.
test('o HTML servido traz as tags da prévia de compartilhamento', async ({ request }) => {
  const html = await (await request.get('/ranking/tdt')).text()

  expect(html).toContain('<html lang="pt-BR"')
  expect(html).toContain('<title>Gens98 Ranking Dyno RS</title>')
  expect(html).toMatch(/<meta\s+name="description"\s+content="[^"]{50,160}"/)
  expect(html).toMatch(/<meta\s+property="og:title"\s+content="Gens98 Ranking Dyno RS"/)
  expect(html).toMatch(/<meta\s+property="og:description"\s+content="[^"]{50,160}"/)
  expect(html).toMatch(/<meta\s+property="og:image"\s+content="[^"]*\/og-image\.png"/)
})

test('a imagem da prévia é um PNG de 1200×630', async ({ request }) => {
  const response = await request.get('/og-image.png')
  expect(response.headers()['content-type']).toBe('image/png')

  // Width and height are the first two fields of the PNG header.
  const png = await response.body()
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
})
