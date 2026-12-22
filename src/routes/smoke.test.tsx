import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { renderWithRouter } from '@/test/render'

it('renderiza o h1 da home em /', async () => {
  await renderWithRouter(undefined, { initialPath: '/' })

  expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument()
})
