import { expect, test } from '@playwright/test'

test('mostra as seções da home e carrega as imagens', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'Premiação',
    'O canal',
    'Apoiadores',
  ])
  for (const image of await page.getByRole('main').locator('img').all()) {
    await expect(image).not.toHaveJSProperty('naturalWidth', 0)
  }
})

test('"Ver ranking" leva para o Ranking Supremo', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Ver ranking' }).click()

  await expect(page).toHaveURL('/ranking/supremo')
})

test('"Assistir no YouTube" só aparece no desktop', async ({ page, isMobile }) => {
  await page.goto('/')
  // Wait for the hero first: a link that is not rendered yet also counts as hidden.
  await expect(page.getByRole('link', { name: 'Ver ranking' })).toBeVisible()

  await expect(page.getByRole('link', { name: 'Assistir no YouTube' })).toBeVisible({
    visible: !isMobile,
  })
})

test('os dois blocos de prêmios ficam lado a lado só no desktop', async ({ page, isMobile }) => {
  await page.goto('/')

  const blocks = page.getByRole('region', { name: /^(Ranking Supremo|Em cada categoria)$/ })
  await expect(blocks).toHaveCount(2)
  // Measured in a single step: the page still shifts while the logo and the font load.
  // The first prizes line up too, not only the blocks.
  const tops = await blocks.evaluateAll((items) =>
    items.map((item) => item.querySelector('ol')!.getBoundingClientRect().top),
  )
  expect(tops[0] === tops[1]).toBe(!isMobile)
})
