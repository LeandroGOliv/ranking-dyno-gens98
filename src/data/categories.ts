import type { CategoryId } from './schema'

export interface Category {
  id: CategoryId
  slug: 'tda' | 'tdt' | 'tta' | 'ttt'
  name: string
  shortName: string
}

export const categories: readonly Category[] = [
  {
    id: 'TDA',
    slug: 'tda',
    name: 'Tração Dianteira Aspirado',
    shortName: 'Dianteira Aspirado',
  },
  { id: 'TDT', slug: 'tdt', name: 'Tração Dianteira Turbo', shortName: 'Dianteira Turbo' },
  { id: 'TTA', slug: 'tta', name: 'Tração Traseira Aspirado', shortName: 'Traseira Aspirado' },
  { id: 'TTT', slug: 'ttt', name: 'Tração Traseira Turbo', shortName: 'Traseira Turbo' },
]

/** URL segment of each ranking tab: the overall one plus one per category. */
export type RankingSlug = 'supremo' | Category['slug']

export const rankingSlugs: readonly RankingSlug[] = [
  'supremo',
  ...categories.map((category) => category.slug),
]

export function isRankingSlug(value: string): value is RankingSlug {
  return (rankingSlugs as readonly string[]).includes(value)
}
