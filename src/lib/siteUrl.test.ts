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

it('SITE_URL tem prioridade sobre as variáveis da Vercel', () => {
  expect(
    siteUrl({
      SITE_URL: 'https://exemplo.com',
      VERCEL_ENV: 'production',
      VERCEL_PROJECT_PRODUCTION_URL: 'site.vercel.app',
      VERCEL_URL: 'site-abc123.vercel.app',
    }),
  ).toBe('https://exemplo.com')
})

it('remove a barra final de SITE_URL', () => {
  expect(siteUrl({ SITE_URL: 'https://exemplo.com/' })).toBe('https://exemplo.com')
})

it('SITE_URL vazia conta como ausente', () => {
  expect(siteUrl({ SITE_URL: '', VERCEL_URL: 'site-abc123.vercel.app' })).toBe(
    'https://site-abc123.vercel.app',
  )
})
