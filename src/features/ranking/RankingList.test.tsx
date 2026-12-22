import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import type { RankedCar } from './ranking'
import { RankingList } from './RankingList'

function makeCar(position: number): RankedCar {
  return {
    id: `car-${position}`,
    name: `Carro ${position}`,
    category: 'TTA',
    whp: 400 - position,
    position,
  }
}

it('mostra uma mensagem quando não há carros', () => {
  render(<RankingList cars={[]} showCategory={false} />)

  expect(screen.getByText('Nenhum carro nesta categoria ainda')).toBeInTheDocument()
  expect(screen.queryByRole('list')).not.toBeInTheDocument()
})

it('mostra um item por carro, na ordem recebida', () => {
  render(<RankingList cars={[1, 2, 3].map(makeCar)} showCategory={false} />)

  const items = screen.getAllByRole('listitem')
  expect(items).toHaveLength(3)
  items.forEach((item, index) => expect(item).toHaveTextContent(`Carro ${index + 1}`))
})

it('repassa showCategory para as linhas', () => {
  render(<RankingList cars={[makeCar(1)]} showCategory />)

  expect(screen.getByText('TTA')).toBeInTheDocument()
})
