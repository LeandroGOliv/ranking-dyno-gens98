import { expect, test } from '@playwright/test'

test('mostra os 8 patrocinadores com as logos carregadas', async ({ page }) => {
  await page.goto('/apoiadores')

  await expect(page.getByRole('heading', { level: 1, name: 'Apoiadores' })).toBeVisible()
  const cards = page.getByRole('main').getByRole('link')
  await expect(cards).toHaveCount(8)
  for (const logo of await cards.locator('img').all()) {
    await expect(logo).not.toHaveJSProperty('naturalWidth', 0)
  }
})

test('mostra 2 cards por linha no celular e 4 no desktop', async ({ page, isMobile }) => {
  await page.goto('/apoiadores')

  const cards = page.getByRole('main').getByRole('link')
  await expect(cards).toHaveCount(8)
  const tops = await cards.evaluateAll((items) =>
    items.map((item) => item.getBoundingClientRect().top),
  )
  expect(tops.filter((top) => top === tops[0])).toHaveLength(isMobile ? 2 : 4)
})
