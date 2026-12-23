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

it('mostra o título do evento', async () => {
  await renderWithRouter(<Hero />)

  expect(
    screen.getByRole('heading', { level: 1, name: 'Quem tem mais potência?' }),
  ).toBeInTheDocument()
})

it('"Assistir no YouTube" abre a playlist do evento em nova aba', async () => {
  await renderWithRouter(<Hero />)

  const link = screen.getByRole('link', { name: 'Assistir no YouTube' })
  expect(link).toHaveAttribute('href', channel.playlistUrl)
  expect(channel.playlistUrl).toBe(
    'https://www.youtube.com/playlist?list=PLMIJz3RSdTonRZwYH-uoBvgYQ63udHe3Y',
  )
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})
