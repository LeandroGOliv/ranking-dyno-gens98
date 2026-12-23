import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type PageTitleProps = {
  children: ReactNode
  /** Trailing word(s) shown in red, e.g. "Supremo" in "Ranking Supremo". */
  accent: string
  /** Joins the accent to the text as a single word, e.g. "Apoia" + "dores". */
  joined?: boolean
  className?: string
}

export function PageTitle({ children, accent, joined = false, className }: PageTitleProps) {
  return (
    <h1
      className={cn(
        'font-display text-4xl leading-none font-black uppercase italic md:text-5xl',
        className,
      )}
    >
      {children}
      {!joined && ' '}
      <span className="text-glow">{accent}</span>
    </h1>
  )
}
