import { expect, it } from 'vitest'

import { formatWhp } from './format'

it.each([
  [132.5, '132,5'],
  [412, '412'],
  [1000, '1.000'],
])('formata %d whp como %s', (whp, expected) => {
  expect(formatWhp(whp)).toBe(expected)
})
