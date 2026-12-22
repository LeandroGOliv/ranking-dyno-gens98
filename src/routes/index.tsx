import { createFileRoute } from '@tanstack/react-router'

import { channel } from '@/data/channel'
import { sponsors } from '@/data/sponsors'
import { ChannelCard } from '@/features/home/ChannelCard'
import { Hero } from '@/features/home/Hero'
import { PrizesSection } from '@/features/home/PrizesSection'
import { SponsorsPreview } from '@/features/home/SponsorsPreview'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <Hero />
      <PrizesSection />
      <div className="border-t border-[#1a1a1d]">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-6 md:grid-cols-[1fr_2fr] md:px-8 md:py-8">
          <ChannelCard channel={channel} />
          <SponsorsPreview sponsors={sponsors} />
        </div>
      </div>
    </>
  )
}
