// Regenerates public/og-image.png (1200x630), the link preview image.
// Run `node scripts/og-image.mjs` after replacing public/event-logo.png.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from '@playwright/test'

const fromRoot = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url))
const dataUrl = (path, type) =>
  `data:${type};base64,${readFileSync(fromRoot(path)).toString('base64')}`

const logo = dataUrl('public/event-logo.png', 'image/png')
const font = dataUrl(
  'node_modules/@fontsource/saira-condensed/files/saira-condensed-latin-900-normal.woff2',
  'font/woff2',
)

const html = `<!doctype html>
<style>
  @font-face { font-family: Saira; src: url(${font}); }
  body {
    margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 0 60px;
    display: grid; grid-template-columns: 610px 1fr; gap: 40px; align-items: center;
    color: #f2f2f2; font: italic 900 88px/0.95 Saira; text-transform: uppercase;
    background: radial-gradient(80% 90% at 30% 40%, #3a0604, #0a0a0b 75%);
    border-bottom: 12px solid #e10600;
  }
  img {
    width: 100%; mask-composite: intersect;
    mask-image: linear-gradient(#000 78%, transparent 96%),
      linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
  }
  span { color: #ff2a1f; }
</style>
<img src="${logo}" alt="">
<div>Quem tem mais <span>cavalo</span> na roda?</div>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: fromRoot('public/og-image.png') })
await browser.close()
