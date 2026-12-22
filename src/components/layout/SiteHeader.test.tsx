import { screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'

import { renderWithRouter } from '@/test/render'

import { SiteHeader } from './SiteHeader'

it('marca "Ranking" como página atual em /ranking/tdt', async () => {
  await renderWithRouter(<SiteHeader />, { initialPath: '/ranking/tdt' })

  const nav = screen.getByRole('navigation', { name: 'Principal' })
  expect(within(nav).getByRole('link', { name: 'Ranking' })).toHaveAttribute('aria-current', 'page')
  expect(within(nav).getByRole('link', { name: 'Início' })).not.toHaveAttribute('aria-current')
  expect(within(nav).getByRole('link', { name: 'Apoiadores' })).not.toHaveAttribute('aria-current')
})

it('tem o botão "Abrir menu" para o celular', async () => {
  await renderWithRouter(<SiteHeader />, { initialPath: '/' })

  expect(screen.getByRole('button', { name: 'Abrir menu' })).toBeInTheDocument()
})
