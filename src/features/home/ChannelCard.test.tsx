import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { channel } from '@/data/channel'

import { ChannelCard } from './ChannelCard'

it('mostra a foto e os links do canal em nova aba', () => {
  render(<ChannelCard channel={channel} />)

  expect(screen.getByRole('img', { name: 'Gens98' })).toHaveAttribute('src', '/channel.jpg')
  for (const [name, href] of [
    ['YouTube', channel.youtubeUrl],
    ['Instagram', channel.instagramUrl],
  ]) {
    const link = screen.getByRole('link', { name })
    expect(link).toHaveAttribute('href', href)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  }
})

it('só incorpora a playlist quando ela existe', () => {
  const { rerender } = render(<ChannelCard channel={{ ...channel, playlistId: undefined }} />)
  expect(screen.queryByTitle('Playlist do evento no YouTube')).not.toBeInTheDocument()

  rerender(<ChannelCard channel={{ ...channel, playlistId: 'PL123' }} />)
  expect(screen.getByTitle('Playlist do evento no YouTube')).toHaveAttribute(
    'src',
    'https://www.youtube-nocookie.com/embed/videoseries?list=PL123',
  )
})
