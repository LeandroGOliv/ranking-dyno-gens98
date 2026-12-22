import { describe, expect, it } from 'vitest'

import type { Car } from '@/data/schema'

import { carsForRanking, rankCars } from './ranking'

function makeCar(whp: number, overrides: Partial<Car> = {}): Car {
  return { id: `car-${whp}`, name: `Carro ${whp}`, category: 'TDT', whp, ...overrides }
}

describe('rankCars', () => {
  it('ordena por whp decrescente', () => {
    const ranked = rankCars([300, 412, 358].map((whp) => makeCar(whp)))
    expect(ranked.map((car) => car.whp)).toEqual([412, 358, 300])
    expect(ranked.map((car) => car.position)).toEqual([1, 2, 3])
  })

  it('repete a posição no empate e pula a próxima', () => {
    const ranked = rankCars([400, 350, 350, 300].map((whp) => makeCar(whp)))
    expect(ranked.map((car) => car.position)).toEqual([1, 2, 2, 4])
  })

  it('desempata a exibição por ordem alfabética pt-BR', () => {
    const ranked = rankCars([makeCar(350, { name: 'Opala' }), makeCar(350, { name: 'Ômega' })])
    expect(ranked.map((car) => car.name)).toEqual(['Ômega', 'Opala'])
  })

  it('não muta a entrada', () => {
    const cars = [makeCar(300), makeCar(412)]
    const snapshot = structuredClone(cars)
    rankCars(cars)
    expect(cars).toEqual(snapshot)
  })

  it('devolve lista vazia para entrada vazia', () => {
    expect(rankCars([])).toEqual([])
  })
})

describe('carsForRanking', () => {
  const cars = [
    makeCar(500, { category: 'TTT' }),
    makeCar(412),
    makeCar(358),
    makeCar(150, { category: 'TDA' }),
  ]

  it('supremo tem todos os carros', () => {
    expect(carsForRanking(cars, 'supremo').map((car) => car.whp)).toEqual([500, 412, 358, 150])
  })

  it('categoria tem só os seus carros, com posições a partir de 1', () => {
    const ranked = carsForRanking(cars, 'tdt')
    expect(ranked.map((car) => car.category)).toEqual(['TDT', 'TDT'])
    expect(ranked.map((car) => car.position)).toEqual([1, 2])
  })
})
