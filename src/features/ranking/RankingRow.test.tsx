import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import type { RankedCar } from './ranking'
import { RankingRow } from './RankingRow'

const fullCar: RankedCar = {
  id: 'gol-gti',
  name: 'Gol GTI',
  category: 'TDT',
  whp: 132.5,
  torque: 18.05,
  instagram: 'golgti',
  videoUrl: 'https://youtu.be/x',
  position: 1,
}

function renderRow(car: RankedCar, showCategory = false) {
  render(
    <ol>
      <RankingRow car={car} showCategory={showCategory} />
    </ol>,
  )
}

it('mostra posição, nome e whp formatado', () => {
  renderRow(fullCar)

  expect(screen.getByText('1')).toBeInTheDocument()
  expect(screen.getByText('Gol GTI')).toBeInTheDocument()
  expect(screen.getByText('132,5')).toBeInTheDocument()
})

it('mostra o torque formatado', () => {
  renderRow(fullCar)

  expect(screen.getByText('18,05 kgf.m')).toBeInTheDocument()
})

it('não mostra torque quando o carro não tem', () => {
  renderRow({ ...fullCar, torque: undefined })

  expect(screen.queryByText(/kgf/)).not.toBeInTheDocument()
})

it('abre o Instagram do carro em nova aba', () => {
  renderRow(fullCar)

  const link = screen.getByRole('link', { name: '@golgti' })
  expect(link).toHaveAttribute('href', 'https://www.instagram.com/golgti/')
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})

it('abre o vídeo da passada em nova aba', () => {
  renderRow(fullCar)

  const link = screen.getByRole('link', { name: 'Ver passada do Gol GTI no YouTube' })
  expect(link).toHaveAttribute('href', 'https://youtu.be/x')
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})

it('não tem links quando o carro não tem Instagram nem vídeo', () => {
  renderRow({ ...fullCar, instagram: undefined, videoUrl: undefined })

  expect(screen.queryAllByRole('link')).toEqual([])
})

it('mostra a sigla da categoria só com showCategory', () => {
  renderRow(fullCar, true)
  expect(screen.getByText('TDT')).toBeInTheDocument()
})

it('esconde a sigla da categoria sem showCategory', () => {
  renderRow(fullCar)
  expect(screen.queryByText('TDT')).not.toBeInTheDocument()
})
