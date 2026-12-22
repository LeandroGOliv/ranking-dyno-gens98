import { categories, type RankingSlug } from '@/data/categories'
import type { Car } from '@/data/schema'

export interface RankedCar extends Car {
  position: number
}

/** Competition ranking ("1224"): tied cars share a position and the next one skips. */
export function rankCars(cars: readonly Car[]): RankedCar[] {
  return cars
    .map((car) => ({
      ...car,
      position: 1 + cars.filter((other) => other.whp > car.whp).length,
    }))
    .sort((a, b) => a.position - b.position || a.name.localeCompare(b.name, 'pt-BR'))
}

/** Ranks every car for `supremo`, or only the category's cars for its slug. */
export function carsForRanking(cars: readonly Car[], slug: RankingSlug): RankedCar[] {
  if (slug === 'supremo') return rankCars(cars)

  const category = categories.find((item) => item.slug === slug)
  return rankCars(cars.filter((car) => car.category === category?.id))
}
