import { createFileRoute, notFound, redirect } from '@tanstack/react-router'

import { PageTitle } from '@/components/brand/PageTitle'
import { cars } from '@/data/cars'
import { categories, isRankingSlug, type RankingSlug } from '@/data/categories'
import { CategoryTabs } from '@/features/ranking/CategoryTabs'
import { carsForRanking } from '@/features/ranking/ranking'
import { RankingList } from '@/features/ranking/RankingList'
import { pageTitle } from '@/lib/pageTitle'

export const Route = createFileRoute('/ranking/$slug')({
  beforeLoad: ({ params }) => {
    const slug = params.slug.toLowerCase()
    if (!isRankingSlug(slug)) throw notFound()
    if (slug !== params.slug) {
      throw redirect({ to: '/ranking/$slug', params: { slug }, replace: true })
    }
    return { rankingSlug: slug }
  },
  head: ({ params }) => ({ meta: [{ title: pageTitle(tabTitleFor(params.slug)) }] }),
  component: RankingPage,
})

function RankingPage() {
  const { rankingSlug } = Route.useRouteContext()
  const { lead, accent } = titleFor(rankingSlug)

  return (
    <div className="mx-auto max-w-[680px] px-4 pt-3 pb-10 md:pt-5">
      <CategoryTabs active={rankingSlug} />
      <PageTitle accent={accent} className="mt-1 mb-2 md:text-center">
        {lead}
      </PageTitle>
      <RankingList
        cars={carsForRanking(cars, rankingSlug)}
        showCategory={rankingSlug === 'supremo'}
      />
    </div>
  )
}

/** Splits the title so its last word is highlighted, e.g. "Dianteira" + "Turbo". */
function titleFor(slug: RankingSlug): { lead: string; accent: string } {
  const category = categories.find((item) => item.slug === slug)
  if (!category) return { lead: 'Ranking', accent: 'Supremo' }

  const words = category.shortName.split(' ')
  return { lead: words.slice(0, -1).join(' '), accent: words.at(-1) ?? '' }
}

/** Browser tab title; undefined for a slug that ends up on the 404 page. */
function tabTitleFor(slug: string): string | undefined {
  if (slug === 'supremo') return 'Ranking Supremo'

  const category = categories.find((item) => item.slug === slug)
  return category && `${category.id} · ${category.shortName}`
}
