import { expect, it } from 'vitest'

import { categories, isRankingSlug, rankingSlugs } from './categories'
import { categoryIdSchema } from './schema'

it('lista as categorias na ordem oficial, cobrindo todas as siglas do schema', () => {
  expect(categories.map((category) => category.id)).toEqual(['TDA', 'TDT', 'TTA', 'TTT'])
  expect(categories.map((category) => category.id)).toEqual(categoryIdSchema.options)
})

it('usa os nomes oficiais', () => {
  expect(categories.map(({ name, shortName }) => [name, shortName])).toEqual([
    ['Tração Dianteira Aspirado', 'Dianteira Aspirado'],
    ['Tração Dianteira Turbo', 'Dianteira Turbo'],
    ['Tração Traseira Aspirado', 'Traseira Aspirado'],
    ['Tração Traseira Turbo', 'Traseira Turbo'],
  ])
})

it('começa os rankings pelo supremo', () => {
  expect(rankingSlugs).toEqual(['supremo', 'tda', 'tdt', 'tta', 'ttt'])
})

it.each([
  ['supremo', true],
  ['tdt', true],
  ['TDT', false],
  ['xyz', false],
])('isRankingSlug(%s) é %s', (value, expected) => {
  expect(isRankingSlug(value)).toBe(expected)
})
