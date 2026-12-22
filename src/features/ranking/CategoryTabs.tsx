import { Link } from '@tanstack/react-router'

import { categories, type RankingSlug } from '@/data/categories'

const tabs: readonly { slug: RankingSlug; label: string }[] = [
  { slug: 'supremo', label: 'Supremo' },
  ...categories.map(({ slug, id, shortName }) => ({ slug, label: `${id} · ${shortName}` })),
]

type CategoryTabsProps = {
  active: RankingSlug
}

/** Slanted ranking tabs: one scrollable line on mobile, wrapped and centered from `md` up. */
export function CategoryTabs({ active }: CategoryTabsProps) {
  return (
    <nav aria-label="Categorias" className="-mx-4 overflow-x-auto [scrollbar-width:none] md:mx-0">
      <ul className="flex w-max gap-2 px-5 py-3 md:w-auto md:flex-wrap md:justify-center md:px-0">
        {tabs.map(({ slug, label }) => (
          <li key={slug}>
            <Link
              to="/ranking/$slug"
              params={{ slug }}
              aria-current={slug === active ? 'page' : undefined}
              className="block -skew-x-10 rounded-sm border border-[#333] px-3 py-2 font-display text-sm leading-none font-bold whitespace-nowrap text-[#bbb] uppercase hover:border-primary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground aria-[current=page]:shadow-[0_0_12px_rgb(225_6_0/0.6)]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
