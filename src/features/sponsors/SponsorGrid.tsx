import type { Sponsor } from '@/data/schema'

import { SponsorCard } from './SponsorCard'

export function SponsorGrid({ sponsors }: { sponsors: Sponsor[] }) {
  return (
    <ul className="mx-auto grid max-w-[760px] grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
      {sponsors.map((sponsor) => (
        <li key={sponsor.id}>
          <SponsorCard sponsor={sponsor} />
        </li>
      ))}
    </ul>
  )
}
