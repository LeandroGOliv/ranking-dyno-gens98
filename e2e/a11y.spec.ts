import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { mainPages } from './pages'

for (const path of mainPages) {
  test(`${path} não tem violações de acessibilidade`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    const { violations } = await new AxeBuilder({ page }).analyze()

    expect(violations).toEqual([])
  })
}
