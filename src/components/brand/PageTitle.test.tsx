import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { PageTitle } from './PageTitle'

it('renderiza um h1 com o texto completo, incluindo o destaque', () => {
  render(<PageTitle accent="Supremo">Ranking</PageTitle>)

  expect(screen.getByRole('heading', { level: 1, name: 'Ranking Supremo' })).toBeInTheDocument()
})

it('com joined, o destaque continua a mesma palavra', () => {
  render(
    <PageTitle accent="dores" joined>
      Apoia
    </PageTitle>,
  )

  expect(screen.getByRole('heading', { level: 1, name: 'Apoiadores' })).toBeInTheDocument()
})
