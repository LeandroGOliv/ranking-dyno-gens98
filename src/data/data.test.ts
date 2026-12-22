import { expect, it } from 'vitest'

import { cars } from './cars'
import { categories } from './categories'
import { carsSchema } from './schema'

it('os carros passam no schema', () => {
  expect(() => carsSchema.parse(cars)).not.toThrow()
})

it('toda categoria dos carros existe em categories', () => {
  const ids = categories.map((category) => category.id)
  for (const car of cars) expect(ids).toContain(car.category)
})
