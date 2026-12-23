import { Link } from '@tanstack/react-router'

import type { Sponsor } from '@/data/schema'

import { SectionTitle } from './SectionTitle'

export function SponsorsPreview({ sponsors }: { sponsors: Sponsor[] }) {
  return (
    <section>
      <SectionTitle accent="dores" className="text-center md:text-left">
        Apoia
      </SectionTitle>
      <Link
        to="/apoiadores"
        className="group block rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <span className="grid grid-cols-4 gap-1.5 md:grid-cols-8">
          {sponsors.map(({ id, logo }) => (
            <img
              key={id}
              src={logo}
              alt=""
              width={181}
              height={181}
              className="aspect-square w-full rounded-md border border-primary/40 bg-card object-contain"
            />
          ))}
        </span>
        <span className="mt-3 block text-center font-display font-bold text-glow uppercase group-hover:underline md:text-left">
          Conheça os apoiadores <span aria-hidden="true">→</span>
        </span>
      </Link>
    </section>
  )
}
