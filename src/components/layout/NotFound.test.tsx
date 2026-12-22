import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { renderWithRouter } from '@/test/render'

it('mostra a 404 com link para o início em /nao-existe', async () => {
  await renderWithRouter(undefined, { initialPath: '/nao-existe' })

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Página não encontrada' }),
  ).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/')
})
