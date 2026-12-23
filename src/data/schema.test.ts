import { describe, expect, it } from 'vitest'

import { carSchema, carsSchema, sponsorSchema, sponsorsSchema } from './schema'

const car = { id: 'gol-gti', name: 'Gol GTI', category: 'TDT', whp: 412 }
const sponsor = {
  id: 'innate',
  name: 'Innate',
  logo: '/sponsors/innate.svg',
  url: 'https://www.instagram.com/innate/',
}

describe('carSchema', () => {
  it.each([
    ['carro só com os campos obrigatórios', {}],
    ['whp com uma casa decimal', { whp: 132.5 }],
    ['whp com duas casas decimais', { whp: 152.72 }],
    ['torque com duas casas decimais', { torque: 18.05 }],
    ['whp com imprecisão de ponto flutuante', { whp: 1000.1 }],
    ['instagram com ponto e sublinhado', { instagram: 'vectra_gsi.rs' }],
    ['vídeo youtu.be com minuto', { videoUrl: 'https://youtu.be/abc?t=95' }],
    ['vídeo youtube.com com minuto', { videoUrl: 'https://www.youtube.com/watch?v=abc&t=1m35s' }],
  ])('aceita %s', (_, overrides) => {
    expect(carSchema.safeParse({ ...car, ...overrides }).success).toBe(true)
  })

  it.each([
    ['whp zero', { whp: 0 }],
    ['whp negativo', { whp: -5 }],
    ['whp com três casas decimais', { whp: 132.455 }],
    ['torque zero', { torque: 0 }],
    ['torque com três casas decimais', { torque: 18.055 }],
    ['categoria inexistente', { category: 'AWD' }],
    ['nome vazio', { name: '' }],
    ['nome só com espaços', { name: '   ' }],
    ['id que não é slug', { id: 'Gol GTI' }],
    ['instagram com @', { instagram: '@golgti' }],
    ['instagram como URL', { instagram: 'https://instagram.com/golgti' }],
    ['vídeo fora do YouTube', { videoUrl: 'https://vimeo.com/1' }],
    ['vídeo em domínio parecido', { videoUrl: 'https://youtube.com.exemplo.com/watch?v=abc' }],
  ])('rejeita %s', (_, overrides) => {
    const result = carSchema.safeParse({ ...car, ...overrides })
    expect(result.success).toBe(false)
    expect(result.error?.issues.map((issue) => issue.path[0])).toEqual(Object.keys(overrides))
  })
})

describe('carsSchema', () => {
  it('aceita ids diferentes', () => {
    expect(carsSchema.safeParse([car, { ...car, id: 'gol-gts' }]).success).toBe(true)
  })

  it('rejeita id repetido e diz qual é', () => {
    const result = carsSchema.safeParse([car, { ...car, name: 'Outro Gol' }])
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toContain('gol-gti')
  })
})

describe('sponsorSchema', () => {
  it('aceita patrocinador com e sem handle', () => {
    expect(sponsorSchema.safeParse(sponsor).success).toBe(true)
    expect(sponsorSchema.safeParse({ ...sponsor, handle: '@innate' }).success).toBe(true)
  })

  it.each([
    ['nome vazio', { name: '' }],
    ['logo vazio', { logo: '' }],
    ['url provisória', { url: '#' }],
    ['url sem protocolo', { url: 'veloce.com' }],
    ['url que não é web', { url: 'javascript:alert(1)' }],
  ])('rejeita %s', (_, overrides) => {
    expect(sponsorSchema.safeParse({ ...sponsor, ...overrides }).success).toBe(false)
  })

  it('rejeita id repetido na lista', () => {
    expect(sponsorsSchema.safeParse([sponsor, sponsor]).success).toBe(false)
  })
})
