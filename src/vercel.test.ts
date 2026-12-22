import { readFileSync } from 'node:fs'

import { expect, it } from 'vitest'

it('reescreve todas as rotas para o index.html (SPA)', () => {
  const cfg = JSON.parse(readFileSync('vercel.json', 'utf8'))
  expect(cfg.rewrites).toContainEqual({ source: '/(.*)', destination: '/index.html' })
})
