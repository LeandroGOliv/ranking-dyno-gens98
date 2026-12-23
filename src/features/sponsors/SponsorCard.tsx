import { NeonCard } from '@/components/brand/NeonCard'
import type { Sponsor } from '@/data/schema'

export function SponsorCard({ sponsor }: { sponsor: Sponsor }) {
  return (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full rounded-[10px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <NeonCard className="h-full text-center transition-colors group-hover:border-glow">
        <img
          src={sponsor.logo}
          alt=""
          width={181}
          height={181}
          className="aspect-square w-full rounded-md object-contain"
        />
        <p className="mt-1.5 font-display text-base leading-tight font-extrabold uppercase md:text-lg">
          {sponsor.name}
        </p>
        {sponsor.handle && (
          <p className="text-[11px] [overflow-wrap:anywhere] text-muted-foreground md:text-xs">
            {sponsor.handle}
          </p>
        )}
      </NeonCard>
    </a>
  )
}
