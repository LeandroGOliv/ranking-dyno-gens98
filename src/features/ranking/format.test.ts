import { expect, it } from 'vitest'

import { formatNumber } from './format'

it.each([
  [152.72, '152,72'],
  [132.5, '132,5'],
  [412, '412'],
  [1000, '1.000'],
])('formata %d como %s', (value, expected) => {
  expect(formatNumber(value)).toBe(expected)
})
