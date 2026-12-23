import type { ReactNode } from 'react'

import { categories } from '@/data/categories'
import { categoryPrizes, supremoPrizes, type Prize } from '@/data/prizes'

import { SectionTitle } from './SectionTitle'

export function PrizesSection() {
  return (
    <section className="border-t border-[#1a1a1d]">
      <div className="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-8">
        <SectionTitle accent="ção" className="text-center">
          Premia
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-2">
          <PrizeBlock id="prizes-supremo" lead="Ranking" accent="Supremo" prizes={supremoPrizes}>
            <p className="mb-3 text-center text-sm leading-[26px] text-muted-foreground">
              Todas as categorias juntas
            </p>
          </PrizeBlock>
          <PrizeBlock
            id="prizes-category"
            lead="Em cada"
            accent="categoria"
            prizes={categoryPrizes}
          >
            <ul className="mb-3 flex flex-wrap justify-center gap-2">
              {categories.map(({ id }) => (
                <li
                  key={id}
                  className="-skew-x-12 rounded border border-primary px-2 font-display font-extrabold"
                >
                  {id}
                </li>
              ))}
            </ul>
          </PrizeBlock>
        </div>
      </div>
    </section>
  )
}

const medalColors: Record<Prize['place'], string> = {
  1: 'text-[#f5c542]',
  2: 'text-[#cfd3da]',
  3: 'text-[#d08a4a]',
}

type PrizeBlockProps = {
  id: string
  lead: string
  accent: string
  prizes: readonly Prize[]
  /** One 26px line between the title and the prizes, so both blocks line up. */
  children: ReactNode
}

function PrizeBlock({ id, lead, accent, prizes, children }: PrizeBlockProps) {
  return (
    <section aria-labelledby={id}>
      <h3
        id={id}
        className="mb-3 text-center font-display text-2xl leading-none font-black uppercase italic"
      >
        {lead} <span className="text-glow">{accent}</span>
      </h3>
      {children}
      <ol className="grid gap-2">
        {prizes.map(({ place, description }) => (
          <li
            key={place}
            className="flex items-center gap-3 rounded-lg border border-[#26262a] bg-card px-3 py-2.5 text-sm leading-snug"
          >
            <span
              className={`w-9 flex-none text-center font-display text-2xl font-black italic ${medalColors[place]}`}
            >
              {place}º
            </span>
            <span>{description}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
