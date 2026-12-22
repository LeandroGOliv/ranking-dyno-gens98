import { screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'

import { renderWithRouter } from '@/test/render'

import { CategoryTabs } from './CategoryTabs'

it('tem um link para cada ranking', async () => {
  await renderWithRouter(<CategoryTabs active="tdt" />, { initialPath: '/ranking/tdt' })

  const nav = screen.getByRole('navigation', { name: 'Categorias' })
  const links = within(nav).getAllByRole('link')
  expect(links.map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
    ['Supremo', '/ranking/supremo'],
    ['TDA · Dianteira Aspirado', '/ranking/tda'],
    ['TDT · Dianteira Turbo', '/ranking/tdt'],
    ['TTA · Traseira Aspirado', '/ranking/tta'],
    ['TTT · Traseira Turbo', '/ranking/ttt'],
  ])
})

it('marca só a aba ativa como página atual', async () => {
  await renderWithRouter(<CategoryTabs active="tdt" />, { initialPath: '/ranking/tdt' })

  const current = screen
    .getAllByRole('link')
    .filter((link) => link.getAttribute('aria-current') === 'page')
  expect(current).toEqual([screen.getByRole('link', { name: 'TDT · Dianteira Turbo' })])
})
