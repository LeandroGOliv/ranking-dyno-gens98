import { expect, test } from '@playwright/test'

test('o favicon é a logo do canal, servida como PNG', async ({ page }) => {
  await page.goto('/')

  const href = await page.locator('link[rel="icon"]').getAttribute('href')
  expect(href).toBe('/favicon.png')

  const response = await page.request.get(href!)
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toBe('image/png')
})
