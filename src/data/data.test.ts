import { expect, it } from 'vitest'

import { cars } from './cars'
import { categories } from './categories'
import { carsSchema, sponsorsSchema } from './schema'
import { sponsors } from './sponsors'

it('os carros passam no schema', () => {
  expect(() => carsSchema.parse(cars)).not.toThrow()
})

it('os patrocinadores passam no schema', () => {
  expect(() => sponsorsSchema.parse(sponsors)).not.toThrow()
})

it('toda categoria dos carros existe em categories', () => {
  const ids = categories.map((category) => category.id)
  for (const car of cars) expect(ids).toContain(car.category)
})
