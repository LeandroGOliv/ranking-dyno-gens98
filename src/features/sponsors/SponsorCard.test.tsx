import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import type { Sponsor } from '@/data/schema'

import { SponsorCard } from './SponsorCard'

const sponsor: Sponsor = {
  id: 'innate',
  name: 'Innate',
  logo: '/sponsors/innate.png',
  url: 'https://www.instagram.com/innate/',
}

it('o card inteiro é um link para o patrocinador, em nova aba', () => {
  render(<SponsorCard sponsor={{ ...sponsor, handle: '@innate' }} />)

  const link = screen.getByRole('link', { name: 'Innate @innate' })
  expect(link).toHaveAttribute('href', sponsor.url)
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  expect(link).toContainElement(screen.getByText('Innate'))
  expect(link).toContainElement(screen.getByText('@innate'))
  expect(link.querySelector('img')).toHaveAttribute('src', sponsor.logo)
})

it('sem handle, mostra só o nome', () => {
  render(<SponsorCard sponsor={sponsor} />)

  expect(screen.getByRole('link')).toHaveTextContent(/^Innate$/)
})
