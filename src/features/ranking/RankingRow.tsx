import { BrushLabel } from '@/components/brand/BrushLabel'
import { instagramUrl } from '@/lib/links'
import { cn } from '@/lib/utils'

import { formatNumber } from './format'
import type { RankedCar } from './ranking'

type RankingRowProps = {
  car: RankedCar
  /** Shows the category acronym, for rankings that mix categories. */
  showCategory: boolean
}

export function RankingRow({ car, showCategory }: RankingRowProps) {
  return (
    <li className="flex items-center gap-2 border-b border-[#222] px-1 py-2.5 md:gap-3.5 md:px-2">
      <span
        className={cn(
          'w-8 shrink-0 text-center font-display text-3xl leading-none font-black italic md:w-10 md:text-[2rem]',
          car.position === 1
            ? 'text-white [text-shadow:0_0_10px_var(--color-primary)]'
            : 'text-[#77777d]',
        )}
      >
        {car.position}
      </span>
      <div className="min-w-0 flex-1">
        <BrushLabel>{car.name}</BrushLabel>
        <div className="mt-1 flex min-h-4 flex-wrap items-center gap-x-2 gap-y-1 pl-1 text-xs">
          {showCategory && (
            <span className="rounded-[3px] border border-[#444] px-1.5 font-display text-[11px] font-bold text-[#ccc]">
              {car.category}
            </span>
          )}
          {car.instagram && (
            <a
              href={instagramUrl(car.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              className="[overflow-wrap:anywhere] text-muted-foreground underline decoration-[#444] underline-offset-2 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              @{car.instagram}
            </a>
          )}
        </div>
      </div>
      <div className="shrink-0 text-right font-display leading-none">
        <span className="text-[1.75rem] leading-none font-black italic md:text-[2rem]">
          {formatNumber(car.whp)}
          <small className="ml-0.5 text-[0.45em] font-bold text-[#ccc] not-italic">whp</small>
        </span>
        {car.torque && (
          <span className="mt-1 block text-xs font-bold text-muted-foreground md:text-sm">
            {`${formatNumber(car.torque)} kgf.m`}
          </span>
        )}
      </div>
      {/* The slot stays when there is no video, so the whp column lines up across rows. */}
      <span className="flex w-8 shrink-0 justify-center">
        {car.videoUrl && (
          <a
            href={car.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver passada do ${car.name} no YouTube`}
            className="rounded-md py-2.5 hover:brightness-125 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <YouTubeIcon />
          </a>
        )}
      </span>
    </li>
  )
}

function YouTubeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 30 21" className="h-[22px] w-8">
      <rect width="30" height="21" rx="5" fill="#f00" />
      <path d="M12 6l8 4.5-8 4.5z" fill="#fff" />
    </svg>
  )
}
