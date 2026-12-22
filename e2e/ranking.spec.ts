import { expect, test } from '@playwright/test'

test('/ranking leva para o Ranking Supremo', async ({ page }) => {
  await page.goto('/ranking')

  await expect(page).toHaveURL('/ranking/supremo')
  await expect(page.getByRole('heading', { level: 1, name: 'Ranking Supremo' })).toBeVisible()
})

test('o Supremo mostra a sigla da categoria em cada linha', async ({ page }) => {
  await page.goto('/ranking/supremo')

  const rows = page.getByRole('main').locator('ol > li')
  await expect(rows).toHaveCount(16)
  await expect(rows.filter({ hasText: /TDA|TDT|TTA|TTT/ })).toHaveCount(16)
})

test('a aba TDT mostra só os carros da categoria, a partir da posição 1', async ({ page }) => {
  await page.goto('/ranking/supremo')
  await page.getByRole('link', { name: 'TDT · Dianteira Turbo' }).click()

  await expect(page).toHaveURL('/ranking/tdt')
  await expect(page.getByRole('heading', { level: 1, name: 'Dianteira Turbo' })).toBeVisible()
  const rows = page.getByRole('main').locator('ol > li')
  await expect(rows).toHaveText([
    /^1Gol GTI 2\.0T/,
    /^2Uno Turbo i\.e\./,
    /^2Vectra GSI/,
    /^4Golf GTI MK7/,
  ])
})

test('abre uma categoria pelo link direto', async ({ page }) => {
  await page.goto('/ranking/tta')

  await expect(page.getByRole('heading', { level: 1, name: 'Traseira Aspirado' })).toBeVisible()
})

test('slug em maiúsculas vai para a versão minúscula', async ({ page }) => {
  await page.goto('/ranking/TDT')

  await expect(page).toHaveURL('/ranking/tdt')
  await expect(page.getByRole('heading', { level: 1, name: 'Dianteira Turbo' })).toBeVisible()
})

test('categoria inexistente mostra a 404', async ({ page }) => {
  await page.goto('/ranking/xyz')

  await expect(page.getByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeVisible()
})

test.describe('no celular', () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(!isMobile, 'layout abaixo de md')
  })

  test('nome longo não cria rolagem horizontal na página', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('/ranking/supremo')
    await expect(page.getByText('Chevrolet Opala Diplomata 4.1 Turbo')).toBeVisible()

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('a aba ativa fica visível ao abrir a última categoria direto', async ({ page }) => {
    await page.goto('/ranking/ttt')

    await expect(page.getByRole('link', { name: 'TTT · Traseira Turbo' })).toBeInViewport({
      ratio: 1,
    })
  })
})

test('no desktop as abas cabem em uma linha', async ({ page, isMobile }) => {
  test.skip(isMobile, 'no celular as abas rolam')
  await page.goto('/ranking/supremo')

  const tabs = page.getByRole('navigation', { name: 'Categorias' }).getByRole('listitem')
  await expect(tabs).toHaveCount(5)
  // Polls because the fallback font is wider and wraps the tabs until Saira Condensed loads.
  await expect
    .poll(async () => {
      const tops = await tabs.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().top),
      )
      return new Set(tops).size
    })
    .toBe(1)
})
