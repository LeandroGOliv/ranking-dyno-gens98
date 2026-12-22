import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { channel } from '@/data/channel'
import { renderWithRouter } from '@/test/render'

import { Hero } from './Hero'

it('"Ver ranking" leva para o Ranking Supremo', async () => {
  await renderWithRouter(<Hero />)

  expect(screen.getByRole('link', { name: 'Ver ranking' })).toHaveAttribute(
    'href',
    '/ranking/supremo',
  )
})

it('"Assistir no YouTube" abre o canal em nova aba', async () => {
  await renderWithRouter(<Hero />)

  const link = screen.getByRole('link', { name: 'Assistir no YouTube' })
  expect(link).toHaveAttribute('href', channel.youtubeUrl)
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})
