import { expect, test } from '@playwright/test'

import { mainPages } from './pages'

for (const path of mainPages) {
  test(`${path} responde 200 com h1 visível`, async ({ page }) => {
    const response = await page.goto(path)

    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })
}
