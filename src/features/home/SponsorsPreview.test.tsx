import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { sponsors } from '@/data/sponsors'
import { renderWithRouter } from '@/test/render'

import { SponsorsPreview } from './SponsorsPreview'

it('as logos e o texto levam para a página de apoiadores', async () => {
  await renderWithRouter(<SponsorsPreview sponsors={sponsors} />)

  const link = screen.getByRole('link', { name: 'Conheça os apoiadores' })
  expect(link).toHaveAttribute('href', '/apoiadores')
  expect(link.querySelectorAll('img')).toHaveLength(sponsors.length)
})
