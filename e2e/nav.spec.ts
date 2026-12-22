import { expect, test } from '@playwright/test'

test.describe('menu mobile', () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(!isMobile, 'o menu "Abrir menu" só existe abaixo de md')
  })

  test('abre com Enter, mostra os 3 links e fecha com Esc devolvendo o foco', async ({ page }) => {
    await page.goto('/')
    const openButton = page.getByRole('button', { name: 'Abrir menu' })

    await openButton.focus()
    await page.keyboard.press('Enter')

    const menu = page.getByRole('dialog', { name: 'Menu' })
    await expect(menu).toBeVisible()
    await expect(menu.getByRole('link')).toHaveText(['Início', 'Ranking', 'Apoiadores'])

    await page.keyboard.press('Escape')

    await expect(menu).toBeHidden()
    await expect(openButton).toBeFocused()
  })

  test('clicar em "Apoiadores" navega e fecha o menu', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Abrir menu' }).click()
    const menu = page.getByRole('dialog', { name: 'Menu' })
    await menu.getByRole('link', { name: 'Apoiadores' }).click()

    await expect(page).toHaveURL('/apoiadores')
    await expect(menu).toBeHidden()
    await expect(page.getByRole('heading', { level: 1, name: 'Patrocinadores' })).toBeVisible()
  })
})
