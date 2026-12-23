import { expect, it } from 'vitest'

import { siteUrl } from './siteUrl'

it('em produção usa o domínio principal do projeto', () => {
  expect(
    siteUrl({
      VERCEL_ENV: 'production',
      VERCEL_PROJECT_PRODUCTION_URL: 'site.vercel.app',
      VERCEL_URL: 'site-abc123.vercel.app',
    }),
  ).toBe('https://site.vercel.app')
})

it('no preview usa o endereço do próprio deploy', () => {
  expect(
    siteUrl({
      VERCEL_ENV: 'preview',
      VERCEL_PROJECT_PRODUCTION_URL: 'site.vercel.app',
      VERCEL_URL: 'site-abc123.vercel.app',
    }),
  ).toBe('https://site-abc123.vercel.app')
})

it('fora da Vercel fica vazio, e os caminhos continuam relativos', () => {
  expect(siteUrl({})).toBe('')
})
