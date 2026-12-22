import { expect, it } from 'vitest'

import { instagramUrl } from './links'

it('monta a URL do perfil do Instagram', () => {
  expect(instagramUrl('golgti_turbo')).toBe('https://www.instagram.com/golgti_turbo/')
})
