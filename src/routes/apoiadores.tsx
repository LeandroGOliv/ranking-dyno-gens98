import { createFileRoute } from '@tanstack/react-router'

import { PageTitle } from '@/components/brand/PageTitle'
import { sponsors } from '@/data/sponsors'
import { SponsorGrid } from '@/features/sponsors/SponsorGrid'
import { pageTitle } from '@/lib/pageTitle'

export const Route = createFileRoute('/apoiadores')({
  head: () => ({ meta: [{ title: pageTitle('Apoiadores') }] }),
  component: SponsorsPage,
})

function SponsorsPage() {
  return (
    <div className="px-4 pt-5 pb-10 md:pt-8">
      <PageTitle accent="dores" joined className="text-center">
        Apoia
      </PageTitle>
      <p className="mt-2 mb-5 text-center text-sm text-muted-foreground md:mb-7">
        Quem tornou o Ranking Dyno RS possível. Toque em um card para conhecer.
      </p>
      <SponsorGrid sponsors={sponsors} />
    </div>
  )
}
