import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { sponsors } from '@/data/sponsors'

import { SponsorGrid } from './SponsorGrid'

it('mostra os 8 patrocinadores, na ordem da arte', () => {
  render(<SponsorGrid sponsors={sponsors} />)

  expect(screen.getAllByRole('link').map((link) => link.querySelector('p')?.textContent)).toEqual([
    'Innate Automotive',
    'TorqX Performance',
    'Posto PR Verdes Campos',
    'Top Street RS',
    "Pilha's Customs",
    'Veloce Pneus',
    'Benditas Lasanhas',
    'JF Car Studio',
  ])
})
