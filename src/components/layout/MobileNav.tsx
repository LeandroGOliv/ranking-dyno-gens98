import { Link } from '@tanstack/react-router'
import { MenuIcon } from 'lucide-react'

import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

import { navLinks } from './navLinks'

/** Below `md`: a "☰" button that opens the navigation in a side sheet. */
export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger
        aria-label="Abrir menu"
        className="inline-flex size-11 items-center justify-center rounded-md text-foreground hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:hidden"
      >
        <MenuIcon aria-hidden="true" className="size-6" />
      </SheetTrigger>
      <SheetContent side="right" aria-describedby={undefined} className="border-border p-6">
        <SheetTitle className="font-display text-2xl font-black uppercase italic">Menu</SheetTitle>
        <nav aria-label="Menu" className="mt-4 flex flex-col gap-2">
          {navLinks.map(({ to, label, exact }) => (
            <SheetClose key={to} asChild>
              <Link
                to={to}
                activeOptions={{ exact }}
                className="rounded-md px-3 py-2 font-display text-xl font-bold text-muted-foreground uppercase hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
              >
                {label}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
