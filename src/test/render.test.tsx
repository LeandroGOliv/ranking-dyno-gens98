import { Link } from '@tanstack/react-router'
import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { renderWithRouter } from './render'

it('renderiza a rota de initialPath quando não recebe ui', async () => {
  await renderWithRouter(undefined, { initialPath: '/apoiadores' })

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Patrocinadores' }),
  ).toBeInTheDocument()
})

it('dá contexto de rotas a um componente com <Link>', async () => {
  await renderWithRouter(<Link to="/apoiadores">Apoiadores</Link>, { initialPath: '/apoiadores' })

  const link = screen.getByRole('link', { name: 'Apoiadores' })
  expect(link).toHaveAttribute('href', '/apoiadores')
  expect(link).toHaveAttribute('aria-current', 'page')
})
