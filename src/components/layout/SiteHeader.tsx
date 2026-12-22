import { Link } from '@tanstack/react-router'

import { MobileNav } from './MobileNav'
import { navLinks } from './navLinks'

export function SiteHeader() {
  return (
    <header className="border-b border-[#1f1f22]">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link
          to="/"
          className="font-display text-lg leading-[0.9] font-black uppercase italic focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:text-xl"
        >
          Gens<span className="text-glow">98</span>
          <br className="md:hidden" /> Ranking Dyno <span className="text-glow">RS</span>
        </Link>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-6">
            {navLinks.map(({ to, label, exact }) => (
              <li key={to}>
                <Link
                  to={to}
                  activeOptions={{ exact }}
                  className="border-b-2 border-transparent pb-0.5 font-display text-base font-bold text-muted-foreground uppercase hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-[current=page]:border-primary aria-[current=page]:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileNav />
      </div>
    </header>
  )
}
