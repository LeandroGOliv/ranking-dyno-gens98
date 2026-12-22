import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type BrushLabelProps = {
  children: ReactNode
  as?: 'span' | 'h2'
  className?: string
}

/** Car name over a slanted red brush stroke with ragged edges, as in the event videos. */
export function BrushLabel({ children, as: Tag = 'span', className }: BrushLabelProps) {
  return (
    <Tag
      className={cn(
        'inline-block max-w-full -rotate-[1.5deg] -skew-x-12 py-px pr-[1.4em] pl-2',
        'font-display text-lg leading-snug font-black [overflow-wrap:anywhere] text-white uppercase italic md:text-xl',
        'bg-[linear-gradient(90deg,var(--color-primary)_0%,#c00_85%,transparent_100%)]',
        '[clip-path:polygon(2%_0,100%_2px,96%_100%,0_calc(100%-2px))]',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
