import { render, screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'

import { PrizesSection } from './PrizesSection'

it('mostra os prêmios do Ranking Supremo, do 1º ao 3º', () => {
  render(<PrizesSection />)

  const block = screen.getByRole('region', { name: 'Ranking Supremo' })
  expect(
    within(block)
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual([
    '1ºR$2.800 em reprogramação + R$2.390 em coating cerâmico',
    '2ºR$1.200 em vale-compras',
    '3ºVolante Nardi Torino',
  ])
})

it('mostra os prêmios de cada categoria e as 4 siglas', () => {
  render(<PrizesSection />)

  const block = screen.getByRole('region', { name: 'Em cada categoria' })
  const [chips, prizes] = within(block).getAllByRole('list')
  expect(
    within(chips!)
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual(['TDA', 'TDT', 'TTA', 'TTT'])
  expect(
    within(prizes!)
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual([
    '1º60L de Gasolina Premium ou Etanol',
    '2ºCapacete Ayrton Senna',
    '3ºInscrição Arrancada Top Street RS 2027 (1ª etapa)',
  ])
})

it('não usa coroa no Supremo', () => {
  const { container } = render(<PrizesSection />)

  expect(container).not.toHaveTextContent('👑')
})
