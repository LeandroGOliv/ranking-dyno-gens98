import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

/** Dark card with a translucent red border and a soft neon glow. */
export function NeonCard({ className, children, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'rounded-[10px] border border-primary/50 bg-card p-2 text-card-foreground',
        'shadow-[0_0_14px_rgb(225_6_0/0.2),inset_0_-18px_30px_-22px_rgb(225_6_0/0.6)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
