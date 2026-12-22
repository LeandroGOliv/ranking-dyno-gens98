export interface Prize {
  place: 1 | 2 | 3
  description: string
}

export const supremoPrizes: readonly Prize[] = [
  { place: 1, description: 'R$2.800 em reprogramação + R$2.390 em coating cerâmico' },
  { place: 2, description: 'R$1.200 em vale-compras' },
  { place: 3, description: 'Volante Nardi Torino' },
]

/** Same prizes in each of the 4 categories. */
export const categoryPrizes: readonly Prize[] = [
  { place: 1, description: '60L de Gasolina Premium ou Etanol' },
  { place: 2, description: 'Capacete Ayrton Senna' },
  { place: 3, description: 'Inscrição Arrancada Top Street RS 2027 (1ª etapa)' },
]
