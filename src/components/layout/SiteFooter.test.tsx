import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { SiteFooter } from './SiteFooter'

it('mostra o copyright e os links do canal em nova aba', () => {
  render(
    <SiteFooter
      youtubeUrl="https://www.youtube.com/@canal"
      instagramUrl="https://www.instagram.com/canal/"
    />,
  )

  expect(screen.getByText('© Gens98 Ranking Dyno RS')).toBeInTheDocument()
  for (const [name, href] of [
    [/youtube/i, 'https://www.youtube.com/@canal'],
    [/instagram/i, 'https://www.instagram.com/canal/'],
  ] as const) {
    const link = screen.getByRole('link', { name })
    expect(link).toHaveAttribute('href', href)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  }
})
