// DADOS DE EXEMPLO — substituídos pelos reais na task "dados reais do ranking"
import type { Car } from './schema'

export const cars: Car[] = [
  // TDA
  {
    id: 'kadett-gsi',
    name: 'Kadett GSi',
    category: 'TDA',
    whp: 168,
    videoUrl: 'https://youtu.be/exemplo?t=30',
  },
  {
    id: 'civic-si',
    name: 'Civic Si',
    category: 'TDA',
    whp: 187.4,
    instagram: 'exemplo_civicsi',
    videoUrl: 'https://youtu.be/exemplo?t=95',
  },
  {
    id: 'gol-gts',
    name: 'Gol GTS',
    category: 'TDA',
    whp: 132.5,
    instagram: 'exemplo_golgts',
  },
  { id: 'corsa-gsi', name: 'Corsa GSi', category: 'TDA', whp: 118 },
  // TDT
  {
    id: 'gol-gti-20t',
    name: 'Gol GTI 2.0T',
    category: 'TDT',
    whp: 412,
    instagram: 'exemplo_golgti',
    videoUrl: 'https://www.youtube.com/watch?v=exemplo&t=1m35s',
  },
  // Tied with "Uno Turbo i.e." on purpose.
  {
    id: 'vectra-gsi',
    name: 'Vectra GSI',
    category: 'TDT',
    whp: 301,
    instagram: 'exemplo_vectragsi',
    videoUrl: 'https://youtu.be/exemplo?t=210',
  },
  {
    id: 'uno-turbo-ie',
    name: 'Uno Turbo i.e.',
    category: 'TDT',
    whp: 301,
    instagram: 'exemplo_unoturbo',
    videoUrl: 'https://youtu.be/exemplo?t=340',
  },
  { id: 'golf-gti-mk7', name: 'Golf GTI MK7', category: 'TDT', whp: 287.3 },
  // TTA
  {
    id: 'maverick-v8',
    name: 'Maverick V8',
    category: 'TTA',
    whp: 371,
    instagram: 'exemplo_maverick',
    videoUrl: 'https://youtu.be/exemplo?t=480',
  },
  {
    id: 'omega-cd',
    name: 'Ômega CD 4.1',
    category: 'TTA',
    whp: 214.8,
    videoUrl: 'https://youtu.be/exemplo?t=560',
  },
  {
    id: 'bmw-328i',
    name: 'BMW 328i',
    category: 'TTA',
    whp: 176,
    instagram: 'exemplo_bmw328',
  },
  { id: 'chevette-sl', name: 'Chevette SL', category: 'TTA', whp: 92.6 },
  // TTT
  {
    id: 'opala-diplomata-turbo',
    name: 'Chevrolet Opala Diplomata 4.1 Turbo',
    category: 'TTT',
    whp: 689,
    instagram: 'exemplo_opala',
    videoUrl: 'https://youtu.be/exemplo?t=620',
  },
  {
    id: 'chevette-turbo',
    name: 'Chevette Turbo',
    category: 'TTT',
    whp: 456.2,
    instagram: 'exemplo_chevette',
    videoUrl: 'https://youtu.be/exemplo?t=700',
  },
  {
    id: 'bmw-m3-turbo',
    name: 'BMW M3 Turbo',
    category: 'TTT',
    whp: 538,
    videoUrl: 'https://youtu.be/exemplo?t=780',
  },
  {
    id: 'silvia-s14',
    name: 'Silvia S14',
    category: 'TTT',
    whp: 334,
    instagram: 'exemplo_silvia',
  },
]
